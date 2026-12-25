"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";
import { SiDailydotdev } from "react-icons/si";

const Page = () => {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsPhotoOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const links = [
    {
      name: "GitHub",
      path: "https://github.com/NuxGajurel",
      icon: <FaGithub />,
    },
    {
      name: "Instagram",
      path: "https://www.instagram.com/nuxgajurel/",
      icon: <FaInstagram />,
    },
    {
      name: "LinkedIn",
      path: "https://www.linkedin.com/in/nux-gajurel-355962348/",
      icon: <FaLinkedin />,
    },
    {
      name: "Daily.dev",
      path: "https://app.daily.dev/nuxgajurel",
      icon: <SiDailydotdev />,
    },
    {
      name: "Email",
      path: "mailto:nuxgajurel46@gmail.com",
      icon: <FaEnvelope />,
    },
  ];

  const work = [
    {
      name: "Avyanta Tech",
      role: "Full Stack Developer",
      period: "Apr 2026 – Present",
      description:
        "Building web applications and digital solutions as part of the Avyanta Tech team.",
      href: "https://avyantatech.com/np",
      logo: "/avyanta.png",
    },
    {
      name: "Freelancer",
      role: "Freelance Web Developer",
      period: "Jan 2026 – Present",
      description: "Creating websites and digital solutions for client needs.",
      href: "/projects",
      logo: "/work.webp",
    },
  ];

  return (
    <main className="py-6 sm:py-8 antialiased">
      <section>
        <button
          type="button"
          onClick={() => setIsPhotoOpen(true)}
          aria-label="View photo full screen"
          className="relative block aspect-[2.4/1] w-full max-w-[640px] cursor-zoom-in overflow-hidden rounded-md bg-gray-100 dark:bg-zinc-900"
        >
          <Image
            src="/957978874_2988265384869450_4914520592785525995_n.jpg"
            alt="Nux Gajurel looking over the city"
            fill
            priority
            sizes="(max-width: 639px) 100vw, 640px"
            className="object-cover object-[50%_65%]"
          />
        </button>

        <div className="mt-6">
          <h1 className="text-xl font-medium tracking-tight text-gray-900 dark:text-white">
            The person behind the pixels
          </h1>

          <div className="mt-3 space-y-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
            <p>
              Hey, I&apos;m Nawaraj Gajurel (aka Nux), a Full-Stack Developer
              from Nepal. I enjoy turning ideas into digital experiences that
              are clean, functional, and user-friendly.
            </p>
            <p>
              I&apos;ve worked on projects for both national and international
              clients, building websites and digital solutions for different
              needs. From freelancing to working with teams at Avyanta Tech, I
              enjoy taking on challenges, solving problems, and bringing ideas
              to life.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 px-1">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.path}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="inline-flex items-center justify-center px-2 py-1 text-base text-gray-600 transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 dark:text-gray-400 dark:hover:text-white"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </section>

      <section className="mt-8 pt-5">
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-gray-500 dark:text-zinc-400">
          Experience
        </h2>
        <div className="divide-y divide-gray-200 dark:divide-zinc-800">
          {work.map((item) => {
            return (
              <details key={item.name} className="group py-4 first:pt-0">
                <summary className="grid cursor-pointer list-none grid-cols-[40px_minmax(0,1fr)_32px] items-center gap-3 [&::-webkit-details-marker]:hidden sm:grid-cols-[40px_minmax(0,1fr)_auto_32px] sm:gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"
                  >
                    <Image
                      src={item.logo}
                      alt=""
                      width={40}
                      height={40}
                      className="h-full w-full object-contain p-1"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-gray-900 dark:text-white">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-gray-600 dark:text-gray-300">
                      {item.role}
                    </span>
                    <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400 sm:hidden">
                      {item.period}
                    </span>
                  </span>
                  <span className="hidden shrink-0 text-sm text-gray-500 dark:text-gray-400 sm:block">
                    {item.period}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative col-start-3 row-start-1 flex h-8 w-8 items-center justify-center text-gray-500 dark:text-gray-400 sm:col-start-4"
                  >
                    <span className="absolute h-px w-4 bg-current" />
                    <span className="absolute h-4 w-px bg-current transition-transform group-open:scale-y-0" />
                  </span>
                </summary>
                <div className="ml-[52px] mt-4 border-t border-gray-100 pt-4 dark:border-zinc-800">
                  <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-3 inline-flex text-sm text-gray-700 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-gray-950 dark:text-gray-300 dark:decoration-zinc-600 dark:hover:text-white"
                  >
                    {item.name === "Avyanta Tech"
                      ? "Visit Avyanta Tech"
                      : "See freelance projects"}
                    <span className="ml-1" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section className="mt-8 pt-5">
        <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-gray-500 dark:text-zinc-400">
          Education
        </h2>
        <div className="divide-y divide-gray-200 dark:divide-zinc-800">
          <details className="group py-5 first:pt-0">
            <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_32px] items-center gap-3 [&::-webkit-details-marker]:hidden sm:grid-cols-[minmax(0,1fr)_auto_32px] sm:gap-4">
              <span className="min-w-0">
                <span className="block font-medium text-gray-900 dark:text-white">
                  Bright Future Secondary School
                </span>
                <span className="mt-0.5 block text-sm text-gray-600 dark:text-gray-300">
                  +2, Computer Science
                </span>
                <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400 sm:hidden">
                  Present
                </span>
              </span>
              <span className="hidden shrink-0 text-sm text-gray-500 dark:text-gray-400 sm:block">
                Present
              </span>
              <span
                aria-hidden="true"
                className="relative col-start-2 row-start-1 flex h-8 w-8 items-center justify-center text-gray-500 dark:text-gray-400 sm:col-start-3"
              >
                <span className="absolute h-px w-4 bg-current" />
                <span className="absolute h-4 w-px bg-current transition-transform group-open:scale-y-0" />
              </span>
            </summary>
            <div className="mt-4 border-t border-gray-100 pt-4 dark:border-zinc-800">
              <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-300">
                Currently studying +2 at Bright Future Secondary School.
              </p>
            </div>
          </details>
          <details className="group py-5">
            <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_32px] items-center gap-3 [&::-webkit-details-marker]:hidden sm:grid-cols-[minmax(0,1fr)_auto_32px] sm:gap-4">
              <span className="min-w-0">
                <span className="block font-medium text-gray-900 dark:text-white">
                  The Rising English Boarding School
                </span>
                <span className="mt-0.5 block text-sm text-gray-600 dark:text-gray-300">
                  Secondary Education (SEE Batch 2082)
                </span>
                <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400 sm:hidden">
                  2013 – 2026
                </span>
              </span>
              <span className="hidden shrink-0 text-sm text-gray-500 dark:text-gray-400 sm:block">
                2013 – 2026
              </span>
              <span
                aria-hidden="true"
                className="relative col-start-2 row-start-1 flex h-8 w-8 items-center justify-center text-gray-500 dark:text-gray-400 sm:col-start-3"
              >
                <span className="absolute h-px w-4 bg-current" />
                <span className="absolute h-4 w-px bg-current transition-transform group-open:scale-y-0" />
              </span>
            </summary>
            <div className="mt-4 border-t border-gray-100 pt-4 dark:border-zinc-800">
              <p className="text-[15px] leading-7 text-gray-600 dark:text-gray-300">
                Studied at The Rising English Boarding School through SEE Batch
                2082.
              </p>
            </div>
          </details>
        </div>
      </section>

      <p className="mt-8 pt-4 text-xs text-gray-500 dark:text-gray-400">
        This page design is inspired from{" "}
        <a
          href="https://www.abhisekmishra.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          Abhisek Mishra
        </a>
        .
      </p>

      <AnimatePresence>
        {isPhotoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md md:p-10"
            onClick={() => setIsPhotoOpen(false)}
          >
            <motion.button
              type="button"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setIsPhotoOpen(false)}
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
              className="flex h-full w-full items-center justify-center"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src="/957978874_2988265384869450_4914520592785525995_n.jpg"
                alt="Nux Gajurel looking over the city"
                width={1600}
                height={1200}
                className="max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl"
                priority
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Page;
