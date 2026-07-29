import type { MetadataRoute } from "next";

import { getCategorySlugParams, getPostSlugParams, getAllPosts } from "@/data/news";
import { mandateRegions } from "@/data/site-content";
import { locales } from "@/lib/i18n";
import { routeKeys, routePaths, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // Published articles come from Sanity, so the sitemap is regenerated on every
  // rebuild — that is how new posts become discoverable to search engines.
  const posts = await getAllPosts();
  const publishedAt = new Map(posts.map((post) => [post.slug, post.publishedAt]));

  const postEntries = (await getPostSlugParams()).map(({ locale, slug }) => ({
    url: `${SITE_URL}/${locale}/news/${slug}`,
    lastModified: new Date(publishedAt.get(slug) ?? now),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryEntries = (await getCategorySlugParams()).map(
    ({ locale, slug }) => ({
      url: `${SITE_URL}/${locale}/news/category/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }),
  );

  const localizedEntries = locales.flatMap((locale) =>
    routeKeys.map((route) => {
      const suffix = routePaths[route];
      const url = suffix ? `${SITE_URL}/${locale}/${suffix}` : `${SITE_URL}/${locale}`;

      return {
        url,
        lastModified: now,
        changeFrequency: route === "home" ? "weekly" : "monthly",
        priority: route === "home" ? 1 : 0.7,
      } satisfies MetadataRoute.Sitemap[number];
    }),
  );

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...localizedEntries,
    ...locales.flatMap((locale) =>
      mandateRegions.map((region) => ({
        url: `${SITE_URL}/${locale}/regions/${region.id}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ),
    ...postEntries,
    ...categoryEntries,
  ];
}
