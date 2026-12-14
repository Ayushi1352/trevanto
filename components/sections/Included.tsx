import Image from "next/image";
import type { IncludedData } from "@/types/templates.types";
import { bodyText, cardTitle, container, sectionSpace, titleClass, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: IncludedData;
  tone?: Tone;
};

/** What comes with every trip: the title and four short texts in two columns on the left, a tall photo on the right */
export const Included = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[1.45fr_1fr] lg:gap-16`}>
        <div data-reveal>
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <p className={`${bodyText} mt-4`}>{data.text}</p>
          <ul className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-9">
            {data.items.map((item) => (
              <li key={item.id} className="border-t border-[var(--color-border-strong)] pt-4">
                <h3 className={cardTitle}>{item.title}</h3>
                <p className={`${bodyText} mt-1.5`}>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative h-72 overflow-hidden sm:h-96 lg:h-auto">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
};
