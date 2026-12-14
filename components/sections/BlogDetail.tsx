import Image from "next/image";
import Link from "next/link";
import type { BlogDetailData } from "@/types/templates.types";
import { FactList } from "@/components/ui/FactList";
import { buttonClass, cardTitle, container, scrollMargin, sectionSpace, smallText } from "@/components/ui/classes";

type Props = {
  data?: BlogDetailData;
};

const paragraph = "text-pretty text-[1.05rem] leading-[1.75] text-[var(--color-text)]";

/** A travel guide: the photo, the writer and the text in a comfortable width; the contents, the costs and the planner beside it */
export const BlogDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_21rem] lg:gap-20`}>
        <article className="min-w-0">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[16/8]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 64vw, 92vw" quality={90} className="object-cover" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full">
              <Image src={data.author.image} alt={data.author.imageAlt} fill sizes="64px" className="object-cover" />
            </span>
            <p className="leading-[1.4]">
              <span className="block font-semibold text-[var(--color-ink)]">{data.author.name}</span>
              <span className={smallText}>
                {data.date}, {data.readTime}
              </span>
            </p>
          </div>
          <p className={`${paragraph} mt-6`}>{data.intro}</p>
          {data.sections.map((section, index) => (
            <div key={section.id} id={section.id} className={scrollMargin}>
              <h2 className="mt-8 font-display text-[1.5rem] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-ink)] lg:text-[1.75rem]">{section.title}</h2>
              <p className={`${paragraph} mt-3`}>{section.text}</p>
              {index === 1 && (
                <blockquote className="mt-8 border-y border-[var(--color-brand)] py-6 text-balance font-display text-[1.35rem] font-medium leading-[1.35] tracking-[-0.025em] text-[var(--color-brand)] lg:text-[1.7rem]">
                  {data.quote}
                </blockquote>
              )}
            </div>
          ))}
        </article>
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <nav aria-label={data.contentsTitle} className="hidden lg:block">
            <p className={cardTitle}>{data.contentsTitle}</p>
            <ul className="mt-3 space-y-2">
              {data.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-[0.98rem] leading-[1.45] text-[var(--color-text-soft)] underline-offset-4 hover:text-[var(--color-brand)] hover:underline">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={`${cardTitle} mb-3`}>{data.budgetTitle}</p>
            <FactList items={data.budget} />
            <p className={`${smallText} mt-3`}>{data.budgetNote}</p>
          </div>
          <div className="bg-[var(--color-bg-tint)] p-6">
            <p className={cardTitle}>{data.cta.title}</p>
            <p className={`${smallText} mt-1`}>{data.cta.text}</p>
            <Link href={data.cta.buttonUrl} className={`${buttonClass} mt-4 w-full`}>
              {data.cta.buttonText}
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
