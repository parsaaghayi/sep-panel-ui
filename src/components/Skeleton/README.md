# Skeleton Component

Layout-stable loading placeholder. Decorative (`aria-hidden`) by default;
announce loading from the caller (e.g. a visually-hidden status region).

```tsx
import { Skeleton } from "@parsaaghayi/sep-panel-ui";

<Skeleton variant="circle" width={48} height={48} />
<Skeleton variant="text" lines={3} />
<Skeleton width="100%" height={120} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"rect" \| "circle" \| "text"` | `"rect"` | Shape; text renders `lines` bars (last one shorter) |
| `width` / `height` | `number \| string` | - | CSS size (numbers become px) |
| `lines` | `number` | `3` | Text-variant line count |
| `className` / `style` | - | - | Custom styling |

The pulse animation uses the kit's surface/radius tokens and is disabled
under `prefers-reduced-motion`.
