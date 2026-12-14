import Link from "next/link";
import type { ContactRoutesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { bodyText, cardTitle, container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: ContactRoutesData;
  tone?: Tone;
};

/**
 * Who to contact for what: four cards, each with a burgundy rule on top, the subject, a line, how fast the reply comes and a
 * link at the foot. The whole card is the link and turns burgundy when pointed at. Two across on tablets, one on phones.
 */
export const ContactRoutes = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {data.items.map((item) => (
            <li key={item.id} data-reveal>
              <article className="group relative flex h-full flex-col border-t-[3px] border-[var(--color-brand)] bg-[var(--card)] p-6 transition-colors duration-300 hover:bg-[var(--color-brand)] lg:p-7">
                <p className="inline-flex items-center gap-2 self-start bg-[var(--color-brand-soft)] px-2.5 py-1 text-[0.82rem] font-semibold text-[var(--color-brand)] transition-colors duration-300 group-hover:bg-[var(--color-white-10)] group-hover:text-[var(--color-white)]">
                  <Icon name="PiClock" className="size-4" />
                  {item.reply}
                </p>
                <h3 className={`${cardTitle} mt-5 transition-colors duration-300 group-hover:!text-[var(--color-white)]`}>
                  <Link href={item.url} className="after:absolute after:inset-0">
                    {item.title}
                  </Link>
                </h3>
                <p className={`${bodyText} mt-2 transition-colors duration-300 group-hover:!text-[var(--color-white-80)]`}>{item.text}</p>
                <span aria-hidden="true" className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.95rem] font-semibold text-[var(--color-brand)] transition-colors duration-300 group-hover:text-[var(--color-white)]">
                  {item.linkText}
                  <Icon name="PiArrowRightBold" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
