import { cache } from "react";
import { toPlainText, type PortableTextBlock } from "@portabletext/react";

import { locales, type Locale } from "@/lib/i18n";
import { imageUrl, ogImageUrl, sanityClient } from "@/lib/sanity";
import { withBasePath } from "@/lib/site";

// News content comes from Sanity (Studio in `studio/`, deployed to
// uas-news.sanity.studio). The whole site is a static export, so every query
// here runs once at build time and the result is baked into HTML — see the
// rebuild triggers in .github/workflows/deploy-pages.yml.

// Per-locale text where some locales may be missing (a post can exist in ru
// only, hy only, etc.). A post is "available" in a locale only when that
// locale's text is present: we show a post in a language only if it is
// translated there.
export type LocalizedText = Partial<Record<Locale, string>>;

// Article bodies are authored per language in the Studio, so each locale has
// its own independent Portable Text array rather than one array of blocks with
// translated strings inside.
export type LocalizedBody = Partial<Record<Locale, PortableTextBlock[]>>;

// Raw Sanity image — kept unresolved so callers can request the width they
// need (card thumbnail, article hero, 1200x630 social crop).
export type SanityImage = {
  asset?: { _ref?: string };
  alt?: string;
  credit?: { name?: string; url?: string };
};

export type NewsCategory = {
  slug: string;
  title: LocalizedText;
};

export type NewsPost = {
  slug: string;
  publishedAt: string; // ISO date
  categorySlug: string;
  categoryTitle: LocalizedText; // embedded so cards need no second lookup
  cover?: SanityImage;
  author?: string; // optional plain name; empty = from the Senate
  summary?: LocalizedText; // optional; falls back to the first paragraph
  title: LocalizedText;
  body: LocalizedBody;
  source?: { name?: string; url?: string }; // credit when reposted elsewhere
};

export const PAGE_SIZE = 10;

// `publishedAt <= now()` is the scheduling gate: a post dated in the future is
// simply not returned, and appears on the site at the first rebuild after its
// date (hourly cron in the deploy workflow).
const POSTS_QUERY = `*[
  _type == "post"
  && !(_id in path("drafts.**"))
  && defined(slug.current)
  && defined(publishedAt)
  && publishedAt <= now()
] | order(publishedAt desc) {
  "slug": slug.current,
  publishedAt,
  author,
  title,
  summary,
  source,
  "categorySlug": category->slug.current,
  "categoryTitle": category->title,
  cover,
  body
}`;

const CATEGORIES_QUERY = `*[
  _type == "category"
  && !(_id in path("drafts.**"))
  && defined(slug.current)
] {
  "slug": slug.current,
  title
}`;

// ——— Data loading ———
// The dataset is small, so one query fetches every published post and the rest
// of the helpers derive from it in memory. `cache` dedupes the request across
// all components rendered for a single page.

export const getAllPosts = cache(async (): Promise<NewsPost[]> => {
  const posts = await sanityClient.fetch<NewsPost[]>(POSTS_QUERY);
  // A post whose category was deleted would break card/category links.
  return posts.filter((post) => Boolean(post.categorySlug));
});

export const getAllCategories = cache(async (): Promise<NewsCategory[]> => {
  return await sanityClient.fetch<NewsCategory[]>(CATEGORIES_QUERY);
});

export function pick(text: LocalizedText | undefined, locale: Locale): string {
  if (!text) {
    return "";
  }
  return text[locale] ?? text.ru ?? text.en ?? text.hy ?? "";
}

// The editor leaves an empty paragraph behind just by clicking into the field,
// so a non-empty array is not proof of content: a language counts as written
// only if some block carries real text, or is a photo/video.
function hasContent(blocks: PortableTextBlock[] | undefined): boolean {
  if (!blocks?.length) {
    return false;
  }
  return blocks.some((block) => {
    if (block._type !== "block") {
      return true;
    }
    const children = (block.children ?? []) as { text?: string }[];
    return children.some((child) => (child.text ?? "").trim() !== "");
  });
}

// A post counts as translated into a language only when that language has both
// a headline and actual article text. A half-started translation (title typed,
// body still empty, or the reverse) therefore never reaches the site, the cards
// or the sitemap — the Studio warns the editor about exactly this case.
export function hasLocale(post: NewsPost, locale: Locale): boolean {
  return Boolean(post.title[locale]) && hasContent(post.body?.[locale]);
}

// Cards mark posts that carry a player. Worth showing even when the post also
// has text: it tells the reader what is behind the link before they click.
const VIDEO_BLOCKS = new Set(["youtube", "facebook"]);

