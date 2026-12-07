# RadioGroup Component

کامپوننت RadioGroup برای نمایش گروهی از گزینه‌های رادیویی با پشتیبانی از عنوان، حالت اجباری، چیدمان عمودی/افقی و حالت‌های async.

## ویژگی‌ها

- ✅ `role="radiogroup"` با نام‌گذاری از `title` (یا `aria-label`)
- ✅ اتصال یکتای `label`/`input` با `id` هر گزینه
- ✅ پشتیبانی از چیدمان عمودی (`column`) و افقی (`row`)
- ✅ نمایش عنوان گروه با ستاره اجباری (`*`) در صورت نیاز
- ✅ `aria-required`، `aria-invalid` و `aria-describedby` خودکار
- ✅ گزینه‌های غیرفعال در سطح گزینه (`disabled`) یا کل گروه (`disabled`)
- ✅ حالت‌های `loading`، `errorMessage`، `emptyText` و `onRetry`
- ✅ همگام‌سازی با تغییر `selectedOptionValue` از سمت والد

## نحوه استفاده

```tsx
import { RadioGroup } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [value, setValue] = useState("option1");

  return (
    <RadioGroup
      title="روش پرداخت"
      name="payment"
      flexDirection="column"
      selectedOptionValue={value}
      onChange={setValue}
      options={[
        { label: "درگاه پرداخت", value: "option1", id: "radio-1" },
        { label: "کارت به کارت", value: "option2", id: "radio-2" },
      ]}
    />
  );
}
```

## Props

| Prop                    | Type                               | Default | Description                                                     |
| ----------------------- | ---------------------------------- | ------- | --------------------------------------------------------------- |
| `title`                 | `string`                           | -       | عنوان گروه و نام دسترس‌پذیر آن                                   |
| `options`               | `RadioOptionType[]`                | -       | آرایه گزینه‌ها (اجباری)                                          |
| `selectedOptionValue`   | `string \| number`                 | -       | مقدار گزینه انتخاب‌شده (اجباری)                                  |
| `flexDirection`         | `"column" \| "row"`                | -       | جهت چیدمان گزینه‌ها (اجباری)                                     |
| `name`                  | `string`                           | -       | نام گروه رادیویی (اجباری)                                        |
| `onChange`              | `(value: string \| number) => void` | -      | تابع تغییر مقدار (اجباری)                                        |
| `required`              | `boolean`                          | `false` | نمایش ستاره و `aria-required`                                    |
| `disabled`              | `boolean`                          | `false` | غیرفعال کردن همه گزینه‌ها                                        |
| `id`                    | `string`                           | خودکار  | id پایه برای عنوان و پیام وضعیت                                  |
| `aria-label`            | `string`                           | -       | نام دسترس‌پذیر وقتی `title` ندارید                               |
| `aria-describedby`      | `string`                           | -       | idهای کمکی خارجی که با پیام وضعیت ادغام می‌شوند                   |
| `loading`               | `boolean`                          | `false` | نمایش وضعیت بارگذاری به‌جای گزینه‌ها                              |
| `loadingText`           | `string`                           | -       | متن حالت بارگذاری                                               |
| `errorMessage`          | `string`                           | -       | نمایش خطا به‌جای گزینه‌ها                                        |
| `emptyText`             | `string`                           | -       | متن حالت خالی (وقتی `options` خالی است)                          |
| `onRetry`               | `() => void`                       | -       | دکمه تلاش مجدد در حالت خطا                                       |
| `retryText`             | `string`                           | `"تلاش مجدد"` | برچسب دکمه تلاش مجدد                                       |

### RadioOptionType

| Prop       | Type               | Default | Description              |
| ---------- | ------------------ | ------- | ------------------------ |
| `label`    | `string`           | -       | برچسب گزینه              |
| `value`    | `string \| number` | -       | مقدار گزینه              |
| `id`       | `string`           | -       | شناسه یکتای گزینه        |
| `disabled` | `boolean`          | `false` | غیرفعال بودن گزینه       |

## مثال‌های استفاده

### چیدمان افقی

```tsx
<RadioGroup
  name="size"
  flexDirection="row"
  selectedOptionValue={value}
  onChange={setValue}
  options={[
    { label: "کوچک", value: "sm", id: "size-sm" },
    { label: "متوسط", value: "md", id: "size-md" },
    { label: "بزرگ", value: "lg", id: "size-lg", disabled: true },
  ]}
/>
```

### حالت بارگذاری و خطا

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
```

## نکات مهم

1. `options`، `selectedOptionValue`، `flexDirection`، `name` و `onChange` اجباری هستند.
2. انتخاب با کلیک روی label یا خود رادیو انجام می‌شود؛ هر رادیو با Space قابل انتخاب است.
3. هر گزینه باید `id` یکتا داشته باشد تا `input` و `label` به هم متصل شوند.
4. `selectedOptionValue` هم در mount و هم در تغییرات بعدی از والد دنبال می‌شود.
5. در حالت‌های async، پیام وضعیت با `role="status"`/`role="alert"` اعلام می‌شود و `options` رندر نمی‌شوند.
6. `aria-describedby` خارجی با id پیام وضعیت ادغام می‌شود و حذف نمی‌شود.
