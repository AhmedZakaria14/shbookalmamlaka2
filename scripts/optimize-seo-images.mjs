import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const manifest = {};
let saved = 0, optimized = 0;
async function visit(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const filename = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await visit(filename));
    else if (/\.(webp|png|jpe?g)$/i.test(filename)) files.push(filename);
  }
  return files;
}
for (const filename of await visit(path.join(root, "public/images"))) {
  const source = await readFile(filename);
  const key = "/" + path.relative(path.join(root, "public"), filename).split(path.sep).join("/");
  const metadata = await sharp(source).metadata();
  let output = source, target = filename;
  if (source.length > 100000) {
    for (const quality of [82, 78, 74, 70]) {
      output = await sharp(source).resize({ width: 1600, height: 1200, fit: "inside", withoutEnlargement: true }).webp({ quality, effort: 6 }).toBuffer();
      if (output.length <= 100000) break;
    }
    if (path.extname(filename).toLowerCase() !== ".webp") target = filename.replace(/\.[^.]+$/, ".webp");
    if (target !== filename || output.length < source.length * 0.92) {
      await writeFile(target, output);
      saved += Math.max(0, source.length - output.length);
      optimized++;
    } else {
      output = source;
    }
  }
  const size = await sharp(output).metadata();
  const src = "/" + path.relative(path.join(root, "public"), target).split(path.sep).join("/");
  manifest[key] = { src, width: size.width ?? metadata.width, height: size.height ?? metadata.height };
  manifest[src] = manifest[key];
}
await writeFile(path.join(root, "lib/image-assets.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(JSON.stringify({ images_optimized: optimized, bytes_saved_for_rendered_sources: saved }));
