import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import { dts } from "rollup-plugin-dts";
import postcss from "rollup-plugin-postcss";
import image from "@rollup/plugin-image";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

const figmaIconAssets = {
  name: "figma-icon-assets",
  load(id) {
    if (!/[\\/]src[\\/]images[\\/]figma-icons[\\/].+\.svg$/.test(id)) return null;
    this.addWatchFile(id);
    const src = `data:image/svg+xml;base64,${readFileSync(id, "base64")}`;
    return `export default ${JSON.stringify(src)};`;
  },
};

const packageMetadata = {
  name: "package-metadata",
  closeBundle() {
    writeFileSync("dist/esm/package.json", '{"type":"module"}\n');
    copyFileSync("dist/index.d.ts", "dist/index.d.mts");
  },
};

export default [
  {
    input: "src/index.ts",
    output: [
      {
        dir: "dist",
        entryFileNames: "cjs/[name].js",
        format: "cjs",
        sourcemap: true,
      },
      {
        dir: "dist",
        entryFileNames: "esm/[name].js",
        format: "esm",
        sourcemap: true,
      },
    ],
    external: ["react", "react-dom"],
    plugins: [
      peerDepsExternal(),
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
        exclude: [
          "src/setupTests.ts",
          "**/*.test.ts",
          "**/*.test.tsx",
          "**/*.stories.ts",
          "**/*.stories.tsx",
        ],
      }),
      postcss(),
      figmaIconAssets,
      image(),
      // Every component is a client component (hooks/state). The directive lets
      // Next.js App Router / React Server Components consumers import the
      // package without wrapping every usage in their own boundary. It must go
      // through Terser's preamble: Rollup's `banner` is stripped by the
      // minifier's renderChunk pass in this setup.
      terser({
        output: {
          preamble: '"use client";',
        },
      }),
    ],
  },
  {
    input: "dist/types/index.d.ts",
    output: [{ file: "dist/index.d.ts", format: "esm" }],
    plugins: [dts(), packageMetadata],
    external: [/\.css$/, "react", "react-dom"],
  },
];
