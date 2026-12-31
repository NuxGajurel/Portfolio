"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiX } from "react-icons/fi";
import type { BlogPost } from "@/data/blogs";
import { BlogEngagement } from "@/components/blog-engagement";

function renderInlineFormatting(text: string): React.ReactNode {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\)|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          target={linkMatch[2].startsWith("http") ? "_blank" : undefined}
          rel={linkMatch[2].startsWith("http") ? "noopener noreferrer" : undefined}
          className="text-blue-600 dark:text-blue-400 underline underline-offset-2 decoration-blue-300/70 dark:decoration-blue-500/50 hover:text-blue-700 dark:hover:text-blue-300"
        >
          {linkMatch[1]}
        </a>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-zinc-800/90 text-[13.5px] font-mono text-gray-800 dark:text-zinc-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function BlogArticleView({ post }: { post: BlogPost }) {
  const [zoomedImage, setZoomedImage] = useState<{
    src: string;
    alt: string;
    caption?: string;
  } | null>(null);

  useEffect(() => {
    if (!zoomedImage) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedImage(null);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [zoomedImage]);

  return (
    <article className="font-sans min-h-screen py-8 sm:py-12 antialiased">
      {/* Subtle Back Link */}
      <Link
        href="/blogs"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-200 transition-colors mb-8 group"
      >
        <FiArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
        <span>All Blogs</span>
      </Link>

      {/* Date & Read Time Header (matching screenshot style) */}
      <header className="mb-8">
        <p className="text-sm text-gray-400 dark:text-zinc-500">
          {post.date}
        </p>

        <h1 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900 dark:text-white mt-4 leading-snug">
          {post.title}
        </h1>
      </header>

      {/* Article Body */}
      <div className="space-y-5 text-[15px] sm:text-base leading-[1.78] text-gray-800 dark:text-zinc-200">
        {post.blocks.map((block, idx) => {
          if (block.type === "heading") {
            return (
              <h2
                key={idx}
                className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-gray-900 dark:text-white pt-5 pb-0.5"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === "paragraph") {
            return (
              <p
                key={idx}
                className={
                  block.strong
                    ? "font-semibold text-gray-900 dark:text-white leading-[1.75]"
                    : "text-gray-700 dark:text-zinc-300"
                }
              >
                {renderInlineFormatting(block.text)}
              </p>
            );
          }

          if (block.type === "list") {
            return (
              <ul
                key={idx}
                className="list-disc pl-5 space-y-1.5 text-gray-700 dark:text-zinc-300"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="pl-1">
                    {renderInlineFormatting(item)}
                  </li>
                ))}
              </ul>
            );
          }

          if (block.type === "code") {
            return (
              <pre
                key={idx}
                className="rounded-lg border border-gray-200/80 dark:border-zinc-800 bg-gray-50/90 dark:bg-zinc-900/70 px-4 py-3.5 text-[13px] sm:text-[13.5px] font-mono text-gray-800 dark:text-zinc-200 overflow-x-auto leading-relaxed"
              >
                <code>{block.code}</code>
              </pre>
            );
          }

          if (block.type === "image") {
            return (
              <figure key={idx} className="my-7">
                <button
                  type="button"
                  onClick={() =>
                    setZoomedImage({
                      src: block.src,
                      alt: block.alt,
                      caption: block.caption,
                    })
                  }
                  className="block w-full text-left rounded-xl overflow-hidden border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md transition-shadow cursor-zoom-in"
                >
                  <Image
                    src={block.src}
                    alt={block.alt}
                    width={1600}
                    height={900}
                    className="w-full h-auto object-contain"
                  />
                </button>
                {block.caption && (
                  <figcaption className="mt-2.5 text-center text-xs text-gray-400 dark:text-zinc-500">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          if (block.type === "gallery") {
            return (
              <figure key={idx} className="my-8 w-full">
                <div className="grid grid-cols-3 gap-2 sm:gap-4">
                  {block.images.map((image, imageIdx) => (
                    <button
                      type="button"
                      key={image.src}
                      onClick={() =>
                        setZoomedImage({
                          src: image.src,
                          alt: image.alt,
                          caption: image.caption,
                        })
                      }
                      className={`block w-full aspect-[4/5] overflow-hidden rounded-lg border border-gray-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md transition-shadow cursor-zoom-in ${
                        image.fit === "contain" ? "p-1.5 sm:p-2" : ""
                      }`}
                      aria-label={`Zoom image: ${image.alt}`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={600}
                        height={750}
                        sizes="(max-width: 639px) 30vw, 210px"
                        className={`h-full w-full ${
                          image.fit === "contain"
                            ? "object-contain"
                            : "object-cover"
                        }`}
                        priority={imageIdx === 0}
                      />
                    </button>
                  ))}
                </div>
                {block.caption && (
                  <figcaption className="mt-2.5 text-center text-xs text-gray-400 dark:text-zinc-500">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          return null;
        })}
      </div>

      <div className="mt-14 pt-6 border-t border-gray-200/80 dark:border-zinc-800 flex justify-end text-sm text-gray-500 dark:text-zinc-400">
        <span className="text-xs text-gray-400 dark:text-zinc-500">
          {post.readTime}
        </span>
      </div>

      <BlogEngagement slug={post.slug} />

      {/* Click-to-zoom Image Modal */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setZoomedImage(null)}
            aria-label="Close diagram"
            className="absolute top-5 right-5 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <FiX className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center cursor-default"
          >
            <Image
              src={zoomedImage.src}
              alt={zoomedImage.alt}
              width={1800}
              height={1020}
              className="max-h-[82vh] w-auto h-auto max-w-full rounded-xl object-contain shadow-2xl"
              priority
            />
            {zoomedImage.caption && (
              <p className="mt-3 text-center text-xs sm:text-sm text-gray-300">
                {zoomedImage.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
