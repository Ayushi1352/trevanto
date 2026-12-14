import Image from "next/image";
import Link from "next/link";
import { bodyText, cardTitle, smallText, zoomImage } from "@/components/ui/classes";

type Props = {
  image: string;
  imageAlt: string;
  title: string;
  text: string;
  /** a short line above the title */
  note?: string;
  /** a word link at the foot of the card */
  linkText?: string;
  url?: string;
  /** the shape of the photo */
  shape?: string;
  sizes?: string;
};

/** A photo with its words underneath, without a box around them. With a url the whole card is the link. */
export const PhotoCard = ({ image, imageAlt, title, text, note, linkText, url, shape = "aspect-[4/3]", sizes = "(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw" }: Props) => (
  <article className="group relative flex h-full flex-col">
    <div className={`relative overflow-hidden ${shape}`}>
      <Image src={image} alt={imageAlt} fill sizes={sizes} className={url ? zoomImage : "object-cover"} />
    </div>
    <div className="flex flex-1 flex-col pt-4">
      {note && <p className={`${smallText} mb-1`}>{note}</p>}
      <h3 className={cardTitle}>
        {url ? (
          <Link href={url} className="transition-colors after:absolute after:inset-0 group-hover:text-[var(--color-brand)]">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className={`${bodyText} mt-1.5`}>{text}</p>
      {linkText && (
        <span aria-hidden="true" className="mt-auto pt-3 text-[0.95rem] font-semibold text-[var(--color-brand)]">
          {linkText}
        </span>
      )}
    </div>
  </article>
);
