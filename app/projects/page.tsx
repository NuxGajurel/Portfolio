"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiSearch, FiX } from "react-icons/fi";
import { projects } from "@/data/projects";
import AllProjectsTable from "@/components/all-projects-table";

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

function formatHost(url: string): string {
  if (!url) return "View details";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function ProjectsPage() {
  const [viewMode, setViewMode] = useState<"table" | "featured">("featured");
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
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-gray-900 dark:text-white tracking-tight leading-none">
            Projects
          </h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-2.5 max-w-md leading-relaxed">
            Selected client work, web applications, and open-source tools I&apos;ve built.
          </p>
        </div>

        {/* Underline View Switcher */}
        <div
          className="flex items-center gap-5 border-b border-gray-200 dark:border-zinc-800 w-fit shrink-0"
          role="group"
          aria-label="Project view mode"
        >
          <button
            type="button"
            aria-pressed={viewMode === "featured"}
            onClick={() => setViewMode("featured")}
            className={`pb-2 text-sm transition-colors relative cursor-pointer ${
              viewMode === "featured"
                ? "text-gray-900 dark:text-white font-medium"
                : "text-gray-400 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300"
            }`}
          >
            Selected Work
            {viewMode === "featured" && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-gray-900 dark:bg-white rounded-full" />
            )}
          </button>
          <button
            type="button"
            aria-pressed={viewMode === "table"}
            onClick={() => setViewMode("table")}
            className={`pb-2 text-sm transition-colors relative cursor-pointer ${
              viewMode === "table"
                ? "text-gray-900 dark:text-white font-medium"
                : "text-gray-400 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300"
            }`}
          >
            All Repositories
            {viewMode === "table" && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 bg-gray-900 dark:bg-white rounded-full" />
            )}
          </button>
        </div>
      </header>

      {/* Mode 1: Repositories Table */}
      {viewMode === "table" && <AllProjectsTable />}

      {/* Mode 2: Selected Work */}
      {viewMode === "featured" && (
        <>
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

          {/* Editorial Project List */}
          {filtered.length > 0 ? (
            <div className="divide-y divide-dashed divide-gray-200/90 dark:divide-zinc-800/80">
              {filtered.map((project, index) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 py-6 first:pt-1"
                >
                  {/* Left: Editorial Copy */}
                  <div className="flex-1 min-w-0">
                    {/* Index + Date */}
                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400 dark:text-zinc-500 mb-1.5">
                      <span className="tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{project.date.replace(".", "")}</span>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-2xl sm:text-[26px] font-normal leading-tight text-gray-900 dark:text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      {project.name}
                    </h2>

                    {/* Description */}
                    <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed max-w-xl line-clamp-2">
                      {project.description}
                    </p>

                    {/* Domain + Subtle Link Cue */}
                    <div className="mt-3.5 flex items-center gap-2 text-xs sm:text-sm text-gray-500 dark:text-zinc-400 group-hover:text-gray-900 dark:group-hover:text-zinc-200 transition-colors">
                      <span className="truncate">{formatHost(project.url)}</span>
                      <FiArrowUpRight className="w-3.5 h-3.5 shrink-0 text-gray-400 dark:text-zinc-500 group-hover:text-gray-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                    </div>
                  </div>

                  {/* Right: Preview Thumbnail */}
                  <div className="w-full sm:w-44 md:w-48 shrink-0 aspect-[16/10] relative rounded-lg overflow-hidden border border-gray-200/80 dark:border-zinc-800 bg-gray-100 dark:bg-zinc-900 shadow-sm group-hover:shadow-md dark:group-hover:border-zinc-700 transition-all duration-300">
                    <Image
                      src={project.preview}
                      alt={`${project.name} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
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
        </>
      )}
    </section>
  );
}
