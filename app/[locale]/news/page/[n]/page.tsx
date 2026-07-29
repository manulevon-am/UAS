import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsListSection } from "@/components/site/news-list-section";
import { getNewsPageParams } from "@/data/news";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

// Pages 2..N of the news feed. Page 1 stays at /[locale]/news.
export async function generateStaticParams() {
  return await getNewsPageParams();
}

function parsePage(value: string): number | null {
  return /^\d+$/.test(value) ? Number(value) : null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; n: string }>;
}): Promise<Metadata> {
  const { locale, n } = await params;
  const page = parsePage(n);
  if (!isLocale(locale) || page === null) {
    return {};
  }

  const base = buildMetadata(locale, "news");
  if (page === 1) {
    // Same list as /news — point search engines at that address instead.
    return {
      ...base,
      alternates: { canonical: `${SITE_URL}/${locale}/news` },
    };
  }

  const suffix =
    locale === "ru"
      ? `Страница ${page}`
      : locale === "en"
        ? `Page ${page}`
        : `Էջ ${page}`;
  const title = `${base.title} — ${suffix}`;
  const canonical = `${SITE_URL}/${locale}/news/page/${page}`;

  return {
    ...base,
    title,
    alternates: { canonical },
    openGraph: { ...base.openGraph, title, url: canonical },
  };
}

export default async function NewsPaginatedPage({
  params,
}: {
  params: Promise<{ locale: string; n: string }>;
}) {
  const { locale, n } = await params;
  const page = parsePage(n);
  if (!isLocale(locale) || page === null || page < 1) {
    notFound();
  }

  return <NewsListSection locale={locale} page={page} />;
}
