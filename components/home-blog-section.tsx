import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { blogPosts } from "@/data/blogs";

const cardColors = ["bg-[#fbd7e0]", "bg-[#8bb4a7]", "bg-[#f5c98d]"];

export function HomeBlogSection() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section aria-labelledby="blog-heading" className="mt-16 sm:mt-20">
      <SectionHeading
        id="blog-heading"
        title="Latest from the blog"
        href="/blogs"
        linkLabel="All posts"
        linkClassName="text-gray-950 dark:text-white"
      />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-8 lg:grid-cols-3">
        {posts.map((post, index) => (
          <li key={post.slug} className={index > 1 ? "hidden sm:block" : undefined}>
            <Link
              href={`/blogs/${post.slug}`}
              className="group block"
            >
              <span className="relative block pt-24">
                <span
                  className={`flex min-h-56 flex-col justify-end rounded-[1.5rem] p-5 pt-20 text-gray-950 transition-transform duration-300 group-hover:-translate-y-1 ${cardColors[index % cardColors.length]}`}
                >
                  <span className="line-clamp-2 text-lg font-semibold leading-6">
                    {post.title}
                  </span>
                  <span className="mt-2 line-clamp-2 text-sm leading-5 text-gray-800/80">
                    {post.excerpt}
                  </span>
                </span>
                <span className="absolute inset-x-3 top-0 z-10 h-40 transition-transform duration-300 group-hover:-translate-y-1">
                  <Image
                    src={post.coverImage ?? "/blogs/react-learning-guide.jpg"}
                    alt=""
                    fill
                    sizes="(max-width: 639px) 90vw, (max-width: 1023px) 42vw, 28vw"
                    className="object-contain drop-shadow-md"
                  />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
