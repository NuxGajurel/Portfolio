import Image from "next/image";

import { SectionHeading } from "@/components/section-heading";

const logos = [
  { name: "Zakka Sendai", src: "/logo (2).jpg", width: 1080, height: 1080, size: "h-14" },
  {
    name: "Mahalaxmi Traders",
    src: "/maha.png",
    width: 603,
    height: 414,
    size: "h-14",
    href: "https://mahalaxmitraders.com/",
  },
  {
    name: "Avyanta Tech",
    src: "/avyanta.png",
    width: 500,
    height: 500,
    size: "h-14",
    href: "https://avyantatech.com/np",
  },
  {
    name: "K logo",
    src: "/logo-icon-light copy.png",
    width: 500,
    height: 500,
    size: "h-14",
  },
];

export function TrustedBy() {
  return (
    <section aria-labelledby="trusted-heading" className="mt-8 sm:mt-10">
      <SectionHeading id="trusted-heading" title="Trusted by" />
      <p className="mt-2 text-[15px] leading-7 text-gray-600 dark:text-gray-300">
        I&apos;ve worked on projects for both national and international clients, building websites
        and digital solutions for different needs.
      </p>
      <ul className="mt-8 grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-x-8">
        {logos.map((logo) => {
          // Keep the logos monochrome by default; hover restores each original image.
          const image = (
            <Image
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              sizes="(max-width: 639px) 120px, 160px"
              className={`${logo.size} max-w-32 w-full object-contain opacity-70 mix-blend-multiply grayscale transition duration-300 hover:opacity-100 hover:mix-blend-normal hover:grayscale-0 dark:mix-blend-screen dark:invert dark:hover:mix-blend-normal dark:hover:invert-0`}
            />
          );
          return (
            <li key={logo.name} className="flex h-16 w-full items-center justify-center">
              {logo.href ? (
                <a href={logo.href} target="_blank" rel="noopener noreferrer" className="block">
                  {image}
                </a>
              ) : (
                image
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
