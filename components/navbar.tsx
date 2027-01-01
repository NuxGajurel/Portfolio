"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  IoMoonOutline,
  IoSunnyOutline,
} from "react-icons/io5";
import {
  FiActivity,
  FiBookOpen,
  FiFolder,
  FiGitCommit,
  FiHome,
  FiImage,
  FiMail,
  FiMenu,
  FiMessageCircle,
  FiUser,
  FiX,
} from "react-icons/fi";

const navLinks = [
  { name: "Home", path: "/", icon: FiHome },
  { name: "About", path: "/about", icon: FiUser },
  { name: "Projects", path: "/projects", icon: FiFolder },
  { name: "Blog", path: "/blogs", icon: FiBookOpen },
  { name: "Guestbook", path: "/guestbook", icon: FiMessageCircle },
  { name: "Dashboard", path: "/dashboard", icon: FiActivity },
  { name: "Contact", path: "/contact", icon: FiMail },
  { name: "Photos", path: "/photos", icon: FiImage },
  { name: "Commits", path: "/commits", icon: FiGitCommit },
];

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="mx-auto w-full max-w-[760px] px-4 pt-4 sm:px-6 sm:pt-14">
      <div className="relative flex h-11 items-center justify-between sm:h-auto">
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100 hover:text-gray-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 dark:text-gray-300 dark:hover:bg-zinc-800 dark:hover:text-white sm:hidden"
        >
          {isMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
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
          className={`${isMenuOpen ? "hidden sm:inline-flex" : "inline-flex"} h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-500 dark:text-gray-300 dark:hover:bg-zinc-800 dark:hover:text-white`}
        >
          <IoMoonOutline size={17} className="dark:hidden" />
          <IoSunnyOutline size={17} className="hidden dark:block" />
        </button>
      </div>

      <nav
        id="main-navigation"
        aria-label="Main"
        className={`${isMenuOpen ? "mt-1 block" : "hidden"} sm:mt-1 sm:block`}
      >
        <ul
          className={`${
            isMenuOpen
              ? "flex max-h-[calc(100dvh-88px)] flex-col gap-1 overflow-y-auto rounded-lg border border-gray-200 bg-white p-1.5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              : "hidden"
          } sm:flex sm:max-h-none sm:flex-row sm:flex-wrap sm:gap-x-[18px] sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none dark:sm:bg-transparent`}
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(`${link.path}/`));
            const Icon = link.icon;
            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`relative flex min-h-11 items-center gap-3 rounded-md px-2.5 py-2 text-sm font-medium transition-colors sm:min-h-0 sm:gap-0 sm:rounded-none sm:px-0 sm:py-1.5 sm:text-[15px] ${
                    isActive
                      ? "bg-gray-100 text-gray-950 dark:bg-zinc-800 dark:text-white sm:bg-transparent dark:sm:bg-transparent"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-zinc-800/70 dark:hover:text-white sm:hover:bg-transparent dark:sm:hover:bg-transparent"
                  }`}
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded bg-gray-100 text-gray-500 dark:bg-zinc-800 dark:text-gray-400 sm:hidden">
                    <Icon aria-hidden="true" size={14} />
                  </span>
                  <span>{link.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
