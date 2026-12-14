import type { BlogItem, HeadingData } from "@/types/templates.types";
import { PhotoCard } from "@/components/ui/PhotoCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: HeadingData;
  items?: BlogItem[];
  tone?: Tone;
};

/** Every travel guide, three in a row (two on tablets, one on phones) */
export const BlogGrid = ({ data, items = [], tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} data-reveal>
              <PhotoCard
                image={item.image}
                imageAlt={item.imageAlt}
                title={item.title}
                text={item.excerpt}
                note={`${item.category}, ${item.date}`}
                linkText={item.readTime}
                url={item.url}
                shape="aspect-[16/11]"
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
