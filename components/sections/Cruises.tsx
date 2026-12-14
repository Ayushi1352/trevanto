import Image from "next/image";
import Link from "next/link";
import type { CruisesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, textLink, toneClass, type Tone } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: CruisesData;
  tone?: Tone;
};

/** The cruises, two in a row: a wide photo, the route with the price beside it, and the four facts of the ship on one line */
export const Cruises = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const { labels } = data;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-8 gap-y-11 sm:grid-cols-2">
          {data.items.map((item) => (
            <li key={item.id} data-reveal className="flex flex-col">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 640px) 46vw, 92vw" className="object-cover" />
              </div>
              <div className="mt-4 flex-1 lg:flex lg:justify-between lg:gap-10">
                <div>
                  <h3 className={`${cardTitle} lg:!text-[1.5rem]`}>{item.title}</h3>
                  <p className={`${bodyText} mt-1.5`}>{item.text}</p>
                </div>
                <p className="mt-3 shrink-0 text-[0.9rem] leading-[1.35] text-[var(--color-text-soft)] lg:mt-0 lg:text-right">
                  {labels.price}{" "}
                  <span className="font-display text-[1.5rem] font-medium tracking-[-0.02em] text-[var(--color-ink)] lg:block">
                    {labels.currency}
                    {formatNumber(item.price)}
                  </span>{" "}
                  {labels.perPerson}
                </p>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-[var(--color-border)] pt-4 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
                {(["length", "from", "size", "season"] as const).map((key) => (
                  <div key={key}>
                    <dt className="text-[0.88rem] text-[var(--color-text-soft)]">{labels[key]}</dt>
                    <dd className="text-[0.98rem] font-semibold text-[var(--color-ink)]">{item[key]}</dd>
                  </div>
                ))}
              </dl>
              <Link href={item.url} className={`${textLink} mt-4 self-start`}>
                {labels.button}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
