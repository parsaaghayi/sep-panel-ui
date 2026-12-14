# Contributing

Thanks for helping improve `@parsaaghayi/sep-panel-ui`. This is a small,
focused component library; please keep changes backward compatible and
consistent with existing patterns.

## Setup

Requirements: Node.js 20 (see `.nvmrc`) and npm.

```bash
npm install
npm run storybook   # http://localhost:6006
```

## Before opening a pull request

Run the full verification pipeline:

```bash
npm run verify          # typecheck + lint + coverage tests + build/SSR/package smoke
npm run build-storybook # ensure docs/stories still build
npm run test:visual     # pixel-compare Storybook screenshots (see below)
```

`npm run lint` currently reports pre-existing Storybook naming warnings; it
must exit with **zero errors**. Do not introduce new warnings in `src/`
components.

## Conventions

- **Backward compatibility first.** This package is on `0.x` semver: additive
  props are minor releases, fixes are patches. Never remove, rename or change
  the meaning of an existing prop in a minor/patch release. New behaviour is
  opt-in (`labels`, aliases such as `firstIconSrc`) with the previous default
  preserved.
- **Direction.** Use logical `start`/`end` values and CSS logical properties,
  never physical `left`/`right`, so RTL and LTR share one code path.
- **Accessibility.** Real interactive elements, visible focus, ARIA wired to
  the control (`aria-describedby` merging, invalid state only on error), and
  `jest-axe` coverage for new surfaces.
- **Localisation.** User-visible defaults live behind `labels`/`locale` props
  with the current Persian defaults exported (`default*Labels`). Existing
  explicit props (`loadingText`, `retryText`, …) always win over `labels`.
- **Commits.** Conventional Commits: `type(scope): subject`
  (`feat`, `fix`, `test`, `docs`, `chore`, …).
- **Docs.** Update the component `README.md`, root `README.md` and
  `CHANGELOG.md` (`Unreleased` section) with behaviour changes. Stories should
  demonstrate new variants.

## Visual regression

`npm run test:visual` screenshots the Foundation → Theme Tokens stories from
a static Storybook build and pixel-compares them with committed baselines in
`visual-regression/` (one baseline per platform, e.g. `*.win32.png`).

```bash
npm run build-storybook
npm run test:visual          # compare (bootstraps a baseline if none exists for your OS)
npm run test:visual:update   # regenerate baselines after an intentional visual change
```

Commit regenerated baselines with the change that caused them.

## Releases

See [RELEASING.md](./RELEASING.md). Publishing is manual on purpose; CI only
verifies.
