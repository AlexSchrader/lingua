#!/usr/bin/env node
// `npm run test:unit` — runs every unit test file under tests/unit/ with node:test.
//
// WHY A SCRIPT AND NOT `node --test tests/unit/`: that form only worked on Node 20.
// From Node 22 on, `node --test` reads each argument as a file or glob pattern, so a
// bare directory is loaded as a module and fails with MODULE_NOT_FOUND — one fake
// "test", zero real ones run (measured on Node 24.15, 2026-12-14). A quoted glob
// would fix Node 22+ but not Node 20 (no glob support) and not cmd.exe (no expansion).
// Listing the files here works the same on every Node version and every shell.
//
// The file set matches what Node 20 discovered from the directory: the names node:test
// treats as tests (test.js, test-*.js, *.test.js, *-test.js, *_test.js; .js/.mjs/.cjs),
// found recursively. tests/unit/fixtures/ holds helpers, not tests, and none match.
//
// Extra arguments go to node before the file list, e.g.
//   npm run test:unit -- --test-concurrency=1
//   npm run test:unit -- --test-name-pattern=grader
import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = "tests/unit";
const TEST_NAME = /^(test|test-.+|.+[.\-_]test)\.[cm]?js$/;

function collect(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "node_modules") out.push(...collect(p));
    } else if (TEST_NAME.test(e.name)) {
      out.push(relative(process.cwd(), p));
    }
  }
  return out;
}

const files = collect(ROOT).sort();
if (files.length === 0) {
  console.error(`test-unit: no test files found under ${ROOT}/`);
  process.exit(1);
}

const r = spawnSync(process.execPath, ["--test", ...process.argv.slice(2), ...files], { stdio: "inherit" });
if (r.error) {
  console.error(`test-unit: could not start node: ${r.error.message}`);
  process.exit(1);
}
process.exit(r.status ?? 1);
