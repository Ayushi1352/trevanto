import Image from "next/image";
import type { TripTypeDetailData } from "@/types/templates.types";
import { CheckList } from "@/components/ui/CheckList";
import { bodyText, cardTitle, container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: TripTypeDetailData;
};

/** One kind of trip: what it is like on the left with the packing list under it, its photo on the right */
export const TripTypeDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[1.15fr_1fr] lg:gap-16`}>
        <div>
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <div className="mt-5 space-y-4 lg:mt-6">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph} className={bodyText}>
                {paragraph}
              </p>
            ))}
          </div>
          <h3 className={`${cardTitle} mb-4 mt-7 border-t border-[var(--color-border)] pt-6`}>{data.packTitle}</h3>
          <CheckList items={data.pack} />
        </div>
        <div className="relative h-72 overflow-hidden sm:h-96 lg:h-auto">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
};
