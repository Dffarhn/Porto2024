import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

import { readdirSync, readFileSync } from "node:fs";

const site = "https://daffaraihan.vercel.app";

// lastmod for article URLs, read from frontmatter (`updated`, else `date`) so search engines
// see real freshness instead of the build time. Drafts are skipped.
const articlesDir = new URL("./src/content/articles/", import.meta.url);
const articleLastmod = new Map();
for (const file of readdirSync(articlesDir).filter((f) => f.endsWith(".md"))) {
  const fm = readFileSync(new URL(file, articlesDir), "utf8").split("---")[1] ?? "";
  if (/^draft:\s*true/m.test(fm)) continue;
  const stamp = fm.match(/^updated:\s*["']?([\d-]+)/m)?.[1] ?? fm.match(/^date:\s*["']?([\d-]+)/m)?.[1];
  if (stamp) articleLastmod.set(`/articles/${file.replace(/\.md$/, "")}`, new Date(stamp).toISOString());
}

// Fully static site: every page (including /projects/[slug]) is generated at build time,
// so it needs no server adapter or serverless runtime.
// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    react({
      experimentalReactChildren: true
    }),
    tailwind(),
    sitemap({
      // Match the canonical URLs, which have no trailing slash (except the homepage).
      serialize: (item) => {
        const url = new URL(item.url);
        if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/$/, "");
        const lastmod = articleLastmod.get(url.pathname);
        return { ...item, url: url.href, ...(lastmod ? { lastmod } : {}) };
      },
    }),
  ],
});
