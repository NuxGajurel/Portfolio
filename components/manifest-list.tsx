"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ManifestPhoto = {
  src: string;
  alt: string;
  caption: string;
};

type ManifestItem = {
  id: string;
  title: string;
  done: boolean;
  photos: ManifestPhoto[];
  detail?: string;
};

// Add items here. Photo paths should point to files inside the public folder.
const manifestItems: ManifestItem[] = [
  {
    id: "buy-macbook-air-m4",
    title: "Buy a MacBook Air M4",
    done: false,
    photos: [],
  },
  {
    id: "dream-workspace",
    title: "Build my dream workspace",
    done: false,
    photos: [],
  },
  {
    id: "buy-sony-cameras",
    title: "Buy a Sony FX3 and Sony A6700",
    done: false,
    photos: [],
  },
  {
    id: "buy-monitor",
    title: "Buy a Monitor",
    done: false,
    photos: [],
  },
  {
    id: "buy-mac-mini-m4",
    title: "Buy a Mac mini M4",
    done: false,
    photos: [],
  },
];

const ongoingBucketItems: ManifestItem[] = [
  {
    id: "participate-in-hackathons",
    title: "Participate in 4+ hackathons before turning 17",
    done: false,
    photos: [
      {
        src: "/hamro.JPG",
        alt: "Working with teammates at laptops",
        caption: "Working with teammates",
      },
      {
        src: "/3.jpg",
        alt: "Team Commit gathered with laptops",
        caption: "Team Commit",
      },
    ],
  },
  {
    id: "tech-company-internship",
    title: "Get an internship at a tech company",
    done: true,
    detail: "Completed on Apr 2026",
    photos: [
      {
        src: "/avyanta-intern.jpg",
        alt: "Developer workspace at Avyanta Tech",
        caption: "Intern days at Avyanta Tech",
      },
    ],
  },
];

const allManifestItems = [...manifestItems, ...ongoingBucketItems];

type SelectedPhoto = {
  itemId: string;
  photoIndex: number;
};

export default function ManifestList() {
  const [selectedPhoto, setSelectedPhoto] = useState<SelectedPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  const selectedItem = selectedPhoto
    ? allManifestItems.find((item) => item.id === selectedPhoto.itemId)
    : undefined;
  const currentPhoto = selectedItem?.photos[selectedPhoto?.photoIndex ?? -1];

  return (
    <main className="min-h-screen py-8 sm:py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Manifest List
          </h1>
        </header>

        {manifestItems.length > 0 ? (
          <ul className="border-t border-gray-200 dark:border-zinc-800">
            {manifestItems.map((item) => (
              <li
                key={item.id}
                className="flex min-h-[64px] items-center gap-3 border-b border-gray-200 py-3 dark:border-zinc-800 sm:gap-4"
              >
                <input
                  type="checkbox"
                  checked={item.done}
                  disabled
                  aria-label={`${item.title}: ${item.done ? "done" : "not done"}`}
                  className="h-4 w-4 shrink-0 accent-gray-900 disabled:opacity-100 dark:accent-white"
                />
                <span className="min-w-0 flex-1 text-sm leading-6 text-gray-900 dark:text-zinc-100">
                  {item.title}
                </span>

                <div className="flex shrink-0 items-center -space-x-3">
                  {item.photos.slice(0, 3).map((photo, index) => (
                    <button
                      key={`${item.id}-${photo.src}`}
                      type="button"
                      onClick={() =>
                        setSelectedPhoto({ itemId: item.id, photoIndex: index })
                      }
                      aria-label={`View ${photo.caption || photo.alt}`}
                      className="relative h-11 w-11 overflow-hidden rounded-lg border-2 border-white bg-gray-100 shadow-sm transition-transform hover:-translate-y-1 dark:border-zinc-950 dark:bg-zinc-800"
                      style={{ zIndex: 3 - index }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                  {item.photos.length > 3 && (
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedPhoto({ itemId: item.id, photoIndex: 0 })
                      }
                      aria-label={`View all ${item.photos.length} photos`}
                      className="relative grid h-11 w-11 place-items-center rounded-lg border-2 border-white bg-gray-100 text-xs font-medium text-gray-600 shadow-sm dark:border-zinc-950 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      +{item.photos.length - 3}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        <section className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
            My ongoing bucket List
          </h2>
          <ul className="mt-4 border-t border-gray-200 dark:border-zinc-800">
            {ongoingBucketItems.map((item) => (
              <li
                key={item.id}
                className="flex min-h-[64px] items-center gap-3 border-b border-gray-200 py-3 dark:border-zinc-800 sm:gap-4"
              >
                <input
                  type="checkbox"
                  checked={item.done}
                  disabled
                  aria-label={`${item.title}: ${item.done ? "done" : "not done"}`}
                  className="h-4 w-4 shrink-0 accent-gray-900 disabled:opacity-100 dark:accent-white"
                />
                <div className="min-w-0 flex-1">
                  <span className="block text-sm leading-6 text-gray-900 dark:text-zinc-100">
                    {item.title}
                  </span>
                  {item.detail && (
                    <span className="mt-0.5 block text-xs text-gray-500 dark:text-zinc-400">
                      {item.detail}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center -space-x-3">
                  {item.photos.slice(0, 3).map((photo, index) => (
                    <button
                      key={`${item.id}-${photo.src}`}
                      type="button"
                      onClick={() =>
                        setSelectedPhoto({ itemId: item.id, photoIndex: index })
                      }
                      aria-label={`View ${photo.caption || photo.alt}`}
                      className="relative h-11 w-11 overflow-hidden rounded-lg border-2 border-white bg-gray-100 shadow-sm transition-transform hover:-translate-y-1 dark:border-zinc-950 dark:bg-zinc-800"
                      style={{ zIndex: 3 - index }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {selectedItem && currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo for ${selectedItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-2xl text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            ×
          </button>

          <div
            className="flex w-full max-w-xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              width={1200}
              height={1600}
              className="max-h-[68vh] w-auto max-w-full rounded-md object-contain"
            />
            <p className="mt-4 text-center text-sm text-gray-200 sm:text-base">
              {currentPhoto.caption || selectedItem.title}
            </p>
            {selectedItem.photos.length > 1 && (
              <div className="mt-5 flex max-w-full gap-2 overflow-x-auto pb-2">
                {selectedItem.photos.map((photo, index) => (
                  <button
                    key={`${selectedItem.id}-${photo.src}`}
                    type="button"
                    onClick={() =>
                      setSelectedPhoto({
                        itemId: selectedItem.id,
                        photoIndex: index,
                      })
                    }
                    aria-label={`View ${photo.caption || photo.alt}`}
                    aria-current={index === selectedPhoto?.photoIndex}
                    className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-md border-2 ${
                      index === selectedPhoto?.photoIndex
                        ? "border-white"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
