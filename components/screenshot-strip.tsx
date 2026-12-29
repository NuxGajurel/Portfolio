"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";

type ScreenshotStripProps = {
  name: string;
  backgroundColor: string;
  screenshots: string[];
};

export function ScreenshotStrip({ name, backgroundColor, screenshots }: ScreenshotStripProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    if (openIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") setOpenIndex((openIndex + 1) % screenshots.length);
      if (event.key === "ArrowLeft") {
        setOpenIndex((openIndex - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openIndex, screenshots.length]);

  return (
    <>
      <div
        role="region"
        aria-label={`${name} screenshots`}
        tabIndex={0}
        className="flex snap-x gap-3 overflow-x-auto rounded-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {screenshots.map((screenshot, index) => (
          <button
            key={screenshot}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`View ${name} screenshot ${index + 1} full screen`}
            style={{ backgroundColor }}
            className="group relative aspect-[1.5/1] w-[82%] shrink-0 cursor-zoom-in snap-start overflow-hidden rounded-md sm:w-[46%]"
          >
            <Image
              src={screenshot}
              alt=""
              fill
              sizes="(max-width: 639px) 82vw, 330px"
              className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} screenshot ${openIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-12"
          >
            <button
              type="button"
              autoFocus
              onClick={() => setOpenIndex(null)}
              aria-label="Close screenshot"
              className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
            >
              <IoCloseOutline size={28} />
            </button>
            <div className="relative h-full w-full max-w-6xl">
              <Image
                src={screenshots[openIndex]}
                alt={`${name} screenshot ${openIndex + 1}`}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
