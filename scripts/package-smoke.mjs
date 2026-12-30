import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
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
assert.ok(
  pkg.sideEffects?.includes("./dist/esm/index.js"),
  "ESM entry must be a declared side effect",
);
assert.ok(
  pkg.sideEffects?.includes("./dist/cjs/index.js"),
  "CJS entry must be a declared side effect",
);
assert.equal(pkg.types, "./dist/index.d.ts", "package.json must declare the top-level types entry");
assert.equal(
  pkg.publishConfig?.access,
  "public",
  "package must publish with public access by default",
);
assert.ok(pkg.engines?.node, "package.json must declare a Node engine range");
assert.ok(
  pkg.repository?.url?.includes("github.com"),
  "package.json must link the source repository",
);

const esmPackageType = JSON.parse(
  fs.readFileSync(path.join(root, "dist/esm/package.json"), "utf8"),
);
assert.equal(esmPackageType.type, "module");

const esm = await import("@parsaaghayi/sep-panel-ui");
assert.ok(esm.Button, "ESM entry should export Button");
assert.ok(esm.SelectInput, "ESM entry should export SelectInput");
assert.equal(esm.defaultSelectInputLabels?.retry, "تلاش مجدد");
assert.equal(esm.defaultFieldStatusLabels?.retry, "تلاش مجدد");
assert.equal(esm.defaultTextFieldLabels?.validating, "در حال بررسی...");
assert.equal(esm.defaultDatePickerLabels?.fa?.previous, "قبلی");
assert.equal(esm.defaultDatePickerLabels?.en?.previous, "previous");
assert.equal(
  typeof esm.resolveDatePickerLabels,
  "function",
  "ESM entry should export resolveDatePickerLabels",
);

const requireFromHere = createRequire(import.meta.url);
const cjs = requireFromHere("@parsaaghayi/sep-panel-ui");
assert.ok(cjs.Button, "CJS entry should export Button");
assert.ok(cjs.SelectInput, "CJS entry should export SelectInput");

const catalogRoot = path.join(root, "src/images/figma-icons");
const catalog = JSON.parse(fs.readFileSync(path.join(catalogRoot, "catalog.json"), "utf8"));
const icons = catalog.sections.flatMap(({ icons }) => icons);
const expectedIconNames = icons.map(({ name }) => name).sort();
const svgPrefix = "data:image/svg+xml;base64,";
assert.equal(new Set(expectedIconNames).size, icons.length, "Catalog names must be distinct");
assert.equal(
  new Set(icons.map(({ nodeId }) => nodeId)).size,
  icons.length,
  "Figma nodes must be distinct",
);

for (const [moduleType, entry] of [
  ["ESM", esm],
  ["CJS", cjs],
]) {
  assert.ok(entry.Icon, `${moduleType} entry should export Icon`);
  assert.deepEqual([...entry.iconNames].sort(), expectedIconNames);
  assert.deepEqual(Object.keys(entry.figmaIcons).sort(), expectedIconNames);
  for (const { name, file, sha256 } of icons) {
    const src = entry.figmaIcons[name];
    const original = fs.readFileSync(path.join(catalogRoot, file));
    assert.equal(
      createHash("sha256").update(original).digest("hex"),
      sha256,
      `${file} must match its original Figma export`,
    );
    assert.ok(src.startsWith(svgPrefix), `${moduleType} icon ${name} must be self-contained`);
    assert.ok(
      Buffer.from(src.slice(svgPrefix.length), "base64").equals(original),
      `${moduleType} icon ${name} must preserve the exported SVG bytes`,
    );
  }
}

for (const typesFile of ["dist/index.d.ts", "dist/index.d.mts"]) {
  const declarations = fs.readFileSync(path.join(root, typesFile), "utf8");
  for (const expected of [
    "ButtonPropsType",
    "CheckboxPropsType",
    "ToggleProps",
    "SelectInputLabels",
    "DatePickerLabels",
    "FieldStatusLabels",
    "TextFieldLabels",
  ]) {
    assert.ok(declarations.includes(expected), `${typesFile} should declare ${expected}`);
  }
}

for (const bundle of ["dist/esm/index.js", "dist/cjs/index.js"]) {
  const code = fs.readFileSync(path.join(root, bundle), "utf8");
  assert.ok(
    code.startsWith('"use client";'),
    `${bundle} must start with the "use client" directive for React Server Components consumers`,
  );
  assert.ok(!code.includes("/src/images/"), `${bundle} must not reference source-tree images`);
  assert.ok(
    !code.includes("src/styles/tokens.css"),
    `${bundle} must not reference source CSS paths`,
  );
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
  assert.ok(
    !packedPath.startsWith("src/"),
    `npm pack must not include source files: ${packedPath}`,
  );
  assert.ok(!packedPath.startsWith("scripts/"), `npm pack must not include scripts: ${packedPath}`);
  assert.ok(
    !packedPath.startsWith("graphify-out/"),
    `npm pack must not include graph output: ${packedPath}`,
  );
  assert.ok(
    !packedPath.startsWith(".storybook/"),
    `npm pack must not include Storybook config: ${packedPath}`,
  );
}

console.log(
  `Package smoke passed: ESM/CJS/types resolve and npm pack contains ${packedPaths.size} intended files.`,
);
