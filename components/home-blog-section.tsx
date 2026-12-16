"use client";

import Link from "next/link";

import { blogPosts } from "@/data/blogs";

interface BlogPostPreview {
  date: string;
  isoDate: string;
  title: string;
  href: string;
}

const BLOG_NOTES: BlogPostPreview[] = [
  ...blogPosts.slice(0, 2).map((post) => ({
    date: post.date,
    isoDate: post.isoDate,
    title: post.title,
    href: `/blogs/${post.slug}`,
  })),
];

export function HomeBlogSection() {
  return (
    <section className="mt-10 border-t border-gray-200 pt-6 dark:border-zinc-800 sm:mt-12 sm:pt-8">
      <div className="flex items-center justify-between gap-4 border-b border-gray-200/80 pb-4 dark:border-zinc-800">
        <h2 className="text-base font-semibold tracking-tight text-gray-900 dark:text-white sm:text-lg">
          Recent Notes
        </h2>
      </div>

      <div className="divide-y divide-gray-200/80 dark:divide-zinc-800">
        {BLOG_NOTES.map((note) => (
          <Link
            key={note.title}
            href={note.href}
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 py-4 sm:py-5"
          >
            <span className="truncate text-xs font-normal text-gray-900 transition-colors group-hover:text-gray-500 dark:text-zinc-100 dark:group-hover:text-zinc-400 sm:text-sm md:text-base">
              {note.title}
            </span>
            <time dateTime={note.isoDate} className="shrink-0 text-xs tabular-nums text-gray-400 dark:text-zinc-500 sm:text-sm">
              {note.date}
            </time>
          </Link>
        ))}
      </div>

      <div className="flex justify-end border-t border-gray-200/80 pt-3.5 dark:border-zinc-800">
        <Link
          href="/blogs"
          className="group inline-flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <span className="underline underline-offset-4 decoration-gray-300 group-hover:decoration-gray-900 dark:decoration-zinc-600 dark:group-hover:decoration-white">
            View all
          </span>
          <span
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
