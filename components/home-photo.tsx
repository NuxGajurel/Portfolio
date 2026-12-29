import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/section-heading";

export function HomePhoto() {
  return (
    <section aria-labelledby="photos-heading" className="mt-16 sm:mt-20">
      <SectionHeading id="photos-heading" title="Photos" href="/photos" linkLabel="All photos" />
      <figure className="mt-6">
        <Link href="/photos" className="block overflow-hidden rounded-md">
          <Image
            src="/school.jpg"
            alt="Nux and three friends in school uniform on their last day of school"
            width={4208}
            height={3120}
            sizes="(max-width: 760px) 92vw, 712px"
            className="aspect-[16/10] w-full object-cover object-[50%_40%]"
          />
        </Link>
        <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
          Last day of school with Kashal, Puskar and Siddhanta
        </figcaption>
      </figure>
    </section>
  );
}
