import { notFound } from "next/navigation";

import { NewsCategorySection } from "@/components/site/news-category-section";
import { findCategoryBySlug, getCategorySlugParams, pick } from "@/data/news";
import { isLocale } from "@/lib/i18n";

export async function generateStaticParams() {
  return await getCategorySlugParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const category = await findCategoryBySlug(slug);
  const title = category && isLocale(locale) ? pick(category.title, locale) : undefined;
  return { title: title ?? "Категория" };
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
