import React from "react";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: "400",
});

const linkClass =
  "text-black dark:text-white underline decoration-gray-300 dark:decoration-gray-700 underline-offset-4 hover:decoration-black dark:hover:decoration-white transition-all font-medium";

export default function Colophon() {
  return (
    <main className={`min-h-[80vh] py-12 ${inter.className}`}>
      <div className="space-y-5">
        <header>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
            About This Website
          </h1>
        </header>

        <div className="space-y-4 text-[15px] leading-7 text-gray-600 dark:text-gray-300">
          <p>
            After completing my SEE in 2026, I finished the first version of this site.
            This project represents my early growth, learning, and passion for web development.
          </p>

          <p>
            The design is inspired by{" "}
            <a href="https://www.abhisekmishra.com/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Abhisek Mishra
            </a>
            ,{" "}
            <a href="https://manishtamang.com/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              Manish Tamang
            </a>{" "}
            and{" "}
            <a href="https://jahir.dev/" target="_blank" rel="noopener noreferrer" className={linkClass}>
              jahir.dev
            </a>
            .
          </p>

        </div>

        <footer className="pt-2">
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Built with Next.js, Tailwind CSS, and Framer Motion. Hosted on Vercel.
          </p>
        </footer>
      </div>
    </main>
  );
}
