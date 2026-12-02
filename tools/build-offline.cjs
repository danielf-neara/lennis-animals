#!/usr/bin/env node
// Rewrites the file list in sw.js: every file the app needs, with a short fingerprint of its contents.
// When any file changes, sw.js changes too, so iPads download just that file next time the app opens online.
//
//   node tools/build-offline.cjs          update sw.js
//   node tools/build-offline.cjs --check  exit 1 if sw.js is out of date (used by the pre-commit hook)
//
// Runs automatically before every commit via .githooks/pre-commit (set up with: git config core.hooksPath .githooks)

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const SHELL = ["index.html", "credits.html", "animals.js", "games.js", "audio-manifest.js", "manifest.webmanifest"];
const FOLDERS = [["fonts", /\.woff2$/], ["sounds", /\.mp3$/], ["voice", /\.mp3$/]];

const files = [...SHELL];
for (const [dir, re] of FOLDERS) {
  const d = path.join(ROOT, dir);
  if (fs.existsSync(d)) files.push(...fs.readdirSync(d).filter(f => re.test(f)).sort().map(f => `${dir}/${f}`));
}

const hash = buf => crypto.createHash("sha1").update(buf).digest("hex").slice(0, 10);
const map = {};
let bytes = 0;
for (const f of files) {
  const buf = fs.readFileSync(path.join(ROOT, f));
  map[f] = hash(buf);
  bytes += buf.length;
}
const version = hash(JSON.stringify(map));

const swPath = path.join(ROOT, "sw.js");
const sw = fs.readFileSync(swPath, "utf8");
const block = `// FILES-START\nconst VERSION = "${version}";\nconst FILES = ${JSON.stringify(map)};\n// FILES-END`;
const next = sw.replace(/\/\/ FILES-START[\s\S]*?\/\/ FILES-END/, block);

if (process.argv.includes("--check")) {
  if (next !== sw) { console.error("sw.js is out of date. Run: node tools/build-offline.cjs"); process.exit(1); }
  console.log(`sw.js up to date (version ${version}).`);
} else {
  fs.writeFileSync(swPath, next);
  console.log(`sw.js: version ${version}, ${files.length} files, ${(bytes / 1048576).toFixed(1)} MB.`);
}
