"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiMusic } from "react-icons/fi";
import type {
  StatsFmAlbum,
  StatsFmArtist,
  StatsFmTrack,
} from "@/app/api/statsfm/route";

interface StatsFmPayload {
  profileUrl: string;
  topTracksUrl: string;
  topArtistsUrl: string;
  nowPlaying: StatsFmTrack | null;
  recentTracks: StatsFmTrack[];
  topTracks: StatsFmTrack[];
  topArtists: StatsFmArtist[];
  topAlbums: StatsFmAlbum[];
}

function formatPlayedAt(dateStr?: string): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StatsFmDashboard() {
  const [data, setData] = useState<StatsFmPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/statsfm")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: StatsFmPayload) => {
        if (!active) return;
        setData(json);
      })
      .catch((err) => {
        if (!active) return;
        console.error("Failed to fetch stats.fm data:", err);
        setError("Unable to load Spotify activity right now.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="space-y-10 pt-2">
        <div className="space-y-3">
          <div className="h-7 w-44 rounded bg-gray-100 dark:bg-zinc-800 animate-pulse" />
          <div className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-16 rounded-lg bg-gray-100/80 dark:bg-zinc-900/60 animate-pulse"
              />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-7 w-36 rounded bg-gray-100 dark:bg-zinc-800 animate-pulse" />
          <div className="h-[220px] sm:h-[276px] rounded-xl bg-gray-100/80 dark:bg-zinc-900/60 animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="py-6 text-sm text-gray-500 dark:text-zinc-400">
        {error || "No listening activity available."}
      </div>
    );
  }

  const recentTracks = data.recentTracks.slice(0, 6);
  const topTracks = data.topTracks.slice(0, 6);
  const topArtists = data.topArtists.slice(0, 5);
  const topAlbums = data.topAlbums.slice(0, 5);

  return (
    <div className="space-y-12 pt-2">
      {/* =================================================
          1. RECENTLY LISTENED
      ================================================= */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white tracking-tight">
            Recently Listened
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
            The last few songs I played on Spotify, via{" "}
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 dark:text-violet-400 hover:underline underline-offset-2"
            >
              stats.fm
            </a>
            .
          </p>
        </div>

        <div className="space-y-2">
          {/* Live Currently Playing Track (if active) */}
          {data.nowPlaying && (
            <a
              href={data.nowPlaying.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-md overflow-hidden bg-gray-200 dark:bg-zinc-800 shrink-0">
                  {data.nowPlaying.image ? (
                    <Image
                      src={data.nowPlaying.image}
                      alt={data.nowPlaying.name}
                      fill
                      unoptimized
                      sizes="44px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <FiMusic className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate underline underline-offset-2 decoration-emerald-400/70">
                    {data.nowPlaying.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 truncate mt-0.5">
                    {data.nowPlaying.artistName}
                    {data.nowPlaying.albumName
                      ? ` · ${data.nowPlaying.albumName}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Playing</span>
              </div>
            </a>
          )}

          {/* Recent Stream Rows */}
          {recentTracks.map((track, idx) => (
            <a
              key={`${track.id}-${track.playedAt ?? idx}`}
              href={track.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-gray-100/70 dark:bg-zinc-900/50 border border-gray-200/50 dark:border-zinc-800/70 hover:bg-gray-100 dark:hover:bg-zinc-800/60 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-11 h-11 rounded-md overflow-hidden bg-gray-200 dark:bg-zinc-800 shrink-0">
                  {track.image ? (
                    <Image
                      src={track.image}
                      alt={track.name}
                      fill
                      unoptimized
                      sizes="44px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <FiMusic className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-medium text-gray-900 dark:text-white truncate group-hover:underline underline-offset-2 ${
                      idx === 0 && !data.nowPlaying ? "underline" : ""
                    }`}
                  >
                    {track.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 truncate mt-0.5">
                    {track.artistName}
                    {track.albumName ? ` · ${track.albumName}` : ""}
                  </p>
                </div>
              </div>

              {track.playedAt && (
                <span className="text-xs text-gray-400 dark:text-zinc-500 whitespace-nowrap shrink-0 tabular-nums">
                  {formatPlayedAt(track.playedAt)}
                </span>
              )}
            </a>
          ))}
        </div>
      </section>

      {/* =================================================
          2. TOP TRACKS
      ================================================= */}
      {topTracks.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white tracking-tight">
              Top Tracks
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              The songs I&apos;ve played the most in the last four weeks, via{" "}
              <a
                href={data.topTracksUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-600 dark:text-violet-400 hover:underline underline-offset-2"
              >
                stats.fm
              </a>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {topTracks.map((track, idx) => (
              <a
                key={`${track.id}-${idx}`}
                href={track.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg bg-gray-100/70 dark:bg-zinc-900/50 border border-gray-200/50 dark:border-zinc-800/70 hover:bg-gray-100 dark:hover:bg-zinc-800/60 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 text-xs font-mono text-gray-400 dark:text-zinc-500 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="relative w-10 h-10 rounded-md overflow-hidden bg-gray-200 dark:bg-zinc-800 shrink-0">
                    {track.image ? (
                      <Image
                        src={track.image}
                        alt={track.name}
                        fill
                        unoptimized
                        sizes="40px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <FiMusic className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:underline underline-offset-2">
                      {track.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 truncate">
                      {track.artistName}
                    </p>
                  </div>
                </div>
                <FiArrowUpRight className="w-3.5 h-3.5 text-gray-400 dark:text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* =================================================
          3. TOP ARTISTS (Non-scrolling 1+4 Bento Mosaic)
      ================================================= */}
      {topArtists.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white tracking-tight">
              Top Artists
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              Who I&apos;ve played the most in the last four weeks, via{" "}
              <a
                href={data.topArtistsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-600 dark:text-violet-400 hover:underline underline-offset-2"
              >
                stats.fm
              </a>
              .
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-gray-200/70 dark:border-zinc-800/80 bg-gray-100 dark:bg-zinc-900">
            <div className="grid grid-cols-2 sm:grid-cols-4 sm:grid-rows-2 gap-0">
              {topArtists.map((artist, idx) => {
                const isHero = idx === 0;
                return (
                  <a
                    key={`${artist.id}-${idx}`}
                    href={artist.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative overflow-hidden bg-gray-100 dark:bg-zinc-900 block aspect-square ${
                      isHero ? "col-span-2 sm:row-span-2" : "col-span-1"
                    }`}
                  >
                    {artist.image ? (
                      <Image
                        src={artist.image}
                        alt={artist.name}
                        fill
                        unoptimized
                        sizes={
                          isHero
                            ? "(max-width: 640px) 100vw, 50vw"
                            : "(max-width: 640px) 50vw, 25vw"
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-500">
                        <FiMusic className="w-6 h-6" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <span
                        className={`text-white font-semibold truncate drop-shadow-sm translate-y-1 group-hover:translate-y-0 transition-transform duration-300 ${
                          isHero ? "text-lg sm:text-xl" : "text-xs sm:text-sm"
                        }`}
                      >
                        {artist.name}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          4. TOP ALBUMS (Non-scrolling 1+4 Bento Mosaic)
      ================================================= */}
      {topAlbums.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white tracking-tight">
              Top Albums
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-zinc-400">
              The albums I&apos;ve played the most in the last four weeks, via{" "}
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-600 dark:text-violet-400 hover:underline underline-offset-2"
              >
                stats.fm
              </a>
              .
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-gray-200/70 dark:border-zinc-800/80 bg-gray-100 dark:bg-zinc-900">
            <div className="grid grid-cols-2 sm:grid-cols-4 sm:grid-rows-2 gap-0">
              {topAlbums.map((album, idx) => {
                const isHero = idx === 0;
                return (
                  <a
                    key={`${album.id}-${idx}`}
                    href={album.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative overflow-hidden bg-gray-100 dark:bg-zinc-900 block aspect-square ${
                      isHero ? "col-span-2 sm:row-span-2" : "col-span-1"
                    }`}
                  >
                    {album.image ? (
                      <Image
                        src={album.image}
                        alt={album.name}
                        fill
                        unoptimized
                        sizes={
                          isHero
                            ? "(max-width: 640px) 100vw, 50vw"
                            : "(max-width: 640px) 50vw, 25vw"
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-zinc-800 text-gray-400 dark:text-zinc-500">
                        <FiMusic className="w-6 h-6" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <div className="min-w-0 w-full translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                        <p
                          className={`text-white font-semibold truncate drop-shadow-sm ${
                            isHero ? "text-lg sm:text-xl" : "text-xs sm:text-sm"
                          }`}
                        >
                          {album.name}
                        </p>
                        <p className="text-[11px] sm:text-xs text-white/80 truncate">
                          {album.artistName}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
