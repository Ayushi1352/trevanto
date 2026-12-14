import Link from "next/link";
import type { SitemapData } from "@/types/templates.types";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: SitemapData;
};

/** Every page of the site in four lists */
export const Sitemap = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4`}>
        {data.groups.map((group) => (
          <div key={group.id}>
            <h2 className="font-display text-[1.45rem] font-medium tracking-[-0.025em] text-[var(--color-ink)]">{group.title}</h2>
            <ul className="mt-3 border-t border-[var(--color-ink)]">
              {group.links.map((link) => (
                <li key={link.id} className="border-b border-[var(--color-border)]">
                  <Link href={link.url} className="block py-2.5 text-[1rem] transition-colors hover:text-[var(--color-brand)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
