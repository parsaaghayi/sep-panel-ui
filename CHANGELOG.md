# Changelog

All notable changes to `@parsaaghayi/sep-panel-ui` are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
While the major version is `0`, additive features ship as minor releases and
fixes or internal refactors as patch releases.

## [Unreleased]

## [0.32.0] - 2026-12-31

### Added

- `InlineMessage` with five message kinds, and `ProgressIndicator` with size,
  spacing, appearance, and optional step controls.
- `TimePicker` with localized 24-hour labels and `DatetimePicker` with separate
  date and time values, built on `DatePicker2`.
- Anchored onboarding `Spotlight` and `DropDownMenuItems` checkbox, radio, and
  export patterns.
- Table sorting, row selection, and date, status, and icon cells; expandable
  Flag details; and a `change` appearance for SectionMessage.
- Compact and subtle treatments for SelectInput and MultiSelect, global and
  product Navigation, and an optionally collapsible PageTemplate sidebar.
- RTL and LTR Storybook examples for the new patterns. These cover the audited
  component gaps, not pixel-perfect parity with all Figma reference pages.

### Fixed

- `DatePicker2` now exposes its calendar's expanded state and supports keyboard
  entry and focus return. Picker popups render inline by default; opt-in portals
  support closing the popup with Escape before closing the parent Modal.

## [0.31.0] - 2026-12-30

### Added

- 28 separate Figma variants from 11 Global Icons sheets, plus 36 source assets
  for Banner, Breadcrumb, Checkbox, Flag, and Avatar. Legacy sheets remain
  available under their existing names and can be shown in Storybook.
- Optional icon overrides for Banner and Flag (including dismiss artwork),
  Checkbox marks, Avatar fallback and presence, and the trailing Breadcrumb slot.

### Fixed

- Replaced stand-in artwork with verified Figma exports in the audited slots.
  Banner success keeps its legacy default because the Figma set does not include it.
- Matched EmptyState spacing and added Storybook examples for the five reference
  layouts, including the two-button, link, and no-action variants.

## [0.30.0] - 2026-12-30

### Added

- Registered the five original EmptyState illustration variants exported from
  their Figma component instances. The Storybook examples use these exports
  instead of the temporary avatar illustration.

## [0.29.0] - 2026-12-30

### Added

- 727 original SVG exports from ADS Components - RTL, including all 351 Global
  Icons, the other Icon page groups, File Type, Object, Priority, Bank Logo,
  macOS Cursor, and Errors & Media artwork. Size variants and duplicate Figma
  names are registered separately. The Storybook gallery is grouped and searchable.

### Fixed

- Replaced the 57 existing registry assets with original exports without changing
  their public names. Both npm entry points embed SVGs byte-for-byte, without
  requiring a source path or an asset server.

## [0.28.2] - 2026-12-30

### Added

- 9 more harvested Figma icons: bookmark-2, chart, cup, danger,
  drink-2, give-document, icons8-pdf-3, icons8-xls-1, weight.
  Registry now holds 57 icons; harvesting of the remaining Figma icon
  sets continues.

## [0.28.1] - 2026-12-30

### Added

- 3 more harvested Figma icons: compare, hambuger (Figma layer name),
  hand-scroll. Registry now holds 48 icons; harvesting continues.

## [0.28.0] - 2026-12-30

### Added

- 16 more Figma icons harvested from the Icon page (Global Icons grid
  continues): activity, addon, clock, club, dormitory, game, home, login,
  percent, print, retry, shop, tarazo, uni-food, user-search, wallet.
  Registry now holds 45 icons. Remaining Figma icon sets follow in later
  releases.

## [0.27.0] - 2026-12-30

### Added

- New `Icon` component rendering Figma icon assets by name (`name`,
  `size`, decorative by default). Includes the first harvested set from
  the Figma Icon page (Global Icons, 29 icons in
  `src/images/figma-icons/global/`, exported via Copy-as-SVG and cleaned:
  guide rects removed, demo-frame glyphs cropped). More Figma icon sets
  follow in later releases.

## [0.26.2] - 2026-12-30

### Fixed

