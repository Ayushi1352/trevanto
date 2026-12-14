"use client";

import { useState } from "react";
import type { DestinationItem, DestinationsData } from "@/types/templates.types";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: DestinationsData;
  items?: DestinationItem[];
  tone?: Tone;
};

/** Every country as a photo with its words underneath, four in a row (two on tablets, one on phones), filtered by region */
export const Destinations = ({ data, items = [], tone = "main" }: Props) => {
  const [region, setRegion] = useState("all");
  if (!data) return null;

  const { labels } = data;
  const shown = region === "all" ? items : items.filter((item) => item.region === region);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <Tabs label={data.filterLabel ?? ""} options={[{ id: "all", label: data.allLabel ?? "" }, ...(data.filters ?? [])]} selected={region} onSelect={setRegion} />
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard
                image={item.image}
                imageAlt={item.imageAlt}
                title={item.name}
                text={item.text}
                note={`${labels.season}: ${item.season}`}
                linkText={`${item.days} ${labels.days} ${labels.from} ${labels.currency}${formatNumber(item.price)}`}
                url={item.url}
                shape="aspect-[16/11] lg:aspect-[1/1]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
