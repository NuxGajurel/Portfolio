"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";

import { HomeBlogSection } from "@/components/home-blog-section";
import { projects } from "@/data/projects";

const webNepalProject = projects.find((project) => project.slug === "web-nepal");

if (!webNepalProject) {
  throw new Error("The Web Nepal project is missing from the project data.");
}

const featuredProjects = [
  {
    slug: "zakka-sendai",
    year: "2026",
    name: "Zakka Sendai",
    description:
      "A Japan-based shop in Sendai bringing authentic Nepali and South Asian groceries to the local community.",
    backgroundColor: "#14532d",
    screenshots: [
      "/Screenshot 2026-12-25 180724.png",
      "/Screenshot 2026-12-25 180536.png",
      "/Screenshot 2026-12-25 180610.png",
      "/Screenshot 2026-12-25 180652.png",
    ],
  },
  {
    slug: webNepalProject.slug,
    year: webNepalProject.date.slice(-4),
    name: webNepalProject.name,
    description: webNepalProject.description,
    backgroundColor: "#263449",
    screenshots: [
      webNepalProject.preview,
      "/Screenshot 2026-12-25 183225.png",
      "/image.png",
      "/Screenshot 2026-12-25 183136.png",
    ],
  },
];

export default function Home() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
    backgroundColor: string | null;
  } | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="pb-12 pt-5 sm:pb-16 sm:pt-8">
      <section aria-labelledby="intro-heading" className="pt-8 sm:pt-12">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() =>
              setLightboxImage({
                src: "/1000001418[1].jpg",
                alt: "Nux Gajurel",
                backgroundColor: null,
              })
            }
            aria-label="View photo full screen"
            className="relative h-20 w-20 shrink-0 cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 sm:h-[84px] sm:w-[84px]"
          >
            <Image
              src="/1000001418[1].jpg"
              alt="Nux Gajurel"
              fill
              priority
              sizes="84px"
              className="object-cover"
            />
          </button>
          <div>
            <h1
              id="intro-heading"
              className="text-[1.4rem] font-medium leading-tight tracking-tight text-gray-950 dark:text-white sm:text-2xl"
            >
              Nux Gajurel
            </h1>
            <p className="mt-1 text-base text-gray-600 dark:text-gray-300 sm:text-lg">
              full-stack developer
            </p>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400 sm:text-base">
              Nepal
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-3 text-[15px] leading-7 text-gray-600 dark:text-gray-300 sm:mt-9">
          <p>Hello, नमस्कार</p>
          <p>
            i&apos;m a curious builder who learns by making things,
            breaking them, and figuring out how to put them back together.
          </p>
          <p>
            i love minimalist design, expressive typography, thoughtful
            details, and creative ideas. i believe great digital experiences
            come from the balance of simplicity, creativity, and purpose.
          </p>
        </div>

        <p className="mt-6 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
          open to freelance work
        </p>
      </section>

      <section aria-labelledby="recent-work-heading" className="mt-14 sm:mt-16">
        <div className="mb-5">
          <h2
            id="recent-work-heading"
            className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white"
          >
            Featured work
          </h2>
        </div>
        <div className="space-y-10 sm:space-y-12">
          {featuredProjects.map((project) => (
            <article key={project.slug}>
              <div className="mb-5">
                <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
                  {project.year}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {project.name}
                  </span>
                </p>
                <p className="mt-2 text-[15px] leading-6 text-gray-700 dark:text-gray-300">
                  {project.description}
                </p>
              </div>
              <div
                role="region"
                aria-label={`${project.name} screenshots`}
                tabIndex={0}
                style={{ scrollbarWidth: "none" }}
                className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth touch-pan-x [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500"
              >
                {project.screenshots.map((screenshot, index) => (
                  <button
                    key={`${project.slug}-${index}`}
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: screenshot,
                        alt: `${project.name} screenshot ${index + 1}`,
                        backgroundColor: project.backgroundColor,
                      })
                    }
                    aria-label={`View ${project.name} screenshot ${index + 1} full screen`}
                    style={{ backgroundColor: project.backgroundColor }}
                    className={`group relative block shrink-0 snap-start cursor-zoom-in overflow-hidden rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 ${
                      project.screenshots.length === 1
                        ? "aspect-[1.8/1] w-full"
                        : "aspect-[1.6/1] w-[82%] sm:w-[44%] lg:w-[38%]"
                    }`}
                  >
                    <Image
                      src={screenshot}
                      alt={`${project.name} screenshot ${index + 1}`}
                      fill
                      sizes={
                        project.screenshots.length === 1
                          ? "(max-width: 639px) 90vw, 700px"
                          : "(max-width: 639px) 82vw, 300px"
                      }
                      className="object-contain p-3 sm:p-4"
                    />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex justify-end">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
          >
            See all <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <HomeBlogSection />

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Image preview: ${lightboxImage.alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
            onClick={() => setLightboxImage(null)}
          >
            <motion.button
              type="button"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo"
              className="absolute right-6 top-6 z-[60] cursor-pointer rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <IoCloseOutline size={32} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              style={
                lightboxImage.backgroundColor
                  ? { backgroundColor: lightboxImage.backgroundColor }
                  : undefined
              }
              className={`relative flex h-[min(75vh,600px)] w-[min(90vw,800px)] items-center justify-center ${
                lightboxImage.backgroundColor
                  ? "overflow-hidden rounded-lg p-3 shadow-2xl sm:p-5"
                  : ""
              }`}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.alt}
                fill
                sizes="90vw"
                className={`object-contain ${
                  lightboxImage.backgroundColor ? "p-4 sm:p-6" : ""
                }`}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
