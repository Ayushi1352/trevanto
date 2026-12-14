import type { LegalContentData } from "@/types/templates.types";
import { cardTitle, container, scrollMargin, sectionSpace, smallText } from "@/components/ui/classes";

type Props = {
  data?: LegalContentData;
};

/** The policy pages: the list of parts stays on the left while the text is read on the right */
export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-20`}>
        <nav aria-label={data.contentsTitle} className="lg:sticky lg:top-28 lg:self-start">
          <p className={cardTitle}>{data.contentsTitle}</p>
          <ol className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-1">
            {data.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-[0.98rem] text-[var(--color-text-soft)] underline-offset-4 hover:text-[var(--color-brand)] hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
          <p className={`${smallText} mt-5`}>{data.updatedText}</p>
        </nav>
        <div className="max-w-[48rem]">
          {data.sections.map((section) => (
            <section key={section.id} id={section.id} className={`${scrollMargin} border-t border-[var(--color-border)] py-6 first:border-t-0 first:pt-0 last:pb-0`}>
              <h2 className="font-display text-[1.45rem] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-ink)] lg:text-[1.7rem]">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-pretty text-[1rem] leading-[1.7] text-[var(--color-text)]">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};
