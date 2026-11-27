import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const copyTargets = [
  "assets",
  "data",
  "robots.txt",
  "sitemap.xml",
  "CNAME",
  ...fs.readdirSync(".").filter((f) => f.endsWith(".html")),
];

for (const item of copyTargets) {
  if (!fs.existsSync(item)) continue;
  fs.cpSync(item, path.join(distDir, item), { recursive: true });
}

console.log(`Built ${copyTargets.length} entries into dist/`);
