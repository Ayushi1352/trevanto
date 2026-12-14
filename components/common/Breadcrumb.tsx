import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
};

/**
 * The top of every inner page. On the left, on dark burgundy, the path, the page title and one line about the page; on the
 * right the page's own photo runs to the edge of the screen. On phones and tablets the photo sits under the words.
 */
export const Breadcrumb = ({ data, globalUI }: Props) => {
  if (!data) return null;

  return (
    <section className="relative bg-[var(--color-brand-dark)] text-[var(--color-white)]">
      <div className={container}>
        <div className="flex flex-col justify-between gap-8 py-8 sm:py-10 lg:min-h-[21rem] lg:w-[50%] lg:py-12">
          <nav aria-label={globalUI.breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.92rem]">
              {data.paths.map((path, index) => (
                <li key={path.id} className="flex items-center gap-2.5">
                  {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-blush)]" />}
                  {path.url ? (
                    <Link href={path.url} className="text-[var(--color-white-80)] underline-offset-4 hover:text-[var(--color-white)] hover:underline">
                      {path.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{path.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div>
            <h1 className="text-balance break-words font-display text-[2.2rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[3rem] lg:text-[3.6rem]">{data.title}</h1>
            <p className="mt-4 max-w-[32rem] text-pretty text-[1.05rem] leading-[1.6] text-[var(--color-white-80)]">{data.text}</p>
          </div>
        </div>
      </div>
      <div className="relative h-48 overflow-hidden sm:h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[46%]">
        <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
};
