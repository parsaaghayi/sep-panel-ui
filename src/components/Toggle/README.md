# Toggle Component

کامپوننت Toggle یک سوییچ روشن/خاموش ساده و سبک برای نمایش و تغییر وضعیت‌های باینری (فعال/غیرفعال) در پروژه‌های React است.

## ویژگی‌ها

- ✅ نمایش وضعیت روشن (active) و خاموش (not-active) با آیکون‌های تیک و ضربدر
- ✅ پشتیبانی از حالت غیرفعال (disabled)
- ✅ طراحی مطابق با UI Kit
- ✅ بدون نیاز به state داخلی — کاملاً کنترل‌شده (controlled)

## نحوه استفاده

```tsx
import { Toggle } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [status, setStatus] = useState(false);

  return (
    <Toggle
      status={status}
      onChange={() => setStatus((prev) => !prev)}
    />
  );
}
```

## Props

| Prop       | Type       | Default | Description                          |
| ---------- | ---------- | ------- | ------------------------------------ |
| `status`   | `boolean`  | -       | وضعیت روشن/خاموش سوییچ (اجباری)     |
| `disabled` | `boolean`  | `false` | غیرفعال کردن سوییچ                   |
| `onChange` | `() => void` | -     | تابع فراخوانی هنگام کلیک (اجباری)   |
| `activeText` | `string` | -       | متن وضعیت در حالت فعال؛ بعد از سوییچ (سمت end) رندر می‌شود |
| `inactiveText` | `string` | -     | متن وضعیت در حالت غیرفعال؛ بعد از سوییچ (سمت end) رندر می‌شود |

متن وضعیت همیشه بعد از سوییچ می‌آید و سوییچ در سمت start ثابت می‌ماند؛ پس با عوض‌شدن طول متن (مثلاً «فعال»/«غیرفعال») جای سوییچ جابه‌جا نمی‌شود و متن به سمت end رشد می‌کند. رنگ متن ۱۴px است: muted در حالت غیرفعال و success در حالت فعال. کلیک روی متن هم مثل کلیک روی سوییچ عمل می‌کند. اگر هیچ‌کدام از این دو پراپ داده نشوند، هیچ متنی رندر نمی‌شود (رفتار قبلی).

## مثال‌های استفاده

### سوییچ روشن

```tsx
<Toggle status={true} onChange={() => console.log("toggle")} />
```

### سوییچ خاموش و غیرفعال

```tsx
<Toggle status={false} disabled onChange={() => {}} />
```

### تعاملی با useState

```tsx
const [status, setStatus] = useState(false);

<Toggle status={status} onChange={() => setStatus((prev) => !prev)} />;
```

## نکات مهم

1. کامپوننت کاملاً کنترل‌شده است؛ وضعیت نمایش فقط از طریق prop `status` تعیین می‌شود
2. هنگام `disabled` بودن، کلیک روی سوییچ `onChange` را فراخوانی نمی‌کند
3. `onChange` هیچ آرگومانی دریافت نمی‌کند؛ مقدار جدید را باید خودتان در state مدیریت کنید
4. `ref` به سطح تعاملی سوییچ (`.toggle-body`) وصل می‌شود.