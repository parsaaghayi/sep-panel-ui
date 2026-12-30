# SelectInput Component

کامپوننت SelectInput برای انتخاب یک گزینه از میان لیست گزینه‌ها با پشتیبانی کامل از صفحه‌کلید، جهت RTL/LTR، موقعیت‌های مختلف منو، و حالت‌های async (loading/error/empty/retry).

## ویژگی‌ها

- ✅ پشتیبانی از RTL و LTR (موقعیت‌های start/end منطقی و بر اساس جهت صفحه)
- ✅ موقعیت‌های مختلف منو: `auto`، `bottom`، `top` و ترکیب آن‌ها با `start/end`
- ✅ پشتیبانی کامل از صفحه‌کلید (Enter، Space، ArrowUp/ArrowDown، Home، End، Escape، Tab)
- ✅ بستن منو با کلیک بیرون از کامپوننت
- ✅ حالت غیرفعال (disabled)
- ✅ نمایش ستاره برای فیلد اجباری (required)
- ✅ پشتیبانی از آیکون ورودی (iconSrc)
- ✅ حالت‌های async اختیاری: loading / error / empty + دکمه retry
- ✅ سازگار با accessibility (combobox/listbox/option، `aria-busy`، پیام وضعیت با `role="status"`)

## ترجمه متن‌های پیش‌فرض

با `labels?: Partial<SelectInputLabels>` می‌توانید متن بارگذاری و تلاش مجدد را
ترجمه کنید. مقدارهای پیش‌فرض فارسی بدون تغییر باقی می‌مانند. `loadingText` و
`retryText` نسبت به `labels.loading` و `labels.retry` اولویت دارند؛ متن خطا،
حالت خالی و placeholder همچنان توسط مصرف‌کننده تعیین می‌شود.

```tsx
<SelectInput
  label="Country"
  menuItems={countries}
  selectedOption={selectedCountry}
  setSelectedOption={setSelectedCountry}
  onChange={handleCountryChange}
  loading={isFetching}
  labels={{ loading: "Loading countries…", retry: "Try again" }}
/>
```

نوع‌های `SelectInputPropsType`، `SelectOptionType` و `SelectInputLabels` و مقدار
`defaultSelectInputLabels` از ورودی اصلی پکیج export می‌شوند.

## نحوه استفاده

