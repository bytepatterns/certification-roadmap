#!/usr/bin/env node
/**
 * Regenerates this repository from the BytePatterns question bank and the
 * hand-maintained files under resources/.
 *
 *   node tools/generate.mjs <path-to-bank-certs-folder> [--yaml-from <dir>] [--practice-questions <dir>]
 *
 * <path-to-bank-certs-folder> holds certs/<slug>/cert.yaml and
 * certs/<slug>/exams/practice-00.yaml.
 * --yaml-from names a folder whose node_modules contains the `yaml` package,
 * for when it cannot be imported from here.
 * --practice-questions <dir> names a local copy of
 * github.com/bytepatterns/practice-questions; a certification links to its
 * sample-question file only when that file exists there. Default: the sibling
 * folder ../bytepatterns-practice-questions.
 *
 * Reads resources/<vendor>/<slug>.yaml, resources/<vendor>/_vendor.yaml and
 * resources/community-lists.yaml (format: resources/SCHEMA.md); never writes
 * there. A resource file that breaks the schema stops the run with its file
 * and field.
 *
 * Deterministic: the same inputs give the same files. The only date written on
 * its own is the "Generated from the BytePatterns bank on" line in README.md.
 *
 * Writes README.md, ROADMAP.md, CONTRIBUTING.md, LICENSE.md, exams.json and
 * exams/ next to this tools/ folder; exams/ is deleted and rebuilt on every run.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RES = path.join(OUT, "resources");
const SITE = "https://bytepatterns.com";
const UTM = "?utm_source=github&utm_medium=exam-facts";
const PRACTICE_REPO = "https://github.com/bytepatterns/practice-questions";
const DASH = "—";
const GAP_MARK = "¹";
const OURS = "(by the maintainers of this list)";

// Vendor keys as in the bank (`aws` when cert.yaml has no `vendor`), in the
// order the README lists them, with the heading each one gets.
const VENDOR_ORDER = ["aws", "microsoft", "google", "databricks", "hashicorp", "cncf", "github", "anthropic"];
const VENDOR_NAME = {
  aws: "AWS",
  microsoft: "Microsoft",
  google: "Google Cloud",
  databricks: "Databricks",
  hashicorp: "HashiCorp",
  cncf: "CNCF / Linux Foundation",
  github: "GitHub",
  anthropic: "Anthropic",
};
const LEVEL = {
  foundational: "Foundational",
  business: "Business",
  associate: "Associate",
  professional: "Professional",
  specialty: "Specialty",
};
const STATUS = { beta: "Beta", retiring: "Retiring" };

/*
 * Where each certification's domain weights come from. The bank stores one
 * whole number per domain; its cert.yaml comments say what that number is:
 *
 * - official: the vendor's own published percentages. AWS (exam guides; e.g.
 *   developer-associate: "weights 30/26/22/22 as published; no scaling
 *   needed"), Google ("The guide states approximate section weights ... which
 *   sum to 100 and are the weights below"), Databricks ("The weights are the
 *   guide's own percentages"), CNCF ("weights ... which sum to 100 and are
 *   used as they stand"), Anthropic ("copied from the guide's blueprint ...
 *   sum to 100 as printed").
 * - midpoint-of-range: Microsoft and GitHub guides give a range per domain;
 *   every cert.yaml says "Weights: the guide gives ranges (...)" (or "the
 *   guide's Skills at a glance gives ...") and stores the midpoints scaled
 *   to 100.
 * - none: HashiCorp; every cert.yaml says "HashiCorp publishes no objective
 *   weights" and the stored numbers are ours (equal, or by sub-objective count).
 * - official-rounded (per-certification overrides): the vendor's figures are
 *   not whole numbers or do not total 100, so the bank rounds them:
 *   professional-cloud-architect ("~25 / 17.5 / 17.5 / 15 / 12.5 / 12.5 %",
 *   written 25/18/17/15/13/12), professional-machine-learning-engineer
 *   ("~13 / 16 / 21 / 20 / 18 / 13 %, which sum to 101; scaled to 100").
 *
 * EVIDENCE is a phrase the cert.yaml must contain for its source; a missing
 * phrase is printed as a warning so a new certification gets looked at.
 */