- `EmptyState`: description color is now the Figma subtle text color
  (`#344663`, new `--sep-color-text-subtle` token) instead of muted gray;
  title line-height 20→24, illustration cap 120→240px (Figma spot
  illustration measures ~226px), and section gaps adjusted to 24/12/36.

## [0.26.1] - 2026-12-30

### Fixed

- `DropDownMenu`: trigger matches Figma — 48px height (was 32px fixed
  125px width), solid sunken default fill, label at start / chevron at
  end (16px), radius 4. Panel now follows the trigger width with a
  border and auto height (max 264px) instead of fixed 360×264.

## [0.26.0] - 2026-12-30

### Added

- New `DatePicker2` component: the Figma-design date picker (Calendar /
  Datetime Picker pages) with the same value, manual-entry, clear and
  portal contract as `DatePicker`, but a Figma calendar popup — dark day
  numbers, blue-text selected day, today dot, muted weekday labels,
  chevron header, month/year views. The legacy `DatePicker` is unchanged.
  Also exports the standalone `FigmaCalendar`.

## [0.25.0] - 2026-12-30

### Added

- `Checkbox`: `invalid` prop (Figma error state: red `#FF5630` border;
  checked keeps the blue fill inside the red border).

### Changed

- `Checkbox`: box rebuilt to the Figma canvas — 14px total with 2px
  border and 2px radius (was 26px outer / 8px radius), real SVG
  check/dash glyphs in off-white (were CSS-border tricks), and exact
  state colors: hover sinks the fill, active is pale blue with a blue
  glyph, focus recolors the border, disabled glyph turns gray. Label
  stays dark even when disabled, as in Figma.

## [0.24.0] - 2026-12-30

### Changed

- `Button`: heights remapped to the Figma-measured 48px (md; sm 40 / lg 56
  step by 8 — the Figma page showcases a single size), radius 3→4,
  padding/gap updated (md 12×16, gap 8), icons 24→20px. Colors and state
  shades already matched the canvas palette. Visual size change: consumers
  expecting the old 32px md height will see taller buttons.

## [0.23.1] - 2026-12-30

### Fixed

- `Blanket`: dimmed overlay opacity corrected to the Figma value
  (Neutral Alpha N100A at 54%, was 45%).

### Added

- `Breadcrumb`: optional per-item leading icon tile (`icon` /
  `iconBackground`, 16×16) as in Figma; new `--sep-color-primary-tile`
  token (`#2684FF`).

### Changed

- `Breadcrumb`: current item is now muted `#6B778C` at weight 400 like
  every other item (measured: no dark text anywhere on the Figma page);
  was dark semibold.

## [0.23.0] - 2026-12-30

### Added

- `Badge`: Figma light variants `successLight` / `dangerLight` (with new
  `--sep-color-*-subtle(-text)` tokens).
- `Toggle`: `size="large"` variant (Figma 38×20 track, Ø16 knob, 8px start
  padding) alongside the default 32×16.
- `Tooltip`: Figma `truncate` (single-line ellipsis) and `wrap=false`
  (hug full text on one line) props; stories for all modes.

### Changed

- Storybook demos no longer hotlink external images/icons: Avatar `Pic`
  uses the Figma avatar tiles (Meeples/Humans/Projects, sliced losslessly
  into `src/images/figma-avatars/` from the original strips in
  `src/images/figma-strips/`), and Button stories use the Figma-exported
  icons in `src/images/figma-icons/`.
- `Avatar`: sizes remapped to the Figma Entity avatar scale (xs 24, sm 32,
  md 40, lg 96, xl 128); presence is now the Figma disc at the top-right
  perimeter (white ring, person glyph, per-size disc diameters 12/14/16/20/20)
  instead of a bottom dot. `away` is `#FF5630` and `offline` is `#DFE1E6`
  with a dark glyph, as on the Figma canvas.
- `Banner`: rebuilt to the Figma canvas — solid bar (info slate `#42526E`,
  warning `#FFAB00` with `#253858` text, error `#DE350B`, success green),
  square corners, single-line height 52, centred icon+text group with a
  Ø16 person-disc icon (knockout glyph). Was: light subtle backgrounds.
