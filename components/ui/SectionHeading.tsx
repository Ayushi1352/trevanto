import Link from "next/link";
import type { HeadingData } from "@/types/templates.types";
import { bodyText, textLink, titleClass } from "@/components/ui/classes";

type Props = {
  data: HeadingData & { buttonText?: string; buttonUrl?: string };
  /** on burgundy: white words */
  light?: boolean;
};

/**
 * The top of a section. The title sits on the left in two tones (the second part is softer); the short text and the
 * link to the full page sit on the right, level with the top of the title. On phones everything stacks.
 */
export const SectionHeading = ({ data, light }: Props) => (
  <div data-reveal className="mb-7 flex flex-col gap-4 sm:mb-9 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
    <h2 className={`${titleClass} lg:max-w-[46rem] ${light ? "!text-[var(--color-white)]" : ""}`}>
      {data.title} <span className={light ? "text-[var(--color-blush)]" : "text-[var(--color-text-muted)]"}>{data.titleHighlight}</span>
    </h2>
    {(data.text || (data.buttonText && data.buttonUrl)) && (
      <div className={`${!data.text ? "hidden lg:block " : ""}lg:w-[27rem] lg:shrink-0 lg:pt-2`}>
        {data.text && <p className={`${bodyText} ${light ? "!text-[var(--color-white-80)]" : ""}`}>{data.text}</p>}
        {data.buttonText && data.buttonUrl && (
          <Link href={data.buttonUrl} className={`${textLink} hidden lg:inline-block ${data.text ? "mt-3" : ""} ${light ? "!text-[var(--color-white)] !decoration-[var(--color-blush)]" : ""}`}>
            {data.buttonText}
          </Link>
        )}
      </div>
    )}
  </div>
);

/** Bottom section link shown on phones and tablets, where SectionHeading hides its top-right link */
export const SectionMobileLink = ({ data, light }: Props) => {
  if (!data.buttonText || !data.buttonUrl) return null;

  return (
    <div data-reveal className="mt-7 lg:hidden">
      <Link href={data.buttonUrl} className={`${textLink} inline-block ${light ? "!text-[var(--color-white)] !decoration-[var(--color-blush)]" : ""}`}>
        {data.buttonText}
      </Link>
    </div>
  );
};
