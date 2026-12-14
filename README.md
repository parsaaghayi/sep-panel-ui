<div align="center">

# @parsaaghayi/sep-panel-ui

A React component library built on the [Atlassian Design System](https://atlassian.design) with native **Shamsi (Jalali)** and **Gregorian** calendar support.

[![npm version](https://img.shields.io/npm/v/@parsaaghayi/sep-panel-ui?label=npm)](https://www.npmjs.com/package/@parsaaghayi/sep-panel-ui)
[![license](https://img.shields.io/npm/l/@parsaaghayi/sep-panel-ui)](./LICENSE)
[![storybook](https://img.shields.io/badge/Storybook-FF4785?logo=storybook)](./storybook-static/iframe.html)

</div>

---

## Features

- **Dual calendar system** — Jalali (Shamsi) and Gregorian with full date math (no `jalaali-js` runtime dependency — the algorithm is ported directly into the library)
- **Locale-aware** — `locale="fa"` gives Persian digit rendering and month/weekday names; `locale="en"` gives English
- **Decoupled input / display / output** — show a Shamsi calendar but return a Gregorian `Date`, or show month names but return numbers — every combination works via `calendar`, `outputCalendar`, `format`, and `outputFormat`
- **5 calendar components** — `DatePicker`, `RangePicker`, `DayPicker`, `MonthPicker`, `YearPicker`
- **Consistent design system** — every picker supports the same `size`, `variant`, `color`, `icon`, and `message` props
- **Fully typed** — ships with `.d.ts` declarations; generic `<O>` parameter on every picker ties `output` to the `onChange` return type
- **Theme tokens** — CSS custom properties for colour (with light fallbacks) plus an opt-in `[data-theme="dark"]` palette
- **Localisable defaults** — Persian remains the default, while `Pagination` and `SelectInput` accept translated `labels` and pickers follow `locale`
- **Peer-deps only** — requires `react` (18 or 19) as a peer dependency; no hidden runtime libraries

## Contents

| Section                                         | Description                                                 |
| ----------------------------------------------- | ----------------------------------------------------------- |
| [Installation](#installation)                   | npm / yarn                                                  |
| [Calendar Pickers](#calendar-pickers)           | DatePicker, RangePicker, DayPicker, MonthPicker, YearPicker |
| [Shared Calendar Props](#shared-calendar-props) | calendar, locale, format, output, monthLabel, etc.          |
| [Theme tokens](#theme-tokens)                   | CSS custom properties and opt-in dark palette               |
| [Styling Props](#styling-props)                 | size, variant, color, icons, messages, disabled             |
| [Other Components](#other-components)           | Button, TextField, Modal, Toggle, etc.                      |
| [Form Utilities](#form-utilities)               | FieldStatus, FormField, Spinner                             |
| [Hooks](#hooks)                                 | async state, focus trap, click outside, popover positioning |
| [Accessibility](#accessibility)                 | keyboard support, live regions, RTL                         |
| [Versioning](#versioning)                       | semver policy for a 0.x library                             |
| [Development](#development)                     | scripts, local setup                                        |
| [License](#license)                             |

---

## Installation

```bash
npm install @parsaaghayi/sep-panel-ui
# or
yarn add @parsaaghayi/sep-panel-ui
```

Peer dependencies: `react` and `react-dom` (`^18.3.1 || ^19.0.0`).

---

## Calendar Pickers

### DatePicker

Single date selection with a trigger input and a popup calendar.

```tsx
import { DatePicker } from "@parsaaghayi/sep-panel-ui";

function App() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePicker
      id="start-date"
      label="تاریخ شروع"
      calendar="jalali"
      locale="fa"
      direction="rtl"
      format="YYYY/MM/DD"
      value={date}
      onChange={setDate}
      size="md"
      variant="outlined"
      color="primary"
    />
  );
}
```

**Show Shamsi, return Gregorian:**

```tsx
<DatePicker
  calendar="jalali"
  locale="fa"
  direction="rtl"
  format="YYYY/MM/DD"
  output="string"
  outputCalendar="gregorian"
  outputFormat="YYYY-MM-DD"
  onChange={(val) => {
    // val is a Gregorian date string like "2025-03-21"
  }}
/>
```

---

### RangePicker

Select a start and end date. Works identically to `DatePicker` but manages a `{ start, end }` range.

```tsx
import { RangePicker } from "@parsaaghayi/sep-panel-ui";

<RangePicker
  calendar="jalali"
  locale="fa"
  direction="rtl"
  separator="تا"
  value={range}
  onChange={setRange}
/>;
```

---

### DayPicker

An inline (always-visible) calendar without a trigger input. Ideal for embedded date choosers.

```tsx
import { DayPicker } from "@parsaaghayi/sep-panel-ui";

<DayPicker calendar="jalali" locale="fa" direction="rtl" />;
```

---

### MonthPicker

Opens to the month-selection view directly; uses a trigger input and popup like `DatePicker`.

```tsx
import { MonthPicker } from "@parsaaghayi/sep-panel-ui";

<MonthPicker
  calendar="jalali"
  locale="fa"
  direction="rtl"
  monthLabel="name" // "شهریور" | "ماه ۶"
  format="YYYY/MM"
/>;
```

---

### YearPicker

Opens to the year-selection view directly.

```tsx
import { YearPicker } from "@parsaaghayi/sep-panel-ui";

<YearPicker calendar="jalali" locale="fa" direction="rtl" format="YYYY" />;
```

---

## Shared Calendar Props

Every picker accepts these props to control calendar behaviour:

| Prop             | Type                      | Default        | Description                                                |
| ---------------- | ------------------------- | -------------- | ---------------------------------------------------------- |
| `calendar`       | `"jalali" \| "gregorian"` | `"jalali"`     | Calendar shown in the popup                                |
| `locale`         | `"fa" \| "en"`            | `"fa"`         | Digit rendering and month/weekday names                    |
| `direction`      | `"rtl" \| "ltr"`          | `"rtl"`        | Text direction of the widget                               |
| `monthLabel`     | `"name" \| "number"`      | `"name"`       | Show month name or number                                  |
| `format`         | `string`                  | —              | Display format for the trigger input (e.g. `"YYYY/MM/DD"`) |
| `parseFormat`    | `string`                  | `"YYYY/MM/DD"` | Format used to parse a string `value`                      |
| `parseCalendar`  | `"jalali" \| "gregorian"` | `calendar`     | Calendar used to parse the string value                    |
| `output`         | `"date" \| "string"`      | `"date"`       | Type emitted by `onChange`                                 |
| `outputFormat`   | `string`                  | `"YYYY/MM/DD"` | Format for string output                                   |
| `outputCalendar` | `"jalali" \| "gregorian"` | `calendar`     | Calendar used for string output                            |
| `minDate`        | `Date`                    | —              | Earliest selectable date                                   |
| `maxDate`        | `Date`                    | —              | Latest selectable date                                     |

### Format tokens

| Token  | Example               | Description                 |
| ------ | --------------------- | --------------------------- |
| `YYYY` | `1404` / `2025`       | 4-digit year                |
| `YY`   | `04` / `25`           | 2-digit year                |
| `MMMM` | `فروردین` / `January` | Full month name (localized) |
| `MM`   | `01` – `12`           | 2-digit month number        |
| `M`    | `1` – `12`            | Month number                |
| `DD`   | `01` – `31`           | 2-digit day                 |
| `D`    | `1` – `31`            | Day number                  |

---

## Theme tokens

The package root entry includes CSS custom properties automatically; no separate
CSS import is required. Existing component colors remain the light-theme defaults.
Override tokens on an application container to customize the kit:

```css
.my-panel {
  --sep-color-primary: #0052cc;
  --sep-color-primary-hover: #0065ff;
  --sep-color-surface: #ffffff;
  --sep-color-text: #172b4d;
  --sep-color-border: #dfe1e6;
}
```

The token definitions live in `src/styles/tokens.css` and include color, spacing,
radius, typography, elevation, focus and layering values. Component color rules
use tokens with their original literal colors as fallbacks. Other token families
are available for customization but are not yet used by every component rule.

An opt-in dark palette is available on an ancestor:

```tsx
<div data-theme="dark">
  <YourPanel />
</div>
```

This attribute does not change application state, persist a preference or follow
system preferences automatically. Portalled content must have a themed ancestor
at its portal destination; set the attribute on `<html>` to theme the entire page.
Light and dark previews are available in Storybook under
**Foundation → Theme Tokens**.

## Styling Props

All input-based pickers (`DatePicker`, `RangePicker`, `MonthPicker`, `YearPicker`) share these design-system props:

| Prop        | Type      | Values                                                          | Default      |
| ----------- | --------- | --------------------------------------------------------------- | ------------ |
| `size`      | `string`  | `"sm" \| "md" \| "lg"`                                          | `"md"`       |
| `variant`   | `string`  | `"outlined" \| "filled" \| "standard"`                          | `"outlined"` |
| `color`     | `string`  | `"primary" \| "secondary" \| "error" \| "warning" \| "success"` | `"primary"`  |
| `disabled`  | `boolean` | —                                                               | `false`      |
| `readOnly`  | `boolean` | —                                                               | `false`      |
| `required`  | `boolean` | —                                                               | `false`      |
| `loading`   | `boolean` | —                                                               | `false`      |
| `fullWidth` | `boolean` | —                                                               | `false`      |

**Icons:**

```tsx
<DatePicker
  startIcon={<CalendarIcon />}
  endIcon={<ChevronDown />}
  iconPosition="start"
  iconClick={() => console.log("clicked")}
/>
```

Or provide image URLs:

```tsx
<DatePicker firstIconSrc="/icons/search.svg" lastIconSrc="/icons/chevron.svg" />
```

**Messages:**

```tsx
<DatePicker guidMessage="سال را انتخاب کنید" />
<DatePicker successMessage="انتخاب شد" />
<DatePicker errorMessage="تاریخ معتبر نیست" />
```

---

## Other Components

The library also ships the following UI components (non-calendar):

| Component         | Description                                                     |
| ----------------- | --------------------------------------------------------------- |
| `Button`          | Button with `colorType`, icons, and `loading` that blocks clicks |
| `TextField`       | Input with validation, `validating`, ARIA messages, `forwardRef` |
| `Checkbox`        | Controlled checkbox with label, required indicator, `forwardRef` |
| `Toggle`          | On/off switch with disabled state and `forwardRef`              |
| `SelectInput`     | Dropdown select with async loading/error/empty and retry states |
| `Modal`           | Accessible dialog with focus trap, Esc/backdrop close, portal   |
| `Tabs`            | ARIA tabs with roving tabindex, arrow/Home/End, RTL/LTR         |
| `Breadcrumb`      | Path breadcrumb                                                 |
| `Pagination`      | Accessible page navigation, loading state, localisable labels   |
| `RadioGroup`      | Accessible radio group with async loading/error/empty states    |
| `Progressbar`     | Progress bar                                                    |
| `ProgressTracker` | Step-based tracker                                              |
| `DropDownMenu`    | Controlled dropdown with Esc/outside close and async states     |
| `PageHeader`      | Page header with breadcrumb and action buttons                  |
| `Avatar`          | User avatar with fallback image                                 |

See the **Storybook** (`npm run storybook`) for interactive examples of every component.

### Async states in data-driven forms

`SelectInput`, `RadioGroup`, `Tabs` and `DropDownMenu` support optional async
props: `loading`, `loadingText`, `errorMessage`, `emptyText`, `onRetry` and
`retryText`. Their shared state resolver follows `loading > error > empty > content`.
Calendar input pickers support `loading` and `loadingText`, but do not expose
empty/retry states. While a picker is loading, opening its calendar is blocked
and the input is marked `aria-busy`.

For translated SelectInput defaults, pass
`labels={{ loading: "Loading options…", retry: "Try again" }}`.
Explicit `loadingText` and `retryText` take precedence over `labels`;
existing Persian defaults remain unchanged.

```tsx
<RadioGroup
  title="روش پرداخت"
  name="payment"
  flexDirection="column"
  selectedOptionValue={value}
  onChange={setValue}
  options={options}
  loading={isFetching}
  loadingText="در حال دریافت روش‌های پرداخت..."
  errorMessage={error}
  onRetry={refetch}
  emptyText="روشی ثبت نشده است."
/>

<DatePicker
  id="start-date"
  label="تاریخ شروع"
  value={date}
  onChange={setDate}
  loading={isFetchingCalendar}
  loadingText="در حال دریافت تقویم..."
/>

<Button label="ذخیره" loading={isSaving} onClick={save} />
```

`Button` blocks `onClick` and sets `aria-busy` while `loading`, and `TextField`
adds a polite `validating` state with `aria-invalid` / `aria-errormessage`
wiring for errors.

### API consistency and refs

Interactive controls forward refs to their primary DOM node without adding new
required props: `Button` and `DropDownMenu` to their native buttons, `Checkbox`
and `TextField` to their native inputs, `Pagination` to its navigation landmark,
`SelectInput` to its outer container, and `Toggle` to its switch surface.

Callback contracts intentionally remain component-specific and backward
compatible: `Button.onClick` and `Toggle.onChange` receive no arguments,
`Checkbox.onChange` receives the next boolean, and SelectInput calls
`onChange(option)` before `setSelectedOption(option)`.

For Button leading icons, prefer `firstIconSrc` in new code. The legacy
misspelled `fistIconSrc` prop remains supported and still works when used alone;
when both are supplied, `firstIconSrc` wins.

---

## Form Utilities

Small, composable building blocks for building accessible forms. All three are
exported from the package root and come with their own styles.

### Spinner

A layout-stable loading indicator. Decorative by default so it can sit next to an
already-labelled control; pass `label` when it is the only loading signal.

```tsx
import { Spinner } from "@parsaaghayi/sep-panel-ui";

<Spinner size="sm" color="neutral" />
<Spinner label="در حال بارگذاری نتایج" />
```

### FieldStatus

Accessible status/validation message. `error` is announced assertively
(`role="alert"`); every other kind uses a polite live region. Messages are never
focusable, so they cannot steal focus from the control they describe.

```tsx
<label htmlFor="email">ایمیل</label>
<input id="email" aria-describedby="email-error" aria-invalid="true" />
<FieldStatus id="email-error" kind="error" message="ایمیل معتبر نیست." />
```

### FormField

Connects a label and validation messages to any control through a render prop,
so you never hand-wire `aria-describedby` again.

```tsx
import { FormField } from "@parsaaghayi/sep-panel-ui";

<FormField id="email" label="ایمیل" required errorMessage="ایمیل معتبر نیست">
  {(control) => <input type="email" {...control} />}
</FormField>;
```

`FormField` merges consumer-provided `aria-describedby` ids instead of
overwriting them, and sets `aria-invalid` / `aria-errormessage` only while an
error is present.

---

## Hooks

The same primitives that power the components are exported for custom UI.

| Hook                   | Purpose                                                             |
| ---------------------- | ------------------------------------------------------------------- |
| `useAsyncState`        | Normalises `loading > error > empty > content` from optional props  |
| `useFocusTrap`         | Traps Tab/Shift+Tab, focuses the dialog and restores focus on close |
| `useClickOutside`      | Pointer/focus-out detection for popovers and menus, SSR-safe        |
| `useControllableState` | Controlled/uncontrolled state with a single `onChange`              |
| `usePopoverPosition`   | Flip/shift floating panels with viewport padding and RTL start/end  |

```tsx
import { useAsyncState, useFocusTrap } from "@parsaaghayi/sep-panel-ui";

const { status, message, isBlocked } = useAsyncState({
  loading,
  errorMessage,
  emptyText,
  isEmpty: items.length === 0,
});

const dialogRef = useFocusTrap(isOpen, { onEscape: close });
```

Shared prop and state types are exported as well: `AsyncStateProps`,
`AsyncStateResult`, `AsyncStatus`, `FieldMessageProps`, and `LoadingLabels`.

---

## Accessibility

- Interactive elements are real buttons/inputs with visible focus styles.
- `Modal` is a labelled `role="dialog"` with `aria-modal`, a Tab/Shift+Tab focus
  trap, Escape/backdrop closing, focus restore, and a locked background scroll.
- `Tabs` implements `tablist`/`tab`/`tabpanel` semantics with roving tabindex and
  RTL-aware Arrow/Home/End navigation.
- `Pagination` and `DropDownMenu` use real buttons, `aria-current`/`aria-expanded`,
  keyboard activation, and Escape/outside closing.
- Dynamic state is announced through polite/assertive live regions.
- Direction-sensitive styles use logical CSS properties (`start`/`end`), so RTL
  and LTR share one code path.
- `FieldStatus` and `FormField` give every form control a name, a description,
  and an invalid-state announcement.
- `TextField` and the calendar pickers merge consumer `aria-describedby` ids with
  their message ids and expose `aria-invalid`/`aria-errormessage` only on error.
- `Button` keeps its accessible name while loading, marks itself `aria-busy`, and
  blocks clicks; icon images are decorative (`alt=""`, `aria-hidden`).
- `jest-axe` assertions run in the test suite and Storybook exposes the
  **Accessibility** panel through `@storybook/addon-a11y`.

---

## Versioning

This package follows semantic versioning. While the major version is `0`, new
backward-compatible features ship as **minor** releases and behaviour/typing
fixes as **patch** releases. Existing props are never removed or renamed in a
minor or patch release; new capabilities are always additive and optional.

---

## Development

```bash
# install dependencies
npm install

# run Storybook
npm run storybook

# run tests
npm test

# run tests in watch mode
npm run test:watch

# run tests with the configured coverage thresholds
npx jest --coverage --runInBand

# type-check
npm run typecheck

# build the library
npm run build

# verify SSR rendering and the published package surface (after a build)
npm run test:ssr
npm run test:package
npm run verify:package

# build storybook static
npm run build-storybook
```

Accessibility checks run as part of `npm test` via `jest-axe`; the same rules are
available interactively in Storybook's **Accessibility** panel.

---

## License

[MIT](./LICENSE) &copy; Parsa Aghayi
