declare function require(moduleName: string): unknown;
declare const process: { cwd(): string };

type DirentLike = {
  name: string;
  isDirectory(): boolean;
  isFile(): boolean;
};

type FsLike = {
  readFileSync(filePath: string, encoding: string): string;
  readdirSync(directory: string, options: { withFileTypes: true }): DirentLike[];
};

type PathLike = {
  join(...parts: string[]): string;
};

const fs = require("node:fs") as FsLike;
const path = require("node:path") as PathLike;

const projectRoot = process.cwd();

function readTokens() {
  return fs.readFileSync(path.join(projectRoot, "src/styles/tokens.css"), "utf8");
}

function collectCssFiles(directory: string): string[] {
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .reduce((files: string[], entry: DirentLike) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return files.concat(collectCssFiles(entryPath));
      if (entry.isFile() && entryPath.endsWith(".css")) files.push(entryPath);
      return files;
    }, [] as string[]);
}

describe("design tokens", () => {
  test("defines light tokens and dark overrides for the shared color contract", () => {
    const tokens = readTokens();

    expect(tokens).toContain(":root");
    expect(tokens).toContain('[data-theme="dark"]');
    expect(tokens).toContain("--sep-color-primary:");
    expect(tokens).toContain("--sep-color-surface:");
    expect(tokens).toContain("--sep-color-text:");
    expect(tokens).toContain("--sep-color-text-inverse:");
    expect(tokens).toContain("--sep-color-text-inverse: #091e42");
    expect(tokens).toContain("--sep-color-border:");
    expect(tokens).toContain("--sep-shadow-overlay:");
    expect(tokens).toContain("--sep-z-modal:");
  });

  test("component hex colors are token fallbacks rather than bare declarations", () => {
    const cssFiles = collectCssFiles(path.join(projectRoot, "src/components"));
    expect(cssFiles.length).toBeGreaterThan(0);

    for (const file of cssFiles) {
      const css = fs.readFileSync(file, "utf8");
      const withoutTokenFallbacks = css.replace(
        /var\(--sep-color-[a-z0-9-]+,\s*#[0-9a-fA-F]{3,8}\)/g,
        "",
      );
      expect(withoutTokenFallbacks).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    }
  });
});
