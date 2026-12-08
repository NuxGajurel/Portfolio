"use client";

import React, { useEffect, useState, useRef } from "react";
import type {
  DailyDevActivityPayload,
  DailyDevDay,
} from "@/app/api/dailydev/route";

type ActivityLevel = DailyDevDay["level"];

interface Tooltip {
  visible: boolean;
  x: number;
  y: number;
  date: string;
  count: number;
}

const LEVEL_COLORS: Record<ActivityLevel, string> = {
  NONE: "bg-gray-100 dark:bg-gray-800/70",
  FIRST_QUARTILE: "bg-[#e9d5ff] dark:bg-purple-950/90",
  SECOND_QUARTILE: "bg-[#c084fc] dark:bg-purple-700",
  THIRD_QUARTILE: "bg-[#9333ea] dark:bg-purple-500",
  FOURTH_QUARTILE: "bg-[#6b21a8] dark:bg-purple-400",
};

const LEGEND_LEVELS: ActivityLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function buildGrid(days: DailyDevDay[]): (DailyDevDay | null)[][] {
  if (!days.length) return [];

  const firstDay = new Date(days[0].date + "T00:00:00");
  const startPad = firstDay.getDay();

  const padded: (DailyDevDay | null)[] = [
    ...Array(startPad).fill(null),
    ...days,
  ];

  const weeks: (DailyDevDay | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  const last = weeks[weeks.length - 1];
  while (last.length < 7) last.push(null);

  return weeks;
}

export default function DailyDevActivity() {
  const [data, setData] = useState<DailyDevActivityPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<Tooltip>({
    visible: false,
    x: 0,
    y: 0,
    date: "",
    count: 0,
  });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/dailydev")
      .then((r) => r.json())
      .then((json) => {
        if (!active) return;
        if (json.error) setError(json.error);
        else setData(json);
      })
      .catch(() => {
        if (active) setError("Failed to load daily.dev activity");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    day: DailyDevDay
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;
    setTooltip({
      visible: true,
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top - 8,
      date: formatDate(day.date),
      count: day.count,
    });
  };

  const handleMouseLeave = () =>
    setTooltip((t) => ({ ...t, visible: false }));

  const weeks = data ? buildGrid(data.days) : [];

  return (
    <section className="w-full space-y-4 pt-2">
      {/* Header matching GitHub Contribution Graph */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-gray-900 dark:text-white tracking-tight">
            Reading Activity
          </h2>
          <p className="mt-1 text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Articles read and learning streak on{" "}
            <a
              href={data?.profileUrl || "https://daily.dev/nuxgajurel"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300 hover:underline transition-colors"
            >
              daily.dev
            </a>
            .
          </p>
        </div>

        {data && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-gray-400 dark:text-zinc-500">
            <span>{data.streak.total} total reads</span>
            <span aria-hidden="true">·</span>
            <span>{data.streak.current}d streak</span>
            <span aria-hidden="true">·</span>
            <span>{data.streak.max}d best</span>
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="w-full py-2">
          <div className="grid grid-flow-col auto-cols-fr gap-[1.5px] sm:gap-[3px] w-full">
            {Array.from({ length: 53 }).map((_, wi) => (
              <div key={wi} className="flex flex-col gap-[1.5px] sm:gap-[3px]">
                {Array.from({ length: 7 }).map((_, di) => (
                  <div
                    key={di}
                    className="w-full aspect-square rounded-[1.5px] sm:rounded-[3px] bg-gray-100 dark:bg-gray-800 animate-pulse"
                    style={{ animationDelay: `${(wi * 7 + di) * 4}ms` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-sm text-gray-500 dark:text-zinc-400 py-2">
          Unable to load daily.dev activity graph.
        </div>
      )}

      {/* Heatmap Graph */}
      {!loading && !error && data && weeks.length > 0 && (
        <div className="space-y-2.5">
          <div ref={containerRef} className="relative w-full py-2">
            {tooltip.visible && (
              <div
                className="absolute z-50 pointer-events-none -translate-x-1/2 -translate-y-full"
                style={{ left: tooltip.x, top: tooltip.y }}
              >
                <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-[11px] font-medium px-2.5 py-1.5 rounded-lg shadow-xl whitespace-nowrap">
                  <span className="font-bold">
                    {tooltip.count === 0
                      ? "No articles read"
                      : `${tooltip.count} article${tooltip.count !== 1 ? "s" : ""} read`}
                  </span>
                  <span className="text-gray-300 dark:text-gray-600">
                    {" "}
                    on {tooltip.date}
                  </span>
                  <div className="absolute left-1/2 -translate-x-1/2 top-full">
                    <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900 dark:border-t-gray-100" />
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-flow-col auto-cols-fr gap-[1.5px] sm:gap-[3px] w-full">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[1.5px] sm:gap-[3px]">
                  {week.map((day, di) => {
                    if (!day) {
                      return (
                        <div
                          key={di}
                          className="w-full aspect-square rounded-[1.5px] sm:rounded-[3px]"
                        />
                      );
                    }
                    const bg = LEVEL_COLORS[day.level];
                    return (
                      <div
                        key={di}
                        className={`w-full aspect-square rounded-[1.5px] sm:rounded-[3px] cursor-pointer transition-transform duration-100 hover:scale-125 ${bg}`}
                        onMouseEnter={(e) => handleMouseEnter(e, day)}
                        onMouseLeave={handleMouseLeave}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Footer Meta + Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 dark:text-zinc-500">
            <span className="font-mono">
              {data.yearReads} reads in the last 12 months
            </span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {LEGEND_LEVELS.map((lvl) => (
                <span
                  key={lvl}
                  className={`inline-block w-[10px] h-[10px] rounded-[2px] ${LEVEL_COLORS[lvl]}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
