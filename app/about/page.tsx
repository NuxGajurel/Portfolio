"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoCloseOutline } from "react-icons/io5";
import { SiDailydotdev } from "react-icons/si";

import { AboutSections } from "@/components/about-sections";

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

  return (
    <main className="py-6 sm:py-8 antialiased">
      <section>
        <button
          type="button"
          onClick={() => setIsPhotoOpen(true)}
          aria-label="View photo full screen"
          className="relative block aspect-[2.4/1] w-full cursor-zoom-in overflow-hidden rounded-md bg-gray-100 dark:bg-zinc-900"
        >
          <Image
            src="/957978874_2988265384869450_4914520592785525995_n.jpg"
            alt="Nux Gajurel looking over the city"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 712px"
            className="object-cover object-[50%_65%]"
          />
        </button>

        <div className="mt-6">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            The person behind the pixels
          </h1>

          <div className="mt-3 space-y-4 text-[15px] leading-7 text-gray-700 dark:text-gray-300">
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

      <AboutSections />

      <p className="mt-8 pt-4 text-xs text-gray-500 dark:text-gray-400">
        This page design is inspired from{" "}
        <a
          href="https://www.abhisekmishra.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          Abhisek Mishra
        </a>{" "}
        and{" "}
        <a
          href="https://manishtamang.com/about"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-gray-900 dark:hover:text-white"
        >
          Manish Tamang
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
