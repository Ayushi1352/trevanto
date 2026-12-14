import type { TextListData } from "@/types/templates.types";
import { container, sectionSpace, titleClass } from "@/components/ui/classes";

type Props = {
  data?: TextListData;
};

/** The small things to know before arriving, on a deep burgundy band: the title on the left, the numbered tips in a 2 x 2 grid on the right */
export const DestinationTips = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-brand-dark)] text-[var(--color-white)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20`}>
        <div data-reveal>
          <span aria-hidden className="block h-[3px] w-14 bg-[var(--color-blush)]" />
          <h2 className={`${titleClass} mt-6 !text-[var(--color-white)]`}>
            {data.title} <span className="lg:block text-[var(--color-blush)]">{data.titleHighlight}</span>
          </h2>
          {data.text && <p className="mt-5 text-pretty text-[1rem] leading-[1.65] text-[var(--color-white-80)]">{data.text}</p>}
        </div>
        <ol className="grid gap-px bg-[var(--color-white-25)] sm:grid-cols-2">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal className="bg-[var(--color-brand-dark)] p-6 sm:p-7 lg:p-8">
              <span className="font-display text-[1.6rem] font-medium leading-none tracking-[-0.03em] text-[var(--color-blush)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-[1.2rem] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--color-white)]">{item.title}</h3>
              <p className="mt-2 text-pretty text-[0.98rem] leading-[1.6] text-[var(--color-white-80)]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
