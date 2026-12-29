import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

type SectionHeadingProps = {
  id: string;
  title: string;
  href?: string;
  linkLabel?: string;
  linkClassName?: string;
};

export function SectionHeading({
  id,
  title,
  href,
  linkLabel,
  linkClassName = "text-[#8455b3] dark:text-[#b794dd]",
}: SectionHeadingProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-[17px] font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className={`group inline-flex shrink-0 items-center gap-1.5 text-[15px] ${linkClassName}`}
        >
          {linkLabel}
          <FiArrowRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}
