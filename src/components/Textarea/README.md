# Textarea Component

Multiline text field sharing TextField's visual system and enhancement props:
adornments, decoupled value/placeholder direction, automatic character
counter, label/hint, guidance/success/error messages, size/variant/color.

```tsx
import { Textarea } from "@parsaaghayi/sep-panel-ui";

const [value, setValue] = useState("");

<Textarea
  id="bio"
  label="Bio"
  hint="Shown on your public profile"
  placeholder="Tell us about yourself"
  value={value}
  onChange={setValue}
  direction="rtl"
  placeholderDirection="rtl"
  maxLength={280}
  rows={5}
/>;
```

## Props (selected)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | generated | Input id (label association) |
| `label` | `ReactNode` | - | Label content |
| `hint` | `ReactNode` | - | Persistent description below the field |
| `value` / `onChange` | `string` / setter or `(v:string)=>void` | - | Controlled value |
| `direction` / `valueDirection` / `placeholderDirection` | `"rtl"\|"ltr"` | - | Direction decoupling (falls back to `direction`) |
| `prefix` / `suffix` | `ReactNode` | - | Adornments inside the box at logical start/end; suffix wins over the counter |
| `maxLength` / `showCharacterCounter` | `number` / `boolean` | - / `true` | Automatic `n/max` counter when maxLength set |
| `rows` | `number` | `4` | Visible rows (ignored with `autosize`) |
| `autosize` | `boolean` | `false` | Grow height with content |
| `guidMessage` / `successMessage` / `errorMessage` | `string` | - | State messages below the field |
| `size` / `variant` / `color` / `fullWidth` | - | `md`/`outlined`/`primary`/`false` | Same visual system as TextField |
| `disabled` / `readOnly` / `required` | `boolean` | `false` | State props |
