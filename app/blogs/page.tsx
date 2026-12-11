import Link from "next/link";
import { blogPosts } from "@/data/blogs";

export default function BlogsPage() {
  return (
    <section className="font-sans min-h-[70vh] py-10 sm:py-14 antialiased">
      <div className="pb-4 border-b border-gray-200/80 dark:border-zinc-800">
        <h1 className="font-sans text-sm sm:text-[15px] font-semibold text-gray-900 dark:text-white tracking-normal">
          All Blogs
        </h1>
      </div>

      <div className="divide-y divide-gray-200/80 dark:divide-zinc-800 border-b border-gray-200/80 dark:border-zinc-800">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blogs/${post.slug}`}
            className="group flex items-baseline justify-between gap-4 py-4 sm:py-4.5"
          >
            <span className="text-[15px] sm:text-base font-normal text-gray-900 dark:text-zinc-100 group-hover:text-gray-500 dark:group-hover:text-zinc-400 transition-colors">
              {post.title}
            </span>

            <span className="text-sm text-gray-400 dark:text-zinc-500 tabular-nums shrink-0">
              {post.date}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
