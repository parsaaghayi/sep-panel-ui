# Spinner Component

نشانگر بارگذاری کوچک و پایدار از نظر چیدمان (بدون پرش اندازه).

## Props

| Prop        | Type                                | Default     | Description                                                      |
| ----------- | ----------------------------------- | ----------- | ---------------------------------------------------------------- |
| `size`      | `"sm" \| "md" \| "lg"`              | `"md"`      | اندازه نشانگر                                                     |
| `color`     | `"primary" \| "neutral" \| "inherit"` | `"primary"` | رنگ نشانگر                                                        |
| `label`     | `string`                            | -           | در صورت وجود، به‌صورت `role="status"` برای screen reader اعلام می‌شود |
| `className` | `string`                            | -           | کلاس سفارشی                                                       |

## نکات دسترس‌پذیری

- پیش‌فرض تزئینی است (`aria-hidden="true"`) چون معمولاً کنار متنی با برچسب قرار می‌گیرد.
- وقتی تنها سیگنال بارگذاری است، `label` بدهید تا اعلام شود.
- با `prefers-reduced-motion` سرعت چرخش کاهش می‌یابد.

```tsx
import { Spinner } from "@parsaaghayi/sep-panel-ui";

<Spinner size="sm" color="neutral" />
<Spinner label="در حال بارگذاری نتایج" />
```
