import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";

const publicOrigin = "https://www.shbookalmamlaka.com";
const sitemap = await readFile("public/sitemap.xml", "utf8");
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(publicOrigin, "") || "/");
const titles = new Set();
for (const route of routes) {
  const filename = path.join(".next/server/app", route === "/" ? "index.html" : route.slice(1) + ".html");
  const html = await readFile(filename, "utf8");
  const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const head = visible.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? "";
  const body = visible.slice(visible.indexOf("</head>") + 7);
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && title.includes("0555032052") && title.length <= 60 && !titles.has(title), route + ": invalid title " + title);
  titles.add(title);
  const canonical = head.match(/<link\b(?=[^>]*rel="canonical")[^>]*href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, new URL(publicOrigin + route).href, route + ": canonical");
  assert.ok(!/<title>|<meta\b[^>]*name="(?:description|robots)"|<link\b[^>]*rel="canonical"/.test(body), route + ": metadata outside head");
  const description = head.match(/<meta\b(?=[^>]*name="description")[^>]*content="([^"]*)"/)?.[1];
  assert.ok(description && description.length <= 155, route + ": description");
  const h1 = [...visible.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(h1.length, 1, route + ": H1 count");
  assert.ok(h1[0][1].replace(/<[^>]+>/g, "").trim().length <= 70, route + ": long H1");
  if (route.startsWith("/blog/")) {
    assert.ok(h1[0][1].includes("0555032052"), route + ": phone missing from H1");
    assert.ok(description.includes("0555032052"), route + ": phone missing from meta description");
    const article = body.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";
    assert.ok(article.includes('href="tel:0555032052"'), route + ": phone link missing from article");
  }
  let previous = 0;
  for (const heading of visible.matchAll(/<h([1-6])\b/g)) {
    const level = Number(heading[1]);
    assert.ok(level <= previous + 1, route + ": H" + previous + " to H" + level);
    previous = level;
  }
  for (const image of visible.matchAll(/<img\b[^>]*>/g)) assert.ok(/\bwidth="/.test(image[0]) && /\bheight="/.test(image[0]), route + ": image dimensions");
}
const llms = await readFile("public/llms.txt", "utf8");
for (const item of llms.matchAll(/\]\((https:\/\/[^)]+)\)/g)) {
  const url = new URL(item[1]);
  assert.ok(url.origin === publicOrigin && routes.includes(url.pathname), item[1]);
}
assert.ok(!llms.includes("[cite:"));
console.log(JSON.stringify({ pages_verified: routes.length, head_metadata: "valid", canonical: "valid", headings: "valid", image_dimensions: "present" }));
