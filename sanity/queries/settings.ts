import { defineQuery } from "next-sanity";
import { imageProjection } from "./movies";

export const siteSettingsQuery = defineQuery(`*[_type == "siteSettings"][0]{
  siteTitle,
  logo ${imageProjection},
  homepageLayout,
  "featuredMovieSlug": featuredMovie->slug.current,
  themePreference,
  footerDescription
}`);
