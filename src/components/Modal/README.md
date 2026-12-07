# Modal Component

کامپوننت Modal برای نمایش پنجره‌های گفتگو (Dialog) با سه نوع base، warning و danger و دکمه‌های تأیید/انصراف قابل تنظیم.

## ویژگی‌ها

- ✅ سه نوع نمایش: base، warning و danger (با آیکون و رنگ دکمه متفاوت)
- ✅ دکمه‌های تأیید و انصراف با برچسب دلخواه
- ✅ بستن مودال با کلیک روی پس‌زمینه (قابل تنظیم با `onClickOutClose`)
- ✅ بستن با کلید `Escape` (قابل تنظیم با `closeOnEscape`)
- ✅ `role="dialog"`، `aria-modal="true"` و نام‌گذاری با عنوان مودال
- ✅ Focus trap کامل: Tab/Shift+Tab داخل مودال می‌چرخد و فوکوس بعد از بستن به عنصر قبلی برمی‌گردد
- ✅ قفل اسکرول پس‌زمینه تا زمانی که مودال باز است
- ✅ امکان رندر در `document.body` با `portal`
- ✅ دکمه‌های تأیید/انصراف با حالت `loading` و `disabled`
- ✅ قابلیت قرار دادن هر محتوای دلخواه در بدنه (children)

## نحوه استفاده

```tsx
import { Modal } from "@parsaaghayi/sep-panel-ui";

function MyComponent() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setShowModal(true)}>
        باز کردن مودال
      </button>
      <Modal
        title="مودال تأیید"
        showModal={showModal}
        setShowModal={setShowModal}
        submitButtonLabel="تأیید"
        onSubmit={() => console.log("submit")}
        cancelButtonLabel="انصراف"
      >
        <p>آیا از انجام این عملیات مطمئن هستید؟</p>
      </Modal>
    </>
  );
}
```

> `Modal` همیشه رندر می‌شود و خودش با `showModal` نمایش را کنترل می‌کند؛ نیازی به `{showModal && <Modal />}` نیست (هر دو الگو کار می‌کند).

## Props

| Prop                | Type                                            | Default                           | Description                                                           |
| ------------------- | ----------------------------------------------- | --------------------------------- | --------------------------------------------------------------------- |
| `title`             | `string`                                        | -                                 | عنوان مودال (اجباری) و نام دسترس‌پذیر دیالوگ                          |
| `type`              | `"base" \| "warning" \| "danger"`               | `"base"`                          | نوع مودال؛ آیکون و رنگ دکمه تأیید را تعیین می‌کند                     |
| `className`         | `string`                                        | -                                 | کلاس سفارشی                                                           |
| `showModal`         | `boolean`                                       | -                                 | وضعیت نمایش مودال (اجباری)                                            |
| `setShowModal`      | `React.Dispatch<React.SetStateAction<boolean>>` | -                                 | setter وضعیت نمایش (اجباری)                                           |
| `children`          | `ReactElement`                                  | -                                 | محتوای بدنه مودال (اجباری)                                            |
| `onClickOutClose`   | `boolean`                                       | بستگی به `cancelButtonLabel` دارد | بستن مودال با کلیک روی پس‌زمینه                                       |
| `closeOnEscape`     | `boolean`                                       | `true`                            | بستن با کلید Escape                                                   |
| `onClose`           | `() => void`                                    | -                                 | هر بار که مودال درخواست بستن می‌کند (backdrop/Esc/انصراف)             |
| `disableClose`      | `boolean`                                       | `false`                           | جلوگیری از بستن با backdrop/Esc/انصراف                                |
| `portal`            | `boolean`                                       | `false`                           | رندر دیالوگ در انتهای `document.body` (برای جلوگیری از مشکل stacking) |
| `id`                | `string`                                        | خودکار                            | id پایه؛ `-title` و `-description` از آن ساخته می‌شوند                |
| `aria-label`        | `string`                                        | -                                 | نام دسترس‌پذیر جایگزین عنوان                                          |
| `aria-describedby`  | `string`                                        | -                                 | id محتوای توضیحات                                                     |
| `submitButtonLabel` | `string`                                        | -                                 | برچسب دکمه تأیید؛ همراه با `onSubmit` باید ست شود                     |
| `cancelButtonLabel` | `string`                                        | -                                 | برچسب دکمه انصراف                                                     |
| `onSubmit`          | `() => void`                                    | -                                 | با کلیک روی دکمه تأیید فراخوانی می‌شود                                |
| `submitLoading`     | `boolean`                                       | `false`                           | نمایش حالت بارگذاری روی دکمه تأیید                                    |
| `submitDisabled`    | `boolean`                                       | `false`                           | غیرفعال کردن دکمه تأیید                                               |
| `cancelDisabled`    | `boolean`                                       | `false`                           | غیرفعال کردن دکمه انصراف                                              |

