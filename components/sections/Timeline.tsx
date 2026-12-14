import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
  tone?: Tone;
};

/** The company's story as a list of years: the year in large figures, the event, and what happened */
export const Timeline = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ol className="border-t border-[var(--color-border-strong)]">
          {data.items.map((item) => (
            <li key={item.id} data-reveal className="grid grid-cols-[4.5rem_1fr] gap-x-4 border-b border-[var(--color-border)] py-4 sm:grid-cols-[7rem_1fr] lg:grid-cols-[14rem_1fr_1.5fr] lg:items-baseline lg:gap-x-10">
              <p className="row-span-2 font-display text-[1.5rem] font-medium leading-[1.1] tracking-[-0.03em] text-[var(--color-brand)] lg:row-span-1 lg:text-[2.2rem]">{item.year}</p>
              <h3 className={cardTitle}>{item.title}</h3>
              <p className={`${bodyText} max-lg:mt-1`}>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
