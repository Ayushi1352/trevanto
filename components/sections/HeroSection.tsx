import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { container } from "@/components/ui/classes";

type Props = {
  data?: HeroData;
};

/**
 * The home page opens on white: a very large title with a short text beside it and a single wide banner photo below.
 */
export const HeroSection = ({ data }: Props) => {
  if (!data) return null;

  const [main] = data.photos;

  return (
    <section className="bg-[var(--color-bg-main)] pb-[var(--section-gap)] pt-8 sm:pt-10">
      <div className={container}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h1 className="text-balance font-display text-[clamp(1.6rem,6.5vw,2.2rem)] font-medium leading-[1.06] tracking-[-0.045em] text-[var(--color-ink)] sm:text-[2.9rem] lg:w-[54rem] lg:text-[4.9rem] lg:leading-[1]">{data.title}</h1>
          <p className="max-w-[34rem] text-pretty text-[1.05rem] leading-[1.6] text-[var(--color-text-soft)] lg:max-w-[22rem] lg:pb-2">{data.text}</p>
        </div>

        {main && (
          <div className="relative mt-7 h-56 overflow-hidden sm:h-80 lg:mt-8 lg:h-[23rem]">
            <Image src={main.image} alt={main.imageAlt} fill preload sizes="92vw" quality={90} className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
};
