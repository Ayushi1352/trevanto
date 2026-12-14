import Image from "next/image";
import type { ServiceOverviewData } from "@/types/templates.types";
import { bodyText, container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: ServiceOverviewData;
};

/**
 * A service in full: the story on the left (a larger opening paragraph, the rest, then a quote with a burgundy rule), and on
 * the right a photo as tall as the text, framed by a burgundy block behind its top right corner. On phones the photo comes first.
 */
export const ServiceOverview = ({ data }: Props) => {
  if (!data) return null;

  const [lead, ...rest] = data.paragraphs;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20`}>
        <div className="lg:order-2 lg:h-full">
          <div className="relative pr-5 pt-5 sm:pr-6 sm:pt-6 lg:h-full">
            <div aria-hidden className="absolute right-0 top-0 h-[70%] w-[70%] bg-[var(--color-brand)]" />
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-auto lg:h-full">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="lg:order-1">
          <span aria-hidden className="block h-[3px] w-14 bg-[var(--color-brand)]" />
          <h2 className={`${titleClass} mt-5`}>
            {data.title} <span className="block text-[var(--color-brand)]">{data.titleHighlight}</span>
          </h2>
          {lead && <p className="mt-5 text-pretty text-[1.08rem] leading-[1.6] text-[var(--color-ink)] lg:mt-6 lg:text-[1.12rem]">{lead}</p>}
          <div className="mt-4 space-y-3">
            {rest.map((paragraph) => (
              <p key={paragraph} className={bodyText}>
                {paragraph}
              </p>
            ))}
          </div>
          <figure className="mt-6 border-l-[3px] border-[var(--color-brand)] bg-[var(--color-brand-soft)] px-5 py-4">
            <blockquote className="font-display text-[1.05rem] font-medium leading-[1.45] tracking-[-0.01em] text-[var(--color-ink)]">
              &ldquo;{data.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-1.5 text-[0.9rem] font-semibold text-[var(--color-brand)]">{data.quoteName}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};
