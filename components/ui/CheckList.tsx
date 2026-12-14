import { Icon } from "@/components/ui/Icon";

type Props = {
  items: string[];
  icon?: string;
};

/** A plain list with a small mark before each line */
export const CheckList = ({ items, icon = "PiCheckBold" }: Props) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-[1rem] leading-[1.55] text-[var(--color-text)]">
        <Icon name={icon} className="mt-[0.3em] size-4 shrink-0 text-[var(--color-brand)]" />
        {item}
      </li>
    ))}
  </ul>
);
