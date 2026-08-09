import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { NewsCategorySection } from "@/components/site/news-category-section";
import {
  DEFAULT_NEWS_COVER,
  findCategoryBySlug,
  getCategoryLocales,
  getCategorySlugParams,
  languageAlternates,
  pick,
} from "@/data/news";
import { routeMeta } from "@/data/site-content";
import { isLocale, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return await getCategorySlugParams();
}

const categoryUrl = (locale: Locale, slug: string) =>
  `${SITE_URL}/${locale}/news/category/${slug}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  const category = await findCategoryBySlug(slug);
  const title = category
    ? pick(category.title, locale)
    : locale === "ru"
      ? "Категория"
      : locale === "en"
        ? "Category"
        : "Կատեգորիա";
  const description = routeMeta[locale].news.description;
  const canonical = categoryUrl(locale, slug);
  // SITE_URL already carries the deployment base path, and the file sits in
  // `public/`, so the two concatenate directly.
  const image = `${SITE_URL}${DEFAULT_NEWS_COVER}`;

  return {
    title,
    description,
    // Everything below has to be spelled out. Returning only a title leaves the
    // page inheriting the root layout's metadata, which is pinned to the
    // homepage — and a canonical pointing at "/" tells search engines this
    // category is a duplicate of the front page, so it drops out of the index.
    alternates: {
      canonical,
      languages: languageAlternates(await getCategoryLocales(slug), (other) =>
        categoryUrl(other, slug),
      ),
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale,
      images: [{ url: image, width: 1150, height: 561, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function NewsCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <NewsCategorySection locale={locale} categorySlug={slug} page={1} />;
}
