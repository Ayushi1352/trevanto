import Image from "next/image";
import Link from "next/link";
import type { ServiceOverviewData } from "@/types/templates.types";
import { CheckList } from "@/components/ui/CheckList";
import { FactList } from "@/components/ui/FactList";
import { bodyText, buttonClass, cardTitle, container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: ServiceOverviewData;
};

/** A service in full: the text and what you receive on the left, the photo, the fees and the button on the right */
export const ServiceOverview = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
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
          <h3 className={`${cardTitle} mb-4 mt-7 border-t border-[var(--color-border)] pt-6`}>{data.receivesTitle}</h3>
          <CheckList items={data.receives} />
          <Link href={data.buttonUrl} className={`${buttonClass} mt-8`}>
            {data.buttonText}
          </Link>
        </div>
        <div className="flex flex-col">
          <div className="relative h-60 overflow-hidden sm:h-80 lg:h-auto lg:min-h-[16rem] lg:flex-1">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
          </div>
          <h3 className={`${cardTitle} mb-3 mt-6`}>{data.feesTitle}</h3>
          <FactList items={data.fees} />
        </div>
      </div>
    </section>
  );
};
