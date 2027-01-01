import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/data/blogs";

export function BlogCard({ post, className = "" }: { post: BlogPost; className?: string }) {
  const [monthDay] = post.date.split(",");
  const [month, day] = monthDay.split(" ");

  return (
    <Link
      href={`/blogs/${post.slug}`}
      className={`block overflow-hidden rounded-md border border-gray-200 bg-white transition duration-300 hover:-translate-y-1.5 dark:border-zinc-800 dark:bg-[#161616] ${className}`}
    >
      <span className="relative block aspect-[1.6/1] border-b border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <Image
          src={post.coverImage ?? "/blogs/react-learning-guide.jpg"}
          alt=""
          fill
          sizes="(max-width: 639px) 92vw, 350px"
          className="object-contain"
        />
      </span>
      <span className="block p-5">
        <span className="flex items-center justify-between text-[13px] text-gray-600 dark:text-gray-400">
          <span className="rounded bg-gray-100 px-2 py-0.5 font-medium dark:bg-zinc-800 dark:text-gray-300">
            Blog
          </span>
          <time dateTime={post.isoDate}>
            {day} {month}
          </time>
        </span>
        <span className="mt-3 line-clamp-2 text-base font-semibold leading-[23px] text-gray-900 dark:text-white">
          {post.title}
        </span>
        <span className="mt-1.5 line-clamp-3 text-sm leading-[21px] text-gray-600 dark:text-gray-400">
          {post.excerpt}
        </span>
      </span>
    </Link>
  );
}
