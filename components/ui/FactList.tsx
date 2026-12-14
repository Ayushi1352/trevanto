import type { FactItem } from "@/types/templates.types";

type Props = {
  items: FactItem[];
  className?: string;
};

/** Short facts as rows: the label on the left, the value on the right, a thin line between rows */
export const FactList = ({ items, className = "" }: Props) => (
  <dl className={`border-t border-[var(--color-border)] ${className}`}>
    {items.map((item) => (
      <div key={item.id} className="flex items-baseline justify-between gap-6 border-b border-[var(--color-border)] py-3">
        <dt className="shrink-0 text-[0.95rem] text-[var(--color-text-soft)]">{item.label}</dt>
        <dd className="text-right text-[1rem] font-semibold text-[var(--color-ink)]">{item.value}</dd>
      </div>
    ))}
  </dl>
);