const WEIGHT_SOURCE_BY_VENDOR = {
  aws: "official",
  microsoft: "midpoint-of-range",
  google: "official",
  databricks: "official",
  hashicorp: "none",
  cncf: "official",
  github: "midpoint-of-range",
  anthropic: "official",
};
const WEIGHT_SOURCE_OVERRIDE = {
  "professional-cloud-architect": "official-rounded",
  "professional-machine-learning-engineer": "official-rounded",
};
const EVIDENCE = {
  "midpoint-of-range": /Weights: the guide('s "Skills at a glance")? gives/,
  none: /publishes no objective weights/,
};
const WEIGHT_NOTE = {
  "midpoint-of-range":
    "The official exam guide gives a range for each domain; these figures are the midpoints, scaled to total 100%. See the exam guide for the ranges.",
  "official-rounded":
    "The official exam guide gives approximate weights that are not whole numbers or do not total 100%; these figures are rounded to whole numbers that total 100%. See the exam guide for the published figures.",
  none: "The vendor does not publish domain weights.",
};

/*
 * Does the vendor publish the fact? When the bank has no value, `false`
 * renders "not published" and `true` renders "—" with the footnote "not in
 * this list yet" (a gap in the bank, not in the vendor's pages).
 * Checked on 2026-11-29 against each exam's pageUrl and guideUrl, fetched
 * with curl (at least three exams per vendor):
 * - aws: code, question count and passing score on every page and guide
 *   (cloud-practitioner: "65 questions; either multiple choice or multiple
 *   response"; guide: "The minimum passing score is 700"). Override:
 *   ai-business-strategist is in beta; its page gives only the beta format
 *   ("85 questions") and its guide gives no question count for the standard
 *   exam, so that count is not published.
 * - microsoft, github (Microsoft Learn pages and study guides for AZ-104,
 *   AZ-900, SC-200, GH-200, GH-300, GH-900): code ("Study guide for Exam
 *   AZ-104") and passing score ("A score of 700 or greater is required to
 *   pass."); no question count on any of these pages.
 * - google (associate-cloud-engineer, professional-cloud-architect,
 *   professional-data-engineer, generative-ai-leader): question count as a
 *   range ("Exam format: 50-60 multiple choice and multiple select
 *   questions"); no exam code and no passing score on any of the pages.
 * - databricks (data-engineer-associate, data-engineer-professional,
 *   machine-learning-associate, apache-spark-developer-associate): scored
 *   question count ("Total number of scored questions: 45"); no passing score
 *   ("Databricks doesn't publish passing scores."); no exam code.
 * - hashicorp (terraform-associate, vault-associate,
 *   terraform-infrastructure-engineer-professional): code in the exam name
 *   (004, 003, 002); pages list assessment type, format, duration and price
 *   but no question count and no passing score.
 * - cncf (kubernetes-cloud-native-associate, -security-associate; the pages
 *   give neither count nor score, so the Linux Foundation's exam pages the
 *   bank cites were read too): docs.linuxfoundation.org/tc-docs/certification/
 *   important-instructions-mc "consists of 60* multiple-choice questions";
 *   .../faq-mc "A score of 75% or above must be earned to pass".
 * - anthropic (all three exam guides): "Exam code CCAR-F", "Number of items
 *   60" (CCAR-F), "70, of which 60 are scored and 10 are unscored" (CCDV-F),
 *   "Scaled score of 720 on a scale of 100–1,000".
 */
const PUBLISHED_BY_VENDOR = {
  aws: { code: true, questions: true, passingScore: true },
  microsoft: { code: true, questions: false, passingScore: true },
  google: { code: false, questions: true, passingScore: false },
  databricks: { code: false, questions: true, passingScore: false },
  hashicorp: { code: true, questions: false, passingScore: false },
  cncf: { code: true, questions: true, passingScore: true },
  github: { code: true, questions: false, passingScore: true },
  anthropic: { code: true, questions: true, passingScore: true },
};
const PUBLISHED_OVERRIDE = {
  "ai-business-strategist": { questions: false },
};
const FACTS = ["code", "questions", "passingScore"];

const QUESTION_TYPE = {
  single: "multiple choice",
  multiple: "multiple response",
  ordering: "ordering",
  matching: "matching",
};

// resources/SCHEMA.md
const KINDS = [
  "official-practice",
  "official-learning",
  "official-info",
  "video",
  "notes",
  "practice-exams",
  "book",
  "community",
  "list",
];
const KIND_NAME = {
  "official-practice": "Official practice",
  "official-learning": "Official learning",
  "official-info": "Official information",
  video: "Video",
  notes: "Notes",
  "practice-exams": "Practice exams",
  book: "Books",
  community: "Community",
  list: "Lists",
};
const COSTS = ["free", "freemium", "paid"];
const ENTRY_KEYS = ["title", "url", "kind", "by", "cost", "note"];
const NOTE_MAX_WORDS = 25;

/* ------------------------------------------------------------------ args */

const args = process.argv.slice(2);
let bank = null;
let yamlFrom = null;
let practiceRepo = path.resolve(OUT, "..", "bytepatterns-practice-questions");
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--yaml-from") yamlFrom = args[++i];
  else if (args[i] === "--practice-questions") practiceRepo = path.resolve(args[++i]);
  else bank = args[i];
}
if (!bank) {
  console.error("usage: node tools/generate.mjs <path-to-bank-certs-folder> [--yaml-from <dir>] [--practice-questions <dir>]");
  process.exit(2);
}
bank = path.resolve(bank);

async function loadYaml() {
  if (yamlFrom) return createRequire(path.join(path.resolve(yamlFrom), "package.json"))("yaml");
  return (await import("yaml")).default;
}
const YAML = await loadYaml();
const readYaml = (file) => YAML.parse(fs.readFileSync(file, "utf8"));

/* ------------------------------------------------------------- escaping */

