import { createClient } from "@sanity/client";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";

// Deliberately `@sanity/client` and not `next-sanity`: the latter declares the
// full `sanity` Studio package as a required peer, which npm installs into the
// site build and which requires Node >= 22.12 while CI runs Node 20. Its extra
// features (draft mode, visual editing) need a server, so a static export
// cannot use them anyway. Only add next-sanity back together with a Node bump.
//
// Sanity project that backs the news blog. The Studio lives in `studio/` and is
// deployed separately to uas-news.sanity.studio; both must point at the same
// project/dataset. Values are overridable through env so a staging dataset can
// be swapped in without a code change.
export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "whxt3vgu";
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const sanityApiVersion = "2024-01-01";

export const sanityClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  // The whole site is a static export: every query runs at build time and the
  // result is baked into HTML. Skipping the CDN means a fresh build always
  // picks up what was just published instead of a cached copy.
  useCdn: false,
});

const imageBuilder = createImageUrlBuilder(sanityClient);

// Turn a Sanity image reference into a CDN URL. `width` keeps covers from being
// served at full upload size; the hotspot set in the Studio is respected.
export function imageUrl(
  source: SanityImageSource,
  width = 1600,
): string {
  return imageBuilder.image(source).width(width).auto("format").url();
}

// Sanity encodes the real pixel size in the asset id:
// image-<hash>-1236x684-png. Reading it lets inline photos keep their own
// aspect ratio instead of being cropped to an assumed 16:9.
export function imageDimensions(
  source: { asset?: { _ref?: string } } | undefined,
): { width: number; height: number } | null {
  const match = source?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z]+$/);
  if (!match) {
    return null;
  }
  return { width: Number(match[1]), height: Number(match[2]) };
}

// Social previews want a fixed 1200x630 crop rather than the article aspect.
export function ogImageUrl(source: SanityImageSource): string {
  return imageBuilder
    .image(source)
    .width(1200)
    .height(630)
    .fit("crop")
    .auto("format")
    .url();
}
