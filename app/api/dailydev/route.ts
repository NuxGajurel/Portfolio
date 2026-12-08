import { NextResponse } from "next/server";

const DAILY_DEV_API = "https://api.daily.dev/public/v1";
const TIMEZONE = "Asia/Kathmandu";
const RECENT_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
const HISTORY_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days for older pages

type ActivityLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface DailyDevDay {
  date: string;
  count: number;
  level: ActivityLevel;
}

export interface DailyDevActivityPayload {
  username: string;
  profileUrl: string;
  totalReads: number;
  yearReads: number;
  streak: {
    current: number;
    max: number;
    total: number;
  };
  days: DailyDevDay[];
}

interface DailyDevProfile {
  username?: string;
  permalink?: string;
  streak?: {
    current?: number;
    total?: number;
    max?: number;
  };
}

interface DailyDevReadItem {
  id?: string;
  readAt?: string;
}

interface DailyDevReadsResponse {
  data?: DailyDevReadItem[];
  pagination?: {
    hasNextPage?: boolean;
    cursor?: string;
  };
}

interface DailyDevCacheState {
  fetchedAt: number;
  historyFetchedAt: number;
  readsByKey: Record<string, string>;
  payload: DailyDevActivityPayload | null;
}

declare global {
  var __dailyDevCache: DailyDevCacheState | undefined;
}

function getCache(): DailyDevCacheState {
  if (!globalThis.__dailyDevCache) {
    globalThis.__dailyDevCache = {
      fetchedAt: 0,
      historyFetchedAt: 0,
      readsByKey: {},
      payload: null,
    };
  }
  return globalThis.__dailyDevCache;
}

function makeReadKey(item: DailyDevReadItem): string {
  return `${item.id ?? ""}|${item.readAt ?? ""}`;
}

function toKathmanduDateKey(isoOrDate: string | Date): string {
  const date = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate;
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function getLevel(count: number): ActivityLevel {
  if (count <= 0) return "NONE";
  if (count === 1) return "FIRST_QUARTILE";
  if (count <= 3) return "SECOND_QUARTILE";
  if (count <= 6) return "THIRD_QUARTILE";
  return "FOURTH_QUARTILE";
}

function buildYearDays(countsByDate: Map<string, number>): {
  days: DailyDevDay[];
  yearReads: number;
} {
  const todayKey = toKathmanduDateKey(new Date());
  const [y, m, d] = todayKey.split("-").map(Number);
  const endUtc = new Date(Date.UTC(y, m - 1, d));

  const days: DailyDevDay[] = [];
  let yearReads = 0;

  for (let offset = 364; offset >= 0; offset--) {
    const dt = new Date(endUtc.getTime() - offset * 86_400_000);
    const key = dt.toISOString().slice(0, 10);
    const count = countsByDate.get(key) || 0;
    yearReads += count;
    days.push({
      date: key,
      count,
      level: getLevel(count),
    });
  }

  return { days, yearReads };
}

async function fetchDailyDev<T>(path: string, token: string): Promise<T | null> {
  const res = await fetch(`${DAILY_DEV_API}${path}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
    next: { revalidate: 43200 },
  });

  if (!res.ok) {
    console.warn(`daily.dev API ${path} returned ${res.status}`);
    return null;
  }

  return (await res.json()) as T;
}

export async function GET() {
  const token = process.env.DAILY_DEV_API_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: "DAILY_DEV_API_TOKEN is not configured." },
      { status: 500 }
    );
  }

  const cache = getCache();
  const now = Date.now();

  if (cache.payload && now - cache.fetchedAt < RECENT_TTL_MS) {
    return NextResponse.json(cache.payload, {
      headers: {
        "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
      },
    });
  }

  try {
    const [profile, firstPage] = await Promise.all([
      fetchDailyDev<DailyDevProfile>("/profile/", token),
      fetchDailyDev<DailyDevReadsResponse>("/history/reads?limit=50", token),
    ]);

    if (!profile && !firstPage) {
      if (cache.payload) {
        return NextResponse.json(cache.payload);
      }
      return NextResponse.json(
        { error: "Unable to fetch daily.dev activity right now." },
        { status: 502 }
      );
    }

    let sawExistingRead = false;
    for (const item of firstPage?.data || []) {
      if (!item.readAt) continue;
      const key = makeReadKey(item);
      if (cache.readsByKey[key]) {
        sawExistingRead = true;
      }
      cache.readsByKey[key] = toKathmanduDateKey(item.readAt);
    }

    // Fetch older historical pages on initial load, every 7 days,
    // or if all 50 reads on page 1 were brand-new so we don't miss reads in between.
    const needsFullHistory =
      Object.keys(cache.readsByKey).length <= (firstPage?.data?.length || 0) ||
      now - cache.historyFetchedAt >= HISTORY_TTL_MS ||
      !sawExistingRead;

    if (
      needsFullHistory &&
      firstPage?.pagination?.hasNextPage &&
      firstPage.pagination.cursor
    ) {
      let cursor: string | undefined = firstPage.pagination.cursor;
      let pages = 1;
      const cutoffKey = toKathmanduDateKey(
        new Date(Date.now() - 370 * 86_400_000)
      );

      while (cursor && pages < 12) {
        const page: DailyDevReadsResponse | null =
          await fetchDailyDev<DailyDevReadsResponse>(
            `/history/reads?limit=50&cursor=${encodeURIComponent(cursor)}`,
            token
          );
        if (!page?.data?.length) break;

        let reachedCutoff = false;
        let hitExistingOnPage = false;

        for (const item of page.data) {
          if (!item.readAt) continue;
          const dateKey = toKathmanduDateKey(item.readAt);
          if (dateKey < cutoffKey) {
            reachedCutoff = true;
            break;
          }
          const key = makeReadKey(item);
          if (cache.readsByKey[key] && !needsFullHistory) {
            hitExistingOnPage = true;
          }
          cache.readsByKey[key] = dateKey;
        }

        pages++;
        if (reachedCutoff || hitExistingOnPage || !page.pagination?.hasNextPage) {
          break;
        }
        cursor = page.pagination.cursor;
      }

      cache.historyFetchedAt = now;
    }

    const countsByDate = new Map<string, number>();
    for (const dateKey of Object.values(cache.readsByKey)) {
      countsByDate.set(dateKey, (countsByDate.get(dateKey) || 0) + 1);
    }

    const { days, yearReads } = buildYearDays(countsByDate);

    const payload: DailyDevActivityPayload = {
      username: profile?.username || "nuxgajurel",
      profileUrl: profile?.permalink || "https://daily.dev/nuxgajurel",
      totalReads: profile?.streak?.total ?? yearReads,
      yearReads,
      streak: {
        current: profile?.streak?.current ?? 0,
        max: profile?.streak?.max ?? 0,
        total: profile?.streak?.total ?? yearReads,
      },
      days,
    };

    cache.payload = payload;
    cache.fetchedAt = now;

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=43200, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error("Failed to fetch daily.dev activity:", err);
    if (cache.payload) {
      return NextResponse.json(cache.payload);
    }
    return NextResponse.json(
      { error: "Unable to load daily.dev activity." },
      { status: 500 }
    );
  }
}