/** Inline text: rendered on GitHub exactly as the characters are written. */
function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/([\\`*_\[\]|~$])/g, "\\$1");
}

function link(url) {
  return String(url).replace(/\(/g, "%28").replace(/\)/g, "%29").replace(/ /g, "%20");
}

/** GitHub's heading anchor. */
function anchor(heading) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/ /g, "-");
}

/* --------------------------------------------------------------- values */

const isInt = (v) => Number.isInteger(v);
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const isStr = (v) => typeof v === "string" && v.trim() !== "";
// The bank stores dates unquoted; the yaml package reads them as strings.
const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

/** A real exam code; Google and Databricks put the exam's name in `code`. */
function examCode(exam) {
  return isStr(exam.code) && !/\s/.test(exam.code) ? exam.code : null;
}

function fee(v) {
  return isInt(v) ? String(v) : v.toFixed(2);
}

function questionCount(exam) {
  if (isInt(exam.scored) && isInt(exam.unscored)) return exam.scored + exam.unscored;
  if (isInt(exam.questionsTotal)) return exam.questionsTotal;
  return null;
}

/** The vendor's published range `[min, max]`, or null. */
function questionsRange(exam) {
  const r = exam.questionsRange;
  return Array.isArray(r) && r.length === 2 && isInt(r[0]) && isInt(r[1]) ? r : null;
}

/** Questions as one short cell: "65 (50 scored, 15 unscored)", "60", "50 to 60", "45 scored", or null. */
function questionsText(exam) {
  if (isInt(exam.scored) && isInt(exam.unscored)) {
    return `${exam.scored + exam.unscored} (${exam.scored} scored, ${exam.unscored} unscored)`;
  }
  if (isInt(exam.questionsTotal)) return String(exam.questionsTotal);
  const range = questionsRange(exam);
  if (range) return `${range[0]} to ${range[1]}`;
  if (isInt(exam.scored)) return `${exam.scored} scored`;
  return null;
}

function passingText(exam) {
  if (isInt(exam.passingPercent)) return `${exam.passingPercent}% correct`;
  if (isInt(exam.passingScore)) return `${exam.passingScore} (scaled score, 100 to 1000)`;
  return null;
}

function passingShort(exam) {
  if (isInt(exam.passingPercent)) return `${exam.passingPercent}%`;
  if (isInt(exam.passingScore)) return `${exam.passingScore} of 1000`;
  return null;
}

function joinWith(items, word) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${word} ${items[items.length - 1]}`;
}

function typesText(exam) {
  if (!Array.isArray(exam.questionTypes) || !exam.questionTypes.length) return null;
  const words = exam.questionTypes.map((t) => {
    if (!QUESTION_TYPE[t]) throw new Error(`unknown question type ${t}`);
    return QUESTION_TYPE[t];
  });
  const s = joinWith(words, "and");
  return s[0].toUpperCase() + s.slice(1);
}

function statusText(exam) {
  if (!isStr(exam.status) || exam.status === "active") return null;
  if (!STATUS[exam.status]) throw new Error(`unknown exam status ${exam.status}`);
  if (exam.status === "retiring" && isDate(exam.lastDay)) return `Retiring, last day ${exam.lastDay}`;
  return STATUS[exam.status];
}

function examUrl(vendor, slug) {
  const base = vendor === "aws" ? "/aws-certifications" : "/certifications";
  return `${SITE}${base}/${slug}/exam/practice-00${UTM}`;
}

/** "value" when the bank has it, else "not-published" or "gap" from the tables above. */
function factState(c, fact) {
  const e = c.exam;
  const has = fact === "code" ? examCode(e) !== null : fact === "questions" ? questionsText(e) !== null : passingText(e) !== null;
  if (has) return "value";
  const published = { ...PUBLISHED_BY_VENDOR[c.vendor], ...(PUBLISHED_OVERRIDE[c.slug] ?? {}) }[fact];
  return published ? "gap" : "not-published";
}

/** A fact for a table cell; `long` uses the page wording. */
function factCell(c, fact, long) {
  const s = factState(c, fact);
  if (s === "not-published") return "not published";
  if (s === "gap") return long ? `${DASH} (not in this list yet)` : `${DASH}${GAP_MARK}`;
  const e = c.exam;
  if (fact === "code") return esc(examCode(e));
  if (fact === "questions") return questionsText(e);
  return long ? passingText(e) : passingShort(e);
}

/* ------------------------------------------------------------ resources */

const resourceErrors = [];
function bad(file, field, msg) {
  resourceErrors.push(`${path.relative(OUT, file).replace(/\\/g, "/")}: ${field}: ${msg}`);
}

function checkEntry(file, i, r) {
  const at = `resources[${i}]`;
  if (!r || typeof r !== "object" || Array.isArray(r)) return bad(file, at, "must be a mapping");
  for (const k of Object.keys(r)) if (!ENTRY_KEYS.includes(k)) bad(file, `${at}.${k}`, "unknown field");
  for (const k of ENTRY_KEYS) if (!isStr(r[k])) bad(file, `${at}.${k}`, "missing or empty");
  if (isStr(r.kind) && !KINDS.includes(r.kind)) bad(file, `${at}.kind`, `unknown kind "${r.kind}" (one of ${KINDS.join(", ")})`);
  if (isStr(r.cost) && !COSTS.includes(r.cost)) bad(file, `${at}.cost`, `"${r.cost}" is not one of ${COSTS.join(", ")}`);
  if (isStr(r.url)) {
    let host = null;
    try {
      const u = new URL(r.url);
      if (u.protocol !== "https:" && u.protocol !== "http:") bad(file, `${at}.url`, "must be an http(s) URL");
      host = u.hostname.toLowerCase();
    } catch {
      bad(file, `${at}.url`, "not a valid URL");
    }
    if (host && /(^|\.)bytepatterns\./.test(host)) bad(file, `${at}.url`, "BytePatterns links are added by the generator, not in resource files");
  }
  if (isStr(r.note)) {
    const words = r.note.trim().split(/\s+/).length;
    if (words > NOTE_MAX_WORDS) bad(file, `${at}.note`, `${words} words, at most ${NOTE_MAX_WORDS}`);
  }
}

/** Reads and validates one resource file; returns {checkedAt, resources} or null. */
function loadResourceFile(file, expectSlug) {
  let doc;
  try {
    doc = readYaml(file);
  } catch (err) {
    bad(file, "(file)", `not valid YAML: ${err.message.split("\n")[0]}`);
    return null;
  }
  if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
    bad(file, "(file)", "must be a mapping");
    return null;
  }
  const allowed = expectSlug ? ["slug", "checkedAt", "resources"] : ["checkedAt", "resources"];
  for (const k of Object.keys(doc)) if (!allowed.includes(k)) bad(file, k, expectSlug || k !== "slug" ? "unknown field" : "not allowed in _vendor.yaml");
  if (expectSlug && doc.slug !== expectSlug) bad(file, "slug", `must be "${expectSlug}" (the file name)`);
  if (!isDate(doc.checkedAt)) bad(file, "checkedAt", "missing or not a YYYY-MM-DD date");
  if (!Array.isArray(doc.resources) || doc.resources.length === 0) {
    bad(file, "resources", "missing or empty list");
    return null;
  }
  doc.resources.forEach((r, i) => checkEntry(file, i, r));
  const urls = doc.resources.map((r) => r?.url).filter(isStr);
  for (const u of new Set(urls)) if (urls.filter((x) => x === u).length > 1) bad(file, "resources", `duplicate url ${u}`);
  return { checkedAt: doc.checkedAt, resources: doc.resources };
}

