import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { AnimatedSection } from "@/components/site/animated-section";
import { NewsCard } from "@/components/site/news-card";
import { NewsPager } from "@/components/site/news-pager";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { findCategoryBySlug, getCategoryPage, pick } from "@/data/news";
import type { Locale } from "@/lib/i18n";

// One category's posts, shared by /[locale]/news/category/[slug] (page 1) and
// /[locale]/news/category/[slug]/page/[n].
export async function NewsCategorySection({
  locale,
  categorySlug,
  page,
}: {
  locale: Locale;
  categorySlug: string;
  page: number;
}) {
  const category = await findCategoryBySlug(categorySlug);
  if (!category) {
    notFound();
  }

  const {
    posts,
    page: current,
    totalPages,
  } = await getCategoryPage(locale, categorySlug, page);
  const label = pick(category.title, locale);

  const t = {
    eyebrow:
      locale === "ru" ? "Категория" : locale === "en" ? "Category" : "Կատեգորիա",
    back:
      locale === "ru"
        ? "Все новости"
        : locale === "en"
          ? "All news"
          : "Բոլոր նորությունները",
    empty:
      locale === "ru"
        ? "В этой категории пока нет публикаций."
        : locale === "en"
          ? "No posts in this category yet."
          : "Այս կատեգորիայում դեռ հրապարակումներ չկան։",
    description:
      locale === "ru"
        ? `Публикации в категории «${label}».`
        : locale === "en"
          ? `Posts in the “${label}” category.`
          : `«${label}» կատեգորիայի հրապարակումները։`,
  };

  return (
    <div>
      <PageHero eyebrow={t.eyebrow} title={label} description={t.description} />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <AnimatedSection>
          <Link
            href={`/${locale}/news`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-graphite-soft)] transition hover:text-[var(--color-graphite)]"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </Link>

          {posts.length === 0 ? (
            <Card className="mt-8 text-sm leading-7 text-[var(--color-graphite-soft)]">
              {t.empty}
            </Card>
          ) : (
            <>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <NewsCard key={post.slug} post={post} locale={locale} />
                ))}
              </div>

              <NewsPager
                locale={locale}
                baseHref={`/${locale}/news/category/${categorySlug}`}
                page={current}
                totalPages={totalPages}
              />
            </>
          )}
        </AnimatedSection>
      </div>
    </div>
  );
}
