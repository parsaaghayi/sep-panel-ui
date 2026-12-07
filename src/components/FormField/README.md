# FormField Component

پوشش (wrapper) قابل دسترس برای اتصال label و پیام‌های اعتبارسنجی به هر کنترلی.

`FormField` یک render prop به فرزند می‌دهد که شامل `id`، `aria-describedby`، `aria-invalid` و `aria-errormessage` است. کافی است آن را روی کنترل واقعی spread کنید.

## Props

| Prop               | Type                                      | Default | Description                                     |
| ------------------ | ----------------------------------------- | ------- | ----------------------------------------------- |
| `id`               | `string`                                  | خودکار  | id پایه؛ بقیه idها از آن ساخته می‌شوند            |
| `label`            | `ReactNode`                               | -       | برچسب متصل به کنترل                              |
| `required`         | `boolean`                                 | -       | نمایش ستاره و ست کردن `required` روی کنترل        |
| `guidMessage`      | `ReactNode`                               | -       | متن راهنما                                       |
| `successMessage`   | `ReactNode`                               | -       | پیام موفقیت                                      |
| `errorMessage`     | `ReactNode`                               | -       | خطا؛ اولویت بالاتر از success و guidance          |
| `srOnlyMessages`   | `boolean`                                 | `false` | پیام‌ها فقط برای screen reader                    |
| `aria-describedby` | `string`                                  | -       | idهای کمکی خارجی که باید حفظ شوند                |
| `children`         | `(control) => ReactElement`               | -       | کنترل واقعی                                      |

## مثال

```tsx
import { FormField } from "@parsaaghayi/sep-panel-ui";

<FormField id="email" label="ایمیل" required errorMessage="ایمیل معتبر نیست">
  {(control) => <input type="email" {...control} />}
</FormField>;
```

## نکات

- `errorMessage` همیشه بر `successMessage` و `guidMessage` اولویت دارد.
- `aria-describedby` خارجی با id پیام فعال ادغام می‌شود و از بین نمی‌رود.
- بدون `id` یک id پایدار از `useId` ساخته می‌شود.
