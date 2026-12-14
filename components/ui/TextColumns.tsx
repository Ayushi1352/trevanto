import type { TextItem } from "@/types/templates.types";
import { bodyText, cardTitle } from "@/components/ui/classes";

type Props = {
  items: TextItem[];
};

/** Short texts side by side under thin lines: four in a row, two on tablets, one on phones */
export const TextColumns = ({ items }: Props) => (
  <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 sm:gap-y-8 lg:grid-cols-4">
    {items.map((item) => (
      <li key={item.id} data-reveal className="border-t border-[var(--color-ink)] pt-4">
        <h3 className={cardTitle}>{item.title}</h3>
        <p className={`${bodyText} mt-2`}>{item.text}</p>
      </li>
    ))}
  </ul>
);
