"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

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
              turning ideas into creative digital experiences. I&apos;m drawn to
              minimalism, beautiful typography, thoughtful details, and creative
              web designs.
            </p>

          </div>

          {/* AVATAR */}
          <div className="order-1 justify-self-start self-center sm:order-2 sm:col-start-2 sm:row-start-1 sm:justify-self-end">
            <div className="relative h-36 w-36 overflow-hidden rounded-full sm:h-40 sm:w-40">
              <Image
                src="/1000001418[1].jpg"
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
            FEATURED COLLAGE
        ================================================= */}

        <section className="mt-5 sm:mt-7" aria-label="Highlights">
          <h2
            className="mx-auto mb-2 w-full max-w-[760px] text-base font-semibold tracking-tight text-gray-900 dark:text-white sm:text-lg"
          >
            A LITTLE ABOUT ME
          </h2>
          <p className="mx-auto mb-5 w-full max-w-[760px] text-xs leading-relaxed text-gray-600 dark:text-gray-300">
            A glimpse into my journey, the things I&apos;m learning, the ideas
            I&apos;m exploring, and everything that makes me who I am.
          </p>
          <div className="mx-auto grid w-full max-w-[760px] grid-cols-2 gap-2.5 md:grid-cols-3 md:grid-rows-2 md:gap-3">
            {/* Top-left intro card */}
            <Link
              href="/about"
              className="group col-start-1 row-start-1 flex h-[145px] flex-col justify-between rounded-[18px] border border-black/[0.07] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:h-[190px] md:p-5 dark:border-white/10 dark:bg-zinc-900"
            >
              <h3 className="text-lg font-semibold leading-[1.15] tracking-tight text-gray-950 md:text-[21px] dark:text-white">
                Full-stack developer<br />&amp; creative builder
              </h3>
              <div className="flex items-end justify-between">
                <span className="text-[10px] text-gray-500 md:text-xs dark:text-zinc-400">Current role</span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#baf260] text-lg font-black text-gray-950 md:h-12 md:w-12">
                  N
                </span>
              </div>
            </Link>

            {/* Top-center orange card */}
            <Link
              href="/blogs"
              className="group col-start-2 row-start-1 flex h-[145px] flex-col justify-between rounded-[18px] border border-[#D98268]/35 bg-[#D98268] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:h-[190px] md:p-5"
            >
              <p className="text-[12px] font-semibold leading-[1.32] text-[#3d1c0c] md:text-[15px]">
                A little space on the internet to document my journey, share what I think, write about what I experience, and explore the things that inspire me.
              </p>
              <span className="self-end text-xl leading-none text-[#47200e]" aria-hidden="true">
                ↗
              </span>
            </Link>

            {/* Tall photo card */}
            <div
              className="group relative col-start-1 row-start-2 h-[145px] overflow-hidden rounded-[18px] bg-zinc-900 shadow-[0_1px_3px_rgba(0,0,0,0.05)] md:col-start-3 md:row-span-2 md:row-start-1 md:h-full"
            >
              <Image
                src="/958205744_1485545396891485_8474167906619970662_n.jpg"
                alt="Child posing outdoors with arms outstretched"
                fill
                sizes="(max-width: 767px) 50vw, 250px"
                className="object-cover object-center"
              />
            </div>

            {/* Bottom-left green card */}
            <Link
              href="/projects"
              className="group relative col-start-2 row-start-2 h-[145px] overflow-hidden rounded-[18px] border border-[#91B77B]/20 bg-[#91B77B] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:col-start-1 md:h-[190px]"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#203519]/70">Selected work</p>
              <h3 className="mt-3 max-w-[160px] text-lg font-semibold leading-tight text-[#203519] md:text-[21px]">
                Building useful products
              </h3>
              <span className="absolute bottom-4 left-4 text-[10px] font-semibold underline underline-offset-2 text-[#203519] md:text-xs">
                View projects →
              </span>
            </Link>

            {/* Bottom-center yellow card */}
            <div
              className="relative col-span-2 row-start-3 flex min-h-[130px] items-center overflow-hidden rounded-[18px] border border-[#E8D29B]/30 bg-[#E8D29B] p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] md:col-span-1 md:col-start-2 md:row-start-2 md:min-h-0 md:h-[190px] md:p-5"
            >
              <div className="absolute inset-y-0 right-0 w-[38%] md:w-[30%]">
                <Image
                  src="/ahhhlala.jpg"
                  alt="Featured photo"
                  fill
                  sizes="(max-width: 767px) 40vw, 120px"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#E8D29B] via-[#E8D29B]/90 to-transparent" />
              <div className="relative z-10 max-w-[65%] md:max-w-[70%]">
                <h3 className="mb-2 text-sm font-semibold tracking-tight text-[#392b10] md:text-base">
                  Trusted by
                </h3>
                <div className="flex max-w-full flex-wrap items-center gap-1">
                  {[
                    { src: "/avyanta.png", alt: "Avyanta Tech" },
                    { src: "/maha.png", alt: "Mahalaxmi Traders" },
                    { src: "/logo-icon-light copy.png", alt: "Mindx Technology" },
                    { src: "/logo (2).jpg", alt: "Zakka Sendai" },
                  ].map((logo) => (
                    <div
                      key={logo.alt}
                      className="relative h-7 w-7 shrink-0 overflow-hidden md:h-5 md:w-5"
                    >
                      <Image
                        src={logo.src}
                        alt={logo.alt}
                        fill
                        sizes="28px"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-3 text-right text-[11px] text-gray-400 sm:text-xs dark:text-zinc-500">
          Design inspired from Pinterest ·{" "}
          <a
            href="https://www.pinterest.com/pin/81416705759914217/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 transition-colors hover:text-gray-700 dark:hover:text-zinc-300"
          >
            Daniel Stone
          </a>
        </p>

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