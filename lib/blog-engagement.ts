import { blogPosts } from "@/data/blogs";

export function isPublishedBlogSlug(slug: string): boolean {
  return blogPosts.some((post) => post.slug === slug);
}
