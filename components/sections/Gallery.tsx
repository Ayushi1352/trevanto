"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryData, GalleryItem, PaginationLabels } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading, SectionMobileLink } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { container, scrollMargin, sectionSpace, toneClass, zoomImage, type Tone } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: GalleryData;
  items?: GalleryItem[];
  pagination?: PaginationLabels;
  /** how many photos to show (the home page shows the first six) */
  limit?: number;
  hideTabs?: boolean;
  tone?: Tone;
};

/** 3 rows of 3 photos on desktop (matches the 9-item asymmetric span cycle) before pagination */
const PER_PAGE = 9;

const viewerButton = "grid size-12 shrink-0 place-items-center border border-[var(--color-white-25)] text-[var(--color-white)] transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]";

/** how wide each photo is in the twelve columns from 1024px up: three rows of three in different widths, then again from the start */
const spans = ["lg:col-span-5", "lg:col-span-3", "lg:col-span-4", "lg:col-span-4", "lg:col-span-3", "lg:col-span-5", "lg:col-span-4", "lg:col-span-5", "lg:col-span-3"];

/**
 * Photos three in a row in changing widths (two on tablets, one on phones), all of one height, with the name of the place under each. Any photo opens in a
 * viewer over the page with previous and next (also the arrow keys); Escape closes it.
 */
export const Gallery = ({ data, items, pagination, limit, hideTabs, tone = "main" }: Props) => {
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const source = items ?? data?.items ?? [];
  const filtered = hideTabs || category === "all" ? source : source.filter((item) => item.category === category);
  const perPage = limit ?? PER_PAGE;
  const totalPages = limit ? 1 : Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * perPage;
  const shown = filtered.slice(start, start + perPage);
  const total = shown.length;

  useEffect(() => {
    if (open === null) dialog.current?.close();
    else if (!dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  if (!data) return null;
  const { viewer } = data;
  const photo = open === null ? null : shown[open];
  const move = (by: number) => setOpen((index) => (index === null ? null : (index + by + total) % total));
  const showTabs = !hideTabs && data.filterLabel && data.allLabel && data.filters && data.filters.length > 0;

  const onSelectCategory = (nextCategory: string) => {
    setCategory(nextCategory);
    setPage(1);
    setOpen(null);
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    setOpen(null);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section ref={sectionRef} className={`${toneClass[tone]} ${sectionSpace} ${scrollMargin}`}>
      <div className={container}>
        <SectionHeading data={data} />
        {showTabs && <Tabs label={data.filterLabel!} options={[{ id: "all", label: data.allLabel! }, ...data.filters!]} selected={category} onSelect={onSelectCategory} />}
        <ul className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-5">
          {shown.map((item, index) => (
            <li key={item.id} className={category === "all" ? spans[index % spans.length] : "lg:col-span-4"}>
              <button type="button" onClick={() => setOpen(index)} aria-label={fill(viewer.openLabel, { caption: item.caption })} className="group block w-full text-left">
                <span className="relative block h-52 overflow-hidden lg:h-[16.5rem]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 38vw, (min-width: 640px) 46vw, 92vw" className={zoomImage} />
                </span>
                <span className="mt-2 block text-[0.95rem] text-[var(--color-text-soft)] group-hover:text-[var(--color-brand)]">{item.caption}</span>
              </button>
            </li>
          ))}
        </ul>
        <Pagination label={data.paginationLabel} labels={pagination} currentPage={currentPage} totalPages={totalPages} onPageChange={goToPage} />
        <SectionMobileLink data={data} />
      </div>

      <dialog
        ref={dialog}
        aria-label={viewer.label}
        onClose={() => setOpen(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-[var(--color-overlay)] p-4 text-[var(--color-white)] sm:p-8"
      >
        {photo && open !== null && (
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.95rem]">{fill(viewer.countText, { current: open + 1, total })}</p>
              <button type="button" onClick={() => setOpen(null)} aria-label={viewer.closeLabel} className={viewerButton}>
                <Icon name="PiXBold" className="size-5" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={photo.id} src={photo.image} alt={photo.imageAlt} fill sizes="100vw" quality={90} className="object-contain" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <button type="button" onClick={() => move(-1)} aria-label={viewer.previousLabel} className={viewerButton}>
                <Icon name="PiArrowLeftBold" className="size-5" />
              </button>
              <p className="text-center text-[1rem]">{photo.caption}</p>
              <button type="button" onClick={() => move(1)} aria-label={viewer.nextLabel} className={viewerButton}>
                <Icon name="PiArrowRightBold" className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