- `Badge`: pill height 20→16, min-width 16, inline padding 4 (measured on
  the Figma canvas); neutral is now `#DFE1E6` on `#172B4D`.
- `Toggle` now matches Figma pixel-for-pixel in RTL and LTR: track internals
  are direction-locked (icon left, knob right in both states), explicit
  32×16 / 38×20 track sizes, and the disabled icon takes Neutral Light N70
  instead of white (knob stays white). Glyphs render inline (`currentColor`)
  from the Figma-exported check/cross paths.
- `Tooltip` bubble verified against Figma canvas (padding 2×6, radius 3,
  hug height 24, fill Neutral Alpha N100A at 54%); wrapped bubbles now hug
  their content instead of squeezing to the trigger width, and the 240px
  cap applies only in wrap/truncate modes.

## [0.22.0] - 2026-12-30

Figma-parity release. Every existing component was audited against the
«ADS Components - RTL» design file and completed (appearances, sizes,
states, messages, icons); missing components were added. All changes are
additive — existing props, defaults and usages keep working (one intentional
refinement: `Toggle`'s surface is now a real `<button role="switch">`, and
`Progressbar`/`ProgressTracker` gained proper ARIA progress semantics).
RTL and LTR are both supported throughout (logical properties/classes).

### Added

- New components: `Badge`, `Tag`, `Tooltip`, `Banner`, `EmptyState`,
  `Range`, `Table`, `Lozenge`, `InlineEdit`, `Navigation`, `Flag`,
  `Mention`, `Blanket`, `SectionMessage`, `Onboarding`, `PageTemplate`.
- `AvatarGroup` (overlapping stack with `+N` overflow) and Avatar
  `size`/`initials`/`alt`/`status` presence dot.
- `Button`: `size` (sm/md/lg), `iconOnly`, `startIcon`/`endIcon` nodes,
  keyboard focus ring, animated loading spinner; `data-color`/`data-size`.
- `Checkbox`: `indeterminate` (mixed) state and ReactNode label.
- `Spinner`: `inverse`/`currentColor` colors.
- `Progressbar`: `color`, `label`, `showValue`, `size` + ARIA progressbar.
- `Breadcrumb`: structured `items` (href/current) alongside legacy `titles`,
  semantic `<nav><ol>` with `aria-current`.

### Changed

- `Toggle` surface is now a native `<button role="switch" aria-checked>`
  (keyboard-operable, focus ring); ref forwards to the button.
- `ProgressTracker` is a semantic ordered list with `aria-current="step"`,
  completed-step checks and logical track positioning.
- `Tabs`: optional vertical `orientation` (ArrowUp/Down) and ReactNode titles.
- `RadioGroup`: ReactNode option labels and title.

## [0.21.1] - 2026-12-30

### Fixed

- `SelectInput` portal mode: clicking the field (or its arrow) again now
  closes the menu (open → closed → open works with `aria-expanded` in sync);
  previously the second click did nothing because the outside-click exemption
  swallowed it and portal toggling was disabled. The same toggle fix applies
  to the calendar pickers.
- Portalled menus/calendars now match their inline counterparts exactly:
  the hook pins the popover width to the field width (instead of the menu's
  own measured width) and copies the anchor's computed typography
  (font-family/size/weight/line-height/color) onto the portal node, so a
  host app that scopes its font/theme tokens to a wrapper (e.g. `<main>`)
  renders the portal identically — without hardcoding any font. Only
  viewport-fit adjustments (flip/clamp/max-height + scroll) differ.

## [0.21.0] - 2026-12-30

### Added

- Optional portal rendering for dropdowns/calendars: `SelectInput` and the
  calendar pickers accept `portal?: boolean` (default `false`, legacy inline
  behaviour unchanged). When enabled, the menu/calendar is portalled to
  `<body>` with fixed positioning so it is never clipped by a scrollable
  ancestor's `overflow` (e.g. a modal body with fixed header/footer). It is
  anchored and RTL-aware, flips/clamps within the viewport, follows the
  field on scroll/resize, and closes when the field leaves the viewport.
  Clicks inside the portal do not close the host dialog, and Escape closes
  the popover first. The shared `useFloatingPosition` hook is exported.

