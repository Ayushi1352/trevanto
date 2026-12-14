import type { GradesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: GradesData;
  tone?: Tone;
};

/** The walking grades as four columns on one line; two by two on tablets, one under the other on phones */
export const Grades = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const { columns } = data;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item) => (
            <li key={item.id} data-reveal className="border-t-2 border-[var(--color-brand)] pt-4">
              <h3 className={cardTitle}>{item.grade}</h3>
              <dl className="mt-3 space-y-2.5">
                {(["distance", "climb", "suits"] as const).map((key) => (
                  <div key={key}>
                    <dt className="text-[0.88rem] text-[var(--color-text-soft)]">{columns[key]}</dt>
                    <dd className="text-[1rem] font-semibold text-[var(--color-ink)]">{item[key]}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
