import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "@portabletext/react";

import { AnimatedSection } from "@/components/site/animated-section";
import { Badge } from "@/components/ui/badge";
import {
  findPostBySlug,
  formatNewsDate,
  getCover,
  getOgImage,
  getPostLocales,
  getPostSlugParams,
  getSourceHost,
  getSourceUrl,
  getSummary,
  hasLocale,
  isVideoOnly,
  languageAlternates,
  pick,
} from "@/data/news";
import { routeMeta } from "@/data/site-content";
import { isLocale, type Locale } from "@/lib/i18n";
import { imageDimensions, imageUrl } from "@/lib/sanity";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return await getPostSlugParams();
}

const OG_LOCALE: Record<Locale, string> = {
  ru: "ru_RU",
  en: "en_US",
  hy: "hy_AM",
};

// Turn a cover path into an absolute URL for social share previews. Sanity CDN
// URLs are already absolute and pass through untouched. SITE_URL already ends
// with the deployment base path, so it must not be prefixed a second time.
function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  return `${SITE_URL}${path}`;
}

const postUrl = (locale: Locale, slug: string) =>
  `${SITE_URL}/${locale}/news/${slug}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await findPostBySlug(slug);
  const fallbackTitle =
    isLocale(locale) && locale === "en"
      ? "News"
      : isLocale(locale) && locale === "hy"
        ? "Նորություն"
        : "Новость";
  if (!post || !isLocale(locale) || !hasLocale(post, locale)) {
    return { title: fallbackTitle };
  }

  const title = post.title[locale] ?? fallbackTitle;
  // A video-only post has no paragraph to summarise and no summary filled in.
  // Rather than ship a link with no description at all, fall back to the site's
  // own news-section blurb, which is already translated into all three locales.
  const description =
    getSummary(post, locale) || routeMeta[locale].news.description;
  const image = absoluteUrl(getOgImage(post));
  const canonical = postUrl(locale, post.slug);

  return {
    title,
    description,
    alternates: {
      canonical,
      // Spelling out `canonical` alone would replace the languages inherited
      // from the root layout rather than add to them, leaving the three
      // translations of one article looking unrelated to search engines.
      languages: languageAlternates(getPostLocales(post), (other) =>
        postUrl(other, post.slug),
      ),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: "United Armenian Senate",
      locale: OG_LOCALE[locale],
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author] : undefined,
      section: pick(post.categoryTitle, locale) || undefined,
      // Stated so a crawler can lay out the preview before it has fetched the
      // file; several of them drop the image rather than wait. Sanity covers
      // are cropped to exactly 1200x630, the local fallback is its own size.
      images: [
        post.cover?.asset
          ? { url: image, width: 1200, height: 630, alt: title }
          : { url: image, width: 1150, height: 561, alt: title },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

// Editors paste a full YouTube URL in the Studio; the player needs just the id.
function youtubeId(url: string): string | null {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  );
  return match ? match[1] : null;
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="mt-2 text-center text-xs text-[var(--color-graphite-soft)]">
      {children}
    </figcaption>
  );
}

function photoLabelFor(locale: Locale): string {
  return locale === "ru" ? "Фото" : locale === "en" ? "Photo" : "Լուսանկար";
}

// «Фото: Автор» line under a photo, linked when the editor gave a URL. Used by
// both the cover and the photos inside the article.
function PhotoCredit({
  credit,
  locale,
  className,
}: {
  credit: { name?: string; url?: string };
  locale: Locale;
  className?: string;
}) {
  return (
    <span className={className}>
      {photoLabelFor(locale)}:{" "}
      {credit.url ? (
        <a
          href={getSourceUrl(credit.url)}
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-[var(--color-gold-soft)] underline-offset-2 transition hover:text-[var(--color-gold)]"
        >
          {credit.name || getSourceHost(credit.url)}
        </a>
      ) : (
        credit.name
      )}
    </span>
  );
}

// The Studio always carries an explicit orientation. The address is only read
// for video blocks written before that field existed: a /shorts/ or /reel/ link
// is vertical by definition, anything else is assumed horizontal. The platforms
// do not publish the real ratio (YouTube's oEmbed returns the same numbers for
// a Short as for a normal video, Facebook's leaves out the height).
function isVerticalVideo(url: string, orientation?: string): boolean {
  if (orientation === "vertical") return true;
  if (orientation === "horizontal") return false;
  return /\/(shorts|reels?)\//.test(url);
}

// Both players sit in a fixed-ratio box, so the box has to match the video:
// a vertical clip inside a 16:9 frame is cropped top and bottom by the
// surrounding `overflow-hidden`. A vertical frame is also capped in width and
// centred — at full article width it would be taller than the screen.
function VideoFrame({
  vertical,
  children,
}: {
  vertical?: boolean;
  children: React.ReactNode;
}) {
  return (
    <figure className={vertical ? "mx-auto max-w-[360px]" : undefined}>
      <div
        className={`relative overflow-hidden rounded-[18px] bg-black ${
          vertical ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {children}
      </div>
    </figure>
  );
}

