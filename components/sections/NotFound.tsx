import Image from "next/image";
import Link from "next/link";
import type { NotFoundData } from "@/types/templates.types";
import { buttonClass, container, outlineButtonClass, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: NotFoundData;
};

/** The 404 page: what happened and two ways on, beside a photo of footprints in the sand */
export const NotFound = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`w-full bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16`}>
        <div>
          <p className="text-[1.05rem] font-semibold text-[var(--color-brand)]">{data.code}</p>
          <h1 className="mt-2 text-balance font-display text-[clamp(1.6rem,6vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.04em] text-[var(--color-ink)] sm:text-[2.8rem] lg:text-[4.2rem] lg:leading-[1.04]">
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h1>
          <p className="mt-4 text-[1.05rem] leading-[1.6] text-[var(--color-text-soft)]">{data.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href={data.primaryButton.url} className={buttonClass}>
              {data.primaryButton.text}
            </Link>
            <Link href={data.secondaryButton.url} className={outlineButtonClass}>
              {data.secondaryButton.text}
            </Link>
          </div>
        </div>
        <div className="relative h-60 overflow-hidden sm:h-96 lg:h-[30rem]">
          <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
};
