import { NextResponse } from "next/server";

const STATSFM_USER_ID = "31yo3jfmh4yo6xuvcwasleki6kwq";
const STATSFM_BASE = `https://api.stats.fm/api/v1/users/${STATSFM_USER_ID}`;

export interface StatsFmArtist {
  id: number;
  name: string;
  image: string | null;
  spotifyUrl: string;
}

export interface StatsFmAlbum {
  id: number;
  name: string;
  artistName: string;
  image: string | null;
  spotifyUrl: string;
}

export interface StatsFmTrack {
  id: number;
  name: string;
  artistName: string;
  albumName: string;
  image: string | null;
  spotifyUrl: string;
  playedAt?: string;
  isPlaying?: boolean;
}

interface RawArtist {
  id?: number;
  name?: string;
  image?: string | null;
  externalIds?: {
    spotify?: string | string[];
  };
}

interface RawAlbum {
  id?: number;
  name?: string;
  image?: string | null;
  artists?: RawArtist[];
  externalIds?: {
    spotify?: string | string[];
  };
}

interface RawTrack {
  id?: number;
  name?: string;
  albums?: RawAlbum[];
  artists?: RawArtist[];
  externalIds?: {
    spotify?: string | string[];
  };
}

function getSpotifyId(externalIds?: { spotify?: string | string[] }): string | null {
  const sp = externalIds?.spotify;
  if (!sp) return null;
  if (Array.isArray(sp)) return sp[0] || null;
  return sp.split(/\s+/)[0] || null;
}

function mapTrack(raw: RawTrack, extra?: { playedAt?: string; isPlaying?: boolean }): StatsFmTrack {
  const spotifyId = getSpotifyId(raw.externalIds);
  const artists = (raw.artists || []).map((a) => a.name).filter(Boolean);
  const album = raw.albums?.[0];

  return {
    id: raw.id ?? 0,
    name: raw.name || "Unknown Track",
    artistName: artists.join(", ") || "Unknown Artist",
    albumName: album?.name || "",
    image: album?.image || raw.artists?.[0]?.image || null,
    spotifyUrl: spotifyId
      ? `https://open.spotify.com/track/${spotifyId}`
      : `https://stats.fm/31yo3jfmh4yo6xuvcwasleki6kwq/tracks?range=weeks`,
    ...(extra?.playedAt ? { playedAt: extra.playedAt } : {}),
    ...(extra?.isPlaying !== undefined ? { isPlaying: extra.isPlaying } : {}),
  };
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "nux-portfolio",
        Accept: "application/json",
      },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function GET() {
  const [currentRes, recentRes, topTracksRes, topArtistsRes, topAlbumsRes] =
    await Promise.all([
      fetchJson<{ item?: { isPlaying?: boolean; date?: string; track?: RawTrack } | null }>(
        `${STATSFM_BASE}/streams/current`
      ),
      fetchJson<{ items?: Array<{ endTime?: string; track?: RawTrack }> }>(
        `${STATSFM_BASE}/streams/recent?limit=6`
      ),
      fetchJson<{ items?: Array<{ position?: number; track?: RawTrack }> }>(
        `${STATSFM_BASE}/top/tracks?range=weeks&limit=6`
      ),
      fetchJson<{ items?: Array<{ position?: number; artist?: RawArtist }> }>(
        `${STATSFM_BASE}/top/artists?range=weeks&limit=5`
      ),
      fetchJson<{ items?: Array<{ position?: number; album?: RawAlbum }> }>(
        `${STATSFM_BASE}/top/albums?range=weeks&limit=5`
      ),
    ]);

  const nowPlaying =
    currentRes?.item?.isPlaying && currentRes.item.track
      ? mapTrack(currentRes.item.track, {
          playedAt: currentRes.item.date,
          isPlaying: true,
        })
      : null;

  const recentTracks: StatsFmTrack[] = (recentRes?.items || [])
    .filter((entry): entry is { endTime?: string; track: RawTrack } => Boolean(entry.track))
    .map((entry) => mapTrack(entry.track, { playedAt: entry.endTime }));

  const topTracks: StatsFmTrack[] = (topTracksRes?.items || [])
    .filter((entry): entry is { position?: number; track: RawTrack } => Boolean(entry.track))
    .map((entry) => mapTrack(entry.track));

  const topArtists: StatsFmArtist[] = (topArtistsRes?.items || [])
    .filter((entry): entry is { position?: number; artist: RawArtist } => Boolean(entry.artist))
    .map(({ artist }) => {
      const spotifyId = getSpotifyId(artist.externalIds);
      return {
        id: artist.id ?? 0,
        name: artist.name || "Unknown Artist",
        image: artist.image || null,
        spotifyUrl: spotifyId
          ? `https://open.spotify.com/artist/${spotifyId}`
          : `https://stats.fm/31yo3jfmh4yo6xuvcwasleki6kwq/artists?range=weeks`,
      };
    });

  const topAlbums: StatsFmAlbum[] = (topAlbumsRes?.items || [])
    .filter((entry): entry is { position?: number; album: RawAlbum } => Boolean(entry.album))
    .map(({ album }) => {
      const spotifyId = getSpotifyId(album.externalIds);
      const artists = (album.artists || []).map((a) => a.name).filter(Boolean);
      return {
        id: album.id ?? 0,
        name: album.name || "Unknown Album",
        artistName: artists.join(", ") || "Unknown Artist",
        image: album.image || null,
        spotifyUrl: spotifyId
          ? `https://open.spotify.com/album/${spotifyId}`
          : `https://stats.fm/user/31yo3jfmh4yo6xuvcwasleki6kwq?range=weeks`,
      };
    });

  return NextResponse.json({
    profileUrl: `https://stats.fm/user/${STATSFM_USER_ID}?range=weeks`,
    topTracksUrl: `https://stats.fm/${STATSFM_USER_ID}/tracks?range=weeks`,
    topArtistsUrl: `https://stats.fm/${STATSFM_USER_ID}/artists?range=weeks`,
    nowPlaying,
    recentTracks,
    topTracks,
    topArtists,
    topAlbums,
  });
}
