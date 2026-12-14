import type { MonthItem, OptionItem } from "@/types/templates.types";

type Props = {
  /** "best", "good" or "quiet" for each month */
  values: string[];
  months: MonthItem[];
  legend: OptionItem[];
  /** the months' letters above the cells */
  showMonths?: boolean;
};

/** the colour of a month in the season chart */
export const seasonColor: Record<string, string> = {
  best: "bg-[var(--color-season-best)]",
  good: "bg-[var(--color-season-good)]",
  quiet: "bg-[var(--color-season-quiet)]",
};

/** Twelve cells, one for each month, in the colour of how good it is for a visit */
export const SeasonStrip = ({ values, months, legend, showMonths }: Props) => (
  <ul className="grid grid-cols-12 gap-[3px]">
    {months.map((month, index) => (
      <li key={month.id}>
        {showMonths && (
          <span aria-hidden="true" className="mb-1.5 block text-center text-[0.8rem] text-[var(--color-text-soft)]">
            {month.short.slice(0, 1)}
          </span>
        )}
        <span className={`block h-7 ${seasonColor[values[index]]}`} />
        <span className="sr-only">
          {month.name}: {legend.find((item) => item.id === values[index])?.label}
        </span>
      </li>
    ))}
  </ul>
);

/** What the three colours mean */
export const SeasonLegend = ({ legend }: { legend: OptionItem[] }) => (
  <ul className="flex flex-wrap gap-x-7 gap-y-2">
    {legend.map((item) => (
      <li key={item.id} className="flex items-center gap-2.5 text-[0.92rem] text-[var(--color-text-soft)]">
        <span aria-hidden="true" className={`size-4 ${seasonColor[item.id]}`} />
        {item.label}
      </li>
    ))}
  </ul>
);
