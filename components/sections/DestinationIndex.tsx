"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { DestinationsData } from "@/types/templates.types";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { container, sectionSpace, smallText, toneClass, type Tone } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: DestinationsData;
  tone?: Tone;
};

/**
 * The countries as an index: their names in large letters in two columns; pointing at one (or reaching it with the
 * keyboard) shows its photo, best months and price on the right. Phones and tablets have no photo on the side, so every
 * row carries its own small one.
 */
export const DestinationIndex = ({ data, tone = "main" }: Props) => {
  const [active, setActive] = useState(0);
  if (!data?.items) return null;

  const { items, labels } = data;
  const current = items[active];

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <div data-reveal className="grid lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <ul className="grid border-t border-[var(--color-border-strong)] sm:grid-cols-2 sm:gap-x-8 lg:gap-x-10">
            {items.map((item, index) => (
              <li key={item.id} className="border-b border-[var(--color-border)]">
                <Link href={item.url} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} className="group flex h-full items-center gap-4 py-2.5 lg:py-[0.95rem]">
                  <span className="relative size-14 shrink-0 overflow-hidden lg:hidden">
                    <Image src={item.image} alt="" fill sizes="56px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block font-display text-[1.35rem] font-medium leading-[1.15] tracking-[-0.03em] transition-colors lg:text-[2rem] ${
                        index === active ? "lg:text-[var(--color-brand)]" : "text-[var(--color-ink)] group-hover:text-[var(--color-brand)]"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className={`${smallText} mt-0.5 block`}>{item.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:flex lg:flex-col">
            <div className="relative min-h-[20rem] flex-1 overflow-hidden">
              {items.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={index === active ? item.imageAlt : ""}
                  aria-hidden={index !== active}
                  fill
                  sizes="(min-width: 1024px) 36vw, 1px"
                  className={`object-cover transition-opacity duration-500 ${index === active ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </div>
            <dl className="mt-4 flex justify-between gap-6 text-[1rem]">
              <div>
                <dt className="text-[0.9rem] text-[var(--color-text-soft)]">{labels.season}</dt>
                <dd className="font-semibold text-[var(--color-ink)]">{current.season}</dd>
              </div>
              <div className="text-right">
                <dt className="text-[0.9rem] text-[var(--color-text-soft)]">
                  {current.days} {labels.days} {labels.from}
                </dt>
                <dd className="font-semibold text-[var(--color-ink)]">
                  {labels.currency}
                  {formatNumber(current.price)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