## [0.20.1] - 2026-12-28

### Fixed

- Manual date entry display: while typing compact digits, the format's
  separators are now inserted automatically at segment boundaries so the
  year/month/day segments are visible (e.g. typing `13721113` shows
  `1372/11/13`, or `1372-11-13` for a `YYYY-MM-DD` format). Backspace over
  an auto-inserted separator deletes the preceding digit, and the caret is
  kept after the separator at boundaries. Manually typed separators are
  left untouched.

## [0.20.0] - 2026-12-28

### Added

- Calendar pickers: a × clear button inside the box (shown whenever a value
  is present; `clearable={false}` hides it) that empties the field and emits
  `null` in one click. The date input now defaults to `autocomplete="off"`
  (overridable via the new `autoComplete` prop) so browser autofill
  suggestions of previously typed dates do not pop up.

### Fixed

- Manual date entry: digits typed consecutively without separators are now
  segmented by fixed token widths (e.g. `13720203` = 1372/02/03 for
  `YYYY/MM/DD`), and the calendar navigates live while typing — the year at
  4 digits, the month at 6 — instead of staying put until the full date is
  typed. Shorter compact forms are not reinterpreted: `137223` (month
  segment 23) is invalid and errors, and an incomplete compact date errors
  on blur/Enter without emitting. The separator form (`1372/2/3`) keeps
  working as before.

## [0.19.0] - 2026-12-28

### Added

- `Toggle`: optional `activeText`/`inactiveText` status text rendered inside
  the component after the switch (logical end), so the switch stays pinned
  at the start and its position never shifts when the text length changes
  (e.g. «فعال»/«غیرفعال»). The text is 14px, muted when inactive and success
  coloured when active, and clicking it toggles like the switch itself.
  Without these props nothing renders (unchanged behaviour).

### Fixed

- `MultiSelect`: the box is now exactly 40px high in its single-line state,
  aligned with size-md `TextField` (`box-sizing: border-box`, `min-height:
  40px`, `padding: 6px 8px` instead of `8px`, which made it 44px). It still
  grows when chips wrap to multiple rows.

## [0.18.0] - 2026-12-28

### Added

- New `MultiSelect` component with the same contract as `SelectInput`
  (`menuItems` as flat options and/or headed groups, `selectedOptions`,
  `setSelectedOptions`/`onChange`, `label`, `placeHolder`, `required`,
  `disabled`, `loading`, decoupled directions, `dropdownPosition`), styled
  like a size-md `TextField` box. Selected values render as removable chips;
  the dropdown lists options with the package `Checkbox`, stays open while
  selecting, and closes on outside click/Escape/Tab. The trigger exposes
  `aria-haspopup="listbox"` and the listbox `aria-multiselectable="true"`.

### Fixed

- `Toggle`: the container no longer clips the knob (`inline-flex`, no
  max-width/height/border/padding, and no border on `:active` so the size
  does not jump on click). Knob padding now uses logical properties
  (`padding-inline-start/end`) so it mirrors correctly in RTL instead of
  being clipped on RTL pages.

## [0.17.0] - 2026-12-22

Package-wide input enhancements. All changes are additive and backward
compatible: existing props, defaults and usages keep working unchanged.

### Added

- Simultaneous leading/trailing adornments: `prefix`/`suffix` on `TextField`,
  all calendar pickers, `SelectInput` and the `Pagination` go-to-page input,
  independent of icon props, rendered at the logical start/end (mirrored in
  RTL) and `aria-hidden`.
- Independent value/placeholder direction: `valueDirection` and
  `placeholderDirection` everywhere (each falls back to `direction`); the
  input `dir` follows the value while the placeholder is styled via a
  wrapper-class `::placeholder` rule.
- Automatic character counter: whenever `maxLength` is a finite positive
  number, a live `{current}/{maxLength}` counter (tabular numerals, min-width
  from the digit count, `aria-hidden`) is shown at the logical end counting
  the displayed string. An explicit `suffix` wins; `showCharacterCounter={false}`
  opts out; no counter without `maxLength`.
