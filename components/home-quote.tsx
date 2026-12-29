import Image from "next/image";

export function HomeQuote() {
  return (
    <figure className="mt-16 flex flex-col gap-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 24"
          className="mt-1 h-6 w-8 shrink-0 fill-[#9568c0]"
        >
          <path d="M13 0C5.500 2.500 0 8.500 0 16a7 7 0 1 0 7-7h-.6C7.600 6 10 3.600 14 2zM31 0C23.500 2.500 18 8.500 18 16a7 7 0 1 0 7-7h-.6C25.600 6 28 3.600 32 2z" />
        </svg>
        <div>
          <blockquote className="text-[18px] font-light leading-[1.35] tracking-tight text-gray-900 dark:text-white sm:text-[28px]">
            Build it small, break it twice,
            <br />
            fix it till it feels just right.
            <br />
            Keep the parts that make you smile
            <br />
            and turn off the bedroom light.
          </blockquote>
          <figcaption className="mt-3 text-[15px] font-semibold text-[#8455b3] dark:text-[#b794dd]">
            — Nux, after a late night of code
          </figcaption>
        </div>
      </div>
      {/* Clipped to a circle so the turning corners never widen the page. */}
      <span className="block h-[108px] w-[108px] shrink-0 self-end overflow-hidden rounded-full sm:self-center">
        <Image
          src="/pink-floyd-cd.png"
          alt="Pink Floyd, Wish You Were Here CD"
          width={500}
          height={500}
          sizes="120px"
          className="h-full w-full motion-safe:animate-[spin_16s_linear_infinite]"
        />
      </span>
    </figure>
  );
}
