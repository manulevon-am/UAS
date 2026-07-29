import Link from "next/link";

import type { Locale } from "@/lib/i18n";

// Page 1 keeps the clean address; only later pages carry a number. `baseHref`
// is the unnumbered address of the list — /hy/news for the feed, or
// /hy/news/category/analytics for a category.
function pageHref(baseHref: string, page: number): string {
  return page <= 1 ? baseHref : `${baseHref}/page/${page}`;
}

// Which page numbers to show. Everything fits while there are few pages; once
// the archive grows we keep the ends plus a window around the current page and
// mark the gaps, so the row never runs off the screen.
function pageWindow(page: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const around = new Set<number>([
    1,
    totalPages,
    page - 1,
    page,
    page + 1,
  ]);
  const shown = [...around]
    .filter((n) => n >= 1 && n <= totalPages)
    .sort((a, b) => a - b);

  const result: (number | "gap")[] = [];
  let previous = 0;
  for (const n of shown) {
    if (previous && n - previous > 1) {
      result.push("gap");
    }
    result.push(n);
    previous = n;
  }
  return result;
}

const linkClass =
  "flex h-8 w-8 items-center justify-center rounded-full border border-transparent transition hover:border-[var(--color-gold-soft)] hover:text-[var(--color-gold)]";

export function NewsPager({
  locale,
  baseHref,
  page,
  totalPages,
}: {
  locale: Locale;
  baseHref: string;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) {
    return null;
  }

  const t = {
    label:
      locale === "ru" ? "Страницы" : locale === "en" ? "Pagination" : "Էջեր",
    prev:
      locale === "ru" ? "Предыдущая" : locale === "en" ? "Previous" : "Նախորդը",
    next: locale === "ru" ? "Следующая" : locale === "en" ? "Next" : "Հաջորդը",
  };

  return (
    <nav
      aria-label={t.label}
      className="mt-12 flex items-center justify-center gap-2 text-sm text-[var(--color-graphite-soft)]"
    >
      {page > 1 ? (
        <Link
          href={pageHref(baseHref, page - 1)}
          aria-label={t.prev}
          rel="prev"
          className="px-2 transition hover:text-[var(--color-gold)]"
        >
          ‹
        </Link>
      ) : (
        <span className="px-2 opacity-40" aria-hidden="true">
          ‹
        </span>
      )}

      {pageWindow(page, totalPages).map((entry, index) =>
        entry === "gap" ? (
          <span key={`gap-${index}`} className="px-1 opacity-40">
            …
          </span>
        ) : entry === page ? (
          <span
            key={entry}
            aria-current="page"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-gold-soft)] font-semibold text-[var(--color-gold)]"
          >
            {entry}
          </span>
        ) : (
          <Link key={entry} href={pageHref(baseHref, entry)} className={linkClass}>
            {entry}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={pageHref(baseHref, page + 1)}
          aria-label={t.next}
          rel="next"
          className="px-2 transition hover:text-[var(--color-gold)]"
        >
          ›
        </Link>
      ) : (
        <span className="px-2 opacity-40" aria-hidden="true">
          ›
        </span>
      )}
    </nav>
  );
}
