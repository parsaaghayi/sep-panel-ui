# MultiSelect Component

Multi-select dropdown with the same contract and visual system as
`SelectInput` / `TextField` (size md box): selected values render as removable
chips inside the box, and the dropdown lists options with the package
`Checkbox`. Selecting does not close the dropdown; close with outside click,
Escape or Tab.

```tsx
import { useState } from "react";
import { MultiSelect } from "@parsaaghayi/sep-panel-ui";

const [roles, setRoles] = useState([]);

<MultiSelect
  id="roles"
  label="Roles"
  placeHolder="Select roles…"
  required
  menuItems={[
    { label: "Admin", value: "admin" },
    { label: "Editor", value: "editor" },
    { label: "Viewer", value: "viewer" },
  ]}
  selectedOptions={roles}
  setSelectedOptions={setRoles}
  onChange={(next) => console.log(next)}
/>;
```

Grouped options work too (`menuItems` accepts `{ label, options }` groups,
same as `SelectInput`):

```tsx
<MultiSelect
  menuItems={[
    { label: "Internal", options: [{ label: "Admin", value: "admin" }] },
    { label: "External", options: [{ label: "Guest", value: "guest" }] },
  ]}
  /* … */
/>;
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menuItems` | `SelectMenuItemType[]` | - | Flat options and/or headed groups (same type as SelectInput) |
| `selectedOptions` | `SelectOptionType[]` | - | Selected options (controlled) |
| `setSelectedOptions` | `Dispatch<SetStateAction<SelectOptionType[]>>` | - | Setter for the selection |
| `onChange` | `(options) => void` | - | Called with the next selection, before `setSelectedOptions` |
| `label` | `ReactNode` | - | Field label (12px, weight 600, `#6B778C`) |
| `hint` | `ReactNode` | - | Persistent description below the field |
| `placeHolder` | `string` | - | Shown when nothing is selected |
| `required` | `boolean` | `false` | Red `*` marker (`#DE350B`) |
| `disabled` | `boolean` | `false` | Blocks opening, toggling and chip removal |
| `loading` / `loadingText` | `boolean` / `string` | `false` / defaults | Loading state (blocks selection) |
| `errorMessage` / `emptyText` | `string` | - | Error / empty-list states like SelectInput |
| `direction` / `valueDirection` / `placeholderDirection` | `"rtl"\|"ltr"` | - | Direction decoupling (each falls back to `direction`) |
| `dropdownPosition` | `"auto"\|"bottom"\|…` | `"bottom"` | Where the dropdown opens |
| `iconSrc` | `string` | - | Optional leading icon inside the box |
| `id`, `className`, `aria-*` | - | generated | Identity/accessibility, forwarded like SelectInput |

Keyboard: ArrowDown/ArrowUp move the highlight, Enter/Space toggles the
highlighted option (dropdown stays open), Escape closes and refocuses the
trigger, Tab closes. Chip remove buttons are reachable by Tab. The trigger
uses `role="combobox"` with `aria-haspopup="listbox"`; the listbox carries
`aria-multiselectable="true"`.
