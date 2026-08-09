import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsCategorySection } from "@/components/site/news-category-section";
import { findCategoryBySlug, getCategoryPageParams, pick } from "@/data/news";
import { isLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";

// Pages 1..N of one category. Page 1 is also reachable at the unnumbered
// address and canonicalises to it.
export async function generateStaticParams() {
  return await getCategoryPageParams();
}

function parsePage(value: string): number | null {
  return /^\d+$/.test(value) ? Number(value) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string; n: string }>;
}): Promise<Metadata> {
  const { locale, slug, n } = await params;
  const page = parsePage(n);
  if (!isLocale(locale) || page === null) {
    return {};
  }

  const category = await findCategoryBySlug(slug);
  const label = category
    ? pick(category.title, locale)
    : locale === "ru"
      ? "Категория"
      : locale === "en"
        ? "Category"
        : "Կատեգորիա";
  const base = `${SITE_URL}/${locale}/news/category/${slug}`;

  if (page === 1) {
    return { title: label, alternates: { canonical: base } };
  }

  const suffix =
    locale === "ru"
      ? `Страница ${page}`
      : locale === "en"
        ? `Page ${page}`
        : `Էջ ${page}`;

  return {
    title: `${label} — ${suffix}`,
    alternates: { canonical: `${base}/page/${page}` },
  };
}

export default async function NewsCategoryPaginatedPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; n: string }>;
}) {
  const { locale, slug, n } = await params;
  const page = parsePage(n);
  if (!isLocale(locale) || page === null || page < 1) {
    notFound();
  }

  return <NewsCategorySection locale={locale} categorySlug={slug} page={page} />;
}