- `SelectInput`: built-in `searchable` mode (search input pinned atop the
  dropdown, filters by label, hides empty groups, explicit no-results state)
  and grouped options (`menuItems` accepts flat options and/or
  `{ label, options }` groups, with group headers and the same
  selection/keyboard behaviour).
- Built-in thousands grouping for `TextField`: `numericFormat="thousands"`
  (alias `format="thousands"`, `groupSeparator` override). Display is grouped
  (`1,234,567` LTR, `1٬234٬567` RTL), `onChange` yields the raw digit string,
  and the caret is preserved by digit count across regrouping.
- New `Textarea` component sharing TextField's visual system, with `rows`,
  `autosize`, adornments, decoupled directions and the automatic counter.
- New `PinInput` (alias `OTPInput`): segmented code entry with `length`,
  auto-advance, Backspace/Delete/arrow navigation, paste distribution,
  joined-string `onChange`, once-only `onComplete`, `masked` mode and
  `one-time-code` autocomplete.
- Calendar pickers: `preset="persian"` one-prop Persian preset (fa locale,
  Jalali calendar, RTL, `YYYY/MM/DD`; explicit props still win) and manual
  text entry by default (`manualEntry={false}` restores pick-only): typed
  dates parse in the display calendar/format, invalid text shows the standard
  error without emitting.
- Label flexibility: `label` accepts any `ReactNode` and new `hint`
  descriptions render below the field with guidance styling on text inputs,
  pickers, `SelectInput`, `Textarea` and `PinInput`.
- New `Skeleton` primitive: rect/circle/text variants, `width`/`height`/`lines`,
  token-based pulse respecting `prefers-reduced-motion`, `aria-hidden`.

## [0.16.0] - 2026-12-14

Localisation completion, Next.js/RSC readiness and full release automation.
All changes are additive; explicit text props keep winning over the new
`labels` props, and Persian defaults are unchanged except where noted under
Changed.

### Added

- Localisable `labels` for the remaining built-in strings:
  - `FieldStatus`: `labels.retry` (explicit `retryText` still wins), exported
    `FieldStatusLabels` type and `defaultFieldStatusLabels`.
  - `TextField`: `labels.validating` (explicit `validatingMessage` still
    wins), exported `TextFieldLabels` type and `defaultTextFieldLabels`.
  - Calendar pickers: `labels` with `previous`/`next` (nav buttons), `clear`,
    `loading` and `presets` (RangePicker group name), exported
    `DatePickerLabels` type, `defaultDatePickerLabels` (per-locale defaults)
    and `resolveDatePickerLabels`. Explicit `loadingText` still wins.
- `"use client"` directive at the top of both ESM and CJS bundles, so the kit
  imports cleanly from Next.js App Router / React Server Components consumers.
  Asserted by `npm run test:package`.
- GitHub Actions CI (`.github/workflows/ci.yml`): typecheck, lint, coverage
  tests, package/SSR verification, Storybook build and a visual smoke pass with
  uploaded screenshots. Publishing remains a manual step (see `RELEASING.md`).
- Visual regression harness (`npm run test:visual` / `test:visual:update`):
  Playwright screenshots of the Foundation → Theme Tokens stories compared
  against committed per-platform baselines in `visual-regression/` with
  `pixelmatch` (2% differing-pixel tolerance).
- `npm run verify` (typecheck + lint + coverage + package verification),
  `npm run test:coverage` and `npm run pack:dry-run` scripts; `prepublishOnly`
  now also runs lint and the coverage thresholds.
- `CONTRIBUTING.md`, `RELEASING.md` and `.nvmrc` (Node 20).
- Package metadata: `engines` (`node >=18`, `npm >=9`), `publishConfig.access:
  "public"` and a `./`-prefixed top-level `types` entry.

### Changed

- Calendar navigation buttons now announce locale-correct names by default:
  `قبلی`/`بعدی` for `locale="fa"` (previously the English `previous`/`next` in
  every locale) and the historical `previous`/`next` for `locale="en"`. The
  RangePicker presets group likewise defaults to `پیش‌تنظیم‌های بازه` for
  `locale="fa"` and `range presets` for `locale="en"`. Pass `labels` to keep
  fully custom names in every locale.

