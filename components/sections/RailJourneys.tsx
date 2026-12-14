import Image from "next/image";
import Link from "next/link";
import type { RailJourneysData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, container, outlineButtonClass, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: RailJourneysData;
  tone?: Tone;
};

/**
 * Each railway on its own wide row: the photo, the journey with its stations drawn on a line, and the facts with the
 * button on the right. Tablets put the facts under the text; phones stack everything.
 */
export const RailJourneys = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const { labels } = data;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul>
          {data.items.map((item) => (
            <li
              key={item.id}
              data-reveal
              className="grid gap-5 border-t border-[var(--color-border-strong)] py-7 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[1fr_1.4fr] sm:gap-7 lg:grid-cols-[22rem_1fr_15rem] lg:gap-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-[14rem]">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 40vw, 92vw" className="object-cover" />
              </div>
              <div className="min-w-0 lg:flex lg:flex-col lg:justify-between">
                <div>
                  <h3 className="font-display text-[1.4rem] font-medium leading-[1.15] tracking-[-0.025em] text-[var(--color-ink)] lg:text-[1.8rem]">{item.title}</h3>
                  <p className={`${bodyText} mt-2`}>{item.text}</p>
                </div>
                <ol className="mt-5 grid grid-cols-4">
                  {item.route.map((stop) => (
                    <li
                      key={stop}
                      className="relative pr-1.5 pt-5 text-[0.78rem] min-[360px]:text-[0.85rem] leading-[1.3] text-[var(--color-text)] before:absolute before:inset-x-0 before:top-[0.3rem] before:h-0.5 before:bg-[var(--color-season-good)] after:absolute after:left-0 after:top-0 after:size-3 after:rounded-full after:bg-[var(--color-brand)] last:before:hidden lg:text-[0.95rem]"
                    >
                      {stop}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex flex-col justify-between gap-5 sm:col-span-2 sm:flex-row sm:items-end lg:col-span-1 lg:flex-col lg:items-stretch">
                <dl className="grid grid-cols-3 gap-x-5 gap-y-2.5 sm:gap-x-10 lg:grid-cols-1">
                  {[
                    [labels.length, item.length],
                    [labels.season, item.season],
                    [`${labels.price}, ${labels.perPerson}`, `${labels.currency}${formatNumber(item.price)}`],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[0.88rem] text-[var(--color-text-soft)]">{label}</dt>
                      <dd className="text-[0.98rem] font-semibold text-[var(--color-ink)]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <Link href={item.url} className={`${outlineButtonClass} !px-4`}>
                  {labels.button}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