// Portable Text renderers. Built per locale because the photo credit label is
// translated.
function buildComponents(locale: Locale): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => (
        <p className="text-base leading-7 text-[var(--color-graphite-soft)]">
          {children}
        </p>
      ),
      h1: ({ children }) => (
        <h2 className="text-2xl font-semibold text-[var(--color-graphite)]">
          {children}
        </h2>
      ),
      h2: ({ children }) => (
        <h2 className="text-2xl font-semibold text-[var(--color-graphite)]">
          {children}
        </h2>
      ),
      h3: ({ children }) => (
        <h3 className="text-xl font-semibold text-[var(--color-graphite)]">
          {children}
        </h3>
      ),
      h4: ({ children }) => (
        <h4 className="text-lg font-semibold text-[var(--color-graphite)]">
          {children}
        </h4>
      ),
      // Sanity's style menu goes down to Heading 6; without these two the text
      // would fall back to an unstyled paragraph.
      h5: ({ children }) => (
        <h5 className="text-base font-semibold text-[var(--color-graphite)]">
          {children}
        </h5>
      ),
      h6: ({ children }) => (
        <h6 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-graphite)]">
          {children}
        </h6>
      ),
      blockquote: ({ children }) => (
        <blockquote className="border-l-2 border-[var(--color-gold-soft)] pl-4 text-base italic leading-7 text-[var(--color-graphite-soft)]">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-[var(--color-graphite-soft)]">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal space-y-2 pl-6 text-base leading-7 text-[var(--color-graphite-soft)]">
          {children}
        </ol>
      ),
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-semibold text-[var(--color-graphite)]">
          {children}
        </strong>
      ),
      em: ({ children }) => <em>{children}</em>,
      underline: ({ children }) => <span className="underline">{children}</span>,
      "strike-through": ({ children }) => <s>{children}</s>,
      code: ({ children }) => (
        <code className="rounded bg-[var(--color-green-soft)] px-1 py-0.5 text-sm">
          {children}
        </code>
      ),
      link: ({ children, value }) => {
        const href: string = value?.href ?? "";
        const isExternal = /^https?:\/\//i.test(href);
        return (
          <a
            href={href}
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="underline decoration-[var(--color-gold-soft)] underline-offset-2 transition hover:text-[var(--color-gold)]"
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }) => {
        const alt: string = value?.alt ?? "";
        const credit = value?.credit as
          | { name?: string; url?: string }
          | undefined;
        const hasCredit = Boolean(credit?.name || credit?.url);
        if (!value?.asset) {
          return null;
        }
        // Keep the photo's real proportions: a portrait shot must not be
        // cropped into a landscape box.
        const size = imageDimensions(value);
        const width = Math.min(1280, size?.width ?? 1280);
        const height = size
          ? Math.round((width * size.height) / size.width)
          : 720;
        return (
          <figure className="overflow-hidden rounded-[18px]">
            <Image
              src={imageUrl(value, width)}
              alt={alt}
              width={width}
              height={height}
              className="h-auto w-full"
              unoptimized
            />
            {alt || hasCredit ? (
              <Caption>
                {alt ? <span>{alt}</span> : null}
                {hasCredit && credit ? (
                  <PhotoCredit
                    credit={credit}
                    locale={locale}
                    className={alt ? "mt-0.5 block opacity-70" : "opacity-70"}
                  />
                ) : null}
              </Caption>
            ) : null}
          </figure>
        );
      },
      youtube: ({ value }) => {
        const id = value?.url ? youtubeId(value.url) : null;
        if (!id) {
          return null;
        }
        return (
          <VideoFrame
            vertical={isVerticalVideo(value.url, value?.orientation)}
          >
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${id}`}
              title="YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </VideoFrame>
        );
      },
      facebook: ({ value }) => {
        if (!value?.url) {
          return null;
        }
        const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
          value.url,
        )}&show_text=false`;
        return (
          <VideoFrame
            vertical={isVerticalVideo(value.url, value?.orientation)}
          >
            <iframe
              className="absolute inset-0 h-full w-full"
              src={src}
              title="Facebook"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </VideoFrame>
        );
      },
    },
  };
}

