# DropDownMenu Component

منوی کشویی کنترل‌شده که محتوای دلخواه را زیر یک دکمه نمایش می‌دهد و از جهت‌های منطقی `start`/`end` برای باز شدن پشتیبانی می‌کند.

## ویژگی‌ها

- ✅ کامپوننت کنترل‌شده (`isOpen` / `setIsOpen`)
- ✅ تریگر واقعی `<button>` با `aria-expanded` و `aria-controls`
- ✅ بستن با `Escape` (و بازگشت فوکوس به تریگر)
- ✅ بستن با کلیک بیرون
- ✅ باز شدن در جهت منطقی `start` یا `end` (سازگار با RTL/LTR)
- ✅ حالت‌های async: `loading`، `errorMessage`، `emptyText` و `onRetry`
- ✅ حالت غیرفعال (`disabled`)
- ✅ محتوای دلخواه در بدنه (`children`)

## نحوه استفاده

```tsx
import { DropDownMenu } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <DropDownMenu label="منوی کشویی" isOpen={isOpen} setIsOpen={setIsOpen} openningDirection="end">
      <ul>
        <li>گزینه اول</li>
        <li>گزینه دوم</li>
        <li>گزینه سوم</li>
      </ul>
    </DropDownMenu>
  );
}
```

## Props

| Prop                  | Type                                            | Default       | Description                                    |
| --------------------- | ----------------------------------------------- | ------------- | ---------------------------------------------- |
| `label`               | `string`                                        | -             | متن دکمه تریگر (اجباری)                        |
| `isOpen`              | `boolean`                                       | -             | وضعیت باز بودن منو (اجباری)                    |
| `setIsOpen`           | `React.Dispatch<React.SetStateAction<boolean>>` | -             | setter وضعیت (اجباری)                          |
| `openningDirection`   | `"start" \| "end"`                              | -             | جهت باز شدن منو (اجباری)                       |
| `children`            | `ReactElement`                                  | -             | محتوای بدنه (اجباری)                           |
| `disabled`            | `boolean`                                       | `false`       | غیرفعال کردن تریگر                             |
| `id`                  | `string`                                        | خودکار        | id پایه برای `trigger`/`body`                  |
| `aria-label`          | `string`                                        | -             | نام دسترس‌پذیر جایگزین برای تریگر              |
| `closeOnEscape`       | `boolean`                                       | `true`        | بستن با Escape                                 |
| `closeOnOutsideClick` | `boolean`                                       | `true`        | بستن با کلیک بیرون                             |
| `loading`             | `boolean`                                       | `false`       | نمایش وضعیت بارگذاری به‌جای محتوا              |
| `loadingText`         | `string`                                        | -             | متن حالت بارگذاری                              |
| `errorMessage`        | `string`                                        | -             | نمایش خطا به‌جای محتوا؛ اولویت بالاتر از empty |
| `emptyText`           | `string`                                        | -             | متن حالت خالی (وقتی `isEmpty` true است)        |
| `isEmpty`             | `boolean`                                       | `false`       | اعلام خالی بودن داده برای نمایش `emptyText`    |
| `onRetry`             | `() => void`                                    | -             | دکمه تلاش مجدد در حالت خطا                     |
| `retryText`           | `string`                                        | `"تلاش مجدد"` | برچسب دکمه تلاش مجدد                           |

## حالت‌های async

اولویت نمایش: `loading > error > content > empty`. در حالت `loading` و `error` تریگر همچنان قابل بستن است اما محتوا نمایش داده نمی‌شود.

```tsx
<DropDownMenu
  label="شهرها"
  isOpen={isOpen}
  setIsOpen={setIsOpen}
  openningDirection="start"
  loading={isLoading}
  loadingText="در حال دریافت شهرها..."
  errorMessage={error}
  onRetry={refetch}
  isEmpty={cities.length === 0}
  emptyText="شهری یافت نشد."
>
  <CityList cities={cities} />
</DropDownMenu>
```

## نکات دسترس‌پذیری

- تریگر یک `<button type="button">` واقعی است و با Space/Enter باز/بسته می‌شود.
- `aria-expanded` وضعیت باز بودن را اعلام می‌کند و `aria-controls` در حالت باز به بدنه اشاره می‌کند.
- با `Escape` منو بسته می‌شود و فوکوس به تریگر برمی‌گردد.
- آیکون فلش `aria-hidden` است و نام تریگر را آلوده نمی‌کند.
- `ref` مصرف‌کننده به دکمه‌ی تریگر وصل می‌شود و در کنار focus restore داخلی کار می‌کند.
