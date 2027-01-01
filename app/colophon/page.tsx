import React from "react";
import Link from "next/link";
import {
  SiClerk,
  SiFirebase,
  SiFramer,
  SiGithub,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiResend,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";

const techStack: { name: string; icon: IconType; color: string }[] = [
  { name: "Next.js", icon: SiNextdotjs, color: "#111827" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "Framer Motion", icon: SiFramer, color: "#0055ff" },
  { name: "Vercel", icon: SiVercel, color: "#111827" },
  { name: "React", icon: SiReact, color: "#149eca" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  { name: "Firebase", icon: SiFirebase, color: "#f0a800" },
  { name: "Clerk", icon: SiClerk, color: "#6c47ff" },
  { name: "GitHub", icon: SiGithub, color: "#111827" },
  { name: "Resend", icon: SiResend, color: "#111827" },
];

const palette = [
  { name: "Warm canvas", value: "#F6F5F3" },
  { name: "Night", value: "#0A0A0A" },
  { name: "Ink", value: "#111827" },
  { name: "Muted text", value: "#6B7280" },
  { name: "Soft highlight", value: "#FFE58A" },
  { name: "Fresh accent", value: "#16A34A" },
];

const inspirations = [
  { name: "Abhisek Mishra", url: "https://www.abhisekmishra.com/" },
  { name: "Manish Tamang", url: "https://manishtamang.com/" },
  { name: "jahir.dev", url: "https://jahir.dev/" },
];

const pages = [
  {
    name: "Home",
    path: "/",
    description: "A short introduction, featured projects, and recent blog posts.",
  },
  {
    name: "About",
    path: "/about",
    description: "My background, work experience, education, and social links.",
  },
  {
    name: "Projects",
    path: "/projects",
    description:
      "Browse and sort projects; each project page includes its story, preview, and links.",
  },
  {
    name: "Blogs",
    path: "/blogs",
    description:
      "Search and browse articles; each post opens as a full reading page.",
  },
  {
    name: "Commit history",
    path: "/commits",
    description:
      "Recent GitHub commits with messages, dates, types, and changed files.",
  },
  {
    name: "Photos",
    path: "/photos",
    description: "A gallery of moments, travels, and photographs.",
  },
  {
    name: "Dashboard",
    path: "/dashboard",
    description:
      "GitHub contributions, daily.dev reading activity, and listening stats.",
  },
  {
    name: "Guestbook",
    path: "/guestbook",
    description: "Leave a message and read or react to notes from visitors.",
  },
  {
    name: "Contact",
    path: "/contact",
    description: "Send me a message through the contact form.",
  },
  {
    name: "Uses",
    path: "/uses",
    description: "A page for the gear and tools I use; its list is not filled in yet.",
  },
  {
    name: "Features",
    path: "/features",
    description: "An overview of the portfolio’s features and integrations.",
  },
  {
    name: "Feedback",
    path: "/feedback",
    description: "Share thoughts or suggestions through the contact page.",
  },
  {
    name: "Manifest",
    path: "/manifest",
    description: "Goals, things I hope to do, and progress on a few of them.",
  },
  {
    name: "Analytics",
    path: "/analytics",
    description: "A snapshot-style overview of site traffic and interaction.",
  },
  {
    name: "Colophon",
    path: "/colophon",
    description: "How the site is built, its visual choices, and inspirations.",
  },
];

const siteDetails = [
  {
    title: "Find your way",
    description:
      "Search and sort projects and blog posts to get to the work or writing you are looking for.",
    accent:
      "from-sky-200 via-blue-100 to-violet-200 dark:from-sky-900 dark:via-blue-950 dark:to-violet-900",
  },
  {
    title: "Follow the process",
    description:
      "The commit page shows pushed GitHub changes, while the dashboard brings together coding, reading, and listening activity.",
    accent:
      "from-rose-200 via-pink-100 to-orange-200 dark:from-rose-950 dark:via-pink-950 dark:to-orange-900",
  },
  {
    title: "Make it comfortable",
    description:
      "Switch between light and dark themes, and open photos or project images for a closer look.",
    accent:
      "from-emerald-200 via-teal-100 to-cyan-200 dark:from-emerald-950 dark:via-teal-950 dark:to-cyan-900",
  },
];

const inspirationLinkClass =
  "rounded-sm bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900 decoration-amber-500/50 underline-offset-4 transition-colors hover:underline dark:bg-amber-300/15 dark:text-amber-200";

export default function Colophon() {
  return (
    <main className="min-h-[80vh] py-10 sm:py-12">
      <div className="space-y-10">
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            Colophon
          </h1>
          <p className="max-w-2xl text-[15px] leading-7 text-gray-600 dark:text-gray-300">
            A little look behind the site: the tools, colors, type, and people
            that helped shape it.
          </p>
        </header>

        <section aria-labelledby="tech-stack-heading" className="space-y-4">
          <div>
            <h2
              id="tech-stack-heading"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              Tech stack
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              The technologies used to build and run this website.
            </p>
          </div>
          <ul className="grid grid-cols-2 overflow-hidden rounded-lg border border-gray-200 dark:border-zinc-800 sm:grid-cols-3 md:grid-cols-4">
            {techStack.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                className="flex min-h-24 flex-col items-center justify-center gap-2 border-b border-r border-gray-200 bg-white px-3 py-4 text-center dark:border-zinc-800 dark:bg-[#161616]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-white shadow-sm ring-1 ring-gray-100 dark:ring-zinc-700">
                  <Icon aria-hidden="true" size={20} style={{ color }} />
                </span>
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                  {name}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
            The site lives at{" "}
            <a
              href="https://nuxgajurel.com"
              target="_blank"
              rel="noopener noreferrer"
              className={inspirationLinkClass}
            >
              nuxgajurel.com
            </a>{" "}
            and is hosted on{" "}
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noopener noreferrer"
              className={inspirationLinkClass}
            >
              Vercel
            </a>
            .
          </p>
        </section>

        <section aria-labelledby="colors-heading" className="space-y-4">
          <div>
            <h2
              id="colors-heading"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              Color palette
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              A few of the colors that carry through the light and dark themes.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {palette.map((color) => (
              <li
                key={color.value}
                className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 dark:border-zinc-800 dark:bg-[#161616]"
              >
                <span
                  aria-hidden="true"
                  className="h-10 w-10 shrink-0 rounded-md border border-black/10 dark:border-white/10"
                  style={{ backgroundColor: color.value }}
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-gray-800 dark:text-gray-200">
                    {color.name}
                  </span>
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    {color.value}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="type-heading" className="space-y-3">
          <div>
            <h2
              id="type-heading"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              Typography
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              A small type system keeps the pages clear and easy to read.
            </p>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-gray-600 marker:text-gray-400 dark:text-gray-300">
            <li>
              <strong className="font-semibold text-gray-900 dark:text-white">
                Inter:
              </strong>{" "}
              used for page text and headings.
            </li>
            <li>
              <strong className="font-semibold text-gray-900 dark:text-white">
                Geist Mono:
              </strong>{" "}
              used for code and monospaced details.
            </li>
          </ul>
        </section>

        <section aria-labelledby="inspiration-heading" className="space-y-3">
          <h2
            id="inspiration-heading"
            className="text-lg font-semibold text-gray-900 dark:text-white"
          >
            Design inspiration
          </h2>
          <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
            The design has been inspired by{" "}
            {inspirations.map((person, index) => (
              <React.Fragment key={person.name}>
                {index > 0 && (index === inspirations.length - 1 ? " and " : ", ")}
                <a
                  href={person.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inspirationLinkClass}
                >
                  {person.name}
                </a>
              </React.Fragment>
            ))}
            . Their work helped me find a direction; the site is my own
            interpretation.
          </p>
        </section>

        <section aria-labelledby="pages-heading" className="space-y-4">
          <div>
            <h2
              id="pages-heading"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              Pages on this site
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              A quick guide to what you can find around the portfolio.
            </p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {pages.map((page) => (
              <li
                key={page.path}
                className="border-b border-gray-200 py-4 dark:border-zinc-800"
              >
                <Link
                  href={page.path}
                  className="group inline-flex items-baseline gap-2"
                >
                  <span className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                    {page.name}
                  </span>
                  <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
                    {page.path}
                  </span>
                </Link>
                <p className="mt-1.5 text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {page.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="details-heading" className="space-y-4">
          <div>
            <h2
              id="details-heading"
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              A few more details
            </h2>
            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-400">
              A few little things that make this portfolio useful to explore.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3">
            {siteDetails.map((detail) => (
              <li
                key={detail.title}
                className={`rounded-xl bg-gradient-to-br p-[3px] ${detail.accent}`}
              >
                <div className="h-full rounded-[10px] bg-white/95 p-4 dark:bg-[#161616]">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                    {detail.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {detail.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="story-heading"
          className="border-t border-gray-200 pt-6 dark:border-zinc-800"
        >
          <h2
            id="story-heading"
            className="text-lg font-semibold text-gray-900 dark:text-white"
          >
            The story so far
          </h2>
          <p className="mt-2 text-sm leading-7 text-gray-600 dark:text-gray-300">
            After completing my SEE in 2026, I built the first version of this
            site. It has grown alongside my projects, writing, and practice.
            I keep refining it as I learn and grow as a developer.
          </p>
        </section>
      </div>
    </main>
  );
}