export function hasVideo(post: NewsPost, locale: Locale): boolean {
  return (post.body?.[locale] ?? []).some((block) =>
    VIDEO_BLOCKS.has(block._type),
  );
}

// A post that is nothing but a player. Its cover still earns its place on the
// card and in social previews, but repeating it above the video on the article
// page would just be the same still frame twice.
export function isVideoOnly(post: NewsPost, locale: Locale): boolean {
  const blocks = post.body?.[locale] ?? [];
  if (!blocks.some((block) => VIDEO_BLOCKS.has(block._type))) {
    return false;
  }
  return !blocks.some(
    (block) =>
      block._type === "block" &&
      ((block.children ?? []) as { text?: string }[]).some(
        (child) => (child.text ?? "").trim() !== "",
      ),
  );
}

export async function getVisiblePosts(locale: Locale): Promise<NewsPost[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => hasLocale(post, locale));
}

export async function findPostBySlug(
  slug: string,
): Promise<NewsPost | undefined> {
  const posts = await getAllPosts();
  return posts.find((post) => post.slug === slug);
}

export async function findCategoryBySlug(
  slug: string,
): Promise<NewsCategory | undefined> {
  const categories = await getAllCategories();
  return categories.find((category) => category.slug === slug);
}

export async function getPostsInCategory(
  locale: Locale,
  categorySlug: string,
): Promise<NewsPost[]> {
  const posts = await getVisiblePosts(locale);
  return posts.filter((post) => post.categorySlug === categorySlug);
}

// ——— Pagination ———
// Page 1 lives at /[locale]/news, pages 2..N at /[locale]/news/page/[n].

export type NewsPageSlice = {
  posts: NewsPost[];
  page: number;
  totalPages: number;
};

// Clamps out-of-range page numbers rather than failing, so a hand-typed
// /news/page/99 shows the last page instead of an error.
function slicePage(all: NewsPost[], page: number): NewsPageSlice {
  const totalPages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), totalPages);
  const start = (current - 1) * PAGE_SIZE;
  return {
    posts: all.slice(start, start + PAGE_SIZE),
    page: current,
    totalPages,
  };
}

export async function getNewsPage(
  locale: Locale,
  page: number,
): Promise<NewsPageSlice> {
  return slicePage(await getVisiblePosts(locale), page);
}

export async function getCategoryPage(
  locale: Locale,
  categorySlug: string,
  page: number,
): Promise<NewsPageSlice> {
  return slicePage(await getPostsInCategory(locale, categorySlug), page);
}

// Pages 1..N for every locale. Page 1 is normally reached at /news and nothing
// links to /news/page/1, but it is still generated on purpose: `output: export`
// refuses a dynamic route whose generateStaticParams comes back empty, which is
// exactly what happens while there are fewer posts than fit on one page. The
// duplicate address is harmless because page 1 canonicalises to /news.
export async function getNewsPageParams(): Promise<
  { locale: Locale; n: string }[]
> {
  const params: { locale: Locale; n: string }[] = [];
  for (const locale of locales) {
    const posts = await getVisiblePosts(locale);
    const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
    for (let n = 1; n <= totalPages; n += 1) {
      params.push({ locale, n: String(n) });
    }
  }
  return params;
}

// Same idea as getNewsPageParams, per category. Page 1 is included for the same
// reason: a category holding fewer posts than one page would otherwise leave
// this route with no params at all and break `output: export`.
export async function getCategoryPageParams(): Promise<
  { locale: Locale; slug: string; n: string }[]
> {
  const params: { locale: Locale; slug: string; n: string }[] = [];
  for (const locale of locales) {
    const posts = await getVisiblePosts(locale);
    const slugs = new Set(posts.map((post) => post.categorySlug));
    for (const slug of slugs) {
      const count = posts.filter((post) => post.categorySlug === slug).length;
      const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));
      for (let n = 1; n <= totalPages; n += 1) {
        params.push({ locale, slug, n: String(n) });
      }
    }
  }
  return params;
}

// ——— Presentation helpers ———

const SUMMARY_LENGTH = 160;