/* ----------------------------------------------------------------- bank */

const certs = [];
const skipped = [];
const warnings = [];
const slugs = fs
  .readdirSync(bank, { withFileTypes: true })
  .filter((e) => e.isDirectory())
  .map((e) => e.name)
  .sort();

for (const slug of slugs) {
  const dir = path.join(bank, slug);
  const certFile = path.join(dir, "cert.yaml");
  if (!fs.existsSync(certFile)) {
    skipped.push({ slug, reason: "no cert.yaml" });
    continue;
  }
  const certText = fs.readFileSync(certFile, "utf8");
  const cert = YAML.parse(certText);
  if (!cert.exam || typeof cert.exam !== "object") {
    skipped.push({ slug, reason: "cert.yaml has no exam block" });
    continue;
  }
  const vendor = cert.vendor ?? "aws";
  if (!VENDOR_NAME[vendor]) throw new Error(`${slug}: unknown vendor ${vendor}`);

  let practice = null;
  const formFile = path.join(dir, "exams", "practice-00.yaml");
  if (fs.existsSync(formFile)) {
    const form = readYaml(formFile);
    if (form.status === "published" && Array.isArray(form.questions)) {
      practice = { count: form.questions.length, url: examUrl(vendor, slug) };
    }
  }
  const sampleFile = path.join(practiceRepo, "questions", vendor, `${slug}.md`);
  const sample = fs.existsSync(sampleFile) ? `${PRACTICE_REPO}/blob/main/questions/${vendor}/${slug}.md` : null;

  const weightSource = WEIGHT_SOURCE_OVERRIDE[slug] ?? WEIGHT_SOURCE_BY_VENDOR[vendor];
  if (EVIDENCE[weightSource] && !EVIDENCE[weightSource].test(certText)) {
    warnings.push(`${slug}: weight source ${weightSource} but cert.yaml lacks ${EVIDENCE[weightSource]}`);
  }

  const rm = cert.roadmap && typeof cert.roadmap === "object" ? cert.roadmap : {};
  const roadmap = {
    order: isInt(rm.order) ? rm.order : null,
    stage: isStr(rm.stage) ? rm.stage : null,
    after: Array.isArray(rm.after) ? rm.after.filter(isStr) : [],
  };

  certs.push({ slug, vendor, cert, exam: cert.exam, domains: Array.isArray(cert.domains) ? cert.domains : [], practice, sample, weightSource, roadmap });
}

const bySlug = new Map(certs.map((c) => [c.slug, c]));
const byName = (a, b) => (a.cert.name < b.cert.name ? -1 : a.cert.name > b.cert.name ? 1 : 0);
const byOrder = (a, b) => (a.roadmap.order ?? 1e9) - (b.roadmap.order ?? 1e9) || (a.slug < b.slug ? -1 : 1);

// Roadmap: every `after` slug must be a certification here.
const roadmapNotes = [];
for (const c of certs) {
  for (const a of c.roadmap.after) {
    if (!bySlug.has(a)) throw new Error(`${c.slug}: roadmap.after names ${a}, which is not a certification in the bank`);
    if (bySlug.get(a).vendor !== c.vendor) roadmapNotes.push(`cross-vendor: ${c.slug} (${c.vendor}) after ${a} (${bySlug.get(a).vendor})`);
  }
  if (c.roadmap.order === null) roadmapNotes.push(`no roadmap.order: ${c.slug}`);
}
for (const v of VENDOR_ORDER) {
  const orders = certs.filter((c) => c.vendor === v && c.roadmap.order !== null).map((c) => c.roadmap.order).sort((a, b) => a - b);
  if (!orders.length) continue;
  if (new Set(orders).size !== orders.length) roadmapNotes.push(`${v}: duplicate roadmap.order values`);
  if (orders[0] !== 1 || orders[orders.length - 1] !== orders.length) roadmapNotes.push(`${v}: roadmap.order runs ${orders.join(",")} (not 1..${orders.length})`);
}
const afterThis = (c) => certs.filter((x) => x.roadmap.after.includes(c.slug)).sort(byOrder);

/* ------------------------------------------------------------ resources: load */

