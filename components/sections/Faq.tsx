"use client";

import Link from "next/link";
import { useState } from "react";
import type { FaqData, FaqGroup } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { bodyText, buttonClass, container, sectionSpace, titleClass, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: FaqData;
  groups?: FaqGroup[];
  tone?: Tone;
};

/**
 * Questions that open one at a time inside numbered editorial cards, centred in a single column.
 * The home page shows the few named in questionIds; the FAQ page adds subject filter buttons below the intro.
 */
export const Faq = ({ data, groups = [], tone = "main" }: Props) => {
  const [group, setGroup] = useState(groups[0]?.id ?? "");
  if (!data) return null;
  const all = groups.flatMap((item) => item.items);
  const questions = data.questionIds ? all.filter((item) => data.questionIds?.includes(item.id)) : (groups.find((item) => item.id === group)?.items ?? []);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div className="mx-auto max-w-[52rem]">
          <div data-reveal className="text-center">
            <h2 className={titleClass}>
              {data.title} <span className="text-[var(--color-text-muted)]">{data.titleHighlight}</span>
            </h2>
            <p className={`${bodyText} mx-auto mt-3 max-w-[34rem]`}>{data.text}</p>
            {data.filterLabel && (
              <div role="group" aria-label={data.filterLabel} className="mt-6 flex flex-wrap justify-center gap-2">
                {groups.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === group}
                    onClick={() => setGroup(item.id)}
                    className={`h-11 border px-5 text-[0.95rem] font-semibold transition-colors ${
                      item.id === group
                        ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]"
                        : "border-[var(--color-border-strong)] bg-[var(--card)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div key={group} data-reveal className="mt-8 space-y-3 sm:mt-10">
            {questions.map((item, index) => (
              <details
                key={item.id}
                name="faq"
                open={index === 0}
                className="group border border-[var(--color-border)] bg-[var(--card)] transition-all duration-200 hover:border-[var(--color-border-strong)] open:border-[var(--color-brand)] open:shadow-[0_0.75rem_2rem_var(--color-shadow)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-baseline gap-3.5 sm:gap-4">
                    <span className="w-6 shrink-0 text-[0.82rem] font-semibold tracking-[0.12em] text-[var(--color-text-muted)] transition-colors group-open:text-[var(--color-brand)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[1.08rem] font-medium leading-[1.3] tracking-[-0.015em] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] group-open:text-[var(--color-brand)] lg:text-[1.2rem]">
                      {item.question}
                    </span>
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-colors group-hover:border-[var(--color-brand)] group-hover:text-[var(--color-brand)] group-open:border-[var(--color-brand)] group-open:bg-[var(--color-brand)] group-open:text-[var(--color-white)]">
                    <Icon name="PiPlusBold" className="size-3.5 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <div className="mx-5 border-t border-[var(--color-border)] pb-5 pt-3.5 sm:mx-6 sm:pl-10">
                  <p className={`${bodyText} max-w-[44rem]`}>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div data-reveal className="mt-8 flex justify-center">
            <Link href={data.buttonUrl} className={buttonClass}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
