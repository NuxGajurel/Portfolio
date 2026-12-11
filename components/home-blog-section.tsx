"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { blogPosts } from "@/data/blogs";

interface BlogPostPreview {
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
}

const BLOG_NOTES: BlogPostPreview[] = [
  ...blogPosts.slice(0, 2).map((post) => ({
    date: post.date,
    readTime: post.readTime,
    title: post.title,
    excerpt: post.excerpt,
    href: `/blogs/${post.slug}`,
  })),
];

export function HomeBlogSection() {
  return (
    <section className="mt-10 sm:mt-12 pt-9 sm:pt-10 border-t border-dashed border-gray-200 dark:border-zinc-800">
      <div className="md:hidden">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-200/80 dark:border-zinc-800">
          <h2 className="font-sans text-sm font-semibold text-gray-900 dark:text-white">
            Blogs
          </h2>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1 text-sm text-gray-400 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300 transition-colors"
          >
            See all <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="divide-y divide-gray-200/80 dark:divide-zinc-800">
          {BLOG_NOTES.map((note) => (
            <Link
              key={note.title}
              href={note.href}
              className="group flex items-baseline justify-between gap-4 py-4"
            >
              <span className="text-[15px] font-normal text-gray-900 dark:text-zinc-100 group-hover:text-gray-500 dark:group-hover:text-zinc-400 transition-colors">
                {note.title}
              </span>
              <span className="text-sm text-gray-400 dark:text-zinc-500 tabular-nums shrink-0">
                {note.date}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="hidden md:block">
        <div className="flex flex-col md:grid md:grid-cols-12 md:gap-x-10 items-stretch md:items-start">
          {/* Header: stays at top on mobile, top-left on desktop */}
          <div className="order-1 md:col-span-5 md:col-start-1 md:row-start-1">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-gray-400 dark:text-zinc-500 mb-1.5 sm:mb-2">
              Blog
            </p>

            <h2 className="font-serif text-3xl sm:text-[34px] font-normal leading-[1.06] text-gray-900 dark:text-white tracking-tight">
              Notes from{" "}
              <br className="hidden md:inline" />
              the keyboard
            </h2>

            <p className="mt-2 sm:mt-2.5 text-sm text-gray-500 dark:text-zinc-400 leading-relaxed md:max-w-[260px]">
              Short thoughts on building, breaking, and learning in public.
            </p>
          </div>

          {/* Notes List: directly below header on mobile, right column on desktop */}
          <div className="order-2 mt-6 md:mt-0 md:col-span-7 md:col-start-6 md:row-start-1 md:row-span-2">
            <div className="border-t border-gray-200/80 dark:border-zinc-800 divide-y divide-gray-200/80 dark:divide-zinc-800">
              {BLOG_NOTES.map((note) => (
                <Link
                  key={note.title}
                  href={note.href}
                  className="group block py-4 sm:py-5 first:pt-4"
                >
                  <div className="flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.12em] text-gray-400 dark:text-zinc-500">
                    <span>{note.date}</span>
                    <span>{note.readTime}</span>
                  </div>

                  <h3 className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl font-normal leading-snug text-gray-900 dark:text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    {note.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-gray-500 dark:text-zinc-400 leading-relaxed">
                    {note.excerpt}
                  </p>
                </Link>
              ))}
            </div>

            <div className="pt-3.5 flex justify-end border-t border-gray-200/80 dark:border-zinc-800">
              <Link
                href="/blogs"
                className="group inline-flex items-center gap-1.5 text-sm text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <span className="underline underline-offset-4 decoration-gray-300 dark:decoration-zinc-600 group-hover:decoration-gray-900 dark:group-hover:decoration-white">
                  Read notes
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Taped Polaroid Card: centered cleanly below notes on mobile, bottom-left on desktop */}
          <div className="order-3 mt-7 md:mt-6 flex justify-center md:justify-start md:col-span-5 md:col-start-1 md:row-start-2">
            <motion.div
              whileHover={{ scale: 1.02, rotate: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className="relative w-[184px] sm:w-[216px] bg-[#fcfcfc] p-2 sm:p-2.5 pb-3 sm:pb-3.5 rounded-[2px] shadow-[0_12px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)] border border-gray-200/80 select-none -rotate-2"
            >
              {/* Yellow sticky tape strip */}
              <div
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-14 h-4.5 sm:h-5 bg-[#fde68a]/90 shadow-xs pointer-events-none z-10 -rotate-1"
                style={{
                  clipPath:
                    "polygon(2% 8%, 97% 0%, 100% 88%, 94% 100%, 4% 96%, 0% 84%)",
                }}
              />

              {/* Photo inside polaroid */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100 rounded-[1px]">
                <Image
                  src="/hamro.JPG"
                  alt="Late night coding setup"
                  fill
                  sizes="(max-width: 640px) 184px, 216px"
                  className="object-cover object-center"
                />
              </div>

              {/* Caption */}
              <p className="mt-2 sm:mt-2.5 text-center font-serif italic text-xs sm:text-sm text-zinc-700 tracking-wide">
                built at 2am
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
