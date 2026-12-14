/*
  Every size is in rem. The root font is 16px on phones and tablets; from 1024px up it is 1/90 of the screen width
  (16px at 1440px, at most 20px), so 1024px and 1440px screens show the same layout, only scaled.
*/

/** The content box of every section, the header and the footer: at most 90rem wide and centred, with the page's side gutters */
export const container = "mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-16";

/** The space above and below every section (--section-gap is set on the page frame in the layout, the same on every screen) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Parts reached by a #link stop just below the sticky header */
export const scrollMargin = "scroll-mt-24";

/** The background of a section: white or cool grey, passed in by the page so the bands alternate. --card is the colour of a card on it. */
export const toneClass = {
  main: "bg-[var(--color-bg-main)] [--band:var(--color-bg-main)] [--card:var(--color-bg-tint)]",
  tint: "bg-[var(--color-bg-tint)] [--band:var(--color-bg-tint)] [--card:var(--color-bg-main)]",
};

export type Tone = keyof typeof toneClass;

/** Section titles */
export const titleClass = "text-balance font-display text-[clamp(1.22rem,4.6vw,1.5rem)] font-medium leading-[1.15] tracking-[-0.03em] text-[var(--color-ink)] sm:text-[1.85rem] lg:text-[2.75rem] lg:leading-[1.12]";

/** Titles of cards and small blocks */
export const cardTitle = "font-display text-[1.2rem] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--color-ink)] lg:text-[1.3rem]";

/** Paragraphs */
export const bodyText = "text-pretty text-[1rem] leading-[1.65] text-[var(--color-text-soft)]";

/** Small facts under a title or a photo */
export const smallText = "text-[0.9rem] leading-[1.5] text-[var(--color-text-soft)]";

/** Shared shape of the buttons: square corners, 48px high */
const buttonShape = "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap px-6 text-[0.98rem] font-semibold transition-colors duration-200";

/** Burgundy button (the main action) */
export const buttonClass = `${buttonShape} bg-[var(--color-brand)] text-[var(--color-white)] hover:bg-[var(--color-brand-deep)] disabled:cursor-wait disabled:opacity-80`;

/** Outlined button on light pages */
export const outlineButtonClass = `${buttonShape} border border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]`;

/** White button on burgundy */
export const lightButtonClass = `${buttonShape} bg-[var(--color-white)] text-[var(--color-brand-deep)] hover:bg-[var(--color-blush)] hover:text-[var(--color-ink)]`;

/** Outlined button on burgundy */
export const lightOutlineButtonClass = `${buttonShape} border border-[var(--color-white-80)] text-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-brand-deep)]`;

/** Text link with a line under it */
export const textLink =
  "font-semibold text-[var(--color-brand)] underline decoration-[var(--color-season-good)] decoration-2 underline-offset-[0.35em] transition-colors hover:decoration-[var(--color-brand)]";

/** The photo inside a card grows a little when the card is pointed at */
export const zoomImage = "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]";

/** The tabs that filter a list: words in a row, the chosen one underlined in burgundy */
export const tabClass = (selected: boolean) =>
  `shrink-0 whitespace-nowrap border-b-2 pb-2.5 pt-2 text-[1rem] font-semibold transition-colors ${
    selected ? "border-[var(--color-brand)] text-[var(--color-brand)]" : "border-transparent text-[var(--color-text-soft)] hover:text-[var(--color-ink)]"
  }`;

/** The label above a form field */
export const fieldLabel = "mb-1.5 block text-[0.92rem] font-semibold text-[var(--color-ink)]";

/** Text fields, lists and the message box */
export const fieldClass =
  "block h-12 w-full min-w-0 rounded-none border border-[var(--color-border-strong)] bg-[var(--color-white)] px-4 text-[1rem] text-[var(--color-ink)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:shadow-[0_0_0_1px_var(--color-brand)]";
