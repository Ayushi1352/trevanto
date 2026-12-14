import type { DestinationItem, SeasonChartData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SeasonLegend, SeasonStrip } from "@/components/ui/SeasonStrip";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: SeasonChartData;
  destinations?: DestinationItem[];
  tone?: Tone;
};

/** The whole year: a row for every country and twelve cells in three colours. On phones the country sits above its cells. */
export const SeasonChart = ({ data, destinations = [], tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <SeasonLegend legend={data.legend} />
        <div className="mt-6">
          <div aria-hidden="true" className="hidden grid-cols-[12rem_1fr] pb-2 text-[0.92rem] text-[var(--color-text-soft)] sm:grid lg:grid-cols-[16rem_1fr]">
            <span>{data.countryLabel}</span>
            <span className="grid grid-cols-12 gap-[3px] text-center">
              {data.months.map((month) => (
                <span key={month.id}>{month.short}</span>
              ))}
            </span>
          </div>
          <ul className="border-t border-[var(--color-border-strong)]">
            {destinations.map((item) => (
              <li key={item.id} className="border-b border-[var(--color-border)] py-3 sm:grid sm:grid-cols-[12rem_1fr] sm:items-center lg:grid-cols-[16rem_1fr]">
                <h3 className="mb-2 font-display text-[1.15rem] font-medium tracking-[-0.015em] text-[var(--color-ink)] sm:mb-0">{item.name}</h3>
                <div className="sm:hidden">
                  <SeasonStrip values={item.months} months={data.months} legend={data.legend} showMonths />
                </div>
                <div className="hidden sm:block">
                  <SeasonStrip values={item.months} months={data.months} legend={data.legend} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
