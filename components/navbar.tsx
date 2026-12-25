"use client";
import Link from "next/link";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { IoMoon, IoSunny } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blogs" },
  { name: "Project", path: "/projects" },
  { name: "About", path: "/about" },
  { name: "Photo", path: "/photos" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Guestbook", path: "/guestbook" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [prevPathname, setPrevPathname] = useState(pathname);
  const lastScrollY = useRef(0);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setVisible(true);
  }

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 10) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 70) {
        // Scrolling down -> hide navbar
        setVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up -> show navbar
        setVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  if (!mounted) return null;

  return (
    <header
      className={`sticky top-3 z-50 w-full transition-transform duration-300 ease-in-out bg-[#f6f5f3]/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md ${
        visible || open ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto w-full max-w-[760px] px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between gap-3 md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 -ml-2 text-gray-600 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
          </button>
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="p-2 -mr-2 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            {isDark ? <IoSunny size={18} /> : <IoMoon size={18} />}
          </button>
        </div>

        <nav className="hidden items-center justify-between gap-4 md:flex">
          <div className="flex items-center gap-4 lg:gap-5">
            {navLinks.map((item) => {
              const isActive =
                pathname === item.path ||
                (item.path !== "/" && pathname.startsWith(item.path + "/"));
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative py-1 text-sm transition-colors duration-150 ${
                    isActive
                      ? "font-medium text-gray-900 dark:text-white"
                      : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 bg-gray-400 dark:bg-gray-500"
                    />
                  )}
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            className="p-1 text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            {isDark ? <IoSunny size={17} /> : <IoMoon size={17} />}
          </button>
        </nav>
      </div>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden bg-[#f6f5f3]/95 dark:bg-[#0a0a0a]/95 backdrop-blur-md border-t border-gray-200/60 dark:border-gray-800/60 overflow-hidden"
          >
            <div className="flex flex-col gap-0.5 px-4 py-3">
              {navLinks.map((item) => {
                const isActive =
                  pathname === item.path ||
                  (item.path !== "/" && pathname.startsWith(item.path + "/"));
                const isContact = item.path === "/contact";
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onClick={() => setOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isContact
                        ? "mt-2 flex w-full justify-center rounded-lg bg-[#111827] text-white hover:bg-[#1f2937] dark:bg-white dark:text-[#111827] dark:hover:bg-gray-200"
                        : isActive
                          ? "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white"
                          : "text-gray-600 hover:bg-gray-100 hover:text-black dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
