# DatePicker Component

کامپوننت DatePicker برای انتخاب تاریخ با پشتیبانی از تقویم شمسی (Jalali) و میلادی (Gregorian).

## ویژگی‌ها

- ✅ پشتیبانی از تقویم شمسی (Jalali) و میلادی (Gregorian)
- ✅ پشتیبانی از RTL و LTR
- ✅ قابلیت تنظیم آیکون (firstIcon/lastIcon)
- ✅ پشتیبانی از محدودیت‌های تاریخ (minDate/maxDate)
- ✅ طراحی مطابق با UI Kit
- ✅ پشتیبانی از پیام‌های راهنما، موفقیت و خطا
- ✅ قابلیت‌های accessibility

## نحوه استفاده

```tsx
import { DatePicker } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePicker
      id="start-date"
      label="تاریخ شروع"
      placeholder="تاریخ را انتخاب کنید"
      value={date}
      onChange={setDate}
      locale="fa"
      direction="rtl"
      firstIconSrc="/path/to/calendar-icon.svg"
    />
  );
}
```

## Props

### Basic Props

- `id`: شناسه منحصر به فرد (اجباری)
- `label`: برچسب فیلد
- `placeholder`: متن راهنما
- `value`: مقدار تاریخ انتخاب شده
- `onChange`: تابع تغییر مقدار

### Icon Props

- `firstIconSrc`: مسیر آیکون اول
- `lastIconSrc`: مسیر آیکون آخر
- `startIcon`: کامپوننت آیکون اول
- `endIcon`: کامپوننت آیکون آخر
- `iconPosition`: موقعیت آیکون ("start" | "end")
- `prefix` / `suffix`: تزئین ثابت (متن یا ReactNode) داخل باکس در ابتدا/انتهای منطقی؛ مستقل از آیکون‌ها و قابل استفاده همزمان با آن‌ها (`aria-hidden`). `suffix` صریح بر شمارنده کاراکتر اولویت دارد
- `valueDirection` / `placeholderDirection`: جهت نمایش مقدار تاریخ و placeholder به‌صورت مستقل؛ اگر ست نشوند از `direction` ارث می‌برند (سازگار با گذشته)
- `maxLength`: در صورت ست شدن، شمارنده خودکار `"{طول مقدار نمایشی}/{maxLength}"` در انتهای منطقی باکس نشان داده می‌شود
- `showCharacterCounter`: خاموش کردن شمارنده خودکار — پیش‌فرض `true` وقتی `maxLength` ست است

- `label`: هر `ReactNode` (نه فقط string)؛ `hint`: توضیح ثابت زیر فیلد با استایل راهنما

### Locale Props

- `preset="persian"`: پیش‌فرض یک‌پراپ فارسی — `locale="fa"`، تقویم جلالی، جهت RTL و فرمت `YYYY/MM/DD`؛ هر پراپ صریح روی preset اولویت دارد
- `manualEntry`: ورود دستی متن تاریخ (پیش‌فرض `true` مگر `readOnly`)؛ تاریخ تایپ‌شده معتبر در همان تقویم/فرمت نمایش پارس و `onChange` صادر می‌شود، متن نامعتبر پیام خطای استاندارد (`invalidDateMessage` یا برچسب locale) نشان می‌دهد و چیزی صادر نمی‌کند. با `manualEntry={false}` رفتار قبلی (فقط انتخاب از تقویم) برمی‌گردد
- `invalidDateMessage`: متن خطای تاریخ نامعتبر تایپ‌شده
- `locale`: زبان ("fa" | "en") - پیش‌فرض: "fa"
- `direction`: جهت ("rtl" | "ltr") - پیش‌فرض: بر اساس locale
- `labels`: ترجمه رشته‌های داخلی پیکر — `Partial<DatePickerLabels>` شامل `previous`، `next`، `clear`، `loading` و `presets` (نام گروه presetهای سریع)؛ فیلدهای جاافتاده از پیش‌فرض `locale` در `defaultDatePickerLabels` می‌آیند. مثال: `labels={{ previous: "ماه قبل", next: "ماه بعد" }}`. توجه: `loadingText` صریح همیشه بر `labels.loading` اولویت دارد

