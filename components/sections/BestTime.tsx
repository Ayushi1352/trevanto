import Image from "next/image";
import Link from "next/link";
import type { BestTimeData, DestinationItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, zoomImage } from "@/components/ui/classes";

type Props = {
  data?: BestTimeData;
  /** the countries, for their names and photos */
  destinations?: DestinationItem[];
  /** kept for page compatibility */
  showButton?: boolean;
};

/**
 * The burgundy band: an asymmetric showcase with one featured lead destination card and two horizontal pick cards.
 */
export const BestTime = ({ data, destinations = [] }: Props) => {
  if (!data || data.months.length === 0) return null;

  const month = data.months.find((item) => item.id === data.defaultMonth) ?? data.months[0];

  const picks = month.places
    .map((place) => {
      const destination = destinations.find((item) => item.id === place.destinationId);
      return destination ? { ...place, destination } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const [featured, ...secondary] = picks;

  return (
    <section className={`bg-[var(--color-brand-dark)] text-[var(--color-white)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading data={{ ...data, buttonText: undefined }} light />

        <div data-reveal className="grid gap-4 lg:grid-cols-12">
          {featured && (
            <article
              className={`group relative flex min-h-[20rem] flex-col justify-between overflow-hidden bg-[var(--color-ink)] sm:min-h-[23rem] lg:min-h-[26rem] ${
                secondary.length > 0 ? "lg:col-span-7" : "lg:col-span-12"
              }`}
            >
              <Image src={featured.destination.image} alt={featured.destination.imageAlt} fill sizes="(min-width: 1024px) 52vw, 92vw" className={zoomImage} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/45 to-transparent" />
              <div className="relative z-10 flex items-center justify-between p-5">
                <span className="text-[0.82rem] font-semibold tracking-[0.14em] text-[var(--color-white-80)]">01</span>
                <span className="bg-[var(--color-blush)] px-2.5 py-1 text-[0.85rem] font-semibold text-[var(--color-ink)]">{featured.temperature}</span>
              </div>
              <div className="relative z-10 p-5 sm:p-6">
                <h3 className="font-display text-[1.6rem] font-medium leading-[1.1] tracking-[-0.025em] text-[var(--color-white)] sm:text-[1.85rem]">
                  <Link href={featured.destination.url} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-blush)]">
                    {featured.destination.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-[1.5] text-[var(--color-white-80)]">{featured.note}</p>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--color-white-25)] pt-3 text-[0.88rem] text-[var(--color-white-80)]">
                  <span>{featured.destination.season}</span>
                  <Icon name="PiArrowRightBold" className="size-4 text-[var(--color-blush)] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          )}

          {secondary.length > 0 && (
            <div className="flex flex-col gap-4 lg:col-span-5">
              {secondary.map((entry, index) => (
                <article key={entry.destinationId} className="group relative flex flex-1 overflow-hidden bg-[var(--color-white)] text-[var(--color-ink)]">
                  <div className="relative w-28 shrink-0 overflow-hidden sm:w-44 lg:w-[42%]">
                    <Image src={entry.destination.image} alt={entry.destination.imageAlt} fill sizes="(min-width: 1024px) 18vw, 176px" className={zoomImage} />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[0.8rem] font-semibold tracking-[0.12em] text-[var(--color-text-muted)]">{String(index + 2).padStart(2, "0")}</span>
                        <span className="bg-[var(--color-brand-soft)] px-2.5 py-0.5 text-[0.82rem] font-semibold text-[var(--color-brand)]">{entry.temperature}</span>
                      </div>
                      <h3 className="mt-2 font-display text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                        <Link href={entry.destination.url} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-brand)]">
                          {entry.destination.name}
                        </Link>
                      </h3>
                      <p className="mt-1 text-[0.9rem] leading-[1.45] text-[var(--color-text-soft)]">{entry.note}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 text-[0.84rem] text-[var(--color-text-soft)]">
                      <span className="truncate">{entry.destination.season}</span>
                      <Icon name="PiArrowRightBold" className="size-3.5 shrink-0 text-[var(--color-brand)] transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
