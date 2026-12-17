import type { CollectionEntry } from "astro:content";

/** Kategori di filter /articles, diturunkan dari slug + tag supaya artikel baru otomatis masuk. */
export const articleCategories = ["Proyek", "Desain Web", "AI", "Teknologi Indonesia"] as const;
export type ArticleCategory = (typeof articleCategories)[number];

const projectSlug =
  /^(ahlan|chatbot-pesantren|dari-dashboard|fdi|future-doctor|halalmate|hello-world|hermes-imuii|imuii|it-centrum|keepup|mibebi|ocr-ai-label-makanan-halalmate|santrihub|tryout-kedokteran)(-|$)/;
const designTag = /desain web|web design|coffee|\bux\b/i;
const indonesiaTag =
  /indonesia|komdigi|telkom|ojk|kemendag|xlsmart|indosat|papua|govtechathon|pp tunas|jurnalisme/i;

export function categoryOf({ slug, data }: CollectionEntry<"articles">): ArticleCategory {
  const tags = data.tags.join(" | ");
  if (projectSlug.test(slug)) return "Proyek";
  if (designTag.test(tags)) return "Desain Web";
  if (indonesiaTag.test(tags)) return "Teknologi Indonesia";
  return "AI";
}