## مثال‌های استفاده

### مودال هشدار (warning)

```tsx
<Modal
  title="مودال هشدار"
  type="warning"
  showModal={showModal}
  setShowModal={setShowModal}
  submitButtonLabel="تأیید"
  onSubmit={() => alert("submit")}
  cancelButtonLabel="انصراف"
  onClickOutClose={false}
>
  <p>این متن بخش توضیحات مودال است.</p>
</Modal>
```

### مودال خطر (danger)

```tsx
<Modal
  title="مودال خطر"
  type="danger"
  showModal={showModal}
  setShowModal={setShowModal}
  submitButtonLabel="حذف"
  onSubmit={() => alert("submit")}
  cancelButtonLabel="انصراف"
>
  <p>این عملیات قابل بازگشت نیست.</p>
</Modal>
```

### بدون دکمه (فقط اطلاع‌رسانی)

```tsx
<Modal title="اطلاع‌رسانی" showModal={showModal} setShowModal={setShowModal}>
  <p>این مودال فقط برای نمایش پیام است.</p>
</Modal>
```

### رندر با Portal

```tsx
<Modal
  portal
  title="مودال با Portal"
  showModal={showModal}
  setShowModal={setShowModal}
  cancelButtonLabel="بستن"
>
  <p>در انتهای body رندر می‌شود و از هر overflow/stacking والد خارج است.</p>
</Modal>
```

## نکات دسترس‌پذیری

1. دیالوگ با `role="dialog"` و `aria-modal="true"` رندر می‌شود و با عنوان یا `aria-label` نام‌گذاری می‌شود.
2. هنگام باز شدن، فوکوس به اولین عنصر قابل فوکوس داخل دیالوگ منتقل می‌شود.
3. `Tab` و `Shift+Tab` فقط داخل دیالوگ می‌چرخند.
4. با بسته شدن مودال، فوکوس به عنصری که قبلاً فوکوس داشت (معمولاً دکمه بازکننده) برمی‌گردد.
5. اسکرول پس‌زمینه تا زمان باز بودن مودال قفل می‌شود.

## نکات مهم

1. `submitButtonLabel` و `onSubmit` باید با هم ست شوند یا هر دو حذف شوند.
2. مقدار پیش‌فرض `onClickOutClose` به `cancelButtonLabel` وابسته است: اگر خالی یا undefined باشد `true` و در غیر این صورت `false`.
3. رنگ دکمه تأیید بر اساس `type` تعیین می‌شود: danger → قرمز، warning → هشدار، base → primary.
4. دکمه انصراف `setShowModal(false)` را صدا می‌زند و `onClose` را فراخوانی می‌کند.
5. چرخه قبلی که با `setTimeout` ۳۰۰ میلی‌ثانیه‌ای دوباره `setShowModal(false)` را صدا می‌زد حذف شده است؛ این کار باعث می‌شد مودال‌های کنترل‌شده رفتار غیرمنتظره داشته باشند.
6. مقدار پیش‌فرض `portal` برای سازگاری کامل با نسخه‌های قبلی `false` است؛ برای پروژه‌های جدید `portal` را فعال کنید.
