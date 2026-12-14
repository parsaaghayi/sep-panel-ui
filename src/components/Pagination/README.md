# Pagination Component

کامپوننت Pagination برای نمایش صفحه‌بندی با پشتیبانی از RTL و LTR، نمایش بیضی (...) برای تعداد صفحات زیاد، رفتن مستقیم به صفحه دلخواه و حالت بارگذاری.

## ویژگی‌ها

- ✅ پشتیبانی از RTL و LTR (prop اجباری `direction`)
- ✅ نمایش هوشمند شماره صفحات با بیضی (...) برای تعداد صفحات زیاد
- ✅ دکمه‌های قبلی/بعدی با غیرفعال شدن خودکار در ابتدا و انتها
- ✅ شماره‌ها و کنترل‌ها به‌صورت `<button>` واقعی و قابل استفاده با کیبورد
- ✅ `aria-current="page"` روی صفحه فعال و `aria-label` روی همه کنترل‌ها
- ✅ ناحیه `navigation` با نام دسترس‌پذیر
- ✅ فیلد «رفتن به صفحه» با پشتیبانی از Enter
- ✅ `loading` برای قفل کردن ناوبری و اعلام وضعیت به screen reader
- ✅ برچسب‌های قابل ترجمه با `labels`
- ✅ خروجی `getPageItems` برای محاسبه پنجره صفحات به‌صورت مستقل

## نحوه استفاده

```tsx
import { Pagination } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Pagination
      currentPage={currentPage}
      totalPage={20}
      setPageNumber={setCurrentPage}
      direction="rtl"
    />
  );
}
```

## Props

| Prop            | Type                           | Default | Description                                   |
| --------------- | ------------------------------ | ------- | --------------------------------------------- |
| `currentPage`   | `number`                       | -       | شماره صفحه فعلی (اجباری)                      |
| `totalPage`     | `number`                       | -       | تعداد کل صفحات (اجباری)                       |
| `setPageNumber` | `(pageNumber: number) => void` | -       | تابع تغییر صفحه؛ اگر ست نشود فقط نمایشی است   |
| `direction`     | `"rtl" \| "ltr"`               | -       | جهت نمایش (اجباری)                            |
| `className`     | `string`                       | -       | کلاس سفارشی                                   |
| `loading`       | `boolean`                      | `false` | قفل کردن تمام کنترل‌ها و اعلام وضعیت بارگذاری |
| `loadingText`   | `string`                       | -       | متن اعلام‌شده در حالت بارگذاری                |
| `disabled`      | `boolean`                      | `false` | غیرفعال کردن تعامل بدون نمایش پیام            |
| `labels`        | `PaginationLabels`             | فارسی   | برچسب‌های قابل ترجمه                          |

### `PaginationLabels`

| کلید              | پیش‌فرض                | توضیح                        |
| ----------------- | ---------------------- | ---------------------------- |
| `pagination`      | `"صفحه‌بندی"`          | نام دسترس‌پذیر ناحیه ناوبری  |
| `prev`            | `"صفحه قبل"`           | نام دکمه قبلی                |
| `next`            | `"صفحه بعد"`           | نام دکمه بعدی                |
| `gotoPlaceholder` | `"رفتن به صفحه"`       | برچسب و placeholder فیلد پرش |
| `gotoButton`      | `"برو"`                | برچسب دکمه پرش               |
| `page`            | `"صفحه"`               | پیشوند نام هر شماره صفحه     |
| `loading`         | `"در حال بارگذاری..."` | متن اعلام وضعیت بارگذاری     |

## مثال‌های استفاده

### فارسی (RTL)

```tsx
<Pagination
  currentPage={currentPage}
  totalPage={10}
  setPageNumber={setCurrentPage}
  direction="rtl"
/>
```

### انگلیسی (LTR) با برچسب‌های سفارشی

```tsx
<Pagination
  currentPage={currentPage}
  totalPage={8}
  setPageNumber={setCurrentPage}
  direction="ltr"
  labels={{
    pagination: "Pagination",
    prev: "Previous page",
    next: "Next page",
    gotoPlaceholder: "Go to page",
    gotoButton: "Go",
    page: "Page",
    loading: "Loading...",
  }}
/>
```

### حالت بارگذاری

```tsx
<Pagination
  currentPage={currentPage}
  totalPage={20}
  setPageNumber={setCurrentPage}
  direction="rtl"
  loading={isFetching}
  loadingText="در حال دریافت نتایج..."
/>
```

## استفاده از `getPageItems`

برای ساختن ناوبری سفارشی می‌توانید منطق پنجره صفحات را مستقیم import کنید:

```tsx
import { getPageItems } from "@parsaaghayi/sep-panel-ui";

getPageItems(5, 27);
// [1, 2, "ellipsis", 4, 5, 6, "ellipsis", 26, 27]
```

## نکات مهم

1. `direction` اجباری است و فقط `"rtl"` و `"ltr"` را می‌پذیرد؛ جهت فلش‌های قبلی/بعدی خودکار جابه‌جا می‌شود.
2. اگر `setPageNumber` ست نشود، کلیک روی شماره‌ها و دکمه‌ها اثری ندارد (حالت فقط نمایشی).
3. `setPageNumber` فقط در بازه ۱ تا `totalPage` و فقط وقتی مقدار تغییر کند فراخوانی می‌شود.
4. اگر `currentPage` بزرگ‌تر از `totalPage` باشد، پنجره صفحات به انتهای بازه محدود می‌شود.
5. اگر `currentPage` برابر ۰ یا کمتر باشد، کامپوننت چیزی رندر نمی‌کند.
6. در حالت `loading` یا `disabled` تمام کنترل‌ها غیرفعال می‌شوند و `aria-busy` روی ناحیه ناوبری ست می‌شود.
7. `ref` به عنصر `<nav>` صفحه‌بندی وصل می‌شود.
