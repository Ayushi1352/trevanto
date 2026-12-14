"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass, type Tone } from "@/components/ui/classes";

type Props = {
  data?: TestimonialsData;
  tone?: Tone;
};

/**
 * One review at a time in large letters, beside a photo of the place it is about. The travellers are listed under it;
 * choosing one changes the words and the photo.
 */
export const Testimonials = ({ data, tone = "main" }: Props) => {
  const [active, setActive] = useState(0);
  if (!data) return null;
  const review = data.items[active];

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={data} />
        <div data-reveal className="grid bg-[var(--card)] lg:grid-cols-[1fr_1.45fr]">
          <div className="relative h-52 overflow-hidden sm:h-72 lg:h-auto lg:min-h-[25rem]">
            <Image key={review.id} src={review.image} alt={review.imageAlt} fill sizes="(min-width: 1024px) 38vw, 92vw" className="object-cover transition-opacity duration-500 starting:opacity-0" />
          </div>
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:p-11">
            {/* every review takes the same cell, so the box keeps the height of the longest one */}
            <div aria-live="polite" className="grid">
              {data.items.map((item, index) => (
                <figure key={item.id} aria-hidden={index !== active} className={`col-start-1 row-start-1 transition-opacity duration-300 ${index === active ? "opacity-100" : "invisible opacity-0"}`}>
                  <blockquote className="text-pretty font-display text-[1.25rem] font-medium leading-[1.4] tracking-[-0.02em] text-[var(--color-ink)] sm:text-[1.5rem] lg:text-[1.75rem] lg:leading-[1.36]">{item.text}</blockquote>
                  <figcaption className="mt-4 text-[1rem] text-[var(--color-text-soft)]">
                    <span className="font-semibold text-[var(--color-ink)]">{item.name}</span>, {item.city}. {item.trip}
                  </figcaption>
                </figure>
              ))}
            </div>
            <ul aria-label={data.listLabel} className="mt-6 flex gap-1.5 border-t border-[var(--color-border)] pt-5 sm:gap-2.5">
              {data.items.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-label={item.name}
                    aria-pressed={index === active}
                    onClick={() => setActive(index)}
                    className={`relative block size-[clamp(2rem,10.5vw,2.75rem)] overflow-hidden rounded-full transition-shadow sm:size-12 ${
                      index === active ? "shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--color-brand)]" : "hover:shadow-[0_0_0_2px_var(--card),0_0_0_4px_var(--color-border-strong)]"
                    }`}
                  >
                    <Image src={item.avatar} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <SectionMobileLink data={data} />
      </div>
    </section>
  );
};
