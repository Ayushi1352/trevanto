"use client";

import { useState, type FormEvent } from "react";
import type { DestinationItem, PlanTripData, TripTypeItem } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { buttonClass, container, fieldLabel, outlineButtonClass, sectionSpace, titleClass } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: PlanTripData;
  destinations?: DestinationItem[];
  tripTypes?: TripTypeItem[];
};

/** A choice in a list of many: a square box that fills with burgundy when ticked */
const Choice = ({ name, value }: { name: string; value: string }) => (
  <label className="relative cursor-pointer">
    <input type="checkbox" name={name} value={value} className="peer sr-only" />
    <span className="block border border-[var(--color-border-strong)] bg-[var(--color-white)] px-4 py-2.5 text-[0.98rem] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] peer-checked:border-[var(--color-brand)] peer-checked:bg-[var(--color-brand)] peer-checked:text-[var(--color-white)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--color-brand)]">
      {value}
    </span>
  </label>
);

/**
 * The trip request in three steps (where, when and who, your details), all in one form so nothing typed is lost when going back. Beside it,
 * what happens after it is sent.
 */
export const PlanTrip = ({ data, destinations = [], tripTypes = [] }: Props) => {
  const { status, name, round, sending, showMessage, onSubmit, onInput, dismiss } = useFormSubmit();
  // the step belongs to one round of the form, so a form that was sent starts again at the first step
  const [progress, setProgress] = useState({ round: 0, step: 0 });
  if (!data) return null;
  const { fields, steps, aside } = data;
  const step = progress.round === round ? progress.step : 0;
  const setStep = (next: number) => setProgress({ round, step: next });
  const last = step === steps.length - 1;

  /** "Continue" checks the fields of this step first; the last step sends the form */
  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!last) {
      event.preventDefault();
      setStep(step + 1);
      return;
    }
    onSubmit(event);
  };

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-[1fr_21rem] lg:gap-16`}>
        <div className="min-w-0">
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <ol className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
            {steps.map((item, index) => (
              <li key={item.id} aria-current={index === step ? "step" : undefined} className={`border-t-4 pt-2.5 text-[0.92rem] leading-[1.3] sm:text-[1rem] ${index <= step ? "border-[var(--color-brand)] font-semibold text-[var(--color-ink)]" : "border-[var(--color-border)] text-[var(--color-text-soft)]"}`}>
                {item.title}
              </li>
            ))}
          </ol>

          <form
            key={round}
            onSubmit={submit}
            onInput={onInput}
            className="mt-6 bg-[var(--color-bg-tint)] p-5 sm:p-8 lg:min-h-[27rem] lg:p-10"
          >
            <p className="mb-5 text-[0.95rem] text-[var(--color-text-soft)]">{fill(data.stepText, { current: step + 1, total: steps.length })}</p>

            {/* only the fields of the step on screen are required, so the browser never complains about a hidden one */}
            <div className={step === 0 ? "space-y-6" : "hidden"}>
              <fieldset>
                <legend className={fieldLabel}>{data.placesLabel}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {[...destinations.map((item) => item.name), data.otherPlace].map((value) => (
                    <Choice key={value} name="places" value={value} />
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className={fieldLabel}>{data.typesLabel}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {tripTypes.map((item) => (
                    <Choice key={item.id} name="types" value={item.title} />
                  ))}
                </div>
              </fieldset>
            </div>

            <div className={step === 1 ? "grid gap-4 sm:grid-cols-2" : "hidden"}>
              <Field id="plan-month" name="month" field={fields.month} required={step === 1} />
              <Field id="plan-length" name="length" field={fields.length} required={step === 1} />
              <Field id="plan-adults" name="adults" field={fields.adults} type="number" min={1} max={14} required={step === 1} />
              <Field id="plan-children" name="children" field={fields.children} type="number" min={0} max={10} required={false} />
              <Field id="plan-budget" name="budget" field={fields.budget} required={step === 1} className="sm:col-span-2" />
            </div>

            <div className={step === 2 ? "grid gap-4 sm:grid-cols-2" : "hidden"}>
              <Field id="plan-name" name="name" field={fields.name} autoComplete="name" required={step === 2} className="sm:col-span-2" />
              <Field id="plan-email" name="email" field={fields.email} type="email" autoComplete="email" required={step === 2} />
              <Field id="plan-phone" name="phone" field={fields.phone} type="tel" autoComplete="tel" required={false} />
              <Field id="plan-message" name="message" field={fields.message} rows={4} required={false} className="sm:col-span-2" />
            </div>

            <div className="mt-7 flex gap-3">
              {step > 0 && (
                <button type="button" onClick={() => setStep(step - 1)} disabled={sending} className={outlineButtonClass}>
                  {data.backText}
                </button>
              )}
              <button type="submit" disabled={sending} className={buttonClass}>
                {sending ? data.sendingText : last ? data.submitText : data.nextText}
              </button>
            </div>
          </form>
          {showMessage && (
            <FormSuccess
              name={name}
              {...data.success}
              leaving={status === "leaving"}
              onClose={dismiss}
              closeLabel={data.closeLabel}
              className="mt-4"
            />
          )}
        </div>

        <aside className="lg:pt-2">
          <h2 className="font-display text-[1.45rem] font-medium tracking-[-0.025em] text-[var(--color-ink)]">{aside.title}</h2>
          <ol className="mt-4 border-t border-[var(--color-border-strong)]">
            {aside.items.map((item, index) => (
              <li key={item} className="flex gap-4 border-b border-[var(--color-border)] py-3.5 text-[1rem] leading-[1.5]">
                <span aria-hidden="true" className="font-semibold text-[var(--color-brand)]">
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-[1rem] text-[var(--color-text-soft)]">
            {aside.helpText}{" "}
            <a href={aside.helpUrl} className="whitespace-nowrap font-semibold text-[var(--color-brand)] underline-offset-4 hover:underline">
              {aside.helpLabel}
            </a>
          </p>
        </aside>
      </div>
    </section>
  );
};
