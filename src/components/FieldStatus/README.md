# FieldStatus Component

پیام وضعیت/اعتبارسنجی قابل دسترس برای فیلدهای فرم.

- `error` با `role="alert"` و `aria-live="assertive"`.
- بقیه حالت‌ها با `role="status"` و `aria-live="polite"`.
- پیام هرگز focusable نیست تا فوکوس را از کنترل نگیرد.
- برای اتصال به کنترل، `id` بدهید و از `aria-describedby` روی کنترل استفاده کنید. یا از `FormField` استفاده کنید که این کار را خودکار انجام می‌دهد.

## Props

| Prop        | Type                                                              | Default          | Description                          |
| ----------- | ----------------------------------------------------------------- | ---------------- | ------------------------------------ |
| `kind`      | `"loading" \| "error" \| "empty" \| "guidance" \| "success"`      | -                | نوع پیام                             |
| `message`   | `ReactNode`                                                       | -                | محتوا؛ می‌تواند شامل لینک یا `<strong>` باشد |
| `id`        | `string`                                                          | -                | برای `aria-describedby`              |
| `srOnly`    | `boolean`                                                         | `false`          | فقط برای screen reader               |
| `onRetry`   | `() => void`                                                      | -                | دکمه تلاش مجدد (فقط kind=`error`)     |
| `retryText` | `string`                                                          | `"تلاش مجدد"`    | برچسب دکمه تلاش مجدد (بر `labels.retry` اولویت دارد) |
| `labels`    | `Partial<FieldStatusLabels>`                                      | `defaultFieldStatusLabels` | ترجمه رشته‌های داخلی؛ فعلاً فقط `retry` |
| `showIcon`  | `boolean`                                                         | `true`           | نمایش آیکون                          |
| `className` | `string`                                                          | -                | کلاس سفارشی                          |

```tsx
import { FieldStatus } from "@parsaaghayi/sep-panel-ui";

<label htmlFor="email">ایمیل</label>
<input id="email" aria-describedby="email-error" aria-invalid="true" />
<FieldStatus id="email-error" kind="error" message="ایمیل معتبر نیست." />
```
