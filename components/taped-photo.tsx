import Image from "next/image";

type TapedPhotoProps = {
  src: string;
  alt: string;
  caption: string;
  tape: string;
  tilt: string;
  position?: string;
};

export function TapedPhoto({ src, alt, caption, tape, tilt, position = "object-center" }: TapedPhotoProps) {
  return (
    <figure className={`relative mx-auto mt-8 max-w-[560px] ${tilt}`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 rotate-2 border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
      />
      <span
        aria-hidden="true"
        className={`absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-2 opacity-80 ${tape}`}
      />
      <div className="relative border border-gray-200 bg-white p-2.5 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
        <Image
          src={src}
          alt={alt}
          width={1600}
          height={1000}
          sizes="(max-width: 639px) 88vw, 540px"
          className={`aspect-[16/10] w-full object-cover ${position}`}
        />
        <figcaption className="pb-1 pt-3 text-center font-mono text-xs text-[#8455b3] dark:text-[#b794dd]">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}
