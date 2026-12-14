import Image from "next/image";
import type { JourneyData } from "@/types/templates.types";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: JourneyData;
  tone?: Tone;
};

/**
 * One route told by its stops: a wide photo, and under it the stops on one line from left to right, each with its days. On phones
 * the line runs down the left side.
 */
export const Journey = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <div data-reveal className="relative h-56 overflow-hidden sm:h-80 lg:h-[22rem]">
          <Image src={data.image} alt={data.imageAlt} fill sizes="92vw" quality={90} className="object-cover object-[50%_62%]" />
        </div>
        <ol className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4 lg:gap-0">
          {data.stops.map((stop) => (
            <li
              key={stop.id}
              data-reveal
              className="relative pl-7 before:absolute before:bottom-[-1.5rem] before:left-[0.3rem] before:top-2 before:w-0.5 before:bg-[var(--color-season-good)] after:absolute after:left-0 after:top-[0.4rem] after:size-3 after:rounded-full after:bg-[var(--color-brand)] last:before:hidden sm:pl-0 sm:pr-6 sm:pt-7 sm:before:bottom-auto sm:before:left-0 sm:before:right-0 sm:before:top-[0.3rem] sm:before:h-0.5 sm:before:w-auto sm:after:top-0 sm:last:before:block"
            >
              <p className="text-[0.92rem] font-semibold text-[var(--color-brand)]">{stop.days}</p>
              <h3 className={`${cardTitle} mt-0.5`}>{stop.title}</h3>
              <p className={`${bodyText} mt-1.5`}>{stop.text}</p>
            </li>
          ))}
        </ol>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
