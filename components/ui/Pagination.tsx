"use client";

import { Icon } from "@/components/ui/Icon";

type Props = {
  label: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const pageButton =
  "inline-flex h-11 min-w-11 items-center justify-center gap-2 border px-3.5 text-[0.95rem] font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40";

/** Centered Previous / page number / Next controls, hidden when everything fits on one page */
export const Pagination = ({ label, currentPage, totalPages, onPageChange }: Props) => {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={label} className="mt-10 flex items-center justify-center border-t border-[var(--color-border)] pt-6">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className={`${pageButton} border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]`}
        >
          <Icon name="PiArrowLeftBold" className="size-4" />
          <span className="max-sm:hidden">Previous</span>
        </button>
        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;
          const active = pageNumber === currentPage;
          return (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onPageChange(pageNumber)}
              aria-current={active ? "page" : undefined}
              aria-label={`Page ${pageNumber}`}
              className={`${pageButton} ${
                active
                  ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]"
              }`}
            >
              {pageNumber}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className={`${pageButton} border-[var(--color-border-strong)] bg-[var(--color-white)] text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]`}
        >
          <span className="max-sm:hidden">Next</span>
          <Icon name="PiArrowRightBold" className="size-4" />
        </button>
      </div>
    </nav>
  );
};
