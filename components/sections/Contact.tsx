"use client";

import type { CompanyData, ContactData } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { bodyText, buttonClass, cardTitle, container, sectionSpace, titleClass } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: ContactData;
  company: CompanyData;
};

/** The contact details and the map on the left, the message form on grey on the right; both sides end level */
export const Contact = ({ data, company }: Props) => {
  const { status, name, round, sending, showMessage, onSubmit, onInput, dismiss } = useFormSubmit();
  if (!data) return null;
  const { form } = data;
  const { fields } = form;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-9 lg:grid-cols-2 lg:gap-16`}>
        <div className="flex flex-col">
          <h2 className={titleClass}>
            {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
          </h2>
          <p className={`${bodyText} mt-4`}>{data.text}</p>
          <dl className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {company.contactItems
              .filter((item) => data.contactIds.includes(item.id))
              .map((item) => (
                <div key={item.id} className="flex gap-3">
                  <Icon name={item.icon} className="mt-0.5 size-6 shrink-0 text-[var(--color-brand)]" />
                  <div className="min-w-0">
                    <dt className="text-[0.9rem] text-[var(--color-text-soft)]">{item.title}</dt>
                    <dd className="whitespace-pre-line text-[1rem] font-semibold leading-[1.5] text-[var(--color-ink)]">
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className="underline-offset-4 hover:text-[var(--color-brand)] hover:underline">
                          {item.lines.join("\n")}
                        </a>
                      ) : (
                        item.lines.join("\n")
                      )}
                    </dd>
                  </div>
                </div>
              ))}
          </dl>
          <div className="relative mt-7 h-60 overflow-hidden bg-[var(--color-bg-tint)] lg:h-auto lg:min-h-[14rem] lg:flex-1">
            <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0" />
          </div>
        </div>
        <div className="bg-[var(--color-bg-tint)] p-5 sm:p-8 lg:p-10">
          <h3 className={`${cardTitle} mb-5 !text-[1.6rem]`}>{form.title}</h3>
          <form key={round} onSubmit={onSubmit} onInput={onInput} className="grid gap-4 sm:grid-cols-2">
            <Field id="contact-name" name="name" field={fields.name} autoComplete="name" className="sm:col-span-2" />
            <Field id="contact-email" name="email" field={fields.email} type="email" autoComplete="email" />
            <Field id="contact-phone" name="phone" field={fields.phone} type="tel" autoComplete="tel" required={false} />
            <Field id="contact-topic" name="topic" field={fields.topic} className="sm:col-span-2" />
            <Field id="contact-message" name="message" field={fields.message} rows={5} className="sm:col-span-2" />
            <button type="submit" disabled={sending} className={`${buttonClass} sm:justify-self-start`}>
              {sending ? form.sendingText : form.buttonText}
            </button>
          </form>
          {showMessage && <FormSuccess name={name} {...form.success} leaving={status === "leaving"} onClose={dismiss} closeLabel={form.closeLabel} className="mt-4" />}
        </div>
      </div>
    </section>
  );
};
