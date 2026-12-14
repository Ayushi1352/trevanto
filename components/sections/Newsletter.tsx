"use client";

import type { NewsletterData } from "@/types/templates.types";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { buttonClass, fieldClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: NewsletterData;
};

/** The first row of the footer: what the monthly email is on the left, one field and a button on the right */
export const Newsletter = ({ data }: Props) => {
  const { status, round, sending, showMessage, onSubmit, onInput, dismiss } = useFormSubmit();
  if (!data) return null;

  return (
    <div className="flex flex-col gap-5 border-b border-[var(--color-border-strong)] pb-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div>
        <p className="font-display text-[1.5rem] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-ink)] lg:text-[1.75rem]">{data.title}</p>
        <p className="mt-1 text-[1rem] text-[var(--color-text-soft)]">{data.text}</p>
      </div>
      <div className="w-full lg:max-w-[32rem]">
        <form key={round} onSubmit={onSubmit} onInput={onInput} className="flex flex-col gap-3 sm:flex-row sm:gap-0">
          <input type="email" name="email" required autoComplete="email" aria-label={data.label} placeholder={data.placeholder} className={fieldClass} />
          <button type="submit" disabled={sending} className={`${buttonClass} shrink-0`}>
            {sending ? data.sendingText : data.button}
          </button>
        </form>
        {showMessage && <FormSuccess name="" {...data.success} leaving={status === "leaving"} onClose={dismiss} closeLabel={data.closeLabel} className="mt-3" />}
      </div>
    </div>
  );
};
