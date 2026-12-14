"use client";

import { useState } from "react";
import type { VisaHelpData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardTitle, container, fieldClass, sectionSpace, smallText, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: VisaHelpData;
  tone?: Tone;
};

const columns = "lg:grid lg:grid-cols-[12rem_1.1fr_1fr_1.2fr] lg:items-baseline lg:gap-8";

/** The entry rules as a table with a search box above it; on phones and tablets each country is a small block */
export const VisaHelp = ({ data, tone = "main" }: Props) => {
  const [search, setSearch] = useState("");
  if (!data) return null;
  const labels = data.columns;
  const shown = data.items.filter((item) => item.country.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <div className="relative max-w-[26rem]">
          <Icon name="PiMagnifyingGlassBold" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--color-text-soft)]" />
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} aria-label={data.searchLabel} placeholder={data.searchPlaceholder} className={`${fieldClass} appearance-none pl-12`} />
        </div>
        <div aria-hidden="true" className={`mt-7 hidden border-b border-[var(--color-ink)] pb-3 text-[0.92rem] text-[var(--color-text-soft)] ${columns}`}>
          {Object.entries(labels).map(([key, label]) => (
            <span key={key}>{label}</span>
          ))}
        </div>
        <ul className="grid max-lg:mt-5 max-lg:border-t max-lg:border-[var(--color-border-strong)] sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
          {shown.map((item) => (
            <li key={item.id} className={`border-b border-[var(--color-border)] py-4 ${columns}`}>
              <h3 className={cardTitle}>{item.country}</h3>
              <p className="text-[1rem] font-semibold text-[var(--color-ink)] max-lg:mt-1">{item.entry}</p>
              <p className="text-[0.98rem] max-lg:mt-1">
                <span className="text-[var(--color-text-soft)] lg:hidden">{labels.passport}: </span>
                {item.passport}
              </p>
              <p className="text-[0.98rem] max-lg:mt-0.5">
                <span className="text-[var(--color-text-soft)] lg:hidden">{labels.apply}: </span>
                {item.apply}
              </p>
            </li>
          ))}
        </ul>
        {shown.length === 0 && <p className="py-5 text-[1rem]">{data.emptyText}</p>}
        <p className={`${smallText} mt-5 max-w-[46rem]`}>{data.note}</p>
      </div>
    </section>
  );
};
