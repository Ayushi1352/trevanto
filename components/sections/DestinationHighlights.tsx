import Image from "next/image";
import type { DestinationHighlightsData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: DestinationHighlightsData;
  tone?: Tone;
};

/**
 * The days worth planning a trip around, as a photo mosaic: the first one large on the left, the others in a 2 x 2 grid
 * beside it, each with its place, title and line over a dark fade at the foot of the photo. On phones they stack.
 */
export const DestinationHighlights = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(2,17rem)] lg:gap-5">
          {data.items.map((item, index) => {
            const large = index === 0;
            return (
              <li
                key={item.id}
                data-reveal
                className={`group relative overflow-hidden ${large ? "aspect-[4/5] sm:col-span-2 sm:aspect-[16/10] lg:col-span-2 lg:row-span-2 lg:aspect-auto" : "aspect-[4/3] lg:aspect-auto"}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes={large ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[rgba(31,20,24,0.88)] via-[rgba(31,20,24,0.25)] to-transparent" />
                <div className={`absolute inset-x-0 bottom-0 ${large ? "p-6 lg:p-8" : "p-5"}`}>
                  <span className="inline-block bg-[var(--color-brand)] px-2.5 py-1 text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-white)]">
                    {item.tag}
                  </span>
                  <h3
                    className={`mt-3 font-display font-medium leading-[1.2] tracking-[-0.015em] text-[var(--color-white)] ${large ? "text-[1.5rem] lg:text-[1.9rem]" : "text-[1.15rem]"}`}
                  >
                    {item.title}
                  </h3>
                  <p className={`mt-1.5 leading-[1.55] text-[var(--color-white-80)] ${large ? "max-w-[30rem] text-[1rem]" : "text-[0.92rem]"}`}>{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
