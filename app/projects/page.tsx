"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiSearch, FiX } from "react-icons/fi";
import { projects } from "@/data/projects";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "A–Z" },
  { value: "za", label: "Z–A" },
];

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parseDate(dateStr: string): number {
  const parts = dateStr.replace(".", "").trim().split(/\s+/);
  if (parts.length === 2) {
    const month = MONTHS[parts[0].slice(0, 3).toLowerCase()];
    const year = Number.parseInt(parts[1], 10);
    if (month !== undefined && !Number.isNaN(year)) {
      return new Date(year, month, 1).getTime();
    }
  }
  return new Date(dateStr).getTime() || 0;
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const filtered = projects
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "featured") return 0;
      if (sort === "newest") return parseDate(b.date) - parseDate(a.date);
      if (sort === "oldest") return parseDate(a.date) - parseDate(b.date);
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <section className="min-h-screen py-8 sm:py-12 antialiased">
      {/* Header */}
      <header className="mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-gray-900 dark:text-white tracking-tight leading-tight">
            Projects
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400 sm:text-base max-w-lg">
            Selected client work, web applications, and open-source tools I&apos;ve built.
          </p>
        </div>

        <span className="w-fit shrink-0 border-b border-gray-200 pb-2 text-xs font-medium text-gray-500 dark:border-zinc-800 dark:text-zinc-400">
          Selected Work
        </span>
      </header>

      {/* Search + Sort + Count */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-6 items-stretch sm:items-center pb-5 border-b border-dashed border-gray-200 dark:border-zinc-800">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-zinc-500 w-4 h-4 pointer-events-none" />
          <input
            type="text"
            placeholder="Search projects..."
            aria-label="Search projects"
            className="w-full pl-9 pr-8 py-2 text-sm border border-gray-200/90 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 text-gray-900 dark:text-white rounded-lg outline-none focus:border-gray-900 dark:focus:border-zinc-400 transition-colors placeholder:text-gray-400 dark:placeholder:text-zinc-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 p-0.5 transition-colors cursor-pointer"
            >
              <FiX className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <select
            aria-label="Sort projects"
            className="px-3 py-2 text-sm border border-gray-200/90 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 text-gray-700 dark:text-zinc-200 rounded-lg outline-none focus:border-gray-900 dark:focus:border-zinc-400 transition-colors cursor-pointer"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <span className="text-xs font-mono text-gray-400 dark:text-zinc-500 tabular-nums whitespace-nowrap">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>
        </div>
      </div>

      {/* Selected Projects */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {filtered.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group block border-b border-gray-200/80 py-5 dark:border-zinc-800 sm:py-6"
            >
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-gray-100 dark:bg-zinc-800">
                <Image
                  src={project.preview}
                  alt={`${project.name} preview`}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div>
                <h2 className="text-base font-medium leading-tight text-gray-900 transition-colors group-hover:text-gray-600 dark:text-white dark:group-hover:text-zinc-300">
                  {project.name}
                </h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-14 text-center">
          <p className="text-sm text-gray-500 dark:text-zinc-400">
            No projects match &ldquo;{search}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearch("")}
            className="mt-3 text-xs font-medium text-gray-900 dark:text-white underline underline-offset-4 cursor-pointer"
          >
            Reset search
          </button>
        </div>
      )}
    </section>
  );
}
