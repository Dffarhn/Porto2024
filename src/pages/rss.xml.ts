import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";

export async function GET(context: APIContext) {
  const articles = (await getCollection("articles", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const site = context.site ?? new URL("https://daffaraihan.vercel.app");

  return rss({
    title: "Daffa Raihan · Articles",
    description: "Write-ups on building production web, backend and AI systems.",
    site,
    language: "id",
    trailingSlash: false,
    items: articles.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: `/articles/${a.slug}`,
      categories: a.data.tags,
    })),
  });
}