function NewsBody({
  blocks,
  locale,
}: {
  blocks: PortableTextBlock[];
  locale: Locale;
}) {
  return (
    <div className="space-y-6">
      <PortableText value={blocks} components={buildComponents(locale)} />
    </div>
  );
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const post = await findPostBySlug(slug);
  // Not found if missing, not translated into this locale, or not yet published
  // (future-dated posts are filtered out by the Sanity query).
  if (!post || !hasLocale(post, locale)) {
    notFound();
  }

  const title = post.title[locale] ?? "";
  const categoryLabel = pick(post.categoryTitle, locale);
  const body = post.body?.[locale] ?? [];
  const videoOnly = isVideoOnly(post, locale);
  // Only credit a cover the editor actually uploaded — never the default image.
  const coverCredit =
    post.cover?.asset && (post.cover.credit?.name || post.cover.credit?.url)
      ? post.cover.credit
      : undefined;

  const t = {
    back:
      locale === "ru"
        ? "Все новости"
        : locale === "en"
          ? "All news"
          : "Բոլոր նորությունները",
    source: locale === "ru" ? "Источник" : locale === "en" ? "Source" : "Աղբյուր",
    author: locale === "ru" ? "Автор" : locale === "en" ? "Author" : "Հեղինակ",
  };

  // Structured data. The meta tags above describe the page; this describes the
  // article as a thing — what search engines and aggregators read to treat it
  // as news rather than as an ordinary page. `headline` is capped at 110
  // characters because Google ignores the markup outright past that.
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: title.slice(0, 110),
    description: getSummary(post, locale) || undefined,
    image: [absoluteUrl(getOgImage(post))],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: locale,
    articleSection: categoryLabel || undefined,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl(locale, post.slug),
    },
    author: post.author
      ? { "@type": "Person", name: post.author }
      : { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        // The value is built here from typed fields, never from anything a
        // reader supplies, and JSON.stringify escapes the rest.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[linear-gradient(180deg,#ffffff_0%,#f8fafb_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(183,138,55,0.12),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(25,135,84,0.08),transparent_34%)]" />
        <div className="relative mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            href={`/${locale}/news`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-graphite-soft)] transition hover:text-[var(--color-graphite)]"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.back}
          </Link>

          {categoryLabel ? (
            <div className="mt-6">
              <Link href={`/${locale}/news/category/${post.categorySlug}`}>
                <Badge>{categoryLabel}</Badge>
              </Link>
            </div>
          ) : null}

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--color-graphite)] sm:text-4xl">
            {title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-graphite-soft)]">
            <time dateTime={post.publishedAt}>
              {formatNewsDate(post.publishedAt, locale)}
            </time>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <AnimatedSection>
          {/* A post that is only a player opens with the player itself — the
              cover is the same still frame, and showing it first would push the
              video below the fold for no gain. It still runs the card and the
              social preview. */}
          {videoOnly ? null : (
          <figure className="mb-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-[var(--color-green-soft)]">
              <Image
                src={getCover(post, 1600)}
                // The editor's own description of the photo wins over the
                // headline, which describes the article rather than the image.
                alt={post.cover?.alt || title}
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-cover"
                // The article hero is above the fold and is the LCP element,
                // so it must not wait for the lazy-loading observer. `preload`
                // and not `priority`: the latter is deprecated in Next 16.
                preload
                unoptimized
              />
            </div>
            {coverCredit ? (
              <Caption>
                <PhotoCredit
                  credit={coverCredit}
                  locale={locale}
                  className="opacity-70"
                />
              </Caption>
            ) : null}
          </figure>
          )}

          <NewsBody blocks={body} locale={locale} />

          {post.author || post.source?.name || post.source?.url ? (
            <div className="mt-10 space-y-1 border-t border-[var(--color-border)] pt-5 text-sm text-[var(--color-graphite-soft)]">
              {post.author ? (
                <div>
                  {t.author}:{" "}
                  <span className="font-medium text-[var(--color-graphite)]">
                    {post.author}
                  </span>
                </div>
              ) : null}
              {post.source?.name || post.source?.url ? (
                <div>
                  {t.source}:{" "}
                  {post.source.url ? (
                    <a
                      href={getSourceUrl(post.source.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--color-graphite)] underline decoration-[var(--color-gold-soft)] underline-offset-2 transition hover:text-[var(--color-gold)]"
                    >
                      {post.source.name || getSourceHost(post.source.url)}
                    </a>
                  ) : (
                    <span className="font-medium text-[var(--color-graphite)]">
                      {post.source.name}
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          ) : null}
        </AnimatedSection>
      </div>
    </div>
  );
}
