import type { TripTypeItem, TripTypesData } from "@/types/templates.types";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: TripTypesData;
  items?: TripTypeItem[];
  /** how many to show (the home page shows the first four) */
  limit?: number;
  tone?: Tone;
};

/** The kinds of trip, four photos in a row (two on tablets, one on phones) */
export const TripTypes = ({ data, items = [], limit, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, limit).map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard image={item.image} imageAlt={item.imageAlt} title={item.title} text={item.text} note={item.length} url={item.url} shape="aspect-[16/11] lg:aspect-[1/1]" />
            </li>
          ))}
        </ul>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
