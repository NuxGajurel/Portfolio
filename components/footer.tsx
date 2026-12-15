"use client";

import React from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { IoSunny, IoMoon } from "react-icons/io5";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiDailydotdev } from "react-icons/si";

const Footer = () => {
  const [time, setTime] = React.useState("");
  const [mounted, setMounted] = React.useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  React.useEffect(() => {
    setTime(
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kathmandu",
      }).format(new Date())
    );
    setMounted(true);
  }, []);

  const socials = [
    { name: "GitHub", icon: <FaGithub />, path: "https://github.com/NuxGajurel" },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      path: "https://www.instagram.com/nuxgajurel/",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      path: "https://www.linkedin.com/in/nux-gajurel-355962348/",
    },
    {
      name: "Daily.dev",
      icon: <SiDailydotdev />,
      path: "https://app.daily.dev/nuxgajurel",
    },
  ];

  return (
    <footer className="w-full border-t border-gray-100 py-6 text-gray-500 dark:border-gray-800/80 dark:text-gray-400">
      <div className="flex items-center justify-between gap-6">
        <div className="space-y-1 text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Nux Gajurel</p>
          <p>Based in Nepal{time ? ` · ${time}` : ""}</p>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.path}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-base transition-colors hover:text-gray-900 dark:hover:text-white"
            >
              {social.icon}
            </a>
          ))}
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              className="text-base transition-colors hover:text-gray-900 dark:hover:text-white"
            >
              {isDark ? <IoSunny /> : <IoMoon />}
            </button>
          )}
        </div>
      </div>

      <div className="mt-6">
        <Image
          src="/navbarimage.png"
          alt="Pixel art landscape of Nepal with mountains, temples, and trees"
          width={2176}
          height={722}
          sizes="(max-width: 1200px) 100vw, 1200px"
          className="h-auto w-full dark:invert"
        />
      </div>
    </footer>
  );
};

export default Footer;
