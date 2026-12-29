"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowUpRight, FiMaximize2, FiX } from "react-icons/fi";
import { ScreenshotStrip } from "@/components/screenshot-strip";
import { projects } from "@/data/projects";

function formatHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function ProjectDetailPage() {
  const params = useParams();
  const rawSlug = params?.slug;
  const slug = typeof rawSlug === "string" ? rawSlug : Array.isArray(rawSlug) ? rawSlug[0] : "";

  const project = projects.find((p) => p.slug === slug);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  if (!project) {
    return (
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center py-20 antialiased">
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white mb-3">
          Project Not Found
        </h1>
        <p className="text-base sm:text-lg text-gray-500 dark:text-zinc-400 mb-6">
          The project you are looking for does not exist.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-white dark:text-gray-900 font-medium text-sm hover:opacity-90 transition-opacity"
        >
          <FiArrowLeft className="w-4 h-4" />
          Back to projects
        </Link>
      </section>
    );
  }

  return (
    <section className="min-h-screen py-8 sm:py-12 antialiased">
      {/* Back Link */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-zinc-400 dark:hover:text-white transition-colors mb-8 group"
      >
        <FiArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to projects
      </Link>

      {/* Project Header */}
      <header className="mb-8">
        <p className="text-xs font-mono text-gray-400 dark:text-zinc-500 mb-2">
          {project.date.replace(".", "")}
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white mb-4">
          {project.name}
        </h1>

        <p className="text-[15px] sm:text-base text-gray-600 dark:text-zinc-300 leading-relaxed max-w-2xl mb-6">
          {project.fullDescription || project.description}
        </p>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-900 dark:text-white underline underline-offset-4 decoration-gray-300 dark:decoration-zinc-600 hover:decoration-gray-900 dark:hover:decoration-white transition-colors"
          >
            <span>{formatHost(project.url)}</span>
            <FiArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </a>
        )}
      </header>

      {/* Subtle Divider */}
      <hr className="border-dashed border-gray-200 dark:border-zinc-800 my-8" />

      {/* Preview Frame */}
      <div className="rounded-xl border border-gray-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 shadow-sm overflow-hidden">
        {/* Window Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 dark:border-zinc-800/80 bg-gray-50/80 dark:bg-zinc-900/80">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-zinc-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-gray-300 dark:bg-zinc-700" />
          </div>

          <div className="max-w-xs sm:max-w-md w-full mx-4 px-3 py-1 text-xs font-mono text-gray-400 dark:text-zinc-500 bg-white dark:bg-zinc-800/60 rounded border border-gray-200/60 dark:border-zinc-700/60 truncate text-center select-none">
            {project.url ? formatHost(project.url) : project.name.toLowerCase()}
          </div>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Expand project preview"
            title="View full screen"
            className="text-gray-400 hover:text-gray-700 dark:hover:text-zinc-200 transition-colors p-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <FiMaximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Interactive Image Container */}
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          aria-label={`Expand ${project.name} preview`}
          className="relative block w-full text-left cursor-pointer group bg-gray-50 dark:bg-zinc-950 overflow-hidden"
        >
          <div className="relative w-full aspect-[16/10] sm:aspect-[16/9]">
            <Image
              src={project.preview}
              alt={`${project.name} preview`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 704px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </div>

          <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
            <span className="px-4 py-2 rounded-full bg-black/75 text-white text-xs sm:text-sm font-medium flex items-center gap-2 shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <FiMaximize2 className="w-3.5 h-3.5" />
              <span>Expand preview</span>
            </span>
          </div>
        </button>
      </div>

      {project.screenshots && (
        <div className="mt-4">
          <ScreenshotStrip
            name={project.name}
            backgroundColor={project.color ?? "#262626"}
            screenshots={project.screenshots}
          />
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10 cursor-zoom-out"
          >
            <motion.button
              type="button"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close full screen preview"
              title="Close (Esc)"
              className="absolute top-5 right-5 sm:top-7 sm:right-7 z-[60] p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/20 shadow-lg cursor-pointer"
            >
              <FiX className="w-6 h-6" />
            </motion.button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-xl overflow-hidden shadow-2xl bg-zinc-900 border border-white/10 cursor-default"
            >
              <div className="relative w-full h-[70vh] sm:h-[80vh]">
                <Image
                  src={project.preview}
                  alt={`${project.name} full view`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
