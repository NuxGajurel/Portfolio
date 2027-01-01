"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  IoCloseOutline,
  IoMenuOutline,
  IoMoonOutline,
  IoSunnyOutline,
} from "react-icons/io5";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Projects", path: "/projects" },
  { name: "Commits", path: "/commits" },
  { name: "About", path: "/about" },
  { name: "Photos", path: "/photos" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Guestbook", path: "/guestbook" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="mx-auto w-full max-w-[760px] px-6 pt-5 sm:px-6 sm:pt-14">
      <div
        className={`flex items-center justify-between ${
          isMenuOpen ? "border-b border-gray-200 pb-4 dark:border-zinc-800" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          className="-m-2 inline-flex cursor-pointer p-2 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-300 dark:hover:text-white sm:hidden"
        >
          {isMenuOpen ? <IoCloseOutline size={22} /> : <IoMenuOutline size={22} />}
        </button>
        <Link
          href="/"
          className="hidden text-[15px] font-semibold text-gray-900 dark:text-white sm:block"
        >
          Nux Gajurel
        </Link>
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          aria-label="Switch between light and dark mode"
          className="-m-2 cursor-pointer p-2 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <IoMoonOutline size={17} className="dark:hidden" />
          <IoSunnyOutline size={17} className="hidden dark:block" />
        </button>
      </div>

      <nav
        id="main-navigation"
        aria-label="Main"
        className={`${isMenuOpen ? "mt-3 block" : "hidden"} sm:mt-1 sm:block`}
      >
        <ul
          className={`${
            isMenuOpen ? "flex flex-col gap-1" : "flex flex-wrap gap-x-[18px]"
          } sm:flex-row sm:gap-x-[18px]`}
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(`${link.path}/`));
            const isContact = link.path === "/contact";
            const linkClassName = isContact
              ? `relative block w-full rounded-lg px-3 py-3 text-[15px] leading-5 transition-colors sm:w-auto sm:rounded-none sm:px-0 sm:py-1.5 sm:hover:bg-transparent ${
                  isActive
                    ? "bg-[#111827] text-white hover:bg-[#1f2937] dark:bg-[#111827] dark:hover:bg-[#1f2937] sm:bg-transparent sm:text-gray-900 dark:sm:text-white"
                    : "bg-[#111827] text-white hover:bg-[#1f2937] dark:bg-[#111827] dark:hover:bg-[#1f2937] sm:bg-transparent sm:text-gray-500 dark:sm:text-gray-400"
                }`
              : `relative block rounded-xl px-3 py-3 text-[15px] leading-5 transition-colors sm:rounded-none sm:px-0 sm:py-1.5 ${
                  isActive
                    ? "bg-gray-100 text-gray-900 dark:bg-zinc-800 dark:text-white sm:bg-transparent dark:sm:bg-transparent"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-zinc-800 dark:hover:text-white sm:hover:bg-transparent dark:sm:hover:bg-transparent"
                }`;
            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={linkClassName}
                >
                  <span className="sm:hidden">
                    {link.name === "Projects"
                      ? "Project"
                      : link.name === "Photos"
                        ? "Photo"
                        : link.name}
                  </span>
                  <span className="hidden sm:inline">{link.name}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 left-1/2 hidden h-0.5 w-3.5 -translate-x-1/2 rounded-full bg-gray-300 dark:bg-gray-600 sm:block"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
