import { defineCollection, z } from "astro:content";

const articles = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    /** Meta description / search snippet. Google cuts snippets at ~160 characters. */
    description: z.string().min(50).max(160),
    /** Language of the article body; drives <html lang>, og:locale and JSON-LD inLanguage. */
    lang: z.enum(["id", "en"]).default("id"),
    /** ISO date, e.g. 2026-12-07 */
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** REQUIRED cover image: a path under /public (e.g. /articles/my-post.jpg) or a full https URL. */
    cover: z
      .string()
      .min(1, "Every article needs a cover image")
      .refine((v) => v.startsWith("/") || v.startsWith("https://"), "cover must start with / or https://"),
    /** REQUIRED description of the cover image (accessibility). */
    coverAlt: z.string().min(1, "Every article needs coverAlt text"),
    /** Slugs from src/data/projects.ts that this article links to. */
    relatedProjects: z.array(z.string()).default([]),
    /** Slugs of other articles (file name without .md) that this article links to. */
    relatedArticles: z.array(z.string()).default([]),
    /** Extra references shown in a "Links" section under the article. */
    links: z
      .array(z.object({ label: z.string(), href: z.string().url() }))
      .default([]),
    /** draft: true keeps the article out of the build. */
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
