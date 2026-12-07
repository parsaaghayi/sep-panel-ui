# Tabs Component

نوار تب با معنای کامل ARIA، ناوبری کیبوردی و پشتیبانی RTL/LTR.

## ویژگی‌ها

- ✅ `role="tablist"` / `role="tab"` / `role="tabpanel"`
- ✅ `aria-selected` و roving `tabIndex`
- ✅ ArrowLeft/ArrowRight جهت‌آگاه (RTL و LTR)
- ✅ Home/End برای پرش به اولین/آخرین تب
- ✅ تب‌های غیرفعال با `disabledTabs`
- ✅ پنل اختیاری با `panels` بدون تغییر DOM در حالت قبلی
- ✅ ناوبری با Tab بین نوار تب و پنل

## Props

| Prop             | Type                          | Default | Description                                                  |
| ---------------- | ----------------------------- | ------- | ------------------------------------------------------------ |
| `tabTitles`      | `string[]`                    | -       | عنوان تب‌ها (اجباری)                                         |
| `selectedTab`    | `number`                      | -       | اندیس تب فعال (اجباری)                                       |
| `setSelectedTab` | `(tabNumber: number) => void` | -       | تغییر تب فعال (اجباری)                                       |
| `direction`      | `"rtl" \| "ltr"`              | `"rtl"` | جهت حرکت کلیدهای جهت‌دار                                     |
| `ariaLabel`      | `string`                      | -       | نام دسترس‌پذیر tablist                                       |
| `disabledTabs`   | `number[]`                    | `[]`    | اندیس تب‌های غیرقابل انتخاب                                  |
| `panels`         | `ReactNode[]`                 | -       | محتوای پنل هر تب؛ در صورت وجود `role="tabpanel"` رندر می‌شود |
| `id`             | `string`                      | خودکار  | id پایه برای `tab`/`tabpanel`                                |
| `className`      | `string`                      | -       | کلاس سفارشی                                                  |
| `loading`        | `boolean`                     | `false` | نمایش وضعیت بارگذاری به‌جای نوار تب و `aria-busy`             |
| `loadingText`    | `string`                      | -       | متن حالت بارگذاری                                            |
| `errorMessage`   | `string`                      | -       | نمایش خطا به‌جای نوار تب                                     |
| `emptyText`      | `string`                      | -       | متن حالت خالی (وقتی `tabTitles` خالی است)                    |
| `onRetry`        | `() => void`                  | -       | دکمه تلاش مجدد در حالت خطا                                   |
| `retryText`      | `string`                      | `"تلاش مجدد"` | برچسب دکمه تلاش مجدد                                   |

## مثال پایه (سازگار با نسخه‌های قبلی)

```tsx
import { Tabs } from "@parsaaghayi/sep-panel-ui";

const [selectedTab, setSelectedTab] = useState(0);

<Tabs
  tabTitles={["عمومی", "جزئیات", "تنظیمات"]}
  selectedTab={selectedTab}
  setSelectedTab={setSelectedTab}
/>;
```

## مثال با پنل

```tsx
<Tabs
  tabTitles={["General", "Details"]}
  selectedTab={selectedTab}
  setSelectedTab={setSelectedTab}
  direction="ltr"
  panels={[<p key="g">General content</p>, <p key="d">Details content</p>]}
/>
```

## دسترس‌پذیری

- هر تب یک `<button role="tab">` واقعی است و با Space/Enter هم فعال می‌شود.
- فقط تب فعال `tabIndex=0` دارد؛ بقیه `-1` هستند تا Tab از کل نوار عبور کند.
- ArrowRight/ArrowLeft با `direction` هماهنگ هستند: در RTL، ArrowRight به تب قبلی می‌رود.
- Home/End به ترتیب اولین و آخرین تب فعال را انتخاب می‌کنند.
- تب‌های غیرفعال در ناوبری رد می‌شوند.
- در حالت‌های `loading`/`errorMessage`/`emptyText` نوار تب رندر نمی‌شود؛ پیام با
  `role="status"` (یا `role="alert"` برای خطا) اعلام می‌شود و `tabs-container`
  در حالت بارگذاری `aria-busy` می‌گیرد.
