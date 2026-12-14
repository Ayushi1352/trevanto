"use client";

import { useState } from "react";
import type { CompanyData, GiftCardsData } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { bodyText, buttonClass, container, fieldLabel, sectionSpace, titleClass } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: GiftCardsData;
  company: CompanyData;
};

/** The gift card on the left changes as the amount and the name are filled in on the right */
export const GiftCards = ({ data, company }: Props) => {
  const [amount, setAmount] = useState(data?.defaultAmount ?? 0);
  const [recipient, setRecipient] = useState("");
  const { status, name, round, sending, showMessage, onSubmit, onInput, dismiss } = useFormSubmit();
  if (!data) return null;
  const { card, fields } = data;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <p className={`${bodyText} mt-4`}>{data.text}</p>
          <div className="relative mt-7 flex aspect-[8/5] w-full max-w-[34rem] flex-col justify-between overflow-hidden bg-[var(--color-brand)] p-5 text-[var(--color-white)] shadow-[0_1.5rem_3rem_var(--color-shadow)] sm:p-8">
            {/* the road of the logo, very large, running off the card */}
            <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="absolute -bottom-[18%] -right-[6%] h-[125%] text-[var(--color-brand-deep)]">
              <path d="M14 19H50M32 19C32 35 23 34 23 50" stroke="currentColor" strokeWidth="7" />
            </svg>
            <div className="relative flex items-baseline justify-between gap-4">
              <p className="font-display text-[1.3rem] font-medium tracking-[-0.025em] sm:text-[1.6rem]">{company.logoAlt}</p>
              <p className="text-[0.95rem] text-[var(--color-white-80)]">{card.label}</p>
            </div>
            <div className="relative">
              <p className="font-display text-[3rem] font-medium leading-none tracking-[-0.045em] sm:text-[4.5rem]">
                {data.currency}
                {formatNumber(amount)}
              </p>
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-[var(--color-white-25)] pt-3 text-[0.95rem]">
                <p className="min-w-0 truncate">
                  {card.toLabel} {recipient.trim() || card.fallbackName}
                </p>
                <p className="shrink-0 text-[var(--color-white-80)]">{card.note}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[var(--color-bg-tint)] p-5 sm:p-8 lg:p-10">
          <form key={round} onSubmit={onSubmit} onInput={onInput} className="grid gap-4 sm:grid-cols-2">
            <fieldset className="sm:col-span-2">
              <legend className={fieldLabel}>{data.amountLabel}</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {data.amounts.map((value) => (
                  <label key={value} className="relative cursor-pointer">
                    <input type="radio" name="amount" value={value} checked={amount === value} onChange={() => setAmount(value)} className="peer sr-only" />
                    <span className="grid h-12 place-items-center border border-[var(--color-border-strong)] bg-[var(--color-white)] text-[1.05rem] font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] peer-checked:border-[var(--color-brand)] peer-checked:bg-[var(--color-brand)] peer-checked:text-[var(--color-white)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-brand)]">
                      {data.currency}
                      {formatNumber(value)}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Field id="gift-recipient" name="recipient" field={fields.recipient} onChange={setRecipient} />
            <Field id="gift-recipient-email" name="recipientEmail" field={fields.recipientEmail} type="email" />
            <Field id="gift-name" name="name" field={fields.name} autoComplete="name" />
            <Field id="gift-email" name="email" field={fields.email} type="email" autoComplete="email" />
            <Field id="gift-date" name="date" field={fields.date} type="date" className="sm:col-span-2" />
            <Field id="gift-message" name="message" field={fields.message} rows={3} required={false} className="sm:col-span-2" />
            <button type="submit" disabled={sending} className={`${buttonClass} sm:justify-self-start`}>
              {sending ? data.sendingText : data.buttonText}
            </button>
          </form>
          {showMessage && <FormSuccess name={name} {...data.success} leaving={status === "leaving"} onClose={dismiss} closeLabel={data.closeLabel} className="mt-4" />}
        </div>
      </div>
    </section>
  );
};
