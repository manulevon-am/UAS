import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { WatchVideoLine } from "@/components/site/watch-video";
import {
  formatNewsDate,
  getCover,
  getSummary,
  hasVideo,
  pick,
  type NewsPost,
} from "@/data/news";
import type { Locale } from "@/lib/i18n";

export function NewsCard({
  post,
  locale,
}: {
  post: NewsPost;
  locale: Locale;
}) {
  // The category title travels with the post, so the card stays synchronous.
  const categoryLabel = pick(post.categoryTitle, locale);
  const title = post.title[locale] ?? "";
  const summary = getSummary(post, locale);
  const isVideo = hasVideo(post, locale);

  return (
    <Link
      href={`/${locale}/news/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_10px_24px_rgba(15,23,42,0.05)] transition hover:border-[var(--color-gold-soft)] hover:shadow-[0_16px_36px_rgba(142,106,42,0.12)]"
    >
      {/* The hairline separates the picture from the text below and gives a
          light or white-edged photo a bottom edge it would otherwise not have.
          The short shadow under it drops onto the text block — the cover is
          positioned, so it paints over its sibling — which lets the picture
          read as a layer above rather than as a flat seam. Both warm to gold
          on hover, the same move the card's border and title already make.
          The shadow is kept at roughly the weight of the card's own (0.05) —
          anything heavier stops reading as depth and starts reading as a grey
          band drawn under the picture. */}
      <div className="relative aspect-[16/9] overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-green-soft)] shadow-[0_8px_16px_-16px_rgba(15,23,42,0.14)] transition-colors duration-300 group-hover:border-[var(--color-gold-soft)]/45">
        <Image
          src={getCover(post, 720)}
          alt={title}
          fill
          sizes="(min-width: 1024px) 360px, 100vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          unoptimized
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        {categoryLabel ? (
          <span>
            <Badge>{categoryLabel}</Badge>
          </span>
        ) : null}
        <h3 className="mt-3 text-lg font-semibold leading-snug text-[var(--color-graphite)] transition group-hover:text-[var(--color-gold)]">
          {title}
        </h3>
        {/* Posts with text keep their summary exactly as written. A post that is
            only a player has none, so the slot carries a large play mark on a
            panel instead — it fills the space the text would have taken rather
            than leaving the card looking half-finished. The panel repeats the
            category badge's tint so the card carries one accent colour. */}
        {summary ? (
          <p className="mt-2 flex-1 text-sm leading-6 text-[var(--color-graphite-soft)]">
            {summary}
          </p>
        ) : isVideo ? (
          <div className="mt-3 flex flex-1 items-center justify-center rounded-[16px] bg-[rgba(183,138,55,0.08)] px-4 py-5">
            <WatchVideoLine locale={locale} />
          </div>
        ) : (
          <div className="flex-1" />
        )}
        {/* mt-auto pins the date to the bottom edge of the card, so dates line
            up across a row whatever the text above them is. */}
        <div className="mt-auto pt-4 text-xs uppercase tracking-[0.14em] text-[var(--color-graphite-soft)]">
          {formatNewsDate(post.publishedAt, locale)}
        </div>
      </div>
    </Link>
  );
}
