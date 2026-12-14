import Image from "next/image";
import type { DestinationDetailData, DestinationItem, SeasonChartData } from "@/types/templates.types";
import { FactList } from "@/components/ui/FactList";
import { SeasonStrip } from "@/components/ui/SeasonStrip";
import { bodyText, container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: DestinationDetailData;
  /** the country, for its twelve months */
  destination?: DestinationItem;
  season?: SeasonChartData;
};

/** A country page opens with the planner's advice and the useful facts on the left, the photo and the twelve months on the right */
export const DestinationDetail = ({ data, destination, season }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[1.2fr_1fr] lg:gap-16`}>
        <div>
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <div className="mt-5 space-y-4 lg:mt-6">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph} className={bodyText}>
                {paragraph}
              </p>
            ))}
          </div>
          <FactList items={data.facts} className="mt-7" />
        </div>
        <div className="flex flex-col">
          <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto lg:flex-1">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover object-[50%_30%]" />
          </div>
          {destination && season && (
            <div className="mt-5">
              <SeasonStrip values={destination.months} months={season.months} legend={season.legend} showMonths />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
