"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PackageItem, PackagesData } from "@/types/templates.types";
import { PackageCard } from "@/components/ui/PackageCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: PackagesData;
  items?: PackageItem[];
  tone?: Tone;
  /** the region chosen first */
  region?: string;
};

/**
 * Tours as tickets, two in a row (one on phones). With packageIds in the data it shows just those; with filters it shows
 * every tour with the region tabs above.
 */
export const Packages = ({ data, items = [], tone = "main", region: firstRegion = "all" }: Props) => {
  const [region, setRegion] = useState(firstRegion);
  if (!data) return null;

  const picked = data.packageIds ? data.packageIds.flatMap((id) => items.find((item) => item.id === id) ?? []) : items;
  const shown = region === "all" ? picked : picked.filter((item) => item.region === region);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        {data.filters && <Tabs label={data.filterLabel ?? ""} options={[{ id: "all", label: data.allLabel ?? "" }, ...data.filters]} selected={region} onSelect={setRegion} />}
        <ul className="grid gap-5 sm:grid-cols-2">
          {shown.map((item) => (
            <li key={item.id} data-reveal>
              <PackageCard item={item} labels={data.labels} />
            </li>
          ))}
        </ul>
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
