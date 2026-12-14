import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const root = process.cwd();
const pkgPath = path.join(root, "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

const requiredDistFiles = [
  "dist/esm/index.js",
  "dist/esm/package.json",
  "dist/cjs/index.js",
  "dist/index.d.ts",
  "dist/index.d.mts",
];

for (const file of requiredDistFiles) {
  assert.ok(fs.existsSync(path.join(root, file)), `Missing built file: ${file}`);
}

assert.equal(pkg.exports?.["."]?.import?.default, "./dist/esm/index.js");
assert.equal(pkg.exports?.["."]?.import?.types, "./dist/index.d.mts");
assert.equal(pkg.exports?.["."]?.require?.default, "./dist/cjs/index.js");
assert.equal(pkg.exports?.["."]?.require?.types, "./dist/index.d.ts");
assert.ok(pkg.sideEffects?.includes("**/*.css"), "package.json must declare CSS side effects");
assert.ok(pkg.sideEffects?.includes("./dist/esm/index.js"), "ESM entry must be a declared side effect");
assert.ok(pkg.sideEffects?.includes("./dist/cjs/index.js"), "CJS entry must be a declared side effect");

const esmPackageType = JSON.parse(fs.readFileSync(path.join(root, "dist/esm/package.json"), "utf8"));
assert.equal(esmPackageType.type, "module");

const esm = await import("@parsaaghayi/sep-panel-ui");
assert.ok(esm.Button, "ESM entry should export Button");
assert.ok(esm.SelectInput, "ESM entry should export SelectInput");
assert.equal(esm.defaultSelectInputLabels?.retry, "تلاش مجدد");

const requireFromHere = createRequire(import.meta.url);
const cjs = requireFromHere("@parsaaghayi/sep-panel-ui");
assert.ok(cjs.Button, "CJS entry should export Button");
assert.ok(cjs.SelectInput, "CJS entry should export SelectInput");

for (const typesFile of ["dist/index.d.ts", "dist/index.d.mts"]) {
  const declarations = fs.readFileSync(path.join(root, typesFile), "utf8");
  for (const expected of ["ButtonPropsType", "CheckboxPropsType", "ToggleProps", "SelectInputLabels"]) {
    assert.ok(declarations.includes(expected), `${typesFile} should declare ${expected}`);
  }
}

for (const bundle of ["dist/esm/index.js", "dist/cjs/index.js"]) {
  const code = fs.readFileSync(path.join(root, bundle), "utf8");
  assert.ok(!code.includes("/src/images/"), `${bundle} must not reference source-tree images`);
  assert.ok(!code.includes("src/styles/tokens.css"), `${bundle} must not reference source CSS paths`);
}

const packOutput =
  process.platform === "win32"
    ? execFileSync("cmd.exe", ["/d", "/s", "/c", "npm pack --dry-run --json"], {
        cwd: root,
        encoding: "utf8",
      })
    : execFileSync("npm", ["pack", "--dry-run", "--json"], {
        cwd: root,
        encoding: "utf8",
      });
const packResult = JSON.parse(packOutput)[0];
const packedPaths = new Set(packResult.files.map((file) => file.path));

for (const expected of [...requiredDistFiles, "package.json", "README.md"]) {
  assert.ok(packedPaths.has(expected), `npm pack should include ${expected}`);
}

for (const packedPath of packedPaths) {
  assert.ok(!packedPath.startsWith("src/"), `npm pack must not include source files: ${packedPath}`);
  assert.ok(!packedPath.startsWith("scripts/"), `npm pack must not include scripts: ${packedPath}`);
  assert.ok(!packedPath.startsWith("graphify-out/"), `npm pack must not include graph output: ${packedPath}`);
  assert.ok(!packedPath.startsWith(".storybook/"), `npm pack must not include Storybook config: ${packedPath}`);
}

console.log(`Package smoke passed: ESM/CJS/types resolve and npm pack contains ${packedPaths.size} intended files.`);
