import Image from "next/image";
import type { TeamData } from "@/types/templates.types";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: TeamData;
  /** how many to show (the About page shows the first four and the link to the rest) */
  limit?: number;
  tone?: Tone;
};

/** The planners, four in a row (two on tablets, one on phones, where the photo sits beside the words) */
export const Team = ({ data, limit, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={limit ? data : { title: data.title, titleHighlight: data.titleHighlight, text: data.text }} />
        <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 sm:gap-y-9 lg:grid-cols-4">
          {data.items.slice(0, limit).map((item) => (
            <li key={item.id} data-reveal className="flex gap-4 sm:block">
              <div className="relative h-36 w-28 shrink-0 overflow-hidden sm:h-auto sm:w-auto sm:aspect-[1/1.08]">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 112px" className="object-cover" />
              </div>
              <div className="min-w-0 sm:pt-4">
                <h3 className={cardTitle}>{item.name}</h3>
                <p className="mt-0.5 text-[0.95rem] font-semibold text-[var(--color-brand)]">{item.role}</p>
                <p className={`${bodyText} mt-1.5`}>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        {limit && <SectionMobileLink data={data} />}
      </div>
    </section>
  );
};
