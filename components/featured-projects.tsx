import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/projects";

const featured = [
  { slug: "zakka-sendai", backdrop: "from-[#8fcf9f] to-[#4f9d6a]" },
  { slug: "mahalaxmi-traders", backdrop: "from-[#ffe08a] to-[#e3b23c]" },
  { slug: "web-nepal", backdrop: "from-[#b5d0fb] to-[#7ea6ea]" },
  { slug: "bloomhaven", backdrop: "from-[#f8cfe0] to-[#e59ab9]" },
];

export function FeaturedProjects() {
  return (
    <section aria-labelledby="projects-heading" className="mt-16 sm:mt-20">
      <SectionHeading
        id="projects-heading"
        title="Featured projects"
        href="/projects"
        linkLabel="All projects"
        linkClassName="text-gray-950 dark:text-white"
      />
      <ul className="mt-6 space-y-8">
        {featured.map(({ slug, backdrop }) => {
          const project = projects.find((item) => item.slug === slug);
          if (!project) return null;
          return (
            <li key={slug}>
              <Link
                href={`/projects/${slug}`}
                className="group grid gap-3.5 sm:grid-cols-[200px_1fr] sm:gap-5"
              >
                <span
                  className={`flex aspect-[1.64/1] items-center self-start rounded-md bg-gradient-to-b p-6 sm:p-3 ${backdrop}`}
                >
                  <Image
                    src={project.preview}
                    alt=""
                    width={2840}
                    height={1500}
                    sizes="(max-width: 639px) 85vw, 200px"
                    className="h-auto w-full rounded-[3px] shadow-md transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="block">
                  <span className="block text-[15px] font-semibold text-gray-900 group-hover:underline group-hover:underline-offset-4 dark:text-white">
                    {project.name}
                  </span>
                  <span className="mt-1.5 line-clamp-3 text-[15px] leading-6 text-gray-600 dark:text-gray-300">
                    {project.fullDescription}
                  </span>
                  <span className="mt-1.5 block text-[13px] text-gray-500 dark:text-gray-400">
                    {project.url
                      ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
                      : project.date}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
