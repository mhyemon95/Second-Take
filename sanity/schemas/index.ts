import type { SchemaTypeDefinition } from "sanity";
import { genreType } from "./genre";
import { movieType } from "./movie";
import { reviewType } from "./review";
import { siteSettingsType } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  movieType,
  reviewType,
  genreType,
  siteSettingsType,
];
