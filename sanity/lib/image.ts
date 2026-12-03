import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import type { ImageAsset } from "@/types/movie";
import { dataset, projectId } from "../env";

const builder = imageUrlBuilder({ projectId: projectId || "missing", dataset });

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

/** Raw image shape returned by the GROQ `imageProjection`. */
export interface SanityImageResult {
  alt?: string | null;
  asset?: {
    _id: string;
    url: string;
    metadata?: { lqip?: string; dimensions?: { width: number; height: number } } | null;
  } | null;
  hotspot?: { x: number; y: number; height: number; width: number } | null;
  crop?: { top: number; bottom: number; left: number; right: number } | null;
}

/**
 * Convert a Sanity image into a render-ready asset.
 * Crops honour the editor's hotspot/crop; Next.js Image then resizes responsively.
 */
export function toImageAsset(
  image: SanityImageResult | null | undefined,
  fallbackAlt: string,
  aspect?: { width: number; height: number },
): ImageAsset | null {
  if (!image?.asset?._id) return null;
  let b = urlFor(image as SanityImageSource).auto("format").quality(85);
  if (aspect) b = b.width(aspect.width).height(aspect.height).fit("crop");
  else b = b.width(2400).fit("max");
  const dims = image.asset.metadata?.dimensions;
  return {
    url: b.url(),
    alt: image.alt?.trim() || fallbackAlt,
    width: aspect?.width ?? dims?.width,
    height: aspect?.height ?? dims?.height,
    lqip: image.asset.metadata?.lqip,
  };
}