## [0.15.0] - 2026-12-14

Hardening release: SSR safety, package-surface verification, deeper tests and
documentation. No public props were removed or renamed.

### Added

- `npm run test:ssr`: imports the built ESM entry and server-renders
  representative components without `window`/`document`.
- `npm run test:package` and `npm run verify:package`: resolve the ESM, CJS and
  type entry points and verify `npm pack --dry-run` contains only intended files.
- Jest coverage reporting with global thresholds for statements, branches,
  functions and lines.
- Behaviour and accessibility tests for `DayPicker`, `MonthPicker`, `YearPicker`,
  `useControllableState` and `usePopoverPosition`.

### Changed

- Conditional package exports now point ESM consumers to `dist/index.d.mts` and
  CJS consumers to `dist/index.d.ts`; CSS and both bundle entries are declared
  as side effects so the styles shipped with the root entry are preserved.

### Fixed

- Picker and SelectInput positioning handlers no longer touch browser globals
  when a DOM is unavailable.

## [0.14.0] - 2026-12-14

Theme and API-consistency release. Existing props, callbacks and Persian
defaults remain backward compatible.

### Added

- Design tokens in `src/styles/tokens.css`, imported automatically by the
  package root entry. Component colours now reference `--sep-color-*` tokens
  with their previous literal values as fallbacks.
- Opt-in dark palette through a `[data-theme="dark"]` ancestor, with
  Light/Dark Storybook previews under **Foundation → Theme Tokens**.
- `forwardRef` on `Button`, `Checkbox`, `Toggle`, `SelectInput`, `Pagination`
  and `DropDownMenu` (in addition to the existing `TextField`), plus exported
  `CheckboxPropsType` and `ToggleProps` types.
- `Button`: additive `firstIconSrc` alias; the legacy `fistIconSrc` prop keeps
  working and `firstIconSrc` wins when both are supplied.
- `SelectInput`: optional partial `labels` for loading/retry translations.
  Existing `loadingText` and `retryText` take precedence, and Persian defaults
  are unchanged. `SelectInputPropsType`, `SelectOptionType`,
  `SelectInputLabels` and `defaultSelectInputLabels` are exported.

### Changed

- Documented the intentionally component-specific callback contracts for
  `Button`, `Checkbox`, `Toggle` and `SelectInput` in their prop types and
  READMEs.
- Calendar pickers announce the default loading message in English when
  `locale="en"`; Persian remains the default for other locales.

## [0.13.0] - 2026-12-07

Forms and async parity. Every change is additive: existing props, callbacks and
DOM contracts keep working.

### Added

- `RadioGroup`: `role="radiogroup"` with `aria-labelledby`/`aria-required`,
  `aria-invalid`, `aria-describedby` merging, group-level `disabled`, `id`, and
  the shared async props (`loading`/`loadingText`/`errorMessage`/`emptyText`/
  `onRetry`/`retryText`).
- `TextField`: optional `validating`/`validatingMessage` state with a polite
  live region and `aria-busy`; `aria-invalid`, `aria-errormessage` and
  `aria-describedby` are now wired to the active message; `forwardRef` support;
  `TextFieldPropsType` is exported.
- Calendar pickers: `loading`/`loadingText` on `DatePicker`, `RangePicker`,
  `MonthPicker` and `YearPicker` (blocks opening the calendar and sets
  `aria-busy`), plus `aria-invalid`/`aria-errormessage`/`aria-describedby`
  wiring for guidance, success and error messages.
- `Button`: `loading` now blocks clicks, sets `aria-busy`, and keeps the
  accessible name; icon images are decorative; `hasMore` gets a visually hidden
  label.
- `Tabs`: optional async props (`loading`/`loadingText`/`errorMessage`/
  `emptyText`/`onRetry`/`retryText`) that replace the tablist with an announced
  status and set `aria-busy`.
- `ButtonPropsType` and `RadioOptionType`/`RadioGroupPropsType` are exported.

### Changed

- `SelectInput` now consumes the shared `useAsyncState` hook; behaviour and
  public props are unchanged.
