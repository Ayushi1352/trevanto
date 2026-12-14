"use client";

import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import type { PackageItem, PackagesData, PaginationLabels } from "@/types/templates.types";
import { PackageCard } from "@/components/ui/PackageCard";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { container, scrollMargin, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: PackagesData;
  items?: PackageItem[];
  pagination?: PaginationLabels;
  tone?: Tone;
  /** the region chosen first */
  region?: string;
};

/** 3 rows of 2 cards on tablet and desktop before pagination */
const PER_PAGE = 6;

/**
 * Tours as tickets, two in a row (one on phones). With packageIds in the data it shows just those; with filters it shows
 * every tour with the region tabs above and pagination after 3 rows.
 */
export const Packages = ({ data, items = [], pagination, tone = "main", region: firstRegion = "all" }: Props) => {
  const [region, setRegion] = useState(firstRegion);
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  if (!data) return null;

  const picked = data.packageIds ? data.packageIds.flatMap((id) => items.find((item) => item.id === id) ?? []) : items;
  const filtered = region === "all" ? picked : picked.filter((item) => item.region === region);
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
        {data.filters && <Tabs label={data.filterLabel ?? ""} options={[{ id: "all", label: data.allLabel ?? "" }, ...data.filters]} selected={region} onSelect={onSelectRegion} />}
        <ul className="grid gap-5 sm:grid-cols-2">
          {shown.map((item) => (
            <li key={item.id} data-reveal>
              <PackageCard item={item} labels={data.labels} />
            </li>
          ))}
        </ul>
        <Pagination label={data.paginationLabel} labels={pagination} currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};

/** The same list after a search on the home page: ?where, ?length and ?budget in the address narrow it first */
export const PackagesSearch = ({ items = [], ...props }: Props) => {
  const params = useSearchParams();
  const length = Number(params.get("length")) || Infinity;
  const budget = Number(params.get("budget")) || Infinity;

  return <Packages key={params.toString()} {...props} items={items.filter((item) => item.days <= length && item.price < budget)} region={params.get("where") ?? "all"} />;
};
