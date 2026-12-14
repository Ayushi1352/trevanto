import type { OpenRolesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, textLink, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: OpenRolesData;
  tone?: Tone;
};

const columns = "lg:grid lg:grid-cols-[1fr_9rem_9rem_9rem_5.5rem] lg:items-center lg:gap-6";

/**
 * The jobs that are open, as a list: one row for each, with its team, place and hours, and a link that opens an email to
 * apply. On phones and tablets a row becomes a small block with the same facts.
 */
export const OpenRoles = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const labels = data.columns;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={{ title: data.title, titleHighlight: data.titleHighlight, text: data.text }} />
        <div aria-hidden="true" className={`hidden border-b border-[var(--color-ink)] pb-3 text-[0.92rem] text-[var(--color-text-soft)] ${columns}`}>
          {[labels.role, labels.team, labels.location, labels.type].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
          {data.items.map((item) => (
            <li key={item.id} data-reveal className={`border-b border-[var(--color-border)] py-5 ${columns}`}>
              <div>
                <h3 className={cardTitle}>{item.title}</h3>
                <p className={`${bodyText} mt-1`}>{item.text}</p>
              </div>
              <p className="mt-3 text-[0.98rem] lg:mt-0">
                <span className="lg:hidden">{labels.team}: </span>
                {item.team}
              </p>
              <p className="text-[0.98rem]">
                <span className="lg:hidden">{labels.location}: </span>
                {item.location}
              </p>
              <div className="mt-2.5 flex items-baseline justify-between gap-4 lg:contents">
                <p className="text-[0.98rem] font-semibold text-[var(--color-ink)]">{item.type}</p>
                <a href={item.url} aria-label={`${data.buttonText}: ${item.title}`} className={`${textLink} lg:justify-self-end`}>
                  {data.buttonText}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
