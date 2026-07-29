import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsListSection } from "@/components/site/news-list-section";
import { DEFAULT_NEWS_COVER } from "@/data/news";
import { isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const base = buildMetadata(locale, "news");
  // Shared links to the feed itself came out with no picture at all: the
  // site-wide metadata names no image, and the generated one at
  // /opengraph-image is served without a file extension, which GitHub Pages
  // labels application/octet-stream and crawlers then refuse.
  const image = `${SITE_URL}${DEFAULT_NEWS_COVER}`;

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      images: [{ url: image, width: 1150, height: 561, alt: base.title as string }],
    },
    twitter: { ...base.twitter, images: [image] },
  };
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <NewsListSection locale={locale} page={1} />;
}