```tsx
import { useState } from "react";
import { SelectInput } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [selectedOption, setSelectedOption] = useState<{ label: string; value: string | number } | null>(null);

  return (
    <SelectInput
      label="انتخاب"
      placeHolder="یک گزینه را انتخاب کنید"
      menuItems={[
        { label: "گزینه ۱", value: 1 },
        { label: "گزینه ۲", value: 2 },
        { label: "گزینه ۳", value: 3 },
      ]}
      selectedOption={selectedOption}
      setSelectedOption={setSelectedOption}
      onChange={(option) => console.log("select", option)}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | - | برچسب فیلد (هر ReactNode) |
| `hint` | `ReactNode` | - | توضیح ثابت زیر فیلد (aria-describedby) |
| `iconSrc` | `string` | - | آیکون ابتدای ورودی |
| `direction` | `"rtl" \| "ltr"` | - | جهت پیش‌فرض مقدار و placeholder |
| `valueDirection` | `"rtl" \| "ltr"` | `direction` | جهت مقدار انتخاب‌شده (مستقل از placeholder) |
| `placeholderDirection` | `"rtl" \| "ltr"` | `direction` | جهت placeholder (مستقل از مقدار) |
| `prefix` | `ReactNode` | - | تزئین ثابت در ابتدای باکس (مستقل از `iconSrc`) |
| `suffix` | `ReactNode` | - | تزئین ثابت در انتهای باکس؛ بر شمارنده کاراکتر اولویت دارد |
| `maxLength` | `number` | - | در صورت ست شدن، شمارنده `"{طول لیبل انتخاب‌شده}/{maxLength}"` نمایش داده می‌شود |
| `showCharacterCounter` | `boolean` | `true` | خاموش کردن شمارنده خودکار (فقط وقتی `maxLength` ست است) |
| `placeHolder` | `string` | - | متن راهنما؛ و اولین آیتم منو برای پاک کردن انتخاب |
| `className` | `string` | - | کلاس سفارشی کانتینر |
| `required` | `boolean` | `false` | نمایش ستاره اجباری |
| `menuItems` | `SelectMenuItemType[]` | - | گزینه‌های تخت `{label,value}[]` یا گروه‌های `{label, options:[...]}` (یا ترکیب هر دو؛ اجباری) |
| `searchable` | `boolean` | `false` | ورودی جستجو در بالای منو؛ فیلتر بر اساس لیبل، مخفی‌سازی گروه‌های خالی |
| `searchPlaceholder` | `string` | از `labels.search` | placeholder ورودی جستجو |
| `noResultsText` | `string` | از `labels.noResults` | متن حالت خالی هنگام نبود نتیجه |
| `disabled` | `boolean` | `false` | غیرفعال کردن کامپوننت (اولویت بالاتر از حالت‌های async) |
| `selectedOption` | `{ label: string; value: string \| number } \| null` | - | گزینه انتخاب‌شده (controlled) |
| `setSelectedOption` | `React.Dispatch<React.SetStateAction<{ label: string; value: string \| number } \| null>>` | - | setter وضعیت انتخاب (controlled) |
| `onChange` | `(option: { label: string; value: string \| number } \| null) => void` | - | کال‌بک تغییر انتخاب/پاک کردن |
| `dropdownPosition` | `"auto" \| "bottom" \| "bottom-start" \| "bottom-end" \| "top" \| "top-start" \| "top-end"` | `"bottom"` | موقعیت منوی کشویی |
| `portal` | `boolean` | `false` | رندر منو در Portal روی `<body>` با جای‌گذاری fixed؛ برای بدنه‌های اسکرولی مودال (منو بریده نمی‌شود، با اسکرول/تغییر اندازه جابه‌جا می‌شود و اگر فیلد از دید خارج شود بسته می‌شود). پیش‌فرض همان رفتار قدیمی inline است |
| `loading` | `boolean` | `false` | نمایش حالت بارگذاری (اولویت بالاتر از error/options/empty) |
| `loadingText` | `string` | `"در حال بارگذاری..."` | متن حالت بارگذاری |
| `errorMessage` | `string` | - | پیام خطا (وقتی `loading` نیست) |
| `emptyText` | `string` | - | پیام خالی بودن؛ فقط وقتی داده شود و گزینه‌ای نباشد نمایش داده می‌شود |
| `onRetry` | `() => void` | - | کال‌بک دکمه تلاش مجدد (فقط در حالت خطا؛ خودکامپوننت fetch/retry خودکار ندارد) |
| `retryText` | `string` | `"تلاش مجدد"` | متن دکمه تلاش مجدد |
| `id` | `string` | auto | شناسه پایه برای تولید idهای پایدار (trigger/listbox/status/option) |
| `aria-label` | `string` | - | لیبل دسترس‌پذیری برای combobox/listbox |
| `aria-labelledby` | `string` | - | ارجاع لیبل خارجی |
| `aria-describedby` | `string` | - | توضیح خارجی؛ با id پیام وضعیت داخلی ادغام می‌شود |
| `aria-invalid` | `boolean \| "true" \| "false" \| "grammar" \| "spelling"` | - | مقدار `aria-invalid` روی combobox (خودکار برای خطای شبکه ست نمی‌شود) |

## مثال‌های استفاده

### حالت loading (با حفظ مقدار انتخاب‌شده)

```tsx
<SelectInput
  label="کاربر"
  placeHolder="انتخاب کنید"
  menuItems={[]}
  selectedOption={selectedOption}
  setSelectedOption={setSelectedOption}
  onChange={setSelectedOption}
  loading
  loadingText="در حال دریافت گزینه‌ها..."
/>
```

### حالت خطا + retry

```tsx
<SelectInput
  label="کاربر"
  placeHolder="انتخاب کنید"
  menuItems={[]}
  selectedOption={selectedOption}
  setSelectedOption={setSelectedOption}
  onChange={setSelectedOption}
  errorMessage="خطا در دریافت گزینه‌ها"
  onRetry={refetch}
  retryText="تلاش مجدد"
/>
```

### حالت empty

```tsx
<SelectInput
  label="کاربر"
  placeHolder="انتخاب کنید"
  menuItems={[]}
  selectedOption={selectedOption}
  setSelectedOption={setSelectedOption}
  onChange={setSelectedOption}
  emptyText="موردی یافت نشد"
/>
```

## نکات مهم

1. این تغییرات backward-compatible هستند: اگر پراپ‌های جدید استفاده نشوند، رفتار قبلی حفظ می‌شود.
2. اولویت نمایش داخل منو: `loading` > `error` > `options` > `empty`.
3. وقتی `emptyText` داده نشده باشد و `menuItems` خالی باشد، رفتار قدیمی حفظ می‌شود (فقط آیتم placeholder نمایش داده می‌شود).
4. در حالت `loading` یا `error` انتخاب/پاک‌کردن گزینه مسدود می‌شود، ولی مقدار انتخاب‌شده قبلی همچنان قابل مشاهده می‌ماند.
5. `onRetry` فقط کال‌بک شما را صدا می‌زند؛ کامپوننت هیچ fetch/polling/retry خودکاری انجام نمی‌دهد.
6. `id` اختیاری است و برای نمونه‌های متعدد، شناسه‌های داخلی (listbox/status/option) به‌صورت پایدار و یکتا ساخته می‌شوند.
7. مقدار `0` عددی یک مقدار معتبر است و مثل placeholder/null رفتار نمی‌شود.
8. `dropdownPosition="auto"` بر اساس فضای موجود بالا/پایین، `bottom` یا `top` را انتخاب می‌کند.
9. مقادیر `start/end` منطقی هستند (در RTL، `start` = راست و `end` = چپ).
10. `ref` به کانتینر بیرونی (`.selectInput-container`) وصل می‌شود و refهای داخلی منو/تریگر را تغییر نمی‌دهد.
