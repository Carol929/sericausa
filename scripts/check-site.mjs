// Checks the built site in out/: links, page metadata, and the characters in the title font.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const out = "out";
const origin = "https://sericausa.com";

const problems = [];
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path.replaceAll("\\", "/")];
  });

const files = walk(out);
const pages = files.filter((file) => file.endsWith("/index.html"));
const html = new Map(pages.map((file) => [file, readFileSync(file, "utf8")]));

const fileFor = (path) => {
  const clean = decodeURIComponent(path).replace(/^\//, "");
  return clean === "" || clean.endsWith("/") ? `${out}/${clean}index.html` : `${out}/${clean}`;
};

const titles = new Map();
for (const [file, source] of html) {
  const url = file.slice(out.length).replace(/index\.html$/, "");
  const fail = (message) => problems.push(`${url}: ${message}`);
  const one = (pattern) => pattern.exec(source)?.[1];

  const isNotFound = url === "/404/" || url === "/_not-found/";

  const lang = one(/<html[^>]* lang="([^"]+)"/);
  if (lang !== (url.startsWith("/zh/") ? "zh-CN" : "en")) fail(`wrong lang ${lang}`);
  const title = one(/<title>([^<]+)<\/title>/);
  if (!title) fail("no title");
  if (!isNotFound) {
    if (titles.has(title)) fail(`same title as ${titles.get(title)}`);
    titles.set(title, url);
    if (!one(/<meta name="description" content="([^"]+)"/)) fail("no description");
    if (one(/<link rel="canonical" href="([^"]+)"/)?.replace(/\/?$/, "/") !== origin + url) fail("wrong canonical");
  }
  for (const code of isNotFound ? [] : ["en", "zh-CN", "x-default"]) {
    const alternate = new RegExp(`hrefLang="${code}" href="([^"]+)"`, "i").exec(source)?.[1];
    if (!alternate) fail(`no hreflang ${code}`);
    else if (!existsSync(fileFor(new URL(alternate).pathname.replace(/\/?$/, "/")))) fail(`broken hreflang ${alternate}`);
  }
  if ((source.match(/<h1[ >]/g) ?? []).length !== 1) fail("needs exactly one h1");

  for (const [, value] of source.matchAll(/ (?:href|src)="([^"]+)"/g)) {
    const target = value.replaceAll("&amp;", "&");
    if (!/^[/#]/.test(target)) continue;
    const { pathname, hash } = new URL(target, origin + url);
    const found = fileFor(pathname);
    if (!existsSync(found)) fail(`broken link ${target}`);
    else if (hash && found.endsWith(".html") && !readFileSync(found, "utf8").includes(`id="${hash.slice(1)}"`)) {
      fail(`missing anchor ${target}`);
    }
  }
}

// Every Chinese character in a heading has to be in the cut-down title font.
const inFont = new Set(readFileSync("src/fonts/noto-serif-sc-headings.txt", "utf8"));
for (const [file, source] of html) {
  const headings = [...source.matchAll(/<(h[1-3]|p class="intro__statement")[ >].*?<\/(?:h[1-3]|p)>/gs)].map(([text]) => text.replace(/<[^>]+>/g, "")).join("");
  const missing = [...new Set(headings.match(/\p{Script=Han}/gu) ?? [])].filter((ch) => !inFont.has(ch));
  if (missing.length) problems.push(`${file}: title font lacks ${missing.join("")} (run art/subset-font.py)`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pages.length} pages checked, no problems.`);
