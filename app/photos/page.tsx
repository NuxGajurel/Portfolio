"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { IoCloseOutline } from "react-icons/io5";

type PhotoSlot = "row1" | "row2" | "wide" | "tall";

interface PhotoItem {
  src: string;
  title: string;
  slot: PhotoSlot;
  position?: string;
}

const images: PhotoItem[] = [
  {
    src: "/hamro.JPG",
    title: "Team Godawari at Cyberutshab 2.0",
    slot: "row1",
    position: "object-[center_65%]",
  },
  {
    src: "/00.jpg",
    title: "Janakpur (class 9 Tour)",
    slot: "row1",
    position: "object-[center_72%]",
  },
  {
    src: "/111.jpg",
    title: "Tongba Chowk , Dhankuta",
    slot: "row2",
    position: "object-[center_65%]",
  },
  {
    src: "/7.jpg",
    title: "Devghat",
    slot: "row2",
    position: "object-[center_65%]",
  },
  {
    src: "/school.jpg",
    title: "Last Day of school (Kashal , Puskar , Siddhanta)",
    slot: "wide",
    position: "object-[center_45%]",
  },
  {
    src: "/pokharama.jpeg",
    title: "Pokhara",
    slot: "tall",
    position: "object-[center_55%]",
  },
];

const slotClasses: Record<PhotoSlot, string> = {
  row1: "col-span-1 sm:col-span-6 aspect-square",
  row2: "col-span-1 sm:col-span-6 aspect-[4/4.2]",
  wide: "col-span-2 sm:col-span-7 aspect-[4/3] sm:aspect-auto sm:h-[260px] md:h-[290px]",
  tall: "col-span-2 sm:col-span-5 aspect-[4/5] sm:aspect-auto sm:h-[260px] md:h-[290px]",
};

const slotSizes: Record<PhotoSlot, string> = {
  row1: "(max-width: 640px) 50vw, 350px",
  row2: "(max-width: 640px) 50vw, 350px",
  wide: "(max-width: 640px) 100vw, 410px",
  tall: "(max-width: 640px) 100vw, 290px",
};

const Page = () => {
  const [selected, setSelected] = useState<PhotoItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen py-10">
      <div className="mx-auto">
        <header className="mb-8 sm:mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-normal tracking-tight mb-3 text-gray-900 dark:text-white"
          >
            Photos
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400 max-w-lg leading-relaxed"
          >
            A curated collection of moments, travels, and random captures from
            my lens.
          </motion.p>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-12 gap-1.5">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03, duration: 0.35 }}
              onClick={() => setSelected(img)}
              className={`relative cursor-pointer overflow-hidden rounded-[2px] group bg-gray-100 dark:bg-zinc-900 ${slotClasses[img.slot]}`}
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                sizes={slotSizes[img.slot]}
                className={`object-cover ${img.position ?? "object-center"} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5 sm:p-3">
                <p className="text-white text-xs sm:text-sm font-medium leading-snug line-clamp-2 drop-shadow-sm">
                  {img.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 md:p-10"
            onClick={() => setSelected(null)}
          >
            <motion.button
              type="button"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              onClick={() => setSelected(null)}
              aria-label="Close photo"
              className="absolute top-6 right-6 text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors z-[60] cursor-pointer"
            >
              <IoCloseOutline size={32} />
            </motion.button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="flex flex-col items-center justify-center max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selected.src}
                alt={selected.title}
                width={1600}
                height={1200}
                className="max-h-[78vh] w-auto h-auto max-w-full rounded-xl object-contain shadow-2xl"
                priority
              />
              <p className="mt-4 text-center text-sm sm:text-base font-normal text-gray-200 tracking-wide">
                {selected.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;

