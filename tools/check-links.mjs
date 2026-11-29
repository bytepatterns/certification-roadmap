#!/usr/bin/env node
/**
 * Requests every URL in resources/*.yaml (any depth) and every pageUrl and
 * guideUrl in exams.json, with a browser User-Agent, following redirects.
 * Prints a table of the results that are not HTTP 200 and exits 1 if there
 * are any.
 *
 *   node tools/check-links.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const TIMEOUT_MS = 40000;
const PARALLEL = 4;

/** url -> list of places it appears */
const where = new Map();
const add = (url, from) => {
  if (!where.has(url)) where.set(url, []);
  where.get(url).push(from);
};

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith(".yaml")) out.push(p);
  }
  return out;
}

for (const file of walk(path.join(OUT, "resources"))) {
  const rel = path.relative(OUT, file).replace(/\\/g, "/");
  for (const m of fs.readFileSync(file, "utf8").matchAll(/^\s*-?\s*url:\s*["']?(\S+?)["']?\s*$/gm)) add(m[1], rel);
}
const exams = JSON.parse(fs.readFileSync(path.join(OUT, "exams.json"), "utf8"));
for (const e of exams) {
  if (e.pageUrl) add(e.pageUrl, `exams.json ${e.slug} pageUrl`);
  if (e.guideUrl) add(e.guideUrl, `exams.json ${e.slug} guideUrl`);
}

async function request(url) {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,application/pdf,*/*;q=0.8" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    await res.body?.cancel();
    return String(res.status);
  } catch (err) {
    return `error: ${err.cause?.code ?? err.name}`;
  }
}

async function check(url) {
  let status = await request(url);
  // One retry for rate limits, server errors and network failures.
  if (status !== "200" && (status === "429" || status.startsWith("5") || status.startsWith("error"))) {
    await new Promise((r) => setTimeout(r, 5000));
    status = await request(url);
  }
  return status;
}

const urls = [...where.keys()].sort();
const results = new Map();
let next = 0;
await Promise.all(
  Array.from({ length: PARALLEL }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      results.set(url, await check(url));
    }
  }),
);

const failed = urls.filter((u) => results.get(u) !== "200");
console.log(`links checked: ${urls.length}, HTTP 200: ${urls.length - failed.length}, other: ${failed.length}`);
if (failed.length) {
  console.log("");
  console.log("| Status | URL | Found in |");
  console.log("| --- | --- | --- |");
  for (const u of failed) console.log(`| ${results.get(u)} | ${u} | ${where.get(u).join("; ")} |`);
  process.exit(1);
}
