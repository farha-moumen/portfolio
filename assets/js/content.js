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
  whatsapp:    "",   /* ← حطي الرقم هنا بالصيغة الدولية من غير + ومن غير مسافات، مثال: 201225158657 — لو فاضي الزر مش هيظهر */

  /* ---------- ٢. صورتك الشخصية ---------- */
  /* ارفعي الصورة في فولدر assets/img باسم portrait.jpg وبعدين اكتبي المسار هنا */
  photo:       "assets/img/portrait.jpg",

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
      title:   { ar: "اسم المشروع هنا", en: "Your project name here" },
      category:{ ar: "هوية بصرية",     en: "Brand identity" },
      year:    "",
      image:   "",
      summary: { ar: "سطر أو سطرين بيوصفوا المشروع بإيجاز.", en: "One or two lines describing the project." },
      body:    { ar: "التفاصيل الكاملة بتظهر هنا لما الزائر يضغط على المشروع: الفكرة، الخطوات، والنتيجة.", en: "Full details appear here when a visitor opens the project: the idea, the steps, and the result." },
      link:    ""
    },
    {
      title:   { ar: "اسم المشروع هنا", en: "Your project name here" },
      category:{ ar: "محتوى",           en: "Content" },
      year:    "",
      image:   "",
      summary: { ar: "سطر أو سطرين بيوصفوا المشروع بإيجاز.", en: "One or two lines describing the project." },
      body:    { ar: "التفاصيل الكاملة بتظهر هنا لما الزائر يضغط على المشروع.", en: "Full details appear here when a visitor opens the project." },
      link:    ""
    },
    {
      title:   { ar: "اسم المشروع هنا", en: "Your project name here" },
      category:{ ar: "سوشيال ميديا",     en: "Social media" },
      year:    "",
      image:   "",
      summary: { ar: "سطر أو سطرين بيوصفوا المشروع بإيجاز.", en: "One or two lines describing the project." },
      body:    { ar: "التفاصيل الكاملة بتظهر هنا لما الزائر يضغط على المشروع.", en: "Full details appear here when a visitor clicks the project." },
      link:    ""
    },
    {
      title:   { ar: "اسم المشروع هنا", en: "Your project name here" },
      category:{ ar: "تدريب",           en: "Training" },
      year:    "",
      image:   "",
      summary: { ar: "سطر أو سطرين بيوصفوا المشروع بإيجاز.", en: "One or two lines describing the project." },
      body:    { ar: "التفاصيل الكاملة بتظهر هنا لما الزائر يضغط على المشروع.", en: "Full details appear here when a visitor opens the project." },
      link:    ""
    }
  ],

  /* ---------- ٦. الفورم ---------- */
  /* مفتاح Web3Forms — الرسايل بتوصل على إيميلك من غير أي سيرفر */
  formKey: "WEB3FORMS_KEY_HERE",

  /* ---------- ٧. نصوص ثابتة (مش محتاجة تغيير) ---------- */
  ui: {
    ar: { editHint: "وضع التعديل: الأجزاء المعلّمة هي اللي تقدري تغيّريها من ملف content.js" },
    en: { editHint: "Edit mode: highlighted parts can be changed from content.js" }
  }
};
