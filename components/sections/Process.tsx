import type { ProcessData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: ProcessData;
  tone?: Tone;
};

/** The steps in order, four in a row (two on tablets, one on phones): a large number, the step and how long it takes */
export const Process = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal className="flex flex-col bg-[var(--card)] p-5 lg:min-h-[17rem] lg:p-6">
              <p aria-hidden="true" className="font-display text-[2.6rem] font-medium leading-none tracking-[-0.04em] text-[var(--color-brand)] lg:text-[3.2rem]">
                {index + 1}
              </p>
              <h3 className={`${cardTitle} mt-4`}>{item.title}</h3>
              <p className={`${bodyText} mb-4 mt-1.5`}>{item.text}</p>
              <p className="mt-auto border-t border-[var(--color-border)] pt-3 text-[0.95rem] font-semibold text-[var(--color-ink)]">{item.time}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
