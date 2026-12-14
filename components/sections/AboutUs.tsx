import Image from "next/image";
import Link from "next/link";
import type { AboutUsData } from "@/types/templates.types";
import { bodyText, container, outlineButtonClass, sectionSpace, titleClass, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: AboutUsData;
  tone?: Tone;
  /** the link to the About page (off on that page itself) */
  showButton?: boolean;
};

/** Who we are: the office photo on the left; on the right the statement in two tones, two paragraphs and three figures in a row */
export const AboutUs = ({ data, tone = "main", showButton = true }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16`}>
        <div data-reveal className="relative h-60 overflow-hidden sm:h-80 lg:h-auto">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover" />
        </div>
        <div data-reveal>
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <div className="mt-5 space-y-3 lg:mt-6">
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph} className={bodyText}>
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-[var(--color-border-strong)] pt-5 lg:mt-7">
            {data.figures.map((figure) => (
              <div key={figure.id} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-[0.9rem] leading-[1.35] text-[var(--color-text-soft)]">{figure.label}</dt>
                <dd className="font-display text-[1.9rem] font-medium leading-none tracking-[-0.03em] text-[var(--color-brand)] lg:text-[2.6rem]">{figure.value}</dd>
              </div>
            ))}
          </dl>
          {showButton && (
            <Link href={data.buttonUrl} className={`${outlineButtonClass} mt-7`}>
              {data.buttonText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
