# موقع فرحة مؤمن شعبان أمين (Farha Moumen Shaban Amin)

موقع شخصي ثابت (HTML + CSS + JavaScript بس)، مستضاف مجانا على GitHub Pages:
`https://farha-moumen.github.io/portfolio/` — والنسخة الإنجليزية: `/en/`

كل حاجة تتغير من ملف واحد: `assets/js/content.js`. مش محتاج أي أدوات بناء ولا سيرفر.

---

## الأقسام

| القسم | اللينك | الملف المسؤول |
| --- | --- | --- |
| الرئيسية | `#top` | `index.html` / `en/index.html` |
| عني | `#about` | `about` في `content.js` |
| خدماتي | `#services` | `services` |
| تصميماتي | `#work` | `projects` |
| كتاباتي | `#writings` | `writings` |
| المدونة | `#blog` | `blog` |
| إنجازاتي | `#achievements` | `achievements` |
| آراء | `#testimonials` | `testimonials` (مخفي لحد ما تحطي أول رأي) |
| حساباتي | `#accounts` | `accounts` |
| تواصل | `#contact` | `formKey` + `email` + `whatsapp` |

---

## ١) الاسم والمسمى والنبذة

في أول `content.js`:

```js
name:     { ar: "فرحة مؤمن شعبان أمين", en: "Farha Moumen Shaban Amin" },
nameLatin:{ ar: "Farha Moumen Shaban Amin", en: "فرحة مؤمن شعبان أمين" },
role:     { ar: "كاتبة إعلانات ومحتوى، ومدربة", en: "Ad & Content Writer · Trainer" },
email:    "Farhamoumen311@gmail.com",
whatsapp: "201005085989",
```

- النبذة (`bio`) أول سطر منها بيظهر تحت الاسم في الرئيسية.
- قسم «عني» فيه خمس خانات: `who` / `background` / `expertise` / `philosophy` / `difference`. أي خانة تسيبيها `""` بتختفي.

---

## ٢) الصور

| الصورة | المكان | ملاحظة |
| --- | --- | --- |
| صورة الرئيسية | `assets/img/portrait.jpg` | بتتغير من `photo` |
| صورة «عني» | `assets/img/about.jpg` | بتتغير من `aboutPhoto` |
| صور المشاريع | `assets/img/projects/` | كل مشروع له `image` |
| صور الكتابات | `assets/img/writings/` | كل نص له `image` (اختياري) |
| صور الكتابات من فيسبوك | `assets/img/archive/` | الصور اللي بتظهر في كروت «كتاباتي» بس |

أي مشروع من غير صورة بيظهر بمكان محجوز واضح (مش صورة وهمية).

---

## ٣) الخدمات

كل خدمة بلوك في `services`:

```js
{
  icon: "pen",                     // pen / quote / palette / grid / book / star / users / spark
  title:  { ar: "كتابة المحتوى", en: "Content writing" },
  short:  { ar: "محتوى صفحات ومقالات", en: "Pages and articles" },
  detail: { ar: "سطرين تفاصيل", en: "two lines" },
  href:   "#writings"              // القسم اللي الخدمة بتوديه، أو لينك خارجي
}
```

---

## ٤) المشاريع (تصميماتي)

```js
{
  title:    { ar: "إعلان كشري", en: "Koshary discount ad" },
  category: { ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },  // الفلاتر بتتبني لوحدها من التصنيفات
  image:    "assets/img/projects/koshary.jpg",   // سيبيها "" لمكان محجوز
  summary:  { ar: "سطر واحد: إيه ده", en: "one line" },
  body:     { ar: "تفاصيل تظهر لما تفتحي المشروع", en: "details in the modal" },
  link:     "https://www.behance.net/..."
}
```

---

## ٥) كتاباتي

```js
{
  title: { ar: "...", en: "..." },
  kind:  { ar: "إعلان عرض", en: "Offer ad" },     // الفلاتر بتتبني من الأنواع
  brand: { ar: "Family burger", en: "Family burger" },
  image: "assets/img/writings/burger.jpg",        // اختياري
  fit:   "contain",                               // لو التصميم طويل وعايزاه يظهر كامل
  text:  { ar: "النص بالحرف", en: "verbatim" },
  url:   "https://..."
}
```

**مهم:** النصوص بتتكتب زي ما هي بالحرف، من غير تحسين ولا تعديل.

---

## ٦) المدونة والإنجازات

- `blog`: العنوان والتاريخ والمقتطف واللينك. القسم بيختفي لو القائمة فاضية.
- `achievements`: `org` / `title` / `kind` / `year` / `note`. الفلاتر بتتبني من `kind`.
- `testimonials`: `name` / `role` / `text`. القسم مخفي لحد أول رأي حقيقي.

---

## ٧) حساباتي

كل كارت:

```js
{
  id: "tiktok",                 // tiktok / facebook / instagram / youtube / behance / blog / globe
  platform: { ar: "تيك توك", en: "TikTok" },
  name:     { ar: "فرحة مؤمن شعبان أمين", en: "Farha Moumen Shaban Amin" },
  handle:   "farha.amin311",
  line:     { ar: "سطر واحد عن الحساب", en: "one line" },
  url:      "https://www.tiktok.com/@farha.amin311"
}
```

---

## ٨) فورم التواصل

- الرسايل بتروح على إيميلك عن طريق Web3Forms (مفتاح `formKey`).
- مفيش رسالة نجاح غير لما الإرسال ينجح فعلا، وفيه رسالة خطأ ولينك بريد بديل.
- تحبي تغيري الإيميل اللي بيستقبل؟ اعملي مفتاح جديد من web3forms.com وحطيه في `formKey`.

---

## ٩) الوضع اللايف

- الفرع `main` هو اللي بيتنشر.
- أي تعديل: عدلي `content.js`، اعملي commit، واعملي push — الصفحة بتتحدث في دقيقة تقريبا.
- الملفات بتتكاش عند جيتهاب ١٠ دقايق، فلو شفتي نسخة قديمة اعملي تحديث للصفحة بعد شوية.

---

## ١٠) حاجات تقنية

- مفيش أدوات بناء ولا سيرفر: HTML وCSS وJS بس.
- الخطوط: Alexandria و Tajawal للعربي، Inter للإنجليزي (Google Fonts).
- الألوان: كريمي `#F7F3ED`، شوكولاتة `#35251F`، بيج `#E8DED2`، ذهبي `#B49A75`، أبيض `#FFFFFF`.
- الصور: JPG أو WebP، وأفضل حاجة أقل من 1600 بكسل في العرض.
