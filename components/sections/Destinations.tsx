"use client";

import { useRef, useState } from "react";
import type { DestinationItem, DestinationsData, PaginationLabels } from "@/types/templates.types";
import { Pagination } from "@/components/ui/Pagination";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { container, scrollMargin, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: DestinationsData;
  items?: DestinationItem[];
  pagination?: PaginationLabels;
  tone?: Tone;
};

/** 2 rows of 4 cards on desktop before pagination */
const PER_PAGE = 8;

/** Every country as a photo with its words underneath, four in a row (two on tablets, one on phones), filtered by region with pagination */
export const Destinations = ({ data, items = [], pagination, tone = "main" }: Props) => {
  const [region, setRegion] = useState("all");
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  if (!data) return null;

  const { labels } = data;
  const picked = data.destinationIds ? data.destinationIds.flatMap((id) => items.find((item) => item.id === id) ?? []) : items;
  const filtered = region === "all" || !data.filters?.length ? picked : picked.filter((item) => item.region === region);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PER_PAGE;
  const shown = filtered.slice(start, start + PER_PAGE);

  const onSelectRegion = (nextRegion: string) => {
    setRegion(nextRegion);
    setPage(1);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={sectionRef} className={`${toneClass[tone]} ${sectionSpace} ${scrollMargin}`}>
      <div className={container}>
        <SectionHeading data={data} />
        {data.filters && data.filters.length > 0 && (
          <Tabs label={data.filterLabel ?? ""} options={[{ id: "all", label: data.allLabel ?? "" }, ...data.filters]} selected={region} onSelect={onSelectRegion} />
        )}
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard
                image={item.image}
                imageAlt={item.imageAlt}
                title={item.name}
                text={item.text}
                note={`${labels.season}: ${item.season}`}
                url={item.url}
                shape="aspect-[16/11] lg:aspect-[1/1]"
              />
            </li>
          ))}
        </ul>

        <Pagination label={data.paginationLabel} labels={pagination} currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
