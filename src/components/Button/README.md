# Button Component

دکمه پایه‌ی کتابخانه با پشتیبانی از رنگ‌بندی، آیکون، حالت `loading`، `disabled` و `hasMore`.
دکمه همیشه یک `<button>` واقعی است تا با کیبورد، فرم و فناوری‌های کمکی درست کار کند.

## ویژگی‌ها

- ✅ رنگ‌بندی‌های `base`، `primary`، `secondary`، `warning`، `danger`، `link`، `subtle` و `subtleLink`
- ✅ آیکون اختیاری در ابتدا (`firstIconSrc`؛ `fistIconSrc` همچنان به‌عنوان alias قدیمی کار می‌کند) و انتها (`lastIconSrc`)
- ✅ پشتیبانی از `ref` برای فوکوس یا اندازه‌گیری دکمه‌ی بومی
- ✅ حالت `loading` با اسپینر، `aria-busy` و مسدود شدن کلیک
- ✅ حالت `hasMore` برای دکمه‌ی آیکونی «بیشتر»
- ✅ پشتیبانی از `disabled` و `className`
- ✅ آیکون‌ها تزئینی هستند (`alt=""` و `aria-hidden`) و نام دسترس‌پذیر دکمه حفظ می‌شود
- ✅ طراحی مطابق با UI Kit

## نحوه استفاده

```tsx
import { Button } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  return (
    <Button
      label="ذخیره"
      colorType="primary"
      onClick={() => console.log("clicked")}
    />
  );
}
```

## Props

| Prop          | Type                                                                                              | Default    | Description                                                    |
| ------------- | ------------------------------------------------------------------------------------------------- | ---------- | -------------------------------------------------------------- |
| `label`       | `string`                                                                                          | -          | متن دکمه (اجباری) و نام دسترس‌پذیر آن                            |
| `type`        | `"submit" \| "reset" \| "button"`                                                                 | `"button"` | نوع دکمه در فرم                                                 |
| `colorType`   | `"base" \| "primary" \| "secondary" \| "warning" \| "danger" \| "link" \| "subtle" \| "subtleLink"` | `"base"`   | نوع ظاهری دکمه                                                  |
| `firstIconSrc` | `string`                                                                                         | -          | آدرس آیکون ابتدای دکمه (تزئینی، پیشنهادی)                        |
| `fistIconSrc` | `string`                                                                                          | -          | alias قدیمی آیکون ابتدای دکمه؛ در صورت حضور `firstIconSrc` اولویت با آن است |
| `lastIconSrc` | `string`                                                                                          | -          | آدرس آیکون انتهای دکمه (تزئینی)                                 |
| `className`   | `string`                                                                                          | -          | کلاس سفارشی برای استایل‌دهی                                      |
| `disabled`    | `boolean`                                                                                         | `false`    | غیرفعال کردن دکمه                                               |
| `loading`     | `boolean`                                                                                         | `false`    | نمایش اسپینر، `aria-busy` و مسدود کردن کلیک                     |
| `hasMore`     | `boolean`                                                                                         | `false`    | نمایش آیکون «بیشتر» به‌جای محتوای دکمه                          |
| `onClick`     | `() => void`                                                                                      | -          | تابع کلیک دکمه                                                  |

## مثال‌های استفاده

### دکمه با آیکون

```tsx
<Button
  label="افزودن کاربر"
  colorType="primary"
  firstIconSrc="/icons/add.svg"
  onClick={handleAdd}
/>
```

### دکمه در حال ذخیره

در حالت `loading`، دکمه `disabled` می‌شود، `aria-busy="true"` می‌گیرد و
`onClick` فراخوانی نمی‌شود؛ اما نام دسترس‌پذیر (`label`) برای صفحه‌خوان باقی می‌ماند.

```tsx
<Button label="در حال ذخیره..." colorType="primary" loading />
```

### دکمه غیرفعال

```tsx
<Button label="حذف" colorType="danger" disabled />
```

### دکمه «بیشتر»

```tsx
<Button label="گزینه‌های بیشتر" colorType="subtle" hasMore onClick={openMenu} />
```

## دسترس‌پذیری

- دکمه یک عنصر بومی `<button>` است و با `Enter`/`Space` فعال می‌شود.
- در حالت `loading`، مقدار `aria-busy="true"` اعلام می‌شود و کلیک مسدود است.
- آیکون‌ها `aria-hidden="true"` هستند تا صفحه‌خوان نام آن‌ها را نخواند.
- برای دکمه‌های آیکونی (`hasMore`)، `label` به‌صورت متن پنهان رندر می‌شود تا نام دسترس‌پذیر خالی نماند.

## نکات مهم

1. `label` تنها prop اجباری است.
2. در حالت `loading`، محتوای بصری دکمه (برچسب و آیکون‌ها) با اسپینر جایگزین می‌شود.
3. در حالت `hasMore`، آیکون «بیشتر» به‌جای برچسب و آیکون‌ها نمایش داده می‌شود.
4. برای کد جدید از `firstIconSrc` استفاده کنید. `fistIconSrc` برای سازگاری قبلی باقی مانده و اگر هر دو داده شوند، `firstIconSrc` برنده است.
5. `colorType` پیش‌فرض `"base"` دارد و در صورت عدم تنظیم، دکمه با استایل پایه نمایش داده می‌شود.
6. `ref` به `<button>` بومی وصل می‌شود. `onClick` بدون آرگومان صدا زده می‌شود و در حالت `disabled` یا `loading` اجرا نمی‌شود.
