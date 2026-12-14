# Releasing

Publishing is a deliberate manual step. Automation (CI) verifies; a human
publishes.

## Versioning policy (0.x)

- **Minor** (`0.15.0` → `0.16.0`): additive, backward-compatible features —
  new components, new optional props, new exports, new token families.
- **Patch** (`0.15.0` → `0.15.1`): fixes and internal changes only — no new
  public API, no observable behaviour change beyond the fix.
- Existing props are never removed or renamed in either case. Deprecate first,
  remove only in a future `1.0`.

## Release checklist

1. Finish the work and update `CHANGELOG.md`: move the `Unreleased` entries
   into a new `## [X.Y.Z] - YYYY-MM-DD` section and update the comparison
   links at the bottom of the file.
2. Bump the version (this also updates `package-lock.json`):

   ```bash
   npm version <X.Y.Z> --no-git-tag-version
   ```

3. Run the full gate — the same commands CI runs:

   ```bash
   npm run verify
   npm run build-storybook
   npm run test:visual
   ```

   `prepublishOnly` re-runs typecheck, lint, coverage tests and the build, so
   a broken tree cannot be published accidentally.
4. Commit with a conventional message and push `main`:

   ```bash
   git add -A   # inspect `git status`/`git diff` first; never commit secrets
   git commit -m "chore(release): vX.Y.Z"
   git push origin main
   ```

5. Wait for CI on GitHub Actions to go green.
6. Publish (public access is the default via `publishConfig`):

   ```bash
   npm publish --access public
   ```

7. Optionally cut a GitHub Release from the `vX.Y.Z` tag notes copied from
   `CHANGELOG.md`.

## What ships

`package.json` → `files: ["dist"]`, so the tarball contains only the built
ESM/CJS bundles, type declarations, `package.json` and this documentation.
`npm run test:package` asserts that surface (including the `"use client"`
directive, side-effects declarations and entry-point resolution) before every
release.
