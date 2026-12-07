import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import base from "@/data/llms-base.txt?raw";

// /llms.txt = the hand-written profile in src/data/llms-base.txt + an auto-generated article list,
// so new articles are discoverable by AI crawlers without editing anything.
export async function GET(context: APIContext) {
  const site = (context.site ?? new URL("https://daffaraihan.vercel.app")).href.replace(/\/$/, "");
  const articles = (await getCollection("articles", ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const list = articles
    .map((a) => `- [${a.data.title}](${site}/articles/${a.slug}): ${a.data.description}`)
    .join("\n");
  const body = `${base.trimEnd()}\n\n## Articles\n\n${list}\n\nRSS: ${site}/rss.xml\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
