import Image from "next/image";
import Link from "next/link";
import type { OffersData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, smallText, toneClass, zoomImage, type Tone } from "@/components/ui/classes";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  data?: OffersData;
  tone?: Tone;
};

/** The reduced trips, three in a row: the photo, the new price in large figures with the old one beside it, and the last day to book */
export const Offers = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const { labels } = data;
  const money = (value: number) => labels.currency + formatNumber(value);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <li key={item.id} data-reveal className="group relative flex flex-col bg-[var(--card)]">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className={zoomImage} />
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-display text-[1.9rem] font-medium leading-none tracking-[-0.03em] text-[var(--color-brand)]">{money(item.now)}</span>
                  <s className="text-[1rem] text-[var(--color-text-muted)]">{money(item.was)}</s>
                  <span className="text-[0.95rem] font-semibold text-[var(--color-ink)]">{fill(labels.save, { amount: money(item.was - item.now) })}</span>
                </p>
                <h3 className={`${cardTitle} mt-4`}>
                  <Link href={item.url} aria-label={`${labels.button}: ${item.title}`} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-brand)]">
                    {item.title}
                  </Link>
                </h3>
                <p className={`${bodyText} mb-4 mt-1.5`}>{item.text}</p>
                <p className={`${smallText} mt-auto flex justify-between gap-4 border-t border-[var(--color-border)] pt-3`}>
                  <span className="whitespace-nowrap">
                    {item.days} {labels.days}
                  </span>
                  <span className="text-right">{fill(labels.ends, { date: item.ends })}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
