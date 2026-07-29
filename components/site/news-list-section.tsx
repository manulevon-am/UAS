import { AnimatedSection } from "@/components/site/animated-section";
import { NewsCard } from "@/components/site/news-card";
import { NewsPager } from "@/components/site/news-pager";
import { NewsTopics } from "@/components/site/news-topics";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/card";
import { getNewsPage } from "@/data/news";
import type { Locale } from "@/lib/i18n";

// The news feed, shared by /[locale]/news (page 1) and /[locale]/news/page/[n]
// so both always render the same layout.
export async function NewsListSection({
  locale,
  page,
}: {
  locale: Locale;
  page: number;
}) {
  const { posts, page: current, totalPages } = await getNewsPage(locale, page);

  const t = {
    eyebrow:
      locale === "ru" ? "Новости" : locale === "en" ? "News" : "Նորություններ",
    title:
      locale === "ru"
        ? "Новости United Armenian Senate"
        : locale === "en"
          ? "United Armenian Senate News"
          : "United Armenian Senate-ի նորություններ",
    description:
      locale === "ru"
        ? "Официальные новости, объявления и обновления Сената."
        : locale === "en"
          ? "Official Senate news, announcements, and updates."
          : "Սենատի պաշտոնական նորությունները, հայտարարությունները և թարմացումները։",
    empty:
      locale === "ru"
        ? "Новости будут опубликованы после подготовки материалов."
        : locale === "en"
          ? "News items will be published after the materials are prepared."
          : "Նորությունները կհրապարակվեն նյութերի պատրաստումից հետո։",
  };

  return (
    <div>
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        description={t.description}
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {posts.length === 0 ? (
          <AnimatedSection>
            <Card className="text-sm leading-7 text-[var(--color-graphite-soft)]">
              {t.empty}
            </Card>
          </AnimatedSection>
        ) : (
          <AnimatedSection>
            <NewsTopics locale={locale} />

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <NewsCard key={post.slug} post={post} locale={locale} />
              ))}
            </div>

            <NewsPager
              locale={locale}
              baseHref={`/${locale}/news`}
              page={current}
              totalPages={totalPages}
            />
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
