import Image from "next/image";
import Link from "next/link";
import type { PackageItem, PackageLabels } from "@/types/templates.types";
import { cardTitle, smallText, textLink, zoomImage } from "@/components/ui/classes";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  item: PackageItem;
  labels: PackageLabels;
};

/**
 * A tour drawn like a travel ticket: the photo, then the trip and its stops, then a torn-off stub with the price. The tear is a
 * dashed line with a half circle cut out of each end (in the colour of the band behind the card). The photo is on the left
 * from 1024px up and on top on phones and tablets. The whole card opens the trip.
 */
export const PackageCard = ({ item, labels }: Props) => (
  <article className="group relative flex h-full flex-col overflow-hidden bg-[var(--card)] lg:flex-row">
    <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:w-[43%] lg:shrink-0">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 46vw, 92vw" className={item.url ? zoomImage : "object-cover"} />
    </div>
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex-1 px-5 pb-5 pt-5 lg:px-6 lg:pt-6">
        <p className={smallText}>
          {item.country}, {item.days} {labels.days}
        </p>
        <h3 className={`${cardTitle} mt-1.5`}>
          {item.url ? (
            <Link href={item.url} className="transition-colors after:absolute after:inset-0 after:z-10 group-hover:text-[var(--color-brand)]">
              {item.title}
            </Link>
          ) : (
            item.title
          )}
        </h3>
        <p className={`${smallText} mt-2.5`}>{item.route.join(", ")}</p>
        <p className={`${smallText} mt-1`}>{fill(labels.group, { count: item.group })}</p>
      </div>
      <div className="relative border-t-2 border-dashed border-[var(--color-border-strong)] px-5 py-4 before:absolute before:-left-2.5 before:-top-[0.7rem] before:size-5 before:rounded-full before:bg-[var(--band)] after:absolute after:-right-2.5 after:-top-[0.7rem] after:size-5 after:rounded-full after:bg-[var(--band)] lg:px-6">
        <div className="flex items-end justify-between gap-3">
          <p className="min-w-0">
            <span className="block text-[0.85rem] leading-tight text-[var(--color-text-soft)]">
              {labels.from}, {labels.perPerson}
            </span>
            <span className="font-display text-[1.55rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
              {labels.currency}
              {formatNumber(item.price)}
            </span>
          </p>
          {item.url && labels.details && (
            <span aria-hidden="true" className={`${textLink} shrink-0 pb-1 text-[0.95rem]`}>
              {labels.details}
            </span>
          )}
        </div>
      </div>
    </div>
  </article>
);
