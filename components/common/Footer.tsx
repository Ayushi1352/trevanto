import Link from "next/link";
import type { CompanyData, FooterData } from "@/types/templates.types";
import { Newsletter } from "@/components/sections/Newsletter";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
};

const groupTitle = "font-display text-[1.1rem] font-medium tracking-[-0.015em] text-[var(--color-ink)]";
const linkClass = "text-[0.98rem] text-[var(--color-text-soft)] underline-offset-4 transition-colors hover:text-[var(--color-brand)] hover:underline";

/**
 * Light grey, on every page: the email sign-up, then the logo with a line of text, three lists of pages and the contact
 * lines. A dark burgundy strip at the very end holds the copyright and the policy links.
 */
export const Footer = ({ data, company }: Props) => {
  const contacts = company.contactItems.filter((item) => data.contactIds.includes(item.id));

  return (
    <footer className="border-t border-[var(--color-border-strong)] bg-[var(--color-bg-tint)]">
      <div className={`${container} pb-10 pt-10 lg:pb-12 lg:pt-12`}>
        <Newsletter data={data.newsletter} />
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pt-9 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.35fr] lg:gap-x-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" aria-label={company.logoAlt} className="inline-block">
              <Logo company={company} className="h-10" />
            </Link>
            <p className="mt-4 max-w-[26rem] text-[0.98rem] leading-[1.6] text-[var(--color-text-soft)]">{data.description}</p>
            <ul aria-label={data.socialLabel} className="mt-4 flex gap-5">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a href={link.url} aria-label={link.label} {...external(link.url)} className="-m-2 grid size-10 place-items-center text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)]">
                    <Icon name={link.icon} className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {data.linkGroups.map((group) => (
            <div key={group.id} className="min-w-0">
              <p className={groupTitle}>{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link href={link.url} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 flex min-w-0 flex-col sm:col-span-3 lg:col-span-1">
            <p className={groupTitle}>{data.contactTitle}</p>
            <ul className="mt-3 flex flex-1 flex-col justify-between gap-4 sm:max-lg:grid sm:max-lg:grid-cols-3 sm:max-lg:gap-6">
              {contacts.map((item) => (
                <li key={item.id}>
                  <a href={item.url} {...external(item.url ?? "")} className="group flex items-start gap-3.5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition-colors group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)]">
                      <Icon name={item.icon} className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                        {item.footerLabel ?? item.title}
                      </span>
                      <span className="mt-0.5 block whitespace-pre-line text-[0.98rem] font-medium leading-[1.45] text-[var(--color-ink)] underline-offset-4 group-hover:text-[var(--color-brand)] group-hover:underline">
                        {item.lines.join("\n")}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-brand-dark)] text-[var(--color-white-80)]">
        <div className={`${container} flex flex-col gap-3 py-5 text-[0.9rem] lg:flex-row lg:items-center lg:justify-between`}>
          <p>
            {data.copyrightText}{" "}
            <span className="whitespace-nowrap">
              {data.poweredBy.text}{" "}
              <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="font-semibold text-[var(--color-white)] underline-offset-4 hover:underline">
                {data.poweredBy.label}
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="underline-offset-4 hover:text-[var(--color-white)] hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
