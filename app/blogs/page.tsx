import { BlogsListing } from "@/components/blogs-listing";
import { blogPosts } from "@/data/blogs";

export default function BlogsPage() {
  return (
    <section className="min-h-[70vh] py-10 sm:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-white">
        Blogs
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-7 text-gray-600 dark:text-gray-300">
        Welcome to my blog. Here I share ideas, lessons and personal stories
        from my journey in web development. Search by title to find a post.
      </p>
      <BlogsListing posts={blogPosts} />
    </section>
  );
}