### Date Props

- `minDate`: حداقل تاریخ قابل انتخاب
- `maxDate`: حداکثر تاریخ قابل انتخاب
- `format`: فرمت نمایش تاریخ - پیش‌فرض: "YYYY/MM/DD"
- `output`: نوع خروجی onChange ("date" | "string") - پیش‌فرض: "date"
- `outputFormat`: فرمت رشته خروجی وقتی `output="string"` - پیش‌فرض: "YYYY/MM/DD"
- `outputCalendar`: تقویم خروجی (پیش‌فرض: تقویم نمایش)
- `outputLocale`: زبان ارقام خروجی ("fa" | "en") - برای «نمایش فارسی + خروجی لاتین» این را "en" بدهید (پیش‌فرض: `locale`)
- `rangePresets`: دکمه‌های انتخاب سریع کنار تقویم (فقط RangePicker) - آرایه‌ای از `{ label, amount, unit }` که unit می‌تواند "day" | "week" | "month" | "year" باشد؛ کلیک روی هر دکمه بازه «از `amount` واحد قبل تا امروز» را انتخاب می‌کند
- `presetsPosition`: محل نمایش دکمه‌های انتخاب سریع — "bottom" ردیف افقی زیر تقویم (با flex-wrap) | "start" ستون سمت شروع (در RTL: راست) | "end" ستون سمت پایان (در RTL: چپ) - پیش‌فرض: "end"

### Portal (تقویم خارج از بدنهٔ اسکرولی)

- `portal` (پیش‌فرض `false`): تقویم در Portal روی `<body>` با جای‌گذاری fixed رندر می‌شود تا زیر overflow بدنهٔ اسکرولی مودال بریده نشود. موقعیت نسبت به فیلد در RTL درست تراز می‌شود، با اسکرول/تغییر اندازهٔ پنجره به‌روز می‌شود و اگر فیلد از محدودهٔ دید خارج شود تقویم بسته می‌شود. کلیک داخل تقویم مودال را نمی‌بندد و Escape ابتدا تقویم را می‌بندد.

```tsx
<DatePicker
  id="birthdate"
  label="تاریخ تولد"
  portal
  direction="rtl"
  value={value}
  onChange={setValue}
/>
```

### Styling Props

- `size`: اندازه ("sm" | "md" | "lg") - پیش‌فرض: "md"
- `variant`: نوع ("outlined" | "filled" | "standard") - پیش‌فرض: "outlined"
- `color`: رنگ ("primary" | "secondary" | "error" | "warning" | "success") - پیش‌فرض: "primary"
- `fullWidth`: عرض کامل

### State Props

- `disabled`: غیرفعال
- `readOnly`: فقط خواندنی
- `required`: اجباری
- `loading`: حالت بارگذاری — باز شدن تقویم را مسدود می‌کند و `aria-busy` می‌گذارد
- `loadingText`: متن حالت بارگذاری (پیش‌فرض: «در حال بارگذاری...»)

### Message Props

- `guidMessage`: پیام راهنما
- `successMessage`: پیام موفقیت
- `errorMessage`: پیام خطا (فیلد را `aria-invalid` می‌کند)

## مثال‌های استفاده

### DatePicker فارسی

```tsx
<DatePicker
  id="persian-date"
  label="تاریخ شروع"
  locale="fa"
  direction="rtl"
  value={date}
  onChange={setDate}
  firstIconSrc="/calendar-icon.svg"
/>
```

### DatePicker انگلیسی

```tsx
<DatePicker
  id="english-date"
  label="Start Date"
  locale="en"
  direction="ltr"
  value={date}
  onChange={setDate}
/>
```

### با محدودیت تاریخ

```tsx
<DatePicker
  id="restricted-date"
  label="تاریخ"
  minDate={new Date(2024, 0, 1)}
  maxDate={new Date(2024, 11, 31)}
  value={date}
  onChange={setDate}
/>
```

### با پیام‌های مختلف

```tsx
<DatePicker
  id="date-with-messages"
  label="تاریخ"
  value={date}
  onChange={setDate}
  errorMessage="تاریخ معتبر انتخاب کنید"
  successMessage="تاریخ با موفقیت انتخاب شد"
  guidMessage="لطفاً تاریخ معتبر انتخاب کنید"
/>
```

