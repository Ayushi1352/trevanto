import Image from "next/image";
import type { DestinationDetailData } from "@/types/templates.types";
import { bodyText, container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: DestinationDetailData;
};

/** A country page opens with a tall photo framed by a burgundy block on the left, and the planner's advice on the right as numbered notes */
export const DestinationDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20`}>
        <div className="relative pb-5 pl-5 sm:pb-6 sm:pl-6 lg:h-full">
          <div aria-hidden className="absolute bottom-0 left-0 h-[70%] w-[70%] bg-[var(--color-brand)]" />
          <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-full">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover object-[50%_30%]" />
          </div>
        </div>

        <div>
          <span aria-hidden className="block h-[3px] w-14 bg-[var(--color-brand)]" />
          <h2 className={`${titleClass} mt-6`}>
            {data.title} <span className="lg:block text-[var(--color-brand)]">{data.titleHighlight}</span>
          </h2>
          <ol className="mt-8 space-y-7 lg:mt-10">
            {data.paragraphs.map((paragraph, index) => (
              <li key={paragraph} className="grid grid-cols-[auto_1fr] gap-5 border-t border-[var(--color-border)] pt-7 first:border-t-0 first:pt-0">
                <span className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.03em] text-[var(--color-season-good)]">{String(index + 1).padStart(2, "0")}</span>
                <p className={bodyText}>{paragraph}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