const vendorRes = {};
const certRes = {};
let community = {};
if (fs.existsSync(RES)) {
  const listFile = path.join(RES, "community-lists.yaml");
  if (fs.existsSync(listFile)) {
    const doc = readYaml(listFile) ?? {};
    for (const [v, lists] of Object.entries(doc)) {
      if (!VENDOR_NAME[v]) {
        bad(listFile, v, "unknown vendor");
        continue;
      }
      if (!Array.isArray(lists) || !lists.length) {
        bad(listFile, v, "must be a non-empty list");
        continue;
      }
      lists.forEach((l, i) => {
        for (const k of Object.keys(l ?? {})) if (!["title", "url"].includes(k)) bad(listFile, `${v}[${i}].${k}`, "unknown field");
        if (!isStr(l?.title)) bad(listFile, `${v}[${i}].title`, "missing or empty");
        if (!isStr(l?.url)) bad(listFile, `${v}[${i}].url`, "missing or empty");
      });
      community[v] = lists;
    }
  }
  for (const e of fs.readdirSync(RES, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (!e.isDirectory()) continue;
    const v = e.name;
    const vdir = path.join(RES, v);
    if (!VENDOR_NAME[v]) {
      bad(vdir, "(folder)", "not a vendor key");
      continue;
    }
    for (const f of fs.readdirSync(vdir).sort()) {
      const file = path.join(vdir, f);
      if (!f.endsWith(".yaml")) {
        if (!f.endsWith(".md")) bad(file, "(file)", "only .yaml files are read here");
        continue;
      }
      const name = f.slice(0, -5);
      if (name === "_vendor") {
        const r = loadResourceFile(file, null);
        if (r) vendorRes[v] = r;
        continue;
      }
      const c = bySlug.get(name);
      if (!c) bad(file, "(file name)", `no certification ${name} in the bank`);
      else if (c.vendor !== v) bad(file, "(folder)", `${name} is a ${c.vendor} certification`);
      const r = loadResourceFile(file, name);
      if (r && c && c.vendor === v) certRes[name] = r;
    }
  }
}
if (resourceErrors.length) {
  console.error(`resource files break resources/SCHEMA.md (${resourceErrors.length}):`);
  for (const m of resourceErrors) console.error(`  ${m}`);
  process.exit(1);
}
const hasCurated = (c) => Boolean(certRes[c.slug] || vendorRes[c.vendor]);

/* ------------------------------------------------------------ cert page */

function certLink(c, from) {
  return `[${esc(c.cert.name)}](${from}${c.vendor}/${c.slug}.md)`;
}

function resourceLine(r) {
  return `- [${esc(r.title.trim())}](${link(r.url)}), ${esc(r.by.trim())} (${r.cost}). ${esc(r.note.replace(/\s+/g, " ").trim())}`;
}

function oursLines(c) {
  const out = [];
  if (c.practice) out.push(`- [Full-length practice exam](${c.practice.url}), BytePatterns (free) ${OURS}. ${c.practice.count} questions.`);
  if (c.sample) out.push(`- [Sample questions with explanations](${c.sample}), BytePatterns (free) ${OURS}.`);
  return out;
}

function studyResourcesMd(c) {
  const own = certRes[c.slug];
  const ven = vendorRes[c.vendor];
  const lists = community[c.vendor];
  if (!own && !ven && !lists) return null;
  const L = ["", "## Study resources", ""];
  if (own) L.push(`Links in this section were checked on ${own.checkedAt}.`, "");
  const ownList = own ? own.resources : [];
  for (const k of KINDS) {
    const items = ownList.filter((r) => r.kind === k).map(resourceLine);
    if (k === "practice-exams") items.unshift(...oursLines(c));
    if (!items.length) continue;
    L.push(`### ${KIND_NAME[k]}`, "", ...items, "");
  }
  if (ven) {
    L.push(`### For every ${VENDOR_NAME[c.vendor]} exam`, "", `Links checked on ${ven.checkedAt}.`, "");
    for (const k of KINDS) {
      const items = ven.resources.filter((r) => r.kind === k);
      if (!items.length) continue;
      L.push(`${KIND_NAME[k]}:`, "", ...items.map(resourceLine), "");
    }
  }
  if (lists) {
    L.push("### Community lists", "");
    L.push(
      `We link to these maintained lists instead of duplicating them: ${joinWith(lists.map((l) => `[${esc(l.title)}](${link(l.url)})`), "and")}.`,
      "",
    );
  }
  while (L[L.length - 1] === "") L.pop();
  return L.join("\n");
}

function certPageMd(c) {
  const e = c.exam;
  const L = [];
  L.push(`# ${esc(c.cert.name)}`);
  L.push("");
  const checked = isDate(e.checkedAt) ? e.checkedAt : null;
  if (checked) {
    L.push(`Facts checked against the official pages on ${checked}. Fees and passing scores change; confirm on the official pages before you book.`);
    L.push("");
  }
  const rows = [];
  rows.push(["Exam code", factCell(c, "code", true)]);
  const status = statusText(e);
  if (status) rows.push(["Exam status", status]);
  if (LEVEL[c.cert.level]) rows.push(["Level", LEVEL[c.cert.level]]);
  // With a beta block, the top-level facts are the standard exam's: say so on every row.
  const b = e.beta && typeof e.beta === "object" ? e.beta : null;
  const std = (label) => (b ? `${label}, standard exam` : label);
  rows.push([std("Questions"), factCell(c, "questions", true)]);
  if (isInt(e.durationMin)) rows.push([std("Duration"), `${e.durationMin} minutes`]);
  rows.push([std("Passing score"), factCell(c, "passingScore", true)]);
  if (isNum(e.feeUsd)) rows.push([b ? "Fee (USD), standard exam" : "Fee (USD)", fee(e.feeUsd)]);
  if (b) {
    if (isInt(b.questions)) rows.push(["Questions, beta exam", String(b.questions)]);
    if (isInt(b.durationMin)) rows.push(["Duration, beta exam", `${b.durationMin} minutes`]);
    if (isNum(b.feeUsd)) rows.push(["Fee (USD), beta exam", fee(b.feeUsd)]);
  }
  const types = typesText(e);
  if (types) rows.push(["Question types", types]);
  if (checked) rows.push(["Checked", checked]);
  L.push("| Fact | Value |");
  L.push("| --- | --- |");
  for (const [k, v] of rows) L.push(`| ${k} | ${v} |`);
  const notes = [];
  if (b) {
    notes.push(
      'The vendor offers this exam in a beta format and a standard format. Rows marked "beta exam" describe the beta; rows marked "standard exam" describe the standard exam. They are two formats, not one exam.',
    );
  }
  if (FACTS.some((f) => factState(c, f) === "not-published")) notes.push('"not published": the official pages do not state this fact.');
  if (FACTS.some((f) => factState(c, f) === "gap")) notes.push('"not in this list yet": the vendor publishes this fact, but it has not been added here.');
  for (const n of notes) L.push("", n);

  const pages = [];
  if (isStr(e.pageUrl)) pages.push(`- [Certification page](${link(e.pageUrl)})`);
  if (isStr(e.guideUrl)) pages.push(`- [Exam guide](${link(e.guideUrl)})`);
  if (pages.length) {
    L.push("");
    L.push("## Official pages");
    L.push("");
    L.push(...pages);
  }

  L.push("");
  L.push("## Suggested order");
  L.push("");
  const before = c.roadmap.after.map((s) => bySlug.get(s));
  const after = afterThis(c);
  L.push(`- Before this: ${before.length ? joinWith(before.map((x) => certLink(x, "../")), "or") : "none"}`);
  L.push(`- After this: ${after.length ? joinWith(after.map((x) => certLink(x, "../")), "and") : "none"}`);
  L.push("");
  L.push(
    `This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#${anchor(VENDOR_NAME[c.vendor])}).`,
  );

  if (c.domains.length) {
    L.push("");
    L.push("## Exam domains");
    L.push("");
    const ws = c.weightSource;
    const num = (d) => (isInt(d.number) ? d.number : DASH);
    const nm = (d) => (isStr(d.name) ? esc(d.name) : DASH);
    if (ws === "none") {
      L.push("| Domain | Name |");
      L.push("| --- | --- |");
      for (const d of c.domains) L.push(`| ${num(d)} | ${nm(d)} |`);
    } else {
      L.push(`| Domain | Name | ${ws === "official" ? "Weight" : "Weight (approx.)"} |`);
      L.push("| --- | --- | --- |");
      for (const d of c.domains) L.push(`| ${num(d)} | ${nm(d)} | ${isNum(d.weight) ? `${d.weight}%` : DASH} |`);
    }
    if (WEIGHT_NOTE[ws]) {
      L.push("");
      L.push(WEIGHT_NOTE[ws]);
    }
    const withTasks = c.domains.filter((d) => Array.isArray(d.tasks) && d.tasks.some((t) => isStr(t?.title)));
    if (withTasks.length) {
      L.push("");
      L.push("### Task statements");
      L.push("");
      for (const d of withTasks) {
        L.push(`- Domain ${d.number}: ${esc(d.name)}`);
        for (const t of d.tasks) {
          if (!isStr(t?.title)) continue;
          const id = isStr(t.id) ? `${esc(t.id)} ` : "";
          L.push(`  - ${id}${esc(t.title.replace(/\s+/g, " ").trim())}`);
        }
      }
    }
  }

  const study = studyResourcesMd(c);
  if (study) L.push(study);
  else if (c.practice || c.sample) {
    L.push("");
    L.push("## Practice");
    L.push("");
    L.push(...oursLines(c));
  }
  return L.join("\n") + "\n";
}

/* ------------------------------------------------------------- exams.json */

function entry(c) {
  const e = c.exam;
  const o = {};
  const put = (k, v, ok) => {
    if (ok) o[k] = v;
  };
  put("slug", c.slug, true);
  put("name", c.cert.name, isStr(c.cert.name));
  put("vendor", c.vendor, true);
  put("code", examCode(e), examCode(e) !== null);
  put("status", e.status, isStr(e.status));
  put("level", c.cert.level, isStr(c.cert.level));
  put("questions", questionCount(e), questionCount(e) !== null);
  put("questionsRange", questionsRange(e), questionsRange(e) !== null);
  put("scored", e.scored, isInt(e.scored));
  put("unscored", e.unscored, isInt(e.unscored));
  put("durationMin", e.durationMin, isInt(e.durationMin));
  put("passingScore", e.passingScore, isInt(e.passingScore));
  put("passingPercent", e.passingPercent, isInt(e.passingPercent));
  put("feeUsd", e.feeUsd, isNum(e.feeUsd));
  put("questionTypes", e.questionTypes, Array.isArray(e.questionTypes) && e.questionTypes.length > 0);
  if (e.beta && typeof e.beta === "object") {
    const b = {};
    if (isInt(e.beta.questions)) b.questions = e.beta.questions;
    if (isInt(e.beta.durationMin)) b.durationMin = e.beta.durationMin;
    if (isNum(e.beta.feeUsd)) b.feeUsd = e.beta.feeUsd;
    put("beta", b, Object.keys(b).length > 0);
  }
  put("lastDay", e.lastDay, isDate(e.lastDay));
  const np = FACTS.filter((f) => factState(c, f) === "not-published");
  const gap = FACTS.filter((f) => factState(c, f) === "gap");
  put("notPublished", np, np.length > 0);
  put("notInListYet", gap, gap.length > 0);
  put("pageUrl", e.pageUrl, isStr(e.pageUrl));
  put("guideUrl", e.guideUrl, isStr(e.guideUrl));
  put("checkedAt", e.checkedAt, isDate(e.checkedAt));
  put("suggestedAfter", c.roadmap.after, c.roadmap.after.length > 0);
  if (c.domains.length) {
    o.weightSource = c.weightSource;
    o.domains = c.domains.map((d) => {
      const x = {};
      if (isInt(d.number)) x.number = d.number;
      if (isStr(d.name)) x.name = d.name;
      if (isNum(d.weight) && c.weightSource !== "none") x.weight = d.weight;
      return x;
    });
  }
  return o;
}

/* --------------------------------------------------------------- ROADMAP */

const nodeId = (c) => c.slug.replace(/[^A-Za-z0-9]/g, "_");
// A bare version number (HashiCorp: "004") says nothing on its own, so it is shown after the short name.
const shortLabel = (c) => {
  const code = examCode(c.exam);
  const name = c.cert.shortName ?? c.cert.name;
  if (!code) return name;
  return /^[0-9]+$/.test(code) ? `${name} (${code})` : code;
};
const nodeLabel = (c) => shortLabel(c).replace(/"/g, "#quot;");

function roadmapMd() {
  const L = [];
  L.push("# Suggested study order");
  L.push("");
  L.push(
    "The order and the arrows below are a suggestion by the maintainers of this list. Vendors do not set them. An arrow from one exam to another means the second is easier after any one of the exams that point to it; it is not a vendor requirement. Some certifications do have a prerequisite set by the vendor; the official certification page states it.",
  );
  L.push("");
  L.push("Each diagram is followed by the same exams as a numbered list, for viewers that do not render Mermaid.");
  for (const v of VENDOR_ORDER) {
    const list = certs.filter((c) => c.vendor === v).sort(byOrder);
    if (!list.length) continue;
    L.push("");
    L.push(`## ${VENDOR_NAME[v]}`);
    L.push("");
    L.push("```mermaid");
    L.push("flowchart LR");
    const foreign = new Map();
    for (const c of list) for (const a of c.roadmap.after) if (bySlug.get(a).vendor !== v) foreign.set(a, bySlug.get(a));
    for (const c of list) L.push(`  ${nodeId(c)}["${nodeLabel(c)}"]`);
    for (const f of [...foreign.values()].sort(byOrder)) L.push(`  ${nodeId(f)}["${VENDOR_NAME[f.vendor].replace(/"/g, "#quot;")} ${nodeLabel(f)}"]`);
    for (const c of list) for (const a of c.roadmap.after) L.push(`  ${nodeId(bySlug.get(a))} --> ${nodeId(c)}`);
    for (const f of [...foreign.values()].sort(byOrder)) L.push(`  style ${nodeId(f)} stroke-dasharray: 5 5`);
    L.push("```");
    if (foreign.size) {
      L.push("");
      L.push("Dashed boxes are exams of another vendor.");
    }
    L.push("");
    list.forEach((c, i) => {
      const code = examCode(c.exam);
      const status = statusText(c.exam);
      const extra = [code, status ? status.toLowerCase() : null].filter(Boolean).join(", ");
      const before = c.roadmap.after.map((s) => certLink(bySlug.get(s), "exams/"));
      L.push(`${i + 1}. ${certLink(c, "exams/")}${extra ? ` (${extra})` : ""}. Suggested after: ${before.length ? joinWith(before, "or") : "none"}.`);
    });
  }
  return L.join("\n") + "\n";
}

/* --------------------------------------------------------------- README */

function readmeMd() {
  const today = new Date().toISOString().slice(0, 10);
  const vendorsUsed = VENDOR_ORDER.filter((v) => certs.some((c) => c.vendor === v));
  const curatedVendors = vendorsUsed.filter((v) => certs.some((c) => c.vendor === v && hasCurated(c)));
  const listVendors = vendorsUsed.filter((v) => community[v]);
  const L = [];
  L.push("# Cloud, data and AI certifications: roadmap, exam facts and study resources");
  L.push("");
  L.push("## What is here");
  L.push("");
  L.push(`- Exam facts for ${certs.length} certifications from ${vendorsUsed.length} vendors, each checked against the vendor's official pages on the date shown.`);
  L.push("- A suggested study order for each vendor, in [ROADMAP.md](ROADMAP.md).");
  L.push("- Study resources on each exam's page: links curated here, and maintained community lists we point to.");
  L.push("");
  L.push("## Roadmap");
  L.push("");
  L.push("A suggested order by the maintainers of this list, not the vendors'. Diagrams and the full numbered lists are in [ROADMAP.md](ROADMAP.md).");
  L.push("");
  for (const v of vendorsUsed) {
    const list = certs.filter((c) => c.vendor === v).sort(byOrder);
    const starts = list.filter((c) => !c.roadmap.after.some((a) => bySlug.get(a).vendor === v));
    L.push(
      `- [${VENDOR_NAME[v]}](ROADMAP.md#${anchor(VENDOR_NAME[v])}), ${list.length} exams. Starting points: ${joinWith(starts.map((c) => `[${esc(shortLabel(c))}](exams/${v}/${c.slug}.md)`), "and")}.`,
    );
  }
  L.push("");
  L.push("## Exam facts");
  for (const v of vendorsUsed) {
    const list = certs.filter((c) => c.vendor === v).sort(byName);
    L.push("");
    L.push(`### ${VENDOR_NAME[v]}`);
    L.push("");
    L.push("| Certification | Exam code | Questions | Duration | Passing score | Fee (USD) | Checked | Resources |");
    L.push("| --- | --- | --- | --- | --- | --- | --- | --- |");
    for (const c of list) {
      const e = c.exam;
      const status = statusText(e);
      const name = `[${esc(c.cert.name)}](exams/${c.vendor}/${c.slug}.md)${status ? ` (${status.split(",")[0].toLowerCase()})` : ""}`;
      const res = hasCurated(c) ? "curated" : community[c.vendor] ? "community list" : "none yet";
      L.push(
        `| ${name} | ${factCell(c, "code", false)} | ${factCell(c, "questions", false)} | ${isInt(e.durationMin) ? `${e.durationMin} min` : DASH} | ${factCell(c, "passingScore", false)} | ${isNum(e.feeUsd) ? fee(e.feeUsd) : DASH} | ${isDate(e.checkedAt) ? e.checkedAt : DASH} | ${res} |`,
      );
    }
  }
  L.push("");
  L.push(
    `"not published" means the vendor's official pages do not state the fact; for an exam code, the vendor identifies the exam by name. "${DASH}${GAP_MARK}" means not in this list yet: the vendor publishes the fact, but it has not been added here. Scaled passing scores are on a scale of 100 to 1000; percentages are the share of questions answered correctly. For an exam marked (beta), the row shows the standard exam; the beta format is on the exam's page. In the Resources column, "curated" means links are listed on the exam's page, "community list" means the page points to a maintained list for that vendor.`,
  );
  L.push("");
  L.push("## Study resources");
  L.push("");
  L.push(
    curatedVendors.length
      ? `Curated on the exam pages: ${joinWith(curatedVendors.map((v) => VENDOR_NAME[v]), "and")}. Each resource file shows the date its links were checked.`
      : "No curated resources have been added yet.",
  );
  if (listVendors.length) {
    L.push("");
    L.push("We link to these maintained community lists instead of duplicating them:");
    L.push("");
    for (const v of listVendors) L.push(`- ${VENDOR_NAME[v]}: ${joinWith(community[v].map((l) => `[${esc(l.title)}](${link(l.url)})`), "and")}`);
  }
  L.push("");
  L.push(`The first full-length practice exam of every certification is free at [bytepatterns.com](${SITE}/${UTM}).`);
  L.push("");
  L.push(`Sample questions with explanations are at ${PRACTICE_REPO}.`);
  L.push("");
  L.push("## Contributing");
  L.push("");
  L.push("To suggest a resource or report a fact, see [CONTRIBUTING.md](CONTRIBUTING.md).");
  L.push("");
  L.push("## How this is kept current");
  L.push("");
  L.push(
    "The exam facts and the roadmap are generated from the BytePatterns question bank by `tools/generate.mjs`. Each certification carries the date its facts were last checked against the official pages. When the bank is updated, the tables are regenerated. Study resources are kept in `resources/` by hand; each file records the date its links were opened, and `tools/check-links.mjs` requests every link.",
  );
  L.push("");
  L.push("## Found something out of date?");
  L.push("");
  L.push("Open an issue with the certification and a link to the official page that shows the current fact.");
  L.push("");
  L.push("## Not affiliated");
  L.push("");
  L.push(
    "BytePatterns is not affiliated with, endorsed by or sponsored by Amazon Web Services (AWS), Microsoft, Google, Databricks, HashiCorp, the Linux Foundation or the Cloud Native Computing Foundation (CNCF), GitHub or Anthropic. Certification and exam names are trademarks of their respective owners and are used here only to identify the exams.",
  );
  L.push("");
  L.push("## License");
  L.push("");
  L.push("See [LICENSE.md](LICENSE.md).");
  L.push("");
  L.push("---");
  L.push("");
  L.push(`Generated from the BytePatterns bank on ${today} by \`tools/generate.mjs\`.`);
  return L.join("\n") + "\n";
}

/* ----------------------------------------------------------- CONTRIBUTING */

function contributingMd() {
  return `# Contributing

## Suggesting a study resource

- One resource per pull request.
- Add it to \`resources/<vendor>/<slug>.yaml\` for one certification, or to \`resources/<vendor>/_vendor.yaml\` if it covers every exam of that vendor. Create the file if it does not exist.
- Use the format in [resources/SCHEMA.md](resources/SCHEMA.md): \`title\`, \`url\`, \`kind\`, \`by\`, \`cost\` and \`note\`. Set the file's \`checkedAt\` to the day you opened the link.
- Run \`node tools/generate.mjs <bank-certs-folder>\`; it stops and names the file and field if an entry does not match the schema.

A resource is accepted when:

- The link opens the resource itself, not a landing or sales page.
- It is not a brain dump: no site that publishes recalled questions from the real exam.
- The note is one factual sentence of at most ${NOTE_MAX_WORDS} words that a reader can check (length, format, date, what it covers). No praise.
- It is maintained, or it covers material that does not go out of date.
- Any affiliation with the resource or its publisher is stated in the pull request.

Links are checked with \`node tools/check-links.mjs\` before a pull request is merged.

## Exam facts

Exam facts, domains and the suggested order come from the BytePatterns question bank and are regenerated from it; edits to \`exams/\`, \`exams.json\`, \`README.md\` or \`ROADMAP.md\` are overwritten. To correct a fact, open an issue with the certification and a link to the official page that shows the current fact.
`;
}

/* ----------------------------------------------------------------- write */

const examsDir = path.join(OUT, "exams");
fs.rmSync(examsDir, { recursive: true, force: true });
for (const c of certs) {
  const file = path.join(examsDir, c.vendor, `${c.slug}.md`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, certPageMd(c));
}

const ordered = VENDOR_ORDER.flatMap((v) => certs.filter((c) => c.vendor === v).sort(byName));
fs.writeFileSync(path.join(OUT, "exams.json"), JSON.stringify(ordered.map(entry), null, 2) + "\n");
fs.writeFileSync(path.join(OUT, "README.md"), readmeMd());
fs.writeFileSync(path.join(OUT, "ROADMAP.md"), roadmapMd());
fs.writeFileSync(path.join(OUT, "CONTRIBUTING.md"), contributingMd());
fs.writeFileSync(
  path.join(OUT, "LICENSE.md"),
  "Copyright (c) BytePatterns. The exam facts in this repository may be copied and reused with a link back to this repository. Exam and certification names are trademarks of their owners.\n",
);

console.log(`pages generated: ${certs.length} of ${slugs.length} folders`);
console.log(`resource files: ${Object.keys(certRes).length} certification, ${Object.keys(vendorRes).length} vendor-wide; community lists for ${Object.keys(community).length} vendors`);
for (const s of skipped) console.log(`skipped: ${s.slug} (${s.reason})`);
for (const w of warnings) console.log(`warning: ${w}`);
for (const n of roadmapNotes) console.log(`roadmap: ${n}`);
for (const c of certs) {
  if (!c.practice) console.log(`no published practice-00: ${c.slug}`);
  if (!c.sample) console.log(`no sample-question file: ${c.slug}`);
  const gap = FACTS.filter((f) => factState(c, f) === "gap");
  if (gap.length) console.log(`not in bank but published by vendor: ${c.slug}: ${gap.join(", ")}`);
}