### نمایش فارسی اما خروجی لاتین

برای اینکه در فیلد ارقام فارسی (۱۴۰۵/۰۶/۱۵) دیده شود اما مقدار خروجی با ارقام لاتین (1405-06-15) برگردد، به‌جای `locale` از `outputLocale` استفاده کنید:

```tsx
<DatePicker
  id="fa-display-latin-out"
  label="تاریخ"
  calendar="jalali"
  locale="fa"
  direction="rtl"
  format="YYYY/MM/DD"
  output="string"
  outputFormat="YYYY-MM-DD"
  outputLocale="en"
  value={value}
  onChange={(v) => console.log(v)} // "1405-06-15"
/>
```

نکته: وقتی `value` برابر null/undefined باشد، `onChange` هنگام mount فراخوانی نمی‌شود و فیلد خالی باقی می‌ماند (مقدار پیش‌فرض خودکار تنظیم نمی‌شود).

### RangePicker با دکمه‌های انتخاب سریع

با `rangePresets` می‌توانید کنار تقویم، دکمه‌های «۱ تا ۴ بازه از پیش‌تعیین‌شده» قرار دهید. کلیک روی هر دکمه، بازه «از `amount` واحد قبل تا امروز» را انتخاب می‌کند:

```tsx
<RangePicker
  id="range-with-presets"
  label="بازه تاریخ"
  locale="fa"
  direction="rtl"
  calendar="jalali"
  value={value}
  onChange={setValue}
  rangePresets={[
    { label: "هفته اخیر", amount: 1, unit: "week" },
    { label: "دو هفته اخیر", amount: 2, unit: "week" },
    { label: "سه هفته اخیر", amount: 3, unit: "week" },
    { label: "ماه اخیر", amount: 1, unit: "month" },
  ]}
/>
```

- `unit`: "day" | "week" | "month" | "year"
  - `week` = `amount × 7` روز
  - `month` و `year` بر اساس ماه تقویمی واقعی حساب می‌شوند (تابع مبدأ ۳۰/۳۱/۲۹ روزه بودن ماه را خودش تشخیص می‌دهد، مثلاً ۱ ماه قبل از اسفند = بهمن).
- اگر `minDate` ست شود و شروع بازه از آن رد شود، دکمه غیرفعال می‌شود.
- محل دکمه‌ها با `presetsPosition` قابل تنظیم است: `"end"` (پیش‌فرض، ستون سمت پایانِ جهت — در RTL سمت چپ)، `"start"` (ستون سمت شروعِ جهت — در RTL سمت راست)، `"bottom"` (ردیف افقی زیر تقویم که با `flex-wrap` اضافه‌ها به خط بعد می‌روند). همه حالت‌ها با شروع/پایان منطقی (start/end) پیاده شده‌اند تا در هر دو جهت rtl/ltr درست نمایش داده شوند.

## نکات مهم

1. برای استفاده از تقویم شمسی، `locale` را روی "fa" تنظیم کنید
2. برای RTL، `direction` را روی "rtl" تنظیم کنید
3. آیکون‌ها باید در مسیر صحیح قرار گیرند
4. تاریخ‌ها به صورت خودکار بین شمسی و میلادی تبدیل می‌شوند

## دسترس‌پذیری

- برچسب فیلد با `htmlFor`/`id` به input متصل می‌شود؛ اگر `id` نداده باشید، یک id یکتا تولید می‌شود.
- `errorMessage` باعث `aria-invalid="true"`، `aria-errormessage` و `aria-describedby` می‌شود.
- `guidMessage`/`successMessage` هم از طریق `aria-describedby` به input متصل می‌شوند و `aria-describedby` خارجی حذف نمی‌شود.
- در حالت `loading`، input مقدار `aria-busy="true"` می‌گیرد، تقویم باز نمی‌شود و پیام بارگذاری با `role="status"` اعلام می‌شود.
- پیام خطا با `role="alert"` و `aria-live="assertive"` اعلام می‌شود.
- آیکون‌های تزئینی `alt=""` و `aria-hidden="true"` دارند.
