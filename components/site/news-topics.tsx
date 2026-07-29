import Link from "next/link";

import { getVisibleCategories } from "@/data/news";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const t: Record<Locale, { all: string; label: string }> = {
  ru: { all: "Все", label: "Темы" },
  en: { all: "All", label: "Topics" },
  hy: { all: "Բոլորը", label: "Թեմաներ" },
};

// The topic row above the feed. Each entry is a real page rather than a
// client-side filter: the site is a static export, so this way every topic
// keeps its own address — one that can be indexed, shared and linked to.
// Filtering in the browser would collapse them all into a single address.
export async function NewsTopics({
  locale,
  active,
}: {
  locale: Locale;
  // Slug of the open category; absent on the main feed, where "Все" is current.
  active?: string;
}) {
  const categories = await getVisibleCategories(locale);
  // A single topic is not a choice — with nothing to switch between, the row
  // would only take up space.
  if (categories.length < 2) {
    return null;
  }

  const items = [
    { slug: undefined, title: t[locale].all, href: `/${locale}/news` },
    ...categories.map((category) => ({
      slug: category.slug,
      title: category.title,
      href: `/${locale}/news/category/${category.slug}`,
    })),
  ];

  return (
    <nav
      aria-label={t[locale].label}
      className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-6"
    >
      {items.map((item) => {
        const isActive = item.slug === active;
        return (
          <Link
            key={item.href}
            href={item.href}
            // Marks the open topic for screen readers, which otherwise hear
            // eight links with nothing to say which one they are standing on.
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition",
              isActive
                ? "bg-[var(--color-gold)] text-white"
                : // The resting state is the category badge from the cards,
                  // down to the same two tints — one element meaning one thing
                  // wherever it appears.
                  "border border-[rgba(183,138,55,0.18)] bg-[rgba(183,138,55,0.08)] text-[var(--color-gold)] hover:border-[var(--color-gold-soft)] hover:bg-[rgba(183,138,55,0.16)]",
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}
