import Link from "next/link";
import type { GroupDeparturesData, PackageItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardTitle, container, sectionSpace, textLink, toneClass, type Tone } from "@/components/ui/classes";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  data?: GroupDeparturesData;
  /** the tours, for their titles, length and price */
  packages?: PackageItem[];
  tone?: Tone;
};

const columns = "lg:grid lg:grid-cols-[8.5rem_1fr_6rem_10rem_6rem_6rem_5.5rem] lg:items-center lg:gap-6";

/**
 * The dated tours as a timetable: one row for each, with its length, leader, price and places left. On phones and tablets a row
 * becomes a small block with the same facts.
 */
export const GroupDepartures = ({ data, packages = [], tone = "main" }: Props) => {
  if (!data) return null;
  const labels = data.columns;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={{ title: data.title, titleHighlight: data.titleHighlight, text: data.text }} />
        <div aria-hidden="true" className={`hidden border-b border-[var(--color-ink)] pb-3 text-[0.92rem] text-[var(--color-text-soft)] ${columns}`}>
          {[labels.date, labels.trip, labels.days, labels.leader, labels.price, labels.places].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
          {data.items.map((item) => {
            const trip = packages.find((entry) => entry.id === item.packageId);
            if (!trip) return null;
            const full = item.places === 0;
            return (
              <li key={item.id} className={`border-b border-[var(--color-border)] py-4 ${columns}`}>
                <p className="text-[0.95rem] font-semibold text-[var(--color-brand)]">{item.date}</p>
                <h3 className={`${cardTitle} mt-0.5 lg:mt-0`}>
                  {trip.url ? (
                    <Link href={trip.url} className="transition-colors hover:text-[var(--color-brand)]">
                      {trip.title}
                    </Link>
                  ) : (
                    trip.title
                  )}
                </h3>
                <p className="mt-1.5 inline text-[0.98rem] after:content-[','] lg:mt-0 lg:block lg:after:content-none">{fill(data.daysText, { count: trip.days })}</p>{" "}
                <p className="inline text-[0.98rem] lg:block">
                  <span className="lg:hidden">{labels.leader}: </span>
                  {item.leader}
                </p>
                <div className="mt-2.5 flex items-baseline justify-between gap-4 lg:contents">
                  <p className="text-[1rem] font-semibold text-[var(--color-ink)]">
                    {data.currency}
                    {formatNumber(trip.price)}
                  </p>
                  <p className={`text-[0.98rem] ${full ? "text-[var(--color-text-muted)]" : item.places <= 3 ? "font-semibold text-[var(--color-brand)]" : ""}`}>
                    {full ? data.fullText : fill(data.placesText, { count: item.places })}
                  </p>
                  <Link href={data.buttonUrl} className={`${textLink} lg:justify-self-end`}>
                    {full ? data.waitText : data.buttonText}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
