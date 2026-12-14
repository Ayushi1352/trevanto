import type { RegionsData } from "@/types/templates.types";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: RegionsData;
  tone?: Tone;
};

/** The parts of a country worth staying in, four photos with their words underneath */
export const Regions = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard image={item.image} imageAlt={item.imageAlt} title={item.title} text={item.text} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