- `RadioGroup` follows later changes to `selectedOptionValue` from the parent
  instead of ignoring them after mount.
- Picker message icons are bundled imports instead of `/src/images/*` absolute
  URLs, so they render correctly in published builds.
- `TextField` and picker labels/inputs share a stable generated `id` when none
  is provided.

### Fixed

- Picker message icons were broken in consumers because they pointed at the
  source tree (`/src/images/...`).
- Invalid `aria-errormessage`/`aria-describedby` values are no longer emitted
  when no message is present.

## [0.12.0] - 2026-12-07

Accessibility release for the four interactive components that previously only
rendered decorative markup. All changes are additive and keep existing props
working.

### Added

- `Modal`: `role="dialog"`, `aria-modal`, focus trap with focus restore, Escape
  to close, background scroll lock, optional `portal`, `onClose`, `closeOnEscape`,
  `disableClose`, `id`, `aria-label`/`aria-describedby`, and submit/cancel
  loading and disabled states.
- `Tabs`: `tablist`/`tab`/`tabpanel` semantics, roving tabindex, ArrowLeft/Right
  (RTL-aware), Home/End, `disabledTabs`, optional `panels`, `ariaLabel`.
- `Pagination`: real `<button>` controls, `aria-current="page"`, navigation
  landmark, labelled controls, `loading`/`disabled` states, localisable
  `labels`, and an exported `getPageItems` helper.
- `DropDownMenu`: real trigger button with `aria-expanded`/`aria-controls`,
  Escape and outside-click closing, focus restore, and loading/error/empty/
  retry states.
- Accessibility tooling: `jest-axe` assertions in `src/a11y.test.tsx` and the
  `@storybook/addon-a11y` panel.
- Type exports for the updated components.

### Changed

- `Modal` no longer schedules an extra `setShowModal(false)` after 300 ms.
- `Pagination` page-window logic moved into the pure `getPageItems` function.

## [0.11.0] - 2026-12-07

Shared accessiblity and async-state infrastructure. Everything in this release
is additive: no existing prop, export, or DOM contract was changed.

### Added

- `AsyncStateProps`, `AsyncStateResult`, `AsyncStatus`, `FieldMessageProps` and
  `LoadingLabels` types, exported from the package root.
- `useAsyncState` hook that normalises `loading > error > empty > content` from
  optional props without fetching or retrying.
- `useFocusTrap` hook with Tab/Shift+Tab cycling, initial focus and focus restore.
- `useClickOutside` hook with pointer and optional focus-out detection (SSR-safe).
- `useControllableState` hook for controlled/uncontrolled components.
- `usePopoverPosition` hook for flip/shift floating panels with RTL start/end.
- `Spinner` component: layout-stable, decorative by default, `size`/`color`/`label`.
- `FieldStatus` component: polite/assertive live-region messages with retry action.
- `FormField` component: render-prop wrapper that wires labels and messages to any
  control and merges external `aria-describedby` ids.

## [0.10.0] - 2026-12-07

### Added

- `SelectInput` optional `loading`, `loadingText`, `errorMessage`, `emptyText`,
  `onRetry`, `retryText`, `id` and ARIA props (`aria-label`, `aria-labelledby`,
  `aria-describedby`, `aria-invalid`).
- Priority order for SelectInput states: loading > error > options > empty.
- Keyboard navigation and an accessible retry action for the error state.

[Unreleased]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.22.0...HEAD
[0.22.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.21.1...v0.22.0
[0.21.1]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.21.0...v0.21.1
[0.21.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.20.1...v0.21.0
[0.20.1]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.20.0...v0.20.1
[0.20.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.19.0...v0.20.0
[0.19.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.18.0...v0.19.0
[0.18.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.17.0...v0.18.0
[0.17.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.16.0...v0.17.0
[0.16.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.15.0...v0.16.0
[0.15.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.14.0...v0.15.0
[0.14.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.13.0...v0.14.0
[0.13.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.12.0...v0.13.0
[0.12.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/parsaaghayi/sep-panel-ui/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/parsaaghayi/sep-panel-ui/releases/tag/v0.10.0
