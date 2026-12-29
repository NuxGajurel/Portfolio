import { BlogCard } from "@/components/blog-card";
import { blogPosts } from "@/data/blogs";

export default function BlogsPage() {
  return (
    <section className="min-h-[70vh] py-10 sm:py-14">
      <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">Blog</h1>
      <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-300">
        Notes on what I&apos;m learning and building.
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {blogPosts.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} className="h-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