export function getSummary(post: NewsPost, locale: Locale): string {
  const explicit = post.summary?.[locale];
  if (explicit) {
    return explicit;
  }
  // Only real paragraphs — a post that opens with a heading or a pull quote
  // should not have that used as its card description.
  const paragraphs = (post.body?.[locale] ?? []).filter(
    (block) =>
      block._type === "block" &&
      (block.style === undefined || block.style === "normal"),
  );

  // Keep taking paragraphs until there is enough for a description. Articles
  // often open with a one-line credit ("«30 минут» с Артуром Саакяном") and
  // only then get to the substance; stopping at the first paragraph left those
  // cards with a stub while the real lede sat in the next one.
  let text = "";
  for (const paragraph of paragraphs) {
    const next = toPlainText(paragraph).trim();
    if (!next) {
      continue;
    }
    text = text ? `${text} ${next}` : next;
    if (text.length >= SUMMARY_LENGTH) {
      break;
    }
  }

  return text.length > SUMMARY_LENGTH
    ? `${text.slice(0, SUMMARY_LENGTH).trimEnd()}…`
    : text;
}

// Shown on cards and post pages when a post has no cover of its own, so the
// image slot never sits empty. File lives in `public/`.
export const DEFAULT_NEWS_COVER = "/news-default-cover.png";

// The fallback lives in `public/`, so it needs the deployment base path — Sanity
// CDN urls are already absolute and take it from the asset host instead.
export function getCover(post: NewsPost, width = 1600): string {
  return post.cover?.asset
    ? imageUrl(post.cover, width)
    : withBasePath(DEFAULT_NEWS_COVER);
}

// Social previews want a fixed 1200x630 crop rather than the article aspect.
// Returned without the base path: callers turn it absolute against SITE_URL,
// which already ends with it.
export function getOgImage(post: NewsPost): string {
  return post.cover?.asset ? ogImageUrl(post.cover) : DEFAULT_NEWS_COVER;
}

// Editors may type a bare domain (armeniasputnik.am) — make it a real link.
export function getSourceUrl(url: string): string {
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

// Clean host (без www) for a source URL — shown when no source name is given.
export function getSourceHost(url: string): string {
  try {
    return new URL(getSourceUrl(url)).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function formatNewsDate(iso: string, locale: Locale): string {
  const localeTag =
    locale === "ru" ? "ru-RU" : locale === "en" ? "en-US" : "hy-AM";
  return new Date(iso).toLocaleDateString(localeTag, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ——— Static params ———

// Only (locale, slug) pairs where the post is visible in that locale.
export async function getPostSlugParams(): Promise<
  { locale: Locale; slug: string }[]
> {
  const posts = await getAllPosts();
  return locales.flatMap((locale) =>
    posts
      .filter((post) => hasLocale(post, locale))
      .map((post) => ({ locale, slug: post.slug })),
  );
}

// A category page exists for a locale only if it has at least one visible post.
export async function getCategorySlugParams(): Promise<
  { locale: Locale; slug: string }[]
> {
  const posts = await getAllPosts();
  return locales.flatMap((locale) => {
    const slugs = new Set(
      posts
        .filter((post) => hasLocale(post, locale))
        .map((post) => post.categorySlug),
    );
    return [...slugs].map((slug) => ({ locale, slug }));
  });
}

// ——— Topics ———

// The categories worth offering as a filter in one locale: those that have at
// least one post visible there. Same rule getCategorySlugParams uses, so the
// row can never link to a page that was never generated — an empty category
// like "Политика" simply does not appear until it has its first post.
export async function getVisibleCategories(
  locale: Locale,
): Promise<{ slug: string; title: string }[]> {
  const posts = await getAllPosts();
  const withPosts = new Set(
    posts
      .filter((post) => hasLocale(post, locale))
      .map((post) => post.categorySlug),
  );
  const categories = await getAllCategories();
  return categories
    .filter((category) => withPosts.has(category.slug))
    .map((category) => ({
      slug: category.slug,
      title: pick(category.title, locale),
    }))
    // Alphabetical in the reader's own language. Ordering by post count would
    // reshuffle the row every time something is published.
    .sort((a, b) => a.title.localeCompare(b.title, locale));
}

// ——— hreflang ———

// Which locales a page actually exists in. hreflang must never point at an
// address that was never generated: a link to a 404 is a worse signal than no
// link at all. Both helpers repeat the rule their generateStaticParams uses.

export function getPostLocales(post: NewsPost): Locale[] {
  return locales.filter((locale) => hasLocale(post, locale));
}

export async function getCategoryLocales(slug: string): Promise<Locale[]> {
  const posts = await getAllPosts();
  return locales.filter((locale) =>
    posts.some(
      (post) => post.categorySlug === slug && hasLocale(post, locale),
    ),
  );
}

// Absolute urls of every language version of one page, keyed by locale — the
// shape Next's `alternates.languages` expects.
export function languageAlternates(
  localesIn: Locale[],
  path: (locale: Locale) => string,
): Record<string, string> {
  return Object.fromEntries(
    localesIn.map((locale) => [locale, path(locale)]),
  );
}
