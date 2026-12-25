import Link from "next/link";

import { blogPosts } from "@/data/blogs";

export function HomeBlogSection() {
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section className="mt-14 sm:mt-16">
      <div className="mb-2">
        <h2 className="text-base font-medium text-gray-700 dark:text-gray-200 sm:text-lg">
          recent writing
        </h2>
      </div>

      <div className="divide-y divide-gray-200/70 dark:divide-zinc-800/80">
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className="group block py-5 sm:py-6"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="text-[15px] font-normal leading-7 text-gray-900 transition-colors group-hover:text-gray-600 dark:text-zinc-100 dark:group-hover:text-zinc-300">
                {post.title}
              </span>
              <span className="flex shrink-0 items-center gap-3 pt-0.5">
                <time
                  dateTime={post.isoDate}
                  className="text-sm tabular-nums text-gray-500 dark:text-zinc-400 sm:text-base"
                >
                  {new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    year: "numeric",
                    timeZone: "Asia/Kathmandu",
                  })
                    .format(new Date(post.isoDate))
                    .toLowerCase()}
                </time>
                <span
                  aria-hidden="true"
                  className="text-xl text-gray-500 transition-transform group-hover:translate-x-1 dark:text-zinc-400"
                >
                  →
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-2 flex justify-end">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-300 dark:hover:text-white"
        >
          See all <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
