import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogs";
import BlogArticleView from "@/components/blog-article-view";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Post Not Found | Nux Gajurel",
    };
  }

  return {
    title: `${post.title} | Nux Gajurel`,
    description: post.excerpt,
    alternates: {
      canonical: `https://nuxgajurel.com/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.isoDate,
      url: `https://nuxgajurel.com/blogs/${post.slug}`,
      images: [
        {
          url: post.coverImage ?? "/blogs/react-learning-guide.jpg",
          width: 1600,
          height: 1000,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogArticleView post={post} />;
}
