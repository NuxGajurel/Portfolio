import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";

const purple = "bg-[#ede3f8] text-[#6b3f9a] dark:bg-[#33214a] dark:text-[#cdb0ee]";
const blue = "bg-[#deebfa] text-[#235f9c] dark:bg-[#182f47] dark:text-[#9cc8f2]";
const amber = "bg-[#fbeacb] text-[#85540c] dark:bg-[#3d2c12] dark:text-[#eec27c]";
const pink = "bg-[#fbe0ea] text-[#a03060] dark:bg-[#451c2e] dark:text-[#f2a5c2]";

const work = [
  {
    name: "Avyanta Tech",
    role: "Full Stack Developer",
    period: "Apr 2026 – Present",
    pill: purple,
    logo: "/avyanta.png",
    points: [
      "Joined as an intern, my first role at a tech company",
      "Building web applications and digital solutions with the team",
    ],
    href: "https://avyantatech.com/np",
    linkLabel: "Visit Avyanta Tech",
  },
  {
    name: "Freelancer",
    role: "Freelance Web Developer",
    period: "Jan 2026 – Present",
    pill: blue,
    logo: "/work.webp",
    points: [
      "Creating websites and digital solutions for client needs",
      "Working with both national and international clients",
    ],
    href: "/projects",
    linkLabel: "See my projects",
  },
];

const education = [
  {
    name: "Bright Future Secondary School",
    detail: "+2, Computer Science",
    period: "Present",
    pill: amber,
  },
  {
    name: "The Rising English Boarding School",
    detail: "Secondary Education (SEE Batch 2082)",
    period: "2013 – 2026",
    pill: pink,
    logo: "/school.png",
  },
];

const section = "mt-10 border-t border-dashed border-gray-300 pt-10 dark:border-zinc-800";
const bodyText = "text-[15px] leading-6 text-gray-600 dark:text-gray-300";

type EntryProps = {
  name: string;
  detail: string;
  period: string;
  pill: string;
  logo?: string;
  children?: React.ReactNode;
};

function Entry({ name, detail, period, pill, logo, children }: EntryProps) {
  return (
    <li className="grid grid-cols-[40px_1fr] gap-x-3.5">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white text-sm font-semibold text-gray-600 dark:border-zinc-700"
      >
        {logo ? (
          <Image src={logo} alt="" width={80} height={80} className="h-full w-full object-cover p-0.5" />
        ) : (
          name[0]
        )}
      </span>
      <div>
        <div className="flex flex-col items-start gap-x-4 gap-y-1 sm:flex-row sm:justify-between">
          <div>
            <h3 className="text-[15px] font-semibold leading-6 text-gray-900 dark:text-white">{name}</h3>
            <p className={bodyText}>{detail}</p>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[13px] ${pill}`}>{period}</span>
        </div>
        {children}
      </div>
    </li>
  );
}

export function AboutSections() {
  return (
    <>
      <section aria-labelledby="work-heading" className={section}>
        <SectionHeading id="work-heading" title="Work" />
        <ul className="mt-5 space-y-8">
          {work.map((job) => (
            <Entry key={job.name} name={job.name} detail={job.role} period={job.period} pill={job.pill} logo={job.logo}>
              <ul className={`mt-3 list-disc space-y-1.5 pl-4 ${bodyText}`}>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Link
                href={job.href}
                target={job.href.startsWith("http") ? "_blank" : undefined}
                rel={job.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="mt-3 inline-block text-[15px] text-[#8455b3] hover:underline hover:underline-offset-4 dark:text-[#b794dd]"
              >
                {job.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            </Entry>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education-heading" className={section}>
        <SectionHeading id="education-heading" title="Education" />
        <ul className="mt-5 space-y-6">
          {education.map((school) => (
            <Entry key={school.name} {...school} />
          ))}
        </ul>
      </section>

    </>
  );
}
