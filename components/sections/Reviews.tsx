import Image from "next/image";
import type { ReviewItem, ReviewsData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, smallText, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ReviewsData;
  items?: ReviewItem[];
};

/** The reviews page: the heading and every review with its trip, three in a row */
export const Reviews = ({ data, items = [] }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass.tint} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} data-reveal className="flex flex-col bg-[var(--card)]">
              <div className="relative aspect-[16/8] overflow-hidden">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="text-[0.95rem] font-semibold text-[var(--color-brand)]">{item.trip}</p>
                <blockquote className="mb-5 mt-2 text-pretty text-[1rem] leading-[1.65] text-[var(--color-text)]">{item.text}</blockquote>
                <div className="mt-auto flex items-center gap-3">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full">
                    <Image src={item.avatar} alt={item.avatarAlt} fill sizes="64px" className="object-cover" />
                  </span>
                  <p className="leading-[1.35]">
                    <span className="block font-semibold text-[var(--color-ink)]">{item.name}</span>
                    <span className={smallText}>{item.city}</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
