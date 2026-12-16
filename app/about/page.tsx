"use client";

import React from "react";
import Image from "next/image";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiDailydotdev } from "react-icons/si";

const page = () => {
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
      period: "Apr 2026 - Present",
      logoUrl: "/avyanta.png",
      url: "https://avyantatech.com/np",
    },
    {
      name: "Freelancer",
      role: "Freelancing Web Developer",
      period: "Jan 2026 - Present",
      logoUrl: "/work.webp",
    },
  ];

  return (
    <main className="py-6 sm:py-8 antialiased">
      <section>
        <div className="relative aspect-[3/2] max-h-64 w-full overflow-hidden rounded-2xl sm:aspect-[2.4/1]">
          <Image
            src="/FB_IMG_1737776432746.jpg"
            alt="Nawaraj Gajurel outdoors as a child"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover object-[50%_40%]"
          />
        </div>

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
        <h2 className="mb-3 text-lg font-medium tracking-tight text-gray-900 dark:text-white">
          Work
        </h2>
        <div className="space-y-3">
          {work.map((item) => {
            const rowContent = (
              <div className="group flex items-center justify-between gap-4 py-1">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-full border border-gray-200/80 bg-white p-0.5 transition-transform duration-300 group-hover:scale-105 dark:border-gray-800 dark:bg-black">
                    <Image
                      src={item.logoUrl}
                      alt={item.name}
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-gray-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                      {item.role}
                    </p>
                  </div>
                </div>

                <span className="flex-shrink-0 whitespace-nowrap rounded-full bg-gray-100/80 px-2.5 py-1 text-xs font-normal text-gray-500 dark:bg-gray-800/60 dark:text-gray-400">
                  {item.period}
                </span>
              </div>
            );

            return item.url ? (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {rowContent}
              </a>
            ) : (
              <div key={item.name}>{rowContent}</div>
            );
          })}
        </div>
      </section>

      <section className="mt-8 pt-5">
        <h2 className="mb-3 text-lg font-medium tracking-tight text-gray-900 dark:text-white">
          Education
        </h2>
        <div className="flex items-center justify-between gap-4 py-1">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-full border border-gray-200/80 bg-white p-0.5 dark:border-gray-800 dark:bg-black">
              <Image
                src="/school.png"
                alt="The Rising English Boarding School"
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-medium text-gray-900 dark:text-white">
                The Rising English Boarding School
              </h3>
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                Secondary Education (SEE Batch 2082)
              </p>
            </div>
          </div>
          <span className="flex-shrink-0 whitespace-nowrap rounded-full bg-gray-100/80 px-2.5 py-1 text-xs font-normal text-gray-500 dark:bg-gray-800/60 dark:text-gray-400">
            2013 - 2026
          </span>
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
    </main>
  );
};

export default page;
