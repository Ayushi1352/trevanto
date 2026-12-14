"use client";

import { useId } from "react";
import type { BookingData, PackageItem } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { bodyText, buttonClass, container, sectionSpace, titleClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: BookingData;
  /** every package, for the list of trips */
  trips?: PackageItem[];
};

/**
 * The booking page. On the left the form on cool grey, with a burgundy rule on top: name, email, phone and trip, start date
 * and travellers (two by two; one column on phones) and the burgundy button. On the right, the same width and as tall as
 * the form, a deep burgundy panel: why book with us as numbered points, and at its foot the phone number to call. A dummy:
 * it shows a sending state and the thank-you note.
 */
export const Booking = ({ data, trips = [] }: Props) => {
  const id = useId();
  const { status, name, round, sending, showMessage, onSubmit, onInput, dismiss } = useFormSubmit();
  if (!data) return null;
  const f = data.fields;
  const tripField = { ...f.trip, options: [...trips.map((trip) => `${trip.title}, ${trip.country}`), data.otherTrip] };

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-2 lg:gap-8`}>
        <div data-reveal className="min-w-0 border-t-4 border-[var(--color-brand)] bg-[var(--color-bg-tint)] p-5 sm:p-7 lg:px-9 lg:py-8">
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          {data.text && <p className={`${bodyText} mt-3 max-w-[44rem]`}>{data.text}</p>}

          <form key={round} onSubmit={onSubmit} onInput={onInput} className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-x-4">
            <Field id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
            <Field id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
            <Field id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
            <Field id={`${id}-trip`} name="trip" field={tripField} />
            <Field id={`${id}-date`} name="date" field={f.date} type="date" />
            <Field id={`${id}-travellers`} name="travellers" field={f.travellers} />
            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className={`${buttonClass} w-full sm:w-auto`}>
                {sending ? data.sendingText : data.buttonText}
                {!sending && <Icon name="PiArrowRightBold" className="size-4" />}
              </button>
            </div>
          </form>
          {showMessage && (
            <FormSuccess name={name} {...data.success} leaving={status === "leaving"} onClose={dismiss} closeLabel={data.closeLabel} className="mt-6" />
          )}
        </div>

        <aside data-reveal className="flex flex-col bg-[var(--color-brand-dark)] p-6 text-[var(--color-white)] sm:p-7 lg:px-8 lg:py-8">
          <span aria-hidden className="block h-[3px] w-12 bg-[var(--color-blush)]" />
          <h2 className="mt-4 font-display text-[1.5rem] font-medium leading-[1.2] tracking-[-0.025em] text-[var(--color-white)] lg:text-[1.6rem]">{data.side.title}</h2>
          <ol className="mt-5 grid gap-5 sm:grid-cols-2 lg:flex-1 lg:grid-cols-1 lg:content-evenly">
            {data.side.items.map((item, index) => (
              <li key={item.id} className="flex gap-4">
                <span aria-hidden className="w-8 shrink-0 font-display text-[1.25rem] font-medium leading-[1.2] text-[var(--color-blush)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-[1.02rem] font-semibold text-[var(--color-white)]">{item.title}</span>
                  <span className="mt-0.5 block text-[0.93rem] leading-[1.5] text-[var(--color-white-80)]">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <a href={data.side.helpUrl} className="group mt-6 flex items-center gap-4 border-t border-[var(--color-white-25)] pt-5">
            <span className="grid size-12 shrink-0 place-items-center bg-[var(--color-white)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-blush)] group-hover:text-[var(--color-ink)]">
              <Icon name="PiPhone" className="size-6" />
            </span>
            <span>
              <span className="block text-[0.9rem] text-[var(--color-white-80)]">{data.side.helpTitle}</span>
              <span className="block font-display text-[1.35rem] font-medium text-[var(--color-white)] group-hover:text-[var(--color-blush)]">{data.side.helpText}</span>
            </span>
          </a>
        </aside>
      </div>
    </section>
  );
};
