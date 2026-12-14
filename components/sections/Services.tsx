import type { ServiceItem, ServicesData } from "@/types/templates.types";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: ServicesData;
  items?: ServiceItem[];
  tone?: Tone;
};

/** The services, four in a row (two on tablets, one on phones). With serviceIds in the data only those are shown. */
export const Services = ({ data, items = [], tone = "main" }: Props) => {
  if (!data) return null;
  const shown = data.serviceIds ? items.filter((item) => data.serviceIds?.includes(item.id)) : items;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard image={item.image} imageAlt={item.imageAlt} title={item.title} text={item.text} linkText={data.linkText} url={item.url} />
            </li>
          ))}
        </ul>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
