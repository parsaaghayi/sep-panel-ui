# PinInput Component

Segmented one-time-code / PIN input: one box per character, auto-advance,
Backspace to previous box, paste distribution, joined-string `onChange`,
`onComplete` fired once when filled.

```tsx
import { PinInput } from "@parsaaghayi/sep-panel-ui";

const [code, setCode] = useState("");

<PinInput
  length={6}
  value={code}
  onChange={setCode}
  onComplete={(full) => verify(full)}
  label="Verification code"
  hint="We sent a 6-digit code"
/>;
```

## Props (selected)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Number of boxes |
| `value` / `defaultValue` | `string` | - / `""` | Controlled / uncontrolled code |
| `onChange` | `(value: string) => void` | - | Joined string on every change (accepts a state setter) |
| `onComplete` | `(value: string) => void` | - | Fires once when all boxes become filled |
| `masked` | `boolean` | `false` | Password-style boxes |
| `type` | `"numeric" \| "alphanumeric"` | `"numeric"` | Accepted characters (Persian digits normalised to Latin) |
| `disabled` / `readOnly` | `boolean` | `false` | State props |
| `error` / `errorMessage` | `boolean` / `string` | - | TextField-style error state/message |
| `label` / `hint` | `ReactNode` | - | Label and persistent description below the boxes |
| `dir` / `valueDirection` | `"rtl"\|"ltr"` | - | Box ordering; first box at the logical start |

Keyboard: typing advances, Backspace clears/moves back, Delete clears,
ArrowLeft/Right move (direction-aware), Home/End jump. The first box carries
`autocomplete="one-time-code"`; numeric mode uses `inputMode="numeric"`.
