import Image from "next/image";
import Link from "next/link";
import type { BlogItem, BlogsData } from "@/types/templates.types";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, smallText, toneClass, zoomImage, type Tone } from "@/components/ui/classes";

type Props = {
  data?: BlogsData;
  items?: BlogItem[];
  tone?: Tone;
  /** where the list starts (the guide page skips the guide being read) */
  start?: number;
};

/** One guide with a large photo on the left and the next three as rows with a small photo on the right */
export const Blogs = ({ data, items = [], tone = "main", start = 0 }: Props) => {
  if (!data) return null;
  const [lead, ...rest] = items.slice(start, start + 4);
  if (!lead) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <article data-reveal className="group relative flex flex-col">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[18rem] lg:flex-1">
              <Image src={lead.image} alt={lead.imageAlt} fill sizes="(min-width: 1024px) 48vw, 92vw" className={zoomImage} />
            </div>
            <p className={`${smallText} mt-4`}>
              {lead.category}, {lead.readTime}
            </p>
            <h3 className="mt-1 font-display text-[1.45rem] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-ink)] lg:text-[1.8rem]">
              <Link href={lead.url} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-brand)]">
                {lead.title}
              </Link>
            </h3>
            <p className={`${bodyText} mt-2`}>{lead.excerpt}</p>
          </article>
          <ul className="border-t border-[var(--color-border-strong)]">
            {rest.map((item) => (
              <li key={item.id} data-reveal className="group relative grid grid-cols-[6.5rem_1fr] items-center gap-4 border-b border-[var(--color-border)] py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <div className="relative h-24 overflow-hidden sm:h-32">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 640px) 176px, 104px" className={zoomImage} />
                </div>
                <div className="min-w-0">
                  <p className={smallText}>
                    {item.category}, {item.readTime}
                  </p>
                  <h3 className={`${cardTitle} mt-1`}>
                    <Link href={item.url} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-brand)]">
                      {item.title}
                    </Link>
                  </h3>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
