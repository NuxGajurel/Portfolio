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

        <section className="home-hero grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_160px] items-center gap-y-5 sm:gap-x-7 mb-10 sm:mb-12 py-4 sm:py-6">

          {/* HERO CONTENT */}
          <div className="order-2 min-w-0 self-center text-left sm:order-1 sm:col-start-1 sm:row-start-1">

            <h1
              className="mb-2 text-[clamp(2rem,7vw,2.8rem)] font-normal leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:mb-3"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              Hi, I&apos;m Nux Gajurel
            </h1>

            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Web developer &amp; Student
            </p>

            <p className="mt-3.5 text-sm leading-[1.65] text-gray-600 dark:text-gray-300 sm:text-base">
              I&apos;m a passionate full-stack developer from Biratchowk, Nepal
              turning ideas into creative digital experiences. I love building
              cool projects, exploring new technologies, solving real-world
              problems, and pushing myself to learn something new every day.
            </p>

          </div>

          {/* AVATAR */}
          <div className="order-1 justify-self-start self-center sm:order-2 sm:col-start-2 sm:row-start-1 sm:justify-self-end">
            <div className="relative h-36 w-36 overflow-hidden rounded-full sm:h-40 sm:w-40">
              <Image
                src="/Nuxgajurel.jpg"
                alt={`Portrait of ${Nux.name}`}
                fill
                priority
                sizes="(max-width: 639px) 144px, 160px"
                className="object-cover"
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