import Image from "next/image";
import Link from "next/link";
import type { CtaData } from "@/types/templates.types";
import { container, lightButtonClass, lightOutlineButtonClass, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: Tone;
};

/** The last word of a page: a burgundy panel with one clear sentence and two buttons, joined to a photo of an open road */
export const Cta = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="grid bg-[var(--color-brand)] text-[var(--color-white)] lg:grid-cols-[1.5fr_1fr]">
          <div className="p-5 sm:p-10 lg:p-14">
            <h2 className="text-balance font-display text-[clamp(1.18rem,4.4vw,1.55rem)] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[1.85rem] lg:text-[3.1rem] lg:leading-[1.1]">{data.title}</h2>
            <p className="mt-4 max-w-[32rem] text-pretty text-[1.05rem] leading-[1.6] text-[var(--color-white-80)]">{data.text}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={data.primaryButton.url} className={lightButtonClass}>
                {data.primaryButton.text}
              </Link>
              <a href={data.secondaryButton.url} className={lightOutlineButtonClass}>
                {data.secondaryButton.text}
              </a>
            </div>
          </div>
          <div className="relative h-52 overflow-hidden sm:h-64 lg:h-auto">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover object-[50%_60%]" />
          </div>
        </div>
      </div>
    </section>
  );
};
