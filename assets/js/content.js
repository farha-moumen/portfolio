/* ============================================================
   محتوى الموقع — كل حاجة بتتغير من هنا
   عدّلي القيم اللي بين علامات التنصيص بس، من غير ما تلمسي أي كود.
   لو سيبتي خانة فاضية "" هتختفي من الموقع تلقائيًا.
   ============================================================ */

const CONTENT = {

  /* ---------- ١. بياناتك الأساسية ---------- */
  name:        { ar: "فرحة مؤمن",              en: "Farha Moumen" },
  nameLatin:   { ar: "Farha Moumen",           en: "فرحة مؤمن" },
  role:        { ar: "كاتبة محتوى ومدربة إبداعية", en: "Content Writer & Creative Trainer" },
  email:       "Farhamoumen311@gmail.com",
  whatsapp:    "201005085989",   /* ← حطي الرقم هنا بالصيغة الدولية من غير + ومن غير مسافات، مثال: 201225158657 — لو فاضي الزر مش هيظهر */

  /* ---------- ٢. الصور (٣ خانات) ---------- */
  /* (أ) صورة الهيرو: ارفعي الصورة في assets/img باسم portrait.jpg واكتبي مسارها هنا */
  photo:       "assets/img/portrait.jpg",
  /* (ب) صورة قسم «عني»: اختيارية. ارفعيها في assets/img باسم about.jpg واكتبي "assets/img/about.jpg" */
  aboutPhoto:  "assets/img/about.jpg",
  /* (ج) صور المشاريع: تحت في projects، كل مشروع له خانة image */

  /* ---------- ٣. اللينكات ---------- */
  socials: [
    { id: "instagram", label: { ar: "إنستجرام", en: "Instagram" }, url: "https://www.instagram.com/farha_3112002" },
    { id: "facebook",  label: { ar: "فيسبوك (الصفحة)", en: "Facebook (page)" }, url: "https://www.facebook.com/share/1Ft8sw4kG7/?mibextid=wwXIfr" },
    { id: "tiktok",    label: { ar: "تيك توك (شخصي)", en: "TikTok (personal)" }, url: "https://www.tiktok.com/@farha_shaban1" },
    { id: "youtube",   label: { ar: "يوتيوب (عالم لونا الملون)", en: "YouTube (Luna's Colorful World)" }, url: "https://www.youtube.com/channel/UCZyawZIAi5JQldMCEZyCtvA" },
    { id: "facebook",  label: { ar: "فيسبوك (شخصي)", en: "Facebook (personal)" }, url: "https://www.facebook.com/share/14xg9KTfXWa/?mibextid=wwXIfr" },
    { id: "facebook",  label: { ar: "فيسبوك (جرافيك)", en: "Facebook (graphics)" }, url: "https://www.facebook.com/share/1H2GRShzEJ/?mibextid=wwXIfr" },
    { id: "tiktok",    label: { ar: "تيك توك (محتوى)", en: "TikTok (content)" }, url: "https://www.tiktok.com/@farha.amin311" },
    { id: "behance",   label: { ar: "بيهانس", en: "Behance" }, url: "https://www.behance.net/farha_moumen_shaban" }
  ],

  /* ---------- ٤. نبذة عنك ---------- */
  bio: {
    ar: [
      "أنا فرحة مؤمن، كاتبة محتوى ومدربة. بدأت من فكرة بسيطة: الكلام الواضح بيغيّر كتير. من ساعتها وأنا بكتب وأصمم وأدرّب، وبحاول أخلي كل حاجة أوصلها سهلة ومفهومة ومريحة للعين.",
      "بشتغل على محتوى العلامات التجارية والحسابات الشخصية، وبقدّم برامج تدريبية في كتابة المحتوى والتصميم. وبصنع كمان محتوى أطفال بالعامية المصرية على قناة «عالم لونا الملون»."
    ],
    en: [
      "I am Farha Moumen, a content writer and trainer. I started from a simple idea: clear words change a lot. Since then I have been writing, designing and teaching, always trying to make things easy to understand and easy on the eye.",
      "I work on content for brands and personal accounts, and I run training programs in content writing and design. I also create children's content in Egyptian Arabic for the channel Luna's Colorful World."
    ]
  },

  /* ---------- ٥. الأعمال ---------- */
  /* عشان تضيفي مشروع: انسخي بلوك { ... } كامل وحطيه في الأول، واملي البيانات.
     الصورة تتحط في assets/img/projects/ وبعدين تكتبي مسارها في image. */
  projects: [
    {
      title:   { ar: "تصميم سوشيال ميديا", en: "Social media design" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-1.jpg",
      summary: { ar: "إعلان مشروب ليمون بالنعناع: ألوان صيفية، إضاءة منعشة، وتفاصيل بتخلي الصورة تتشرب.", en: "A lemon and mint drink ad: summer colour, fresh light and details that make the image thirst-quenching." },
      body:    { ar: "إعلان لمنتج مشروب، اتبني على صورة منتج قوية مع خلفية سماوية ولمسة صيفية. الشغل ركز على الإضاءة والتفاصيل الصغيرة اللي بتفرق في إعلان بيتشاف على الموبايل.", en: "An ad for a drink product, built on a strong product shot with a sky background and a summer feel. The work focused on light and the small details that matter in an ad seen on a phone." },
      link:    "https://www.behance.net/gallery/234923909/Social-media-design"
    },
    {
      title:   { ar: "إعلان قهوة", en: "Coffee ad" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-2.jpg",
      summary: { ar: "إعلان قهوة بدفء الكرافت: خلفية خشبية، رسم يدوي، وحبوب بن في المقدمة.", en: "A coffee ad with a craft warmth: wooden texture, hand-drawn lines and beans in the foreground." },
      body:    { ar: "إعلان لحساب قهوة، الفكرة كانت إن الصورة تحس فيها بريحة البن. استخدمت خلفية كرافت ورسومات خطية خفيفة، وخليت المنتج هو بطل الصورة.", en: "An ad for a coffee account. The idea was to make the image smell of coffee: kraft background, light line drawings, and the product as the hero." },
      link:    "https://www.behance.net/gallery/234924069/Coffee-ad"
    },
    {
      title:   { ar: "تصميم سوشيال", en: "Social design" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-3.jpg",
      summary: { ar: "إعلان كيك بلمسة كلاسيكية: أحمر وأبيض، وتفاصيل حلوة من غير زحمة.", en: "A cake ad with a classic touch: red and white, and sweet detail without the clutter." },
      body:    { ar: "إعلان لمنتج حلويات. التوازن هنا كان الأساس: خلفية قوية بلون واحد، وقطعة الكيك في النص، ونص قليل بيقول كل حاجة.", en: "An ad for a dessert product. Balance was the point: one strong background colour, the cake in the middle, and very little text saying everything." },
      link:    "https://www.behance.net/gallery/234924015/Social-design"
    },
    {
      title:   { ar: "لوجو وتصميم كلية التجارة", en: "Logo and design for the Faculty of Commerce" },
      category:{ ar: "هوية بصرية",         en: "Brand identity" },
      year:    "2023",
      image:   "assets/img/projects/project-4.jpg",
      summary: { ar: "شعار لكلية التجارة: دايرة بخط عربي وإنجليزي، ورموز بتقول تخصص الكلية.", en: "A logo for the Faculty of Commerce: a circle carrying Arabic and English type, with symbols for the field." },
      body:    { ar: "شغل هوية لكلية التجارة، من الفكرة للتنفيذ. الشعار دائري لأنه بيتناسب مع الاستخدامات الرسمية، وجواه عناصر بسيطة بتحكي تخصص الكلية بالعربي والإنجليزي.", en: "Identity work for the Faculty of Commerce, from idea to execution. The mark is circular for official uses, with simple elements telling the faculty's field in Arabic and English." },
      link:    "https://www.behance.net/gallery/234924565/Logo-and-design-for-the-Faculty-of-Commerce"
    },
    {
      title:   { ar: "غلاف نوت", en: "Notebook cover" },
      category:{ ar: "تصميم طباعي",        en: "Print design" },
      year:    "2024",
      image:   "assets/img/projects/project-5.jpg",
      summary: { ar: "غلاف دفتر ٢٠٢٥، بموك أب ورقي هادي وبيبان كأنه في الإيد.", en: "A 2025 planner cover, shown in a calm paper mockup that feels held in the hand." },
      body:    { ar: "تصميم غلاف دفتر سنوي، من اختيار الشكل والخطوط لحد الموك أب اللي بيوضح الشكل النهائي للعميل.", en: "A yearly notebook cover design, from the shape and type choices to the mockup that shows the client the final result." },
      link:    "https://www.behance.net/gallery/234924129/_"
    },
    {
      title:   { ar: "تصميم كارت", en: "Card design" },
      category:{ ar: "تصميم طباعي",        en: "Print design" },
      year:    "2024",
      image:   "assets/img/projects/project-6.jpg",
      summary: { ar: "كارت شخصي بموك أب على مكتب خشبي، بتفاصيل بسيطة ومقروءة.", en: "A personal card in a wooden desk mockup, with simple detail that stays readable." },
      body:    { ar: "تصميم كارت شخصي، الهدف كان إنه يبان احترافي من أول نظرة، ويبقى مقروء على مقاس صغير.", en: "A personal card design. The goal was to look professional at first glance and stay readable at a small size." },
      link:    "https://www.behance.net/gallery/234923641/Card-design"
    }
  ],

  /* ---------- ٦. كتاباتي ---------- */
  /* كل كتابة (مقال أو قصة) = بلوك واحد. النص لازم يكون منشورها هي بالحرف.
     title: عنوان قصير من عندك (مش عنوان البوست)
     excerpt: أول سطرين من النص زي ما هو
     text: النص الكامل زي ما هو
     date: التاريخ زي ما هو على فيسبوك، مثال "٣ نوفمبر ٢٠٢٦"
     url: لينك البوست نفسه على فيسبوك */
  writings: [
    /* {
      title:   { ar: "عنوان قصير", en: "Short title" },
      excerpt: { ar: "أول سطرين من النص", en: "" },
      text:    { ar: "النص الكامل", en: "" },
      date:    "٣ نوفمبر ٢٠٢٦",
      url:     "https://www.facebook.com/..."
    } */
  ],

  /* ---------- ٧. الفورم ---------- */
  /* مفتاح Web3Forms — الرسايل بتوصل على إيميلك من غير أي سيرفر */
  formKey: "WEB3FORMS_KEY_HERE",

  /* ---------- ٨. نصوص ثابتة (مش محتاجة تغيير) ---------- */
  ui: {
    ar: { editHint: "وضع التعديل: الأجزاء المعلّمة هي اللي تقدري تغيّريها من ملف content.js" },
    en: { editHint: "Edit mode: highlighted parts can be changed from content.js" }
  }
};
