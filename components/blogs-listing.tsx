"use client";

import { useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";

import { BlogCard } from "@/components/blog-card";
import type { BlogPost } from "@/data/blogs";

type SortOrder = "newest" | "oldest";

export function BlogsListing({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOrder>("newest");

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts
      .filter(
        (post) =>
          !normalizedQuery ||
          post.title.toLowerCase().includes(normalizedQuery) ||
          post.excerpt.toLowerCase().includes(normalizedQuery),
      )
      .sort((a, b) => {
        const dateDifference =
          new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime();
        return sortOrder === "newest" ? -dateDifference : dateDifference;
      });
  }, [posts, query, sortOrder]);

  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <label className="relative block flex-1">
          <FiSearch
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search blogs..."
            aria-label="Search blogs"
            className="w-full rounded-md border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-600"
          />
        </label>
        <label className="sr-only" htmlFor="blog-sort">
          Sort blog posts
        </label>
        <select
          id="blog-sort"
          value={sortOrder}
          onChange={(event) =>
            setSortOrder(event.target.value === "oldest" ? "oldest" : "newest")
          }
          className="rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-gray-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-gray-200 dark:focus:border-zinc-600"
        >
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>

      <p className="mt-3 text-sm text-gray-500 dark:text-gray-400" aria-live="polite">
        {filteredPosts.length} {filteredPosts.length === 1 ? "blog" : "blogs"} found
      </p>

      {filteredPosts.length > 0 ? (
        <ul className="mt-7 grid gap-6 sm:grid-cols-2">
          {filteredPosts.map((post) => (
            <li key={post.slug}>
              <BlogCard post={post} className="h-full" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 rounded-md border border-gray-200 bg-white px-5 py-10 text-center text-sm text-gray-500 dark:border-zinc-800 dark:bg-[#161616] dark:text-gray-400">
          No blogs match your search.
        </p>
      )}
    </>
  );
}
