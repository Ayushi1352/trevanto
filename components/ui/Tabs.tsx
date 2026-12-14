"use client";

import type { OptionItem } from "@/types/templates.types";
import { tabClass } from "@/components/ui/classes";

type Props = {
  label: string;
  options: OptionItem[];
  selected: string;
  onSelect: (id: string) => void;
};

/** A row of words that filters the list below it; on narrow screens the row wraps, so nothing is cut */
export const Tabs = ({ label, options, selected, onSelect }: Props) => (
  <div role="group" aria-label={label} className="mb-7 flex flex-wrap gap-x-6 gap-y-1 border-b border-[var(--color-border)] sm:gap-x-8 lg:mb-8">
    {options.map((option) => (
      <button key={option.id} type="button" aria-pressed={selected === option.id} onClick={() => onSelect(option.id)} className={`-mb-px ${tabClass(selected === option.id)}`}>
        {option.label}
      </button>
    ))}
  </div>
);
