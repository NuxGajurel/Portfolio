"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

import { projects } from "@/data/projects";
import { HomeBlogSection } from "@/components/home-blog-section";
import { SongQuote } from "@/components/song-quote";

/* =========================================================
   PROFILE
========================================================= */

const Nux = {
  name: "Nux Gajurel",
  illustrationUrl: "/boyy.png",
};

/* =========================================================
   HOME
========================================================= */

export default function Home() {
  /* Featured projects on home page: Mahalaxmi, Web Nepal, and Saral-Sewa */
  const homeProjectSlugs = ["mahalaxmi-traders", "web-nepal", "saral-sewa"];
  const visibleProjects = homeProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is (typeof projects)[number] => Boolean(p));

  /* =======================================================
     PAGE
  ======================================================= */

  return (
    <div className="w-full pt-4 sm:pt-6 pb-12 sm:pb-16">
      <div className="w-full">

        {/* =================================================
            HERO
        ================================================= */}

        <section className="grid grid-cols-[minmax(0,1fr)_96px] sm:grid-cols-[minmax(0,1fr)_200px] md:grid-cols-[minmax(0,1fr)_220px] items-center gap-x-3 sm:gap-x-7 md:gap-x-9 mb-10 sm:mb-12">

          {/* HERO CONTENT */}
          <div className="min-w-0 self-center">

            <h1 className="font-handwriting text-[clamp(1.35rem,6vw,1.8rem)] md:text-[38px] font-normal mb-1.5 sm:mb-2.5 leading-[1.15] tracking-tight text-gray-900 dark:text-white">
              Nux Gajurel
            </h1>

            <p className="text-xs sm:text-sm font-medium text-gray-500 dark:text-gray-400">
              Developer &amp;{" "}
              <mark className="bg-[#fff19c] px-0.5 text-inherit dark:bg-yellow-300/30">
                Student
              </mark>
            </p>

            <p className="mt-2.5 sm:mt-3.5 text-[12px] sm:text-sm leading-[1.5] text-gray-600 dark:text-gray-300">
              I&apos;m Nux Gajurel, a full-stack developer with a passion for
              creating things on the internet. I love coding, videography,
              motion graphics, listening to music, and playing guitar.
            </p>

          </div>

          {/* AVATAR */}
          <div className="justify-self-end self-center">
            <div className="relative w-[96px] h-[120px] sm:w-[190px] sm:h-[220px] md:w-[210px] md:h-[240px]">
              <Image
                src={Nux.illustrationUrl}
                alt={`Chibi illustration of ${Nux.name}`}
                fill
                priority
                sizes="(max-width: 639px) 96px, (max-width: 767px) 190px, 210px"
                className="object-contain"
              />
            </div>

          </div>

        </section>

        {/* =================================================
            TRUSTED BY
        ================================================= */}

        <section className="hidden">

          <h2 className="text-2xl font-black text-gray-900 dark:text-white mb-1">
            Trusted by
          </h2>

          {/* LOGOS */}
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 mt-4">

            {[
              {
                src: "/avyanta.png",
                alt: "Avyanta Creative",
              },
              {
                src: "/logo-icon-light.png",
                alt: "Mindx Technology",
              },
              {
                src: "/maha.png",
                alt: "Mahalaxmi Traders",
              },
              {
                src: "/logo (2).jpg",
                alt: "Zakka Sendai",
              },
            ].map((logo) => (
              <div
                key={logo.alt}
                className="
                  flex
                  items-center
                  justify-center
                  h-8
                  sm:h-10
                "
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={90}
                  height={40}
                  className="
                    object-contain
                    max-h-8
                    sm:max-h-10
                    w-auto
                  "
                />
              </div>
            ))}

          </div>

          {/* DIVIDER */}
          <div
            className="
              mt-10
              border-t
              border-dashed
              border-gray-200
              dark:border-gray-700/60
            "
          />

        </section>

        {/* =================================================
            FEATURED PROJECTS
        ================================================= */}

        <section className="mt-6 sm:mt-7">

          {/* -----------------------------------------------
              HEADING
          ----------------------------------------------- */}

          <div className="mb-5 sm:mb-6">

            <h2 className="text-base sm:text-lg font-semibold leading-tight tracking-tight text-gray-900 dark:text-white">
              Featured Projects
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              A few things I&apos;ve built recently.
            </p>

          </div>

          {/* -----------------------------------------------
              PROJECT LIST
          ----------------------------------------------- */}

          <div className="divide-y divide-gray-200 dark:divide-gray-800">

            {visibleProjects.map((project) => {
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group grid grid-cols-[minmax(0,1fr)_96px] sm:grid-cols-[minmax(0,1fr)_128px] md:grid-cols-[minmax(0,1fr)_144px] items-center gap-3 sm:gap-5 py-3.5 sm:py-4 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="mb-1.5 text-xs font-medium tracking-wide text-gray-400 dark:text-gray-500">
                      Selected work <span aria-hidden="true">·</span> {project.date.replace(".", "")}
                    </p>
                    <h3 className="text-sm sm:text-base font-medium leading-tight text-gray-900 dark:text-white transition-colors group-hover:text-gray-600 dark:group-hover:text-gray-300">
                      {project.name}
                    </h3>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-gray-500 dark:text-gray-400 line-clamp-2">
                      {project.description}
                    </p>
                    <span className="mt-1.5 inline-flex max-w-full items-center gap-1 text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 transition-colors group-hover:text-gray-900 dark:group-hover:text-white">
                      <span className="truncate">
                        {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                      <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </div>

                  <div className="relative w-full aspect-[16/10] shrink-0 overflow-hidden">
                    <Image
                      src={project.preview}
                      alt={`${project.name} preview`}
                      fill
                      sizes="(max-width: 639px) 96px, (max-width: 767px) 128px, 144px"
                      className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </Link>
              );
            })}

          </div>

          {/* -----------------------------------------------
              VIEW ALL
          ----------------------------------------------- */}
          <div
            className="
              mt-10
              border-t
              border-dashed
              border-gray-200
              dark:border-gray-700/60
            "
          />

          <div className="mt-7 flex justify-end">

            <Link
              href="/projects"
              className="
                group
                inline-flex
                items-center
                gap-1.5
                text-sm
                text-gray-500
                dark:text-gray-400
                hover:text-gray-900
                dark:hover:text-white
                transition-colors
              "
            >

              <span
                className="
                  underline
                  underline-offset-4
                  decoration-gray-300
                  dark:decoration-gray-600
                  group-hover:decoration-gray-900
                  dark:group-hover:decoration-white
                "
              >
                View all
              </span>

              <span
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
              >
                →
              </span>

            </Link>

          </div>

        </section>

        {/* =================================================
            BLOG SECTION ("Notes from the keyboard")
        ================================================= */}

        <HomeBlogSection />

        {/* =================================================
            SONG & MEMORY NOTE
        ================================================= */}

        {/* <SongQuote /> */}


        {/* Draggable Pink Floyd CD Disc — can be carried and moved anywhere */}
        {/* <div className="flex justify-end mt-4 mb-2">
          <motion.div
            drag
            dragConstraints={false}
            dragElastic={0}
            dragMomentum={true}
            whileDrag={{ scale: 1.18, zIndex: 99999, cursor: "grabbing" }}
            whileHover={{ scale: 1.08, cursor: "grab" }}
            className="relative z-20 cursor-grab active:cursor-grabbing select-none shrink-0"
            title="Carry and move me anywhere!"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
              className="relative w-[65px] h-[65px] sm:w-[80px] sm:h-[80px] drop-shadow-[0_8px_20px_rgba(0,0,0,0.25)] hover:drop-shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition-shadow"
            >
              <Image
                src="/pink-floyd-cd.png"
                alt="Pink Floyd CD Disc (Draggable)"
                fill
                sizes="(max-width: 640px) 65px, 80px"
                className="object-contain pointer-events-none select-none"
                priority
              />
            </motion.div>
          </motion.div>
        </div> */}

      </div>
    </div>

  );
}