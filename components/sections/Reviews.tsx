import Image from "next/image";
import type { ReviewItem, ReviewsData } from "@/types/templates.types";
import { bodyText, container, sectionSpace, smallText, titleClass, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ReviewsData;
  items?: ReviewItem[];
};

/** The reviews page: the average and the four scores drawn as bars, then every review with its trip, three in a row */
export const Reviews = ({ data, items = [] }: Props) => {
  if (!data) return null;

  return (
    <>
      <section className={`${toneClass.main} ${sectionSpace}`}>
        <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-16`}>
          <div>
            <h2 className={titleClass}>
              {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
            </h2>
            <p className={`${bodyText} mt-4 max-w-[34rem]`}>{data.text}</p>
          </div>
          <dl className="space-y-3.5">
            {data.scores.map((score) => (
              <div key={score.id} className="grid grid-cols-[9.5rem_1fr_2rem] items-center gap-4 text-[0.98rem] sm:grid-cols-[11rem_1fr_2rem]">
                <dt className="text-[var(--color-text)]">{score.label}</dt>
                <dd aria-hidden="true" className="h-2 bg-[var(--color-season-quiet)]">
                  <span className="block h-full bg-[var(--color-brand)]" style={{ width: `${(score.value / data.maxScore) * 100}%` }} />
                </dd>
                <dd className="text-right font-semibold text-[var(--color-ink)]">{score.value.toFixed(1)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className={`${toneClass.tint} ${sectionSpace}`}>
        <ul className={`${container} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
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
      </section>
    </>
  );
};
