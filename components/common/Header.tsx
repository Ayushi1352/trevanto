"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonClass, container } from "@/components/ui/classes";
import { isCurrent } from "@/components/ui/links";

type Props = {
  data?: HeaderData;
  company: CompanyData;
};

/**
 * White and always at the top of the screen. From 1024px up: the logo on the left, and on the right the menu (a single
 * row of links, no dropdowns), the phone number and the burgundy button. Phones and tablets: the logo and a menu button
 * that opens a white page with the same links under the header.
 */
export const Header = ({ data, company }: Props) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-white)]">
      <div className={`${container} flex h-[4.5rem] items-center gap-4 lg:h-20 lg:gap-9`}>
        <Link href={data.logoUrl} onClick={close} aria-label={data.homeLabel} className="shrink-0">
          <Logo company={company} className="h-9 sm:h-10" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="hidden lg:ml-auto lg:block">
          <ul className="flex items-center gap-2">
            {data.navLinks.map((link) => (
              <li key={link.id}>
                <Link
                  href={link.url}
                  onClick={close}
                  aria-current={link.url === pathname ? "page" : undefined}
                  className={`flex h-20 items-center whitespace-nowrap px-3 text-[0.98rem] font-medium transition-colors hover:text-[var(--color-brand)] ${
                    isCurrent(link.url, pathname) ? "text-[var(--color-brand)] shadow-[inset_0_-3px_0_var(--color-brand)]" : "text-[var(--color-ink)]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0 lg:gap-6">
          <a href={data.phoneUrl} className="hidden whitespace-nowrap text-[0.98rem] font-semibold text-[var(--color-ink)] hover:text-[var(--color-brand)] lg:block">
            {data.phoneText}
          </a>
          <Link href={data.buttonUrl} onClick={close} className={`${buttonClass} max-sm:hidden`}>
            {data.buttonText}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className="grid size-12 place-items-center border border-[var(--color-ink)] text-[var(--color-ink)] lg:hidden"
          >
            <Icon name={open ? "PiXBold" : "PiListBold"} className="size-5" />
          </button>
        </div>
      </div>

      {/* phones and tablets: every page, under the header */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto overscroll-contain bg-[var(--color-white)] transition-[opacity,visibility] duration-200 lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <div className={`${container} pb-8 pt-4`}>
          <ul className="grid grid-cols-2 gap-x-6">
            {data.navLinks.map((link) => (
              <li key={link.id} className="border-b border-[var(--color-border)]">
                <Link
                  href={link.url}
                  onClick={close}
                  aria-current={link.url === pathname ? "page" : undefined}
                  className={`block py-3 font-display text-[1.15rem] font-medium tracking-[-0.015em] ${isCurrent(link.url, pathname) ? "text-[var(--color-brand)]" : "text-[var(--color-ink)]"}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center">
            <Link href={data.buttonUrl} onClick={close} className={buttonClass}>
              {data.buttonText}
            </Link>
            <a href={data.phoneUrl} className="whitespace-nowrap text-center text-[1rem] font-semibold text-[var(--color-ink)]">
              {data.phoneText}
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};
