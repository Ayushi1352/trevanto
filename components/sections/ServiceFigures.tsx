import type { ServiceFiguresData } from "@/types/templates.types";
import { container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: ServiceFiguresData;
};

/**
 * What a planned trip gives you, on a deep burgundy band: the title and line on the left, and on the right the figures as
 * rows, each a big number beside its title and text, with a thin line between rows. On phones the rows sit under the title.
 */
export const ServiceFigures = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-brand-dark)] text-[var(--color-white)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.85fr_1.3fr] lg:gap-20`}>
        <div data-reveal className="lg:sticky lg:top-32 lg:self-start">
          <span aria-hidden className="block h-[3px] w-14 bg-[var(--color-blush)]" />
          <h2 className={`${titleClass} mt-6 !text-[var(--color-white)]`}>
            {data.title} <span className="lg:block text-[var(--color-blush)]">{data.titleHighlight}</span>
          </h2>
          {data.text && <p className="mt-5 text-pretty text-[1rem] leading-[1.65] text-[var(--color-white-80)]">{data.text}</p>}
        </div>
        <ul className="border-t border-[var(--color-white-25)]">
          {data.items.map((item) => (
            <li
              key={item.id}
              data-reveal
              className="grid gap-3 border-b border-[var(--color-white-25)] py-6 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-8 lg:py-7"
            >
              <p className="flex items-baseline gap-2">
                <span className="font-display text-[2.6rem] font-medium leading-none tracking-[-0.04em] text-[var(--color-blush)] lg:text-[3rem]">{item.value}</span>
                {item.unit && <span className="text-[0.95rem] font-semibold text-[var(--color-white-80)]">{item.unit}</span>}
              </p>
              <div>
                <h3 className="font-display text-[1.2rem] font-medium leading-[1.25] text-[var(--color-white)]">{item.title}</h3>
                <p className="mt-1.5 text-pretty text-[0.97rem] leading-[1.6] text-[var(--color-white-80)]">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
