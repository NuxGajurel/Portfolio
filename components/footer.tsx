"use client";

import React from "react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiDailydotdev } from "react-icons/si";

const Footer = () => {
  const [time, setTime] = React.useState("");

  React.useEffect(() => {
    setTime(
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: "Asia/Kathmandu",
      }).format(new Date())
    );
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
        </div>
      </div>

    </footer>
  );
};

export default Footer;
