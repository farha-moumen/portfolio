/* ============================================================
   محتوى الموقع — كل حاجة بتتغير من هنا
   عدّلي القيم اللي بين علامات التنصيص بس، من غير ما تلمسي أي كود.
   لو سيبتي خانة فاضية "" هتختفي من الموقع تلقائيًا.
   ============================================================ */

const CONTENT = {

  /* ---------- ١. بياناتك الأساسية ---------- */
  name:        { ar: "فرحة مؤمن",              en: "Farha Amin" },
  nameLatin:   { ar: "Farha Amin",             en: "فرحة مؤمن" },
  role:        { ar: "كاتبة إعلانات ومحتوى، ومدربة", en: "Ad & Content Writer · Trainer" },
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
    { id: "behance",   label: { ar: "بيهانس", en: "Behance" }, url: "https://www.behance.net/farha_moumen_shaban" },
    { id: "youtube",   label: { ar: "عالم فرحه | Life With Farah", en: "Life With Farah" }, url: "https://youtube.com/channel/UCGLjqN-OT4Kmag4qZaR9ekg" },
    { id: "globe",     label: { ar: "موقع عالم لونا الملون", en: "Luna's Colorful World site" }, url: "https://farha-moumen.github.io/" }
  ],

  /* ---------- ٣-ب. الحسابات: كارت لكل حساب ---------- */
  accounts: [
    {
      id: "facebook",
      platform: { ar: "فيسبوك", en: "Facebook" },
      name: { ar: "فرحة مؤمن", en: "Farha Moumen Shaban" },
      handle: "farhamoumen863",
      line: { ar: "كاتبة محتوى، مصممة جرافيك، ومدربة.", en: "Content writer, graphic designer and trainer." },
      url: "https://www.facebook.com/share/14xg9KTfXWa/?mibextid=wwXIfr"
    },
    {
      id: "facebook",
      platform: { ar: "فيسبوك — صفحة", en: "Facebook page" },
      name: { ar: "Farha Amin CW&GD", en: "Farha Amin CW&GD" },
      handle: "farhamoumenshabanamin311",
      line: { ar: "تصميم جرافيك (موبايل) وكتابة محتوى.", en: "Graphic design (mobile) and content writing." },
      url: "https://www.facebook.com/share/1Ft8sw4kG7/?mibextid=wwXIfr"
    },
    {
      id: "facebook",
      platform: { ar: "فيسبوك — صفحة", en: "Facebook page" },
      name: { ar: "Creative Works", en: "Creative Works" },
      handle: "",
      line: { ar: "تصميمات جرافيك، جودة وسعر مناسب.", en: "Graphic design work, quality at a fair price." },
      url: "https://www.facebook.com/share/1H2GRShzEJ/?mibextid=wwXIfr"
    },
    {
      id: "tiktok",
      platform: { ar: "تيك توك", en: "TikTok" },
      name: { ar: "فرحة أمين", en: "Farha Amin" },
      handle: "farha.amin311",
      line: { ar: "مساحة للوعي وتطوير الذات: نصايح، معلومات، علاقات، وحلول للمشاكل.", en: "A space for self-awareness and growth: advice, information, relationships, and answers to problems." },
      url: "https://www.tiktok.com/@farha.amin311"
    },
    {
      id: "tiktok",
      platform: { ar: "تيك توك", en: "TikTok" },
      name: { ar: "farha_shaban1", en: "farha_shaban1" },
      handle: "",
      line: { ar: "", en: "" },
      url: "https://www.tiktok.com/@farha_shaban1"
    },
    {
      id: "youtube",
      platform: { ar: "يوتيوب", en: "YouTube" },
      name: { ar: "عالم لونا الملون", en: "Luna's Colorful World" },
      handle: "",
      line: { ar: "حواديت قبل النوم مع لونا وأصحابها، بالعامية المصرية، للأطفال من سنتين لست سنين.", en: "Bedtime stories with Luna and her friends in Egyptian Arabic, for children from two to six." },
      url: "https://www.youtube.com/channel/UCZyawZIAi5JQldMCEZyCtvA"
    },
    {
      id: "instagram",
      platform: { ar: "إنستجرام", en: "Instagram" },
      name: { ar: "فرحة أمين", en: "Farha Amin" },
      handle: "farha_3112002",
      line: { ar: "", en: "" },
      url: "https://www.instagram.com/farha_3112002"
    },
    {
      id: "behance",
      platform: { ar: "بيهانس", en: "Behance" },
      name: { ar: "Farha Moumen", en: "Farha Moumen" },
      handle: "farha_moumen_shaban",
      line: { ar: "شغل جرافيك ديزاين، ١٢ مشروع.", en: "Graphic design work, 12 projects." },
      url: "https://www.behance.net/farha_moumen_shaban"
    },
    {
      id: "youtube",
      platform: { ar: "يوتيوب", en: "YouTube" },
      name: { ar: "عالم فرحه | Life With Farah", en: "Life With Farah" },
      handle: "UCGLjqN-OT4Kmag4qZaR9ekg",
      line: { ar: "قناة شخصية — يومياتي ورحلتي في تطوير نفسي.", en: "A personal channel: my days and my journey of self-development." },
      url: "https://youtube.com/channel/UCGLjqN-OT4Kmag4qZaR9ekg"
    },
    {
      id: "globe",
      platform: { ar: "موقع", en: "Website" },
      name: { ar: "موقع عالم لونا الملون", en: "Luna's Colorful World site" },
      handle: "farha-moumen.github.io",
      line: { ar: "موقع قناة عالم لونا الملون.", en: "The website for the Luna's Colorful World channel." },
      url: "https://farha-moumen.github.io/"
    },
    {
      id: "blog",
      platform: { ar: "المدونة", en: "Blog" },
      name: { ar: "فرحة مؤمن", en: "Farha Moumen Shaban" },
      handle: "farhamoumenshaban311.blogspot.com",
      line: { ar: "مقالات عن كتابة المحتوى.", en: "Articles about content writing." },
      url: "https://farhamoumenshaban311.blogspot.com/"
    }
  ],

  /* ---------- ٤. نبذة عنك ---------- */
  bio: {
    ar: [
      "أنا فرحة. بكتب إعلانات ومحتوى، وبصمّم، وبدرّب. بدأت بفكرة بسيطة: الكلام لو واضح، الناس تفهمك وتثق فيك. ومن ساعتها ماشية على ده.",
      "بشتغل مع براندات وحسابات شخصية، وبعمل برامج تدريب في الكتابة والتصميم. وبعمل كمان محتوى أطفال بالعامية المصرية على قناة «عالم لونا الملون».",
      "ومتطوعة في تيم ميكو، ومؤسس «تيم العباقرة»، ومن نماذج المحتوى والشخصيات في سوهاج، وبكتب محتوى قصصي قصير."
    ],
    en: [
      "I'm Farha. I write ads and content, I design, and I train. I started from a simple idea: when the words are clear, people get you and trust you. I've stuck to that since.",
      "I work with brands and personal accounts, and I run training programmes in writing and design. I also make children's content in Egyptian Arabic for the channel Luna's Colorful World.",
      "I volunteer with Team Meco, I founded Team El-Abakra, I'm one of Sohag's content and character models, and I write short story-style content."
    ]
  },

  /* ---------- ٤-ب. «عني»: خمس خانات ---------- */
  /* كل خانة نص قصير. أي خانة فاضية بتختفي من الصفحة. */
  about: {
    who: {
      ar: "أنا فرحة. بكتب إعلانات ومحتوى، وبصمّم، وبدرّب. بدأت بفكرة بسيطة: الكلام لو واضح، الناس تفهمك وتثق فيك. ومن ساعتها ماشية على ده.",
      en: "I'm Farha. I write ads and content, I design, and I train. I started from a simple idea: when the words are clear, people get you and trust you. I've stuck to that since."
    },
    background: {
      ar: "بشتغل مع براندات وحسابات شخصية، وبعمل برامج تدريب في الكتابة والتصميم. متطوعة في تيم ميكو، ومؤسس «تيم العباقرة»، ومن نماذج المحتوى والشخصيات في سوهاج، وبكتب محتوى قصصي قصير.",
      en: "I work with brands and personal accounts, and I run training programmes in writing and design. I volunteer with Team Meco, I founded Team El-Abakra, I'm one of Sohag's content and character models, and I write short story-style content."
    },
    expertise: {
      ar: ["كتابة المحتوى والإعلانات", "تصميم جرافيك", "محتوى سوشيال ميديا", "محتوى أطفال بالعامية المصرية", "برامج تدريب"],
      en: ["Content and ad writing", "Graphic design", "Social media content", "Children's content in Egyptian Arabic", "Training programmes"]
    },
    philosophy: {
      ar: "«الكلام لو واضح، الناس تفهمك وتثق فيك.» و«مش كل إنجاز لازم يكون شهادة أو رقم.»",
      en: "\"When the words are clear, people get you and trust you.\" And \"not every achievement has to be a certificate or a number.\""
    },
    difference: {
      ar: "بكتب وبصمّم وبدرب: الفكرة والكلام والشكل بيطلعوا من مكان واحد، مش من تلاتة.",
      en: "I write, I design and I train: the idea, the words and the look come out of one place, not three."
    }
  },

  /* ---------- ٥. الأعمال ---------- */
  /* عشان تضيفي مشروع: انسخي بلوك { ... } كامل وحطيه في الأول، واملي البيانات.
     الصورة تتحط في assets/img/projects/ وبعدين تكتبي مسارها في image. */
  projects: [
    {
      title:   { ar: "إعلان كشري", en: "Koshary discount ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/koshary.jpg",
      summary: { ar: "إعلان خصم ٣٠٪ — تصميم وكوبي", en: "A 30% limited-time discount ad in green and gold." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924681/Social-media-advertisement"
    },
    {
      title:   { ar: "إعلان برجر", en: "Burger offer ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/burger.jpg",
      summary: { ar: "إعلان عرض برجر — تصميم وكوبي", en: "A \"NEW OFFER\" ad: up to 30% off for the first 20 orders, free delivery." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924641/Social-media-advertisement"
    },
    {
      title:   { ar: "إعلان آيس كوفي", en: "Iced coffee ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/iced-coffee.jpg",
      summary: { ar: "بوستر آيس كوفي — تصميم", en: "An iced coffee poster with big type over a kraft background full of coffee sketches." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924069/Coffee-ad"
    },
    {
      title:   { ar: "إعلان ليمون بالنعناع", en: "Lemon and mint ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/lemon-mint.jpg",
      summary: { ar: "إعلان مشروب صيفي — تصميم وكوبي", en: "A summer drink ad: sea and sun colours, 25% off." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234923909/Social-media-design"
    },
    {
      title:   { ar: "إعلان آيس كريم", en: "Ice cream ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/ice-cream.jpg",
      summary: { ar: "إعلان آيس كريم — تصميم", en: "An ice cream ad with playful colours and a big product shot." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234923851/Social-media-design"
    },
    {
      title:   { ar: "إعلان Purely Fresh", en: "Purely Fresh ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/purely-fresh.jpg",
      summary: { ar: "بوستر مشروب فواكه — تصميم", en: "A fruit drink poster on a red background with gold line work." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234923959/Social-design"
    },
    {
      title:   { ar: "إعلان كيك", en: "Cake ad" },
      category:{ ar: "إعلانات طعام ومطاعم", en: "Food & restaurant ads" },
      image:   "assets/img/projects/cake.jpg",
      summary: { ar: "بوستر كيك — تصميم", en: "A cake poster on red with oversized type." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924015/Social-design"
    },
    {
      title:   { ar: "لوجو كلية التجارة", en: "Faculty of Commerce logo" },
      category:{ ar: "هوية ولوجو", en: "Identity & logo" },
      image:   "assets/img/projects/faculty-logo.jpg",
      summary: { ar: "لوجو كلية التجارة — تصميم", en: "The faculty logo: a black and gold circle with book and pen marks." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924565/Logo-and-design-for-the-Faculty-of-Commerce"
    },
    {
      title:   { ar: "لوجو بخط عربي", en: "Arabic script logo" },
      category:{ ar: "هوية ولوجو", en: "Identity & logo" },
      image:   "assets/img/projects/logo.jpg",
      summary: { ar: "لوجو بخط عربي — تصميم", en: "A freehand Arabic script logo, black on white." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924613/Logo"
    },
    {
      title:   { ar: "كوفر كتاب", en: "Book cover" },
      category:{ ar: "كوفرات ومطبوعات", en: "Covers & print" },
      image:   "assets/img/projects/book-cover.jpg",
      summary: { ar: "كوفر كتاب — تصميم", en: "A book cover with a simple layout, one image and Arabic type." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234923785/book-cover"
    },
    {
      title:   { ar: "غلاف بلانر ٢٠٢٥", en: "Planner 2025 cover" },
      category:{ ar: "كوفرات ومطبوعات", en: "Covers & print" },
      image:   "assets/img/projects/planner.jpg",
      summary: { ar: "غلاف بلانر ٢٠٢٥ — تصميم", en: "A 2025 planner cover with her photo on the front." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234924129/_"
    },
    {
      title:   { ar: "تصميم كارت", en: "Card design" },
      category:{ ar: "كوفرات ومطبوعات", en: "Covers & print" },
      image:   "assets/img/projects/card.jpg",
      summary: { ar: "كارت بيزنس — تصميم", en: "A business card in a dark design with a photo and type." },
      body:    { ar: "", en: "" },
      link:    "https://www.behance.net/gallery/234923641/Card-design"
    },
    {
      title:   { ar: "عالم لونا الملون", en: "Luna's Colorful World" },
      category:{ ar: "محتوى أطفال", en: "Children's content" },
      image:   "",
      summary: { ar: "قناة حواديت أطفال بالعامية المصرية", en: "A children's storytelling channel in Egyptian Arabic" },
      body:    { ar: "حواديت قبل النوم مع لونا وأصحابها، للأطفال من سنتين لست سنين.", en: "Bedtime stories with Luna and her friends, for children aged two to six." },
      link:    "https://www.youtube.com/channel/UCZyawZIAi5JQldMCEZyCtvA"
    },
    {
      title:   { ar: "بلانر رمضان ٢٠٢٥", en: "Ramadan 2025 planner" },
      category:{ ar: "كوفرات ومطبوعات", en: "Covers & print" },
      image:   "assets/img/archive/post25_1.jpg",
      summary: { ar: "بلانر رمضان لمتابعة الصلوات والختمات والمهام", en: "A Ramadan planner for prayers, readings and daily tasks" },
      body:    { ar: "بلانر رمضان ٢٠٢٥ — متابعة الصلوات وقراءة القرآن يوميًا، عدد الختمات، والمهام اليومية.", en: "A Ramadan 2025 planner: daily prayers and Qur'an reading, how many full readings you want to finish, and daily tasks." },
      link:    ""
    },
    {
      title:   { ar: "بلانر ٢٠٢٥ للبنات", en: "2025 planner for girls" },
      category:{ ar: "كوفرات ومطبوعات", en: "Covers & print" },
      image:   "assets/img/archive/post55_1.jpg",
      summary: { ar: "بلانر لتنظيم الوقت ومتابعة الإنجازات", en: "A planner for time, goals and achievements" },
      body:    { ar: "بلانر ٢٠٢٥: تنظيم الوقت، متابعة الإنجازات، وطاقة إيجابية كل يوم.", en: "A 2025 planner: time management, tracking achievements, and a positive note for every day." },
      link:    ""
    },
    {
      title:   { ar: "محاضرة كتابة المحتوى", en: "Content writing lecture" },
      category:{ ar: "محتوى تعليمي", en: "Educational" },
      image:   "",
      summary: { ar: "محاضرة في أكاديمية تفكيري ٢٠٢٢", en: "A lecture at Tafteery Academy, 2022" },
      body:    { ar: "محاضرة عن كتابة المحتوى ومحاورها: العنوان، المقدمة، الجسم، الخاتمة، والطلب.", en: "A lecture on content writing and its five pillars: headline, intro, body, closing and the call to action." },
      link:    ""
    }
  ],

  /* ---------- ٥-ب. الخدمات (٨ تصنيفات) ---------- */
  /* icon: اسم الأيقونة | title: اسم الخدمة | short: سطر قصير | detail: تفاصيل
     href: القسم اللي الخدمة بتوديه (#work / #writings / #achievements / #contact / #accounts) */
  services: [
    {
      icon: "pen",
      title:  { ar: "كتابة المحتوى", en: "Content writing" },
      short:  { ar: "محتوى صفحات ومقالات", en: "Pages and articles" },
      detail: { ar: "بكتب محتوى الصفحات والمقالات: عنوان، مقدمة، جسم، خاتمة، وطلب واضح.", en: "Page and article copy: headline, intro, body, closing and a clear call to action." },
      href: "#writings"
    },
    {
      icon: "quote",
      title:  { ar: "كتابة الإعلانات", en: "Copywriting" },
      short:  { ar: "كوبي إعلانات وكابشنات", en: "Ad copy and captions" },
      detail: { ar: "كوبي إعلانات عروض وخصومات، وكابشنات سوشيال ميديا، وتاجلاينات.", en: "Copy for offers and discounts, social captions, and ad taglines." },
      href: "#writings"
    },
    {
      icon: "palette",
      title:  { ar: "تصميم جرافيك", en: "Graphic design" },
      short:  { ar: "إعلانات وهويات وكوفرات", en: "Ads, identity, covers" },
      detail: { ar: "إعلانات سوشيال ميديا، لوجو وهوية، كوفرات كتب وبلانرات ومطبوعات.", en: "Social media ads, logos and identity, book and planner covers, print." },
      href: "#work"
    },
    {
      icon: "grid",
      title:  { ar: "محتوى سوشيال ميديا", en: "Social media content" },
      short:  { ar: "بوست كامل: فكرة وكلام وتصميم", en: "A full post: idea, words, design" },
      detail: { ar: "البوست كامل مع بعض: الفكرة، الكلام، والتصميم.", en: "The whole post together: the idea, the words and the design." },
      href: "#work"
    },
    {
      icon: "book",
      title:  { ar: "محتوى تعليمي", en: "Educational content" },
      short:  { ar: "محاضرات ومحتوى تدريبي", en: "Lectures and training material" },
      detail: { ar: "محاضرة كتابة المحتوى في أكاديمية تفكيري ٢٠٢٢، ومحتوى تدريبي.", en: "The content writing lecture at Tafteery Academy 2022, and training material." },
      href: "#achievements"
    },
    {
      icon: "star",
      title:  { ar: "محتوى أطفال", en: "Children's content" },
      short:  { ar: "قصص بالعامية المصرية", en: "Stories in Egyptian Arabic" },
      detail: { ar: "حواديت قبل النوم على قناة «عالم لونا الملون»، للأطفال من سنتين لست سنين.", en: "Bedtime stories on Luna's Colorful World, for children aged two to six." },
      href: "https://www.youtube.com/channel/UCZyawZIAi5JQldMCEZyCtvA"
    },
    {
      icon: "users",
      title:  { ar: "برامج تدريب", en: "Training programmes" },
      short:  { ar: "تدريب في الكتابة والتصميم", en: "Training in writing and design" },
      detail: { ar: "برامج تدريب في الكتابة والتصميم.", en: "Training programmes in writing and design." },
      href: "#achievements"
    },
    {
      icon: "spark",
      title:  { ar: "استشارات إبداعية", en: "Creative consulting" },
      short:  { ar: "توجيه ومراجعة للمحتوى", en: "Direction and review" },
      detail: { ar: "توجيه ومراجعة للمحتوى والتصميم.", en: "Direction and review for content and design." },
      href: "#contact"
    }
  ],

  /* ---------- ٦. كتاباتي (كوبي الإعلانات) ---------- */
  /* كل نموذج = بلوك واحد. النص لازم يكون زي ما هو بالحرف، من غير تعديل.
     title: عنوان قصير من عندك
     brand: اسم البراند اللي الإعلان ليه (سيبه "" لو مش معروف)
     kind: نوع الكتابة، مثال: إعلان عرض / كابشن ترويجي / تاجلاين إعلان
     text: النص الأصلي كامل زي ما هو
     url: لينك المشروع أو البوست */
  writings: [
    {
      title:   { ar: "كابشن هدايا", en: "Gift caption" },
      brand:   { ar: "تحف يدوية مصنوعة", en: "تحف يدوية مصنوعة" },
      kind:    { ar: "كابشن ترويجي", en: "Promo caption" },
      excerpt: { ar: "بعشق تفاصيلك، وضحكتك، ونظرة عيونك...\nالهدايا اللي فيها حب، بتوصل من غير كلام", en: "بعشق تفاصيلك، وضحكتك، ونظرة عيونك...\nالهدايا اللي فيها حب، بتوصل من غير كلام" },
      text:    { ar: "بعشق تفاصيلك، وضحكتك، ونظرة عيونك...\nالهدايا اللي فيها حب، بتوصل من غير كلام\n\"I love every little thing about you...\"\nReal love needs no words  just a handmade gift\nNow available, at a perfect price\n#شغل_المراسيل #هدايا_حب #سعر_لقطة #HandmadeWithLove #GiftOfLove #AffordableRomance #farha_moumen_shaban #تحف_يدوية_مصنوعة", en: "بعشق تفاصيلك، وضحكتك، ونظرة عيونك...\nالهدايا اللي فيها حب، بتوصل من غير كلام\n\"I love every little thing about you...\"\nReal love needs no words  just a handmade gift\nNow available, at a perfect price\n#شغل_المراسيل #هدايا_حب #سعر_لقطة #HandmadeWithLove #GiftOfLove #AffordableRomance #farha_moumen_shaban #تحف_يدوية_مصنوعة" },
      url:     "https://www.facebook.com/profile.php?id=61561304904804"
    },
    {
      title:   { ar: "إعلان برجر", en: "Burger offer ad" },
      image:   "assets/img/writings/burger.jpg",
      brand:   { ar: "Family burger", en: "Family burger" },
      kind:    { ar: "إعلان عرض", en: "Offer ad" },
      excerpt: { ar: "Family burger\nNEW OFFER\nUp to 30% discount for the first 20 orders, free delivery on the occasion of New Year's Eve", en: "Family burger\nNEW OFFER\nUp to 30% discount for the first 20 orders, free delivery on the occasion of New Year's Eve" },
      text:    { ar: "Family burger\nNEW OFFER\nUp to 30% discount for the first 20 orders, free delivery on the occasion of New Year's Eve\nORDER NOW", en: "Family burger\nNEW OFFER\nUp to 30% discount for the first 20 orders, free delivery on the occasion of New Year's Eve\nORDER NOW" },
      url:     "https://www.behance.net/gallery/234924641/Social-media-advertisement"
    },
    {
      title:   { ar: "إعلان كشري", en: "Koshary discount ad" },
      image:   "assets/img/writings/koshary.jpg",
      brand:   { ar: "أصل الكشري", en: "أصل الكشري" },
      kind:    { ar: "إعلان خصم", en: "Discount ad" },
      excerpt: { ar: "أصل الكشري\nخصومات لفترة محدودة\n30% OFF", en: "أصل الكشري\nخصومات لفترة محدودة\n30% OFF" },
      text:    { ar: "أصل الكشري\nخصومات لفترة محدودة\n30% OFF", en: "أصل الكشري\nخصومات لفترة محدودة\n30% OFF" },
      url:     "https://www.behance.net/gallery/234924681/Social-media-advertisement"
    },
    {
      title:   { ar: "إعلان ليمون بالنعناع", en: "Lemon and mint ad" },
      image:   "assets/img/writings/lemon-mint.jpg",
      fit:     "contain",   /* contain = التصميم يظهر كامل من غير قص */
      brand:   { ar: "", en: "" },
      kind:    { ar: "إعلان عرض", en: "Offer ad" },
      excerpt: { ar: "LEMON WITH MINT\nRefreshing juice\n25% OFF", en: "LEMON WITH MINT\nRefreshing juice\n25% OFF" },
      text:    { ar: "LEMON WITH MINT\nRefreshing juice\n25% OFF", en: "LEMON WITH MINT\nRefreshing juice\n25% OFF" },
      url:     "https://www.behance.net/gallery/234923909/Social-media-design"
    },
    {
      title:   { ar: "إعلان آيس كوفي", en: "Iced coffee ad" },
      image:   "assets/img/writings/iced-coffee.jpg",
      fit:     "contain",   /* contain = التصميم يظهر كامل من غير قص */
      brand:   { ar: "", en: "" },
      kind:    { ar: "تاجلاين إعلان", en: "Ad tagline" },
      excerpt: { ar: "ICED COFFEE\nEnjoy your day with coffee", en: "ICED COFFEE\nEnjoy your day with coffee" },
      text:    { ar: "ICED COFFEE\nEnjoy your day with coffee", en: "ICED COFFEE\nEnjoy your day with coffee" },
      url:     "https://www.behance.net/gallery/234924069/Coffee-ad"
    },
    {
      title:   { ar: "إعلان مهم لكل محبي كتابة المحتوى", en: "إعلان مهم لكل محبي كتابة المحتوى" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٧ يناير ٢٠٢٥", en: "7 Jan 2025" },
      image:   "assets/img/archive/post53_1.jpg",
      excerpt: { ar: "إعلان مهم لكل محبي كتابة المحتوى", en: "إعلان مهم لكل محبي كتابة المحتوى" },
      text:    { ar: "إعلان مهم لكل محبي كتابة المحتوى\n.\n.\n.\n.\nالاسم واللوجو ده مش هتشوفهم كتير الفترة الجاية\nلو كنت من المهتمين بالمجال، استعد لمفاجآت مميزة... قريب هنكشف كل التفاصيل\n#farha_moumen_shaban\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney", en: "إعلان مهم لكل محبي كتابة المحتوى\n.\n.\n.\n.\nالاسم واللوجو ده مش هتشوفهم كتير الفترة الجاية\nلو كنت من المهتمين بالمجال، استعد لمفاجآت مميزة... قريب هنكشف كل التفاصيل\n#farha_moumen_shaban\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney" },
      url:     ""
    },
    {
      title:   { ar: "فرصة لا تعوض", en: "فرصة لا تعوض" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٧ يناير ٢٠٢٥", en: "7 Jan 2025" },
      image:   "assets/img/archive/post52_1.jpg",
      excerpt: { ar: "فرصة لا تعوض", en: "فرصة لا تعوض" },
      text:    { ar: "فرصة لا تعوض\n.\n.\n.\nلو أنت مهتم بكتابة المحتوى؟\nسواء كنت مبتدئ أو مش عارف تبدأ منين، عندك فرصة تبدأ رحلتك معايا من الصفر\nالفرصة دي ليك لو حابب تبني مستقبلك في كتابة المحتوى، وهنبدأ مع بعض من الأساسيات\nكل ده هتعرفه من خلال سلسلة كاملة عن مجال كتابة المحتوى هتكون جاهزة ليك علشان تتعلم وتطور مهاراتك\nكل المطلوب منك: ابعت مسج على واتساب [...]\nاكتب اسمك الثلاثي بالعربي وكلمة \"مهتم\"، وهنبدا مع بعض\nالفرصة دي مش هتتكرر كتير، فاستغلها دلوقتي قبل ما تروح\n#farha_moumen_shaban\n#contentwriting", en: "فرصة لا تعوض\n.\n.\n.\nلو أنت مهتم بكتابة المحتوى؟\nسواء كنت مبتدئ أو مش عارف تبدأ منين، عندك فرصة تبدأ رحلتك معايا من الصفر\nالفرصة دي ليك لو حابب تبني مستقبلك في كتابة المحتوى، وهنبدأ مع بعض من الأساسيات\nكل ده هتعرفه من خلال سلسلة كاملة عن مجال كتابة المحتوى هتكون جاهزة ليك علشان تتعلم وتطور مهاراتك\nكل المطلوب منك: ابعت مسج على واتساب [...]\nاكتب اسمك الثلاثي بالعربي وكلمة \"مهتم\"، وهنبدا مع بعض\nالفرصة دي مش هتتكرر كتير، فاستغلها دلوقتي قبل ما تروح\n#farha_moumen_shaban\n#contentwriting" },
      url:     ""
    },
    {
      title:   { ar: "عايز تكون جزء من رحله كتابة المحتوي؟", en: "عايز تكون جزء من رحله كتابة المحتوي؟" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "١٥ يناير ٢٠٢٥", en: "15 Jan 2025" },
      image:   "",
      excerpt: { ar: "عايز تكون جزء من رحله كتابة المحتوي؟", en: "عايز تكون جزء من رحله كتابة المحتوي؟" },
      text:    { ar: "عايز تكون جزء من رحله كتابة المحتوي؟\n.\n.\n.\nفي الفيديو ده شرحت كل التفاصيل\n:\nمين اللي ينفع ينضم؟\nومين ممكن الجروب مش يكون مناسب ليه؟\nلو عندك أي سؤال أو محتاج/ة توضيح، تواصل معايا مباشرة على الواتساب:\n[...]\nانضم وابدأ رحلتك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "عايز تكون جزء من رحله كتابة المحتوي؟\n.\n.\n.\nفي الفيديو ده شرحت كل التفاصيل\n:\nمين اللي ينفع ينضم؟\nومين ممكن الجروب مش يكون مناسب ليه؟\nلو عندك أي سؤال أو محتاج/ة توضيح، تواصل معايا مباشرة على الواتساب:\n[...]\nانضم وابدأ رحلتك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين", en: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٢ مايو ٢٠٢٥", en: "2 May 2025" },
      image:   "assets/img/archive/post15_1.jpg",
      excerpt: { ar: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين", en: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين" },
      text:    { ar: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين\nجاهز تبدأ رحلتك في التصميم من الصفر وتبهر الكل بشغلك؟\nكامب هيغير تفكيرك... ويخليك تبدأ صح\nكامب مكثف لمدة ٧ أيام\nتفاصيل الكامب:\n٦ أيام شغل جامد + تاسكات يومية نار\nاليوم السابع = مشروع تخرج يثبت إنك مش أي حد\nبنشتغل بـ Canva و Pixellab بس\nوالمفاجأة؟\nكله من الموبايل\nآه والله... مفيش فوتوشوب ولا لابتوب، بس إبداع حقيقي\nإزاي تشارك؟ مش هقبل أي حد وخلاص\nلازم تثبتلي إنك تستحق الفرصة دي\nالشروط:\n1. اعمل كومنت \"جاهز أبدأ\"\n2. منشن 2 من صحابك\nلأن النجاح أحلى لما نشارك غيرنا معانا\nاللي حضر معايا كامب قبل كده، عارف إني مش بلعب\nكل يوم فيديو جديد، كل يوم تاسك، كل يوم خطوة أقرب تكون مصمم تقيل.\nمستني إيه؟ الفرصة قدامك… بس مش هتفضل مفتوحة كتير\nابدأ دلوقتي:\nكومنت + منشن 2 من صحابك\nوخليني أختارك تكون من الفريق اللي هيبدأ أول خطوة في طريقه كمصمم محترف\n#farha_moumen_shaban\n#graphic_design", en: "بعد غياب طويل... رجعتلكم بأقوى كامب جرافيك ديزاين\nجاهز تبدأ رحلتك في التصميم من الصفر وتبهر الكل بشغلك؟\nكامب هيغير تفكيرك... ويخليك تبدأ صح\nكامب مكثف لمدة ٧ أيام\nتفاصيل الكامب:\n٦ أيام شغل جامد + تاسكات يومية نار\nاليوم السابع = مشروع تخرج يثبت إنك مش أي حد\nبنشتغل بـ Canva و Pixellab بس\nوالمفاجأة؟\nكله من الموبايل\nآه والله... مفيش فوتوشوب ولا لابتوب، بس إبداع حقيقي\nإزاي تشارك؟ مش هقبل أي حد وخلاص\nلازم تثبتلي إنك تستحق الفرصة دي\nالشروط:\n1. اعمل كومنت \"جاهز أبدأ\"\n2. منشن 2 من صحابك\nلأن النجاح أحلى لما نشارك غيرنا معانا\nاللي حضر معايا كامب قبل كده، عارف إني مش بلعب\nكل يوم فيديو جديد، كل يوم تاسك، كل يوم خطوة أقرب تكون مصمم تقيل.\nمستني إيه؟ الفرصة قدامك… بس مش هتفضل مفتوحة كتير\nابدأ دلوقتي:\nكومنت + منشن 2 من صحابك\nوخليني أختارك تكون من الفريق اللي هيبدأ أول خطوة في طريقه كمصمم محترف\n#farha_moumen_shaban\n#graphic_design" },
      url:     ""
    },
    {
      title:   { ar: "إعلان قهوة العبد", en: "إعلان قهوة العبد" },
      kind:    { ar: "كوبي إعلان", en: "Ad copy" },
      date:    { ar: "٢٤ يناير ٢٠٢٥", en: "24 Jan 2025" },
      image:   "assets/img/archive/post35_1.jpg",
      excerpt: { ar: "حاسس إن طعم القهوة اللي بتشربها عادي ومفيش جديد؟", en: "حاسس إن طعم القهوة اللي بتشربها عادي ومفيش جديد؟" },
      text:    { ar: "حاسس إن طعم القهوة اللي بتشربها عادي ومفيش جديد؟\nجرّب قهوة العبد، واستعد لتجربة مش هتنساها\nكل رشفة مليانة نكهة غنية وطعم أصيل هيخليك تبدأ يومك بطاقة وانتعاش\n.\nالقهوة اللي بتجمع بين الجودة، الأصالة، والإبداع\n.\nما تفكرش كتير، قهوة العبد هي اختيارك الأمثل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تخلي القارئ يقرأ الإعلان لآخر كلمة؟\nكتابة إعلان يلفت الانتباه ويجذب القارئ للنهاية محتاج أسلوب بسيط ومباشر، ومع ذلك يكون ممتع ومليان شغف. لما تيجي تعمل إعلان زي لقهوة العبد، ركز على:\nابدأ بجملة بتلمس إحساس القارئ:\nحاسس إنك محتاج دفعة طاقة؟\n( أو )\"بتدور على نكهة مش زي أي قهوة شربتها قبل كده؟\n\nالجمل دي بتخلق فضول يخليه يكمل القراءة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nقدم الحل بطريقة ملفتة:\nقهوة العبد مش بس مشروب، دي تجربة متكاملة\nالجملة دي بتبرز المنتج بطريقة استثنائية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n3. ركز على مميزات القهوة:الإعلان:\nمحمصة بحرفية، طازجة يومياً، والطعم لا يقاوم.\nالمميزات دي بتدي إحساس بالثقة في المنتج.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاختتم بتحفيز يدفعهم للتجربة:\nما تضيعش وقتك مع العادي، جرب قهوة العبد النهاردة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالتاسك:\nدلوقتي، جهز إعلان لقهوة العبد\nابدأ بجملة ملفتة تخطف القارئ.\nقدم قهوة العبد كالحل المثالي.\nأبرز مميزاتها اللي تخلي الناس تجربها.\nمستنية أشوف إعلاناتكم العبقرية في الكومنتات\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "حاسس إن طعم القهوة اللي بتشربها عادي ومفيش جديد؟\nجرّب قهوة العبد، واستعد لتجربة مش هتنساها\nكل رشفة مليانة نكهة غنية وطعم أصيل هيخليك تبدأ يومك بطاقة وانتعاش\n.\nالقهوة اللي بتجمع بين الجودة، الأصالة، والإبداع\n.\nما تفكرش كتير، قهوة العبد هي اختيارك الأمثل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تخلي القارئ يقرأ الإعلان لآخر كلمة؟\nكتابة إعلان يلفت الانتباه ويجذب القارئ للنهاية محتاج أسلوب بسيط ومباشر، ومع ذلك يكون ممتع ومليان شغف. لما تيجي تعمل إعلان زي لقهوة العبد، ركز على:\nابدأ بجملة بتلمس إحساس القارئ:\nحاسس إنك محتاج دفعة طاقة؟\n( أو )\"بتدور على نكهة مش زي أي قهوة شربتها قبل كده؟\n\nالجمل دي بتخلق فضول يخليه يكمل القراءة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nقدم الحل بطريقة ملفتة:\nقهوة العبد مش بس مشروب، دي تجربة متكاملة\nالجملة دي بتبرز المنتج بطريقة استثنائية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n3. ركز على مميزات القهوة:الإعلان:\nمحمصة بحرفية، طازجة يومياً، والطعم لا يقاوم.\nالمميزات دي بتدي إحساس بالثقة في المنتج.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاختتم بتحفيز يدفعهم للتجربة:\nما تضيعش وقتك مع العادي، جرب قهوة العبد النهاردة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالتاسك:\nدلوقتي، جهز إعلان لقهوة العبد\nابدأ بجملة ملفتة تخطف القارئ.\nقدم قهوة العبد كالحل المثالي.\nأبرز مميزاتها اللي تخلي الناس تجربها.\nمستنية أشوف إعلاناتكم العبقرية في الكومنتات\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "إعلان برجر", en: "إعلان برجر" },
      kind:    { ar: "كوبي إعلان", en: "Ad copy" },
      date:    { ar: "٢٧ ديسمبر ٢٠٢٤", en: "27 Dec 2024" },
      image:   "assets/img/archive/post57_1.jpg",
      excerpt: { ar: "\"البرجر الصح مش مجرد أكل... ده حالة", en: "\"البرجر الصح مش مجرد أكل... ده حالة" },
      text:    { ar: "\"البرجر الصح مش مجرد أكل... ده حالة\nعيش طري، لحمة سخنة، جبنة سايحة... ولو حد ماشي جنبك بياكل برجر زي ده، هتلاقي نفسك بتسأل: فين ده؟ أنا عايز زيه\nوده نفس اللي هيحصل لما شغلك يبقى مضبوط زي البرجر ده\nلو عندك خبرة في كتابة المحتوى أو الجرافيك ديزاين.\nلو لسه معندكش خبرة؟ ولا يهمك، أنا هنا أساعدك تبدأ وتتعلم من خلال تدريبات وسيشنز هتخليك زي الجبنة اللي مكملة البرجر\n------------------------\nاكتبلي في الكومنت:\nعندي خبرة في [مجالك] لمدة [عدد السنين/الشهور]\nأو عايز أبدأ من الصفر في [مجالك]\nمفيش حاجة اسمها مش جاهز... المهم إنك تبدأ\nومستنيه الكومنت بتاعك زي ما بستنى البرجر اللي بيخرج سخن من المطبخ\nمتفوتش الفرصة\nبعد الكومنت ابعت مسج هنا\n[...]  باسمك ثلاثي(عربي/إنجليزي)\n#farha_moumen_shaban\n#writing\n#design", en: "\"البرجر الصح مش مجرد أكل... ده حالة\nعيش طري، لحمة سخنة، جبنة سايحة... ولو حد ماشي جنبك بياكل برجر زي ده، هتلاقي نفسك بتسأل: فين ده؟ أنا عايز زيه\nوده نفس اللي هيحصل لما شغلك يبقى مضبوط زي البرجر ده\nلو عندك خبرة في كتابة المحتوى أو الجرافيك ديزاين.\nلو لسه معندكش خبرة؟ ولا يهمك، أنا هنا أساعدك تبدأ وتتعلم من خلال تدريبات وسيشنز هتخليك زي الجبنة اللي مكملة البرجر\n------------------------\nاكتبلي في الكومنت:\nعندي خبرة في [مجالك] لمدة [عدد السنين/الشهور]\nأو عايز أبدأ من الصفر في [مجالك]\nمفيش حاجة اسمها مش جاهز... المهم إنك تبدأ\nومستنيه الكومنت بتاعك زي ما بستنى البرجر اللي بيخرج سخن من المطبخ\nمتفوتش الفرصة\nبعد الكومنت ابعت مسج هنا\n[...]  باسمك ثلاثي(عربي/إنجليزي)\n#farha_moumen_shaban\n#writing\n#design" },
      url:     ""
    },
    {
      title:   { ar: "إعلان كتاب مجاني", en: "إعلان كتاب مجاني" },
      kind:    { ar: "كوبي إعلان", en: "Ad copy" },
      date:    { ar: "٢٦ ديسمبر ٢٠٢٤", en: "26 Dec 2024" },
      image:   "assets/img/archive/post59_1.jpg",
      excerpt: { ar: "عارفين الإحساس لما تدخلوا سوبر ماركت كبير ومش عارفين تروحوا فين الأول؟", en: "عارفين الإحساس لما تدخلوا سوبر ماركت كبير ومش عارفين تروحوا فين الأول؟" },
      text:    { ar: "عارفين الإحساس لما تدخلوا سوبر ماركت كبير ومش عارفين تروحوا فين الأول؟\nتلاقي نفسك واقف بين رف الشوكولاتة ورف الخضار، ومش عارف تبدأ منين؟ أهو ده بالظبط اللي بيحصل لما تكون حياتك من غير أهداف واضحة\nالحل هنا... الكتاب المجاني اللي هيغير حياتك\nده مش مجرد كتاب، ده المدرب الشخصي بتاعك اللي هيمسكك من إيدك ويقولك: \"يلا يا بطل، الطريق من هنا\n.\nإيه اللي الكتاب هيعلمه ليك؟\nهيعلمك تحدد أهدافك بوضوح بدل ما تبقى زي واحد بيلعب تايه في حياته\n.\nهيخليك تكتشف شغفك الحقيقي بدل ما تفضل تقول \"أنا مش لاقي نفسي.\nهيديك خطوات عملية تحول أي فشل في حياتك لنجاح جديد (نعم، هتبقى النسخة المطورة من نفسك\n).\nهتعرف إزاي توازن بين شغلك وحياتك الشخصية، عشان متبقاش زي واحد مطحون طول الوقت.\n------------------------------\nإزاي تستفاد منه؟\nالكتاب مليان تمارين عملية زي كتابة الأهداف بطريقة SMART، وتقنيات لإدارة وقتك وتنظيم حياتك.\nهتلاقي طرق تريح بيها دماغك من التوتر وتستعيد تركيزك، زي التنفس العميق وتمارين التأمل (أيوة، الحاجات دي بتشتغل بجد).\nهتتعلم إزاي تحدد أولوياتك وتشتغل عليها خطوة بخطوة، عشان الإنجاز يبقى جزء يومي من حياتك.\n------------------------------\nطيب تاخد الكتاب إزاي؟\n1. اعمل متابعة لصفحتي (عشان أتابع تطورك وأديلك نصايح زيادة).\n2. اعمل منشن لصحابك اللي محتاجين شوية تنظيم وترتيب في حياتهم (ما تبخلش عليهم، النجاح أحلى لما نشاركوا).\n3. الكتاب هيوصلك مجاناً بعد تطبيق الشروط وابعت رساله فيها اسمه علي\n[...]\n------------------------------\nليه ببلاش؟\nلأن النجاح حاجة لازم نوزعها على بعض، مش نخبيها\nيلا يا أبطال... متفكروش كتير، خدوا الكتاب وابدأوا أول خطوة في رحلة حياتكم الجديدة.\nومستنية أشوف مين هيعمل منشن لصاحبه اللي دايماً تايه زي GPS\n\n#farha_moumen_shaban\n#تصميم #كتاب", en: "عارفين الإحساس لما تدخلوا سوبر ماركت كبير ومش عارفين تروحوا فين الأول؟\nتلاقي نفسك واقف بين رف الشوكولاتة ورف الخضار، ومش عارف تبدأ منين؟ أهو ده بالظبط اللي بيحصل لما تكون حياتك من غير أهداف واضحة\nالحل هنا... الكتاب المجاني اللي هيغير حياتك\nده مش مجرد كتاب، ده المدرب الشخصي بتاعك اللي هيمسكك من إيدك ويقولك: \"يلا يا بطل، الطريق من هنا\n.\nإيه اللي الكتاب هيعلمه ليك؟\nهيعلمك تحدد أهدافك بوضوح بدل ما تبقى زي واحد بيلعب تايه في حياته\n.\nهيخليك تكتشف شغفك الحقيقي بدل ما تفضل تقول \"أنا مش لاقي نفسي.\nهيديك خطوات عملية تحول أي فشل في حياتك لنجاح جديد (نعم، هتبقى النسخة المطورة من نفسك\n).\nهتعرف إزاي توازن بين شغلك وحياتك الشخصية، عشان متبقاش زي واحد مطحون طول الوقت.\n------------------------------\nإزاي تستفاد منه؟\nالكتاب مليان تمارين عملية زي كتابة الأهداف بطريقة SMART، وتقنيات لإدارة وقتك وتنظيم حياتك.\nهتلاقي طرق تريح بيها دماغك من التوتر وتستعيد تركيزك، زي التنفس العميق وتمارين التأمل (أيوة، الحاجات دي بتشتغل بجد).\nهتتعلم إزاي تحدد أولوياتك وتشتغل عليها خطوة بخطوة، عشان الإنجاز يبقى جزء يومي من حياتك.\n------------------------------\nطيب تاخد الكتاب إزاي؟\n1. اعمل متابعة لصفحتي (عشان أتابع تطورك وأديلك نصايح زيادة).\n2. اعمل منشن لصحابك اللي محتاجين شوية تنظيم وترتيب في حياتهم (ما تبخلش عليهم، النجاح أحلى لما نشاركوا).\n3. الكتاب هيوصلك مجاناً بعد تطبيق الشروط وابعت رساله فيها اسمه علي\n[...]\n------------------------------\nليه ببلاش؟\nلأن النجاح حاجة لازم نوزعها على بعض، مش نخبيها\nيلا يا أبطال... متفكروش كتير، خدوا الكتاب وابدأوا أول خطوة في رحلة حياتكم الجديدة.\nومستنية أشوف مين هيعمل منشن لصاحبه اللي دايماً تايه زي GPS\n\n#farha_moumen_shaban\n#تصميم #كتاب" },
      url:     ""
    },
    {
      title:   { ar: "إعلان Café Elegance", en: "إعلان Café Elegance" },
      kind:    { ar: "كوبي إعلان", en: "Ad copy" },
      date:    { ar: "٢٥ ديسمبر ٢٠٢٤", en: "25 Dec 2024" },
      image:   "assets/img/archive/post60_1.jpg",
      excerpt: { ar: "القهوة اللي مزاجها على مزاجك", en: "القهوة اللي مزاجها على مزاجك" },
      text:    { ar: "القهوة اللي مزاجها على مزاجك\n.\n.\n.\n\"عايز تبدأ يومك بنشاط؟ أو محتاج تهدى آخر اليوم بكوباية مليانة مزاج؟\nعندنا القهوة اللي هتزبطلك مودك، من أول شمة ريحة لآخر كباية\nسواء بتحبها سادة، زيادة، أو برغوة ناعمة، هتلاقي الطعم اللي بيقولك:\nأنت في المكان الصح\nتعالى على Café Elegance واشرب القهوة اللي تستاهلها\nالقهوة عندنا.. قصة حب مش هتخلص\n\"مستني إيه؟ تعالى جرب بنفسك النهارده\nأول كومنت مهم ليك\n#farha_moumen_shaban\n#تصميم", en: "القهوة اللي مزاجها على مزاجك\n.\n.\n.\n\"عايز تبدأ يومك بنشاط؟ أو محتاج تهدى آخر اليوم بكوباية مليانة مزاج؟\nعندنا القهوة اللي هتزبطلك مودك، من أول شمة ريحة لآخر كباية\nسواء بتحبها سادة، زيادة، أو برغوة ناعمة، هتلاقي الطعم اللي بيقولك:\nأنت في المكان الصح\nتعالى على Café Elegance واشرب القهوة اللي تستاهلها\nالقهوة عندنا.. قصة حب مش هتخلص\n\"مستني إيه؟ تعالى جرب بنفسك النهارده\nأول كومنت مهم ليك\n#farha_moumen_shaban\n#تصميم" },
      url:     ""
    },
    {
      title:   { ar: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى", en: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "23 يناير 2025", en: "23 Jan 2025" },
      image:   "assets/img/archive/post36_1.jpg",
      excerpt: { ar: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى", en: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى" },
      text:    { ar: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى\n.\n.\n.\n.\nكتابة المحتوى مش مجرد تجميع كلمات، ولكن هي عملية دقيقة هدفها توصيل فكرة واضحة للجمهور.\nلكن للأسف، فيه أخطاء كتير ممكن تخلي القارئ يتوه أو يفقد اهتمامه.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتعالوا نشوف أبرز الأخطاء اللي لازم نتجنبها بالتفصيل:\nاستخدام لغة معقدة\nالخطأ:\nكتير من الناس بيحاولوا يكتبوا بطريقة معقدة أو يستخدموا مصطلحات صعبة عشان يظهروا بشكل احترافي. النتيجة؟\nالقارئ بيحس إن النص مش موجه ليه أو إنه صعب الفهم.\nالمثال:\nإنه لمن دواعي سرورنا الجليل أن نقدم لكم منتجنا ذو الإمكانيات الفريدة والابتكارات التكنولوجية المتقدمة.\nالحل:\nاكتب ببساطة وبطريقة مفهومة للجميع. الجمهور بيحب الحاجات اللي تخاطبهم بشكل مباشر.\nالصياغة الصحيحة للمثال:\nاحصل على منتجنا الجديد اللي يجمع بين التكنولوجيا المتطورة والسهولة في الاستخدام\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nعدم وجود رسالة واضحة\nالخطأ:\nأحياناً المحتوى بيكون مليان تفاصيل، لكن مفيش فكرة واضحة القارئ يقدر يخرج بيها.\nالرسالة بتضيع وسط الكلام.\nالمثال:\nمنتجنا مش بس مميز، ده كمان مختلف عن كل المنتجات اللي ممكن تلاقيها، وفيه مميزات كتير.\nالجملة دي مفيهاش أي رسالة واضحة.\nطيب المنتج ده مميز إزاي؟!\nالحل:\nركز على هدف الرسالة:\nإيه اللي عايز توصله للجمهور؟\nاختصر الكلام وحط النقاط المهمة.\nالصياغة الصحيحة للمثال:\nمنتجنا مصمم خصيصًا ليقدم لك مزيجًا من الجودة والراحة، لأنه خفيف وسهل الاستخدام.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nعدم معرفة الجمهور المستهدف\nالخطأ:\nلو المحتوى مكتوب بشكل عام بدون ما يكون واضح مين الجمهور اللي بتكلمه، الرسالة مش هتوصل بالشكل المطلوب.\nالمثال:\nده المنتج المثالي للجميع.\nدي جملة فضفاضة جداً، لأن مش كل الناس ليها نفس الاحتياجات.\nالحل:\nحدّد جمهورك، وركز على احتياجاتهم.\nالصياغة الصحيحة للمثال:\nلو إنت طالب وبتعاني من الإرهاق، منتج الطاقة ده هو الحل الأمثل ليوم مليان نشاط وتركيز\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nنصيحة ختامية:\nخلي المحتوى بسيط، واضح، ومباشر.\nفكر في الجمهور الأول وقول: \"لو أنا مكانهم، هل الكلام ده منطقي وسهل الفهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nدلوقتي دوركم:\nشاركوني في الكومنتات:\nإيه أكتر خطأ بتحسوا إنه بيضايقكم في المحتوى اللي بتقروه؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالإعلان(تاسك):\nمنتجنا الأفضل على الإطلاق مناسب لكل الناس وكل الأعمار، ومش هتلاقي زيه في أي مكان. المنتج ده هيغير حياتك تمامًا بفضل مكوناته السرية والمبتكرة. العرض لفترة محدودة جدًا، اطلب الآن واستمتع بحياة أفضل\nحدد الأخطاء في الإعلان:\nمستني إجاباتكم في الكومنتات\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "الأخطاء الـ لازم تجنبها عند كتابة المحتوى\n.\n.\n.\n.\nكتابة المحتوى مش مجرد تجميع كلمات، ولكن هي عملية دقيقة هدفها توصيل فكرة واضحة للجمهور.\nلكن للأسف، فيه أخطاء كتير ممكن تخلي القارئ يتوه أو يفقد اهتمامه.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتعالوا نشوف أبرز الأخطاء اللي لازم نتجنبها بالتفصيل:\nاستخدام لغة معقدة\nالخطأ:\nكتير من الناس بيحاولوا يكتبوا بطريقة معقدة أو يستخدموا مصطلحات صعبة عشان يظهروا بشكل احترافي. النتيجة؟\nالقارئ بيحس إن النص مش موجه ليه أو إنه صعب الفهم.\nالمثال:\nإنه لمن دواعي سرورنا الجليل أن نقدم لكم منتجنا ذو الإمكانيات الفريدة والابتكارات التكنولوجية المتقدمة.\nالحل:\nاكتب ببساطة وبطريقة مفهومة للجميع. الجمهور بيحب الحاجات اللي تخاطبهم بشكل مباشر.\nالصياغة الصحيحة للمثال:\nاحصل على منتجنا الجديد اللي يجمع بين التكنولوجيا المتطورة والسهولة في الاستخدام\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nعدم وجود رسالة واضحة\nالخطأ:\nأحياناً المحتوى بيكون مليان تفاصيل، لكن مفيش فكرة واضحة القارئ يقدر يخرج بيها.\nالرسالة بتضيع وسط الكلام.\nالمثال:\nمنتجنا مش بس مميز، ده كمان مختلف عن كل المنتجات اللي ممكن تلاقيها، وفيه مميزات كتير.\nالجملة دي مفيهاش أي رسالة واضحة.\nطيب المنتج ده مميز إزاي؟!\nالحل:\nركز على هدف الرسالة:\nإيه اللي عايز توصله للجمهور؟\nاختصر الكلام وحط النقاط المهمة.\nالصياغة الصحيحة للمثال:\nمنتجنا مصمم خصيصًا ليقدم لك مزيجًا من الجودة والراحة، لأنه خفيف وسهل الاستخدام.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nعدم معرفة الجمهور المستهدف\nالخطأ:\nلو المحتوى مكتوب بشكل عام بدون ما يكون واضح مين الجمهور اللي بتكلمه، الرسالة مش هتوصل بالشكل المطلوب.\nالمثال:\nده المنتج المثالي للجميع.\nدي جملة فضفاضة جداً، لأن مش كل الناس ليها نفس الاحتياجات.\nالحل:\nحدّد جمهورك، وركز على احتياجاتهم.\nالصياغة الصحيحة للمثال:\nلو إنت طالب وبتعاني من الإرهاق، منتج الطاقة ده هو الحل الأمثل ليوم مليان نشاط وتركيز\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nنصيحة ختامية:\nخلي المحتوى بسيط، واضح، ومباشر.\nفكر في الجمهور الأول وقول: \"لو أنا مكانهم، هل الكلام ده منطقي وسهل الفهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nدلوقتي دوركم:\nشاركوني في الكومنتات:\nإيه أكتر خطأ بتحسوا إنه بيضايقكم في المحتوى اللي بتقروه؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالإعلان(تاسك):\nمنتجنا الأفضل على الإطلاق مناسب لكل الناس وكل الأعمار، ومش هتلاقي زيه في أي مكان. المنتج ده هيغير حياتك تمامًا بفضل مكوناته السرية والمبتكرة. العرض لفترة محدودة جدًا، اطلب الآن واستمتع بحياة أفضل\nحدد الأخطاء في الإعلان:\nمستني إجاباتكم في الكومنتات\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟", en: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "19 يناير 2025", en: "19 Jan 2025" },
      image:   "assets/img/archive/post40_1.jpg",
      excerpt: { ar: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟", en: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟" },
      text:    { ar: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟\n.\n.\n.\nلو بتكتب محتوى، تعمل إعلان، أو حتى تسوق منتج، أهم خطوة تبدأ بيها هي:\nتعرف جمهورك المستهدف.\nالجمهور هو مفتاح نجاح أي رسالة توصلها، ولو معرفتش تتكلم بلغتهم، هيبقى كل شغلك ضايع\n.\n---\nما هو الجمهور المستهدف؟\nالجمهور المستهدف هم الأشخاص اللي بتوجه لهم المحتوى أو الإعلان.\nدول الناس اللي عندهم مشكلة أو احتياج منتجك أو محتواك بيحاول يحله.\nببساطة، هما \"الناس اللي محتاجينك\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nكيف تحدد جمهورك؟\nلتحديد جمهورك، اسأل نفسك الأسئلة دي:\nمين هما؟\nهل هما رجال؟ نساء؟ شباب؟ أطفال؟\nهل عندهم اهتمامات معينة؟\nإيه مشكلتهم؟\nهل بيعانوا من حاجة معينة؟\n(مثلاً: بشرة دهنية، قشرة شعر، صعوبة في إدارة الوقت).\nإيه اللي بيدوروا عليه؟\nحل سريع؟ منتج طبيعي؟ محتوى تعليمي؟\nفين بيتواجدوا؟\nهل هما أكتر نشاطاً على:\nإنستجرام؟\nتيك توك؟\nفيسبوك؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تتكلم مع جمهورك؟\nاستخدم لغتهم:\nلو جمهورك شباب، استخدم لغة خفيفة وبسيطة.\nلو جمهورك محترفين، خلي أسلوبك رسمي ومهني.\nقدم ليهم حلول مباشرة:\nما تضيعش وقتهم في شرح طويل، ابدأ بمشكلتهم وقدم الحل.\nاستخدم أمثلة حقيقية:\nالناس بتحب تشوف حاجات واقعية قريبة منهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nلو جمهورك بنات في سن العشرينات بيعانوا من بشرة دهنية:\nبشرتك دهنية وبتلمع طول الوقت؟\nجربي غسولنا الطبيعي اللي هينظف بشرتك ويقلل الدهون، ويخليها نضرة طول اليوم\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالجمهور زي الصحاب، لو ما تكلمتش بلغتهم، هيطنشوك\nشارك في الكومنتات: مين جمهورك المستهدف؟\nجاوب على الأسئلة وخلينا نساعدك تتواصل معاهم بشكل أفضل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n", en: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟\n.\n.\n.\nلو بتكتب محتوى، تعمل إعلان، أو حتى تسوق منتج، أهم خطوة تبدأ بيها هي:\nتعرف جمهورك المستهدف.\nالجمهور هو مفتاح نجاح أي رسالة توصلها، ولو معرفتش تتكلم بلغتهم، هيبقى كل شغلك ضايع\n.\n---\nما هو الجمهور المستهدف؟\nالجمهور المستهدف هم الأشخاص اللي بتوجه لهم المحتوى أو الإعلان.\nدول الناس اللي عندهم مشكلة أو احتياج منتجك أو محتواك بيحاول يحله.\nببساطة، هما \"الناس اللي محتاجينك\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nكيف تحدد جمهورك؟\nلتحديد جمهورك، اسأل نفسك الأسئلة دي:\nمين هما؟\nهل هما رجال؟ نساء؟ شباب؟ أطفال؟\nهل عندهم اهتمامات معينة؟\nإيه مشكلتهم؟\nهل بيعانوا من حاجة معينة؟\n(مثلاً: بشرة دهنية، قشرة شعر، صعوبة في إدارة الوقت).\nإيه اللي بيدوروا عليه؟\nحل سريع؟ منتج طبيعي؟ محتوى تعليمي؟\nفين بيتواجدوا؟\nهل هما أكتر نشاطاً على:\nإنستجرام؟\nتيك توك؟\nفيسبوك؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تتكلم مع جمهورك؟\nاستخدم لغتهم:\nلو جمهورك شباب، استخدم لغة خفيفة وبسيطة.\nلو جمهورك محترفين، خلي أسلوبك رسمي ومهني.\nقدم ليهم حلول مباشرة:\nما تضيعش وقتهم في شرح طويل، ابدأ بمشكلتهم وقدم الحل.\nاستخدم أمثلة حقيقية:\nالناس بتحب تشوف حاجات واقعية قريبة منهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nلو جمهورك بنات في سن العشرينات بيعانوا من بشرة دهنية:\nبشرتك دهنية وبتلمع طول الوقت؟\nجربي غسولنا الطبيعي اللي هينظف بشرتك ويقلل الدهون، ويخليها نضرة طول اليوم\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالجمهور زي الصحاب، لو ما تكلمتش بلغتهم، هيطنشوك\nشارك في الكومنتات: مين جمهورك المستهدف؟\nجاوب على الأسئلة وخلينا نساعدك تتواصل معاهم بشكل أفضل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n" },
      url:     ""
    },
    {
      title:   { ar: "سر البشرة المثالية يبدأ بفهم احتياجاتها", en: "سر البشرة المثالية يبدأ بفهم احتياجاتها" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "18 يناير 2025", en: "18 Jan 2025" },
      image:   "assets/img/archive/post41_1.jpg",
      excerpt: { ar: "سر البشرة المثالية يبدأ بفهم احتياجاتها", en: "سر البشرة المثالية يبدأ بفهم احتياجاتها" },
      text:    { ar: "سر البشرة المثالية يبدأ بفهم احتياجاتها\n.\n.\n.\nحتى لو مش خبيرة عناية بالبشرة، تعالي نجرب تمرين بسيط النهارده:\n\nاكتبي إعلان عن منتج خيالي للعناية بالبشرة.\nده هيساعدك تفكري في احتياجات جمهورك بطريقة إبداعية.\nـــــــــــــــــــــــــــــــــــــــــ\nالتاسك عبارة عن:\nاكتبي إعلان بسيط يجاوب على الأسئلة دي:\nمين جمهورك؟\nمراهقات؟ أمهات؟ بنات بتعاني من مشاكل بشرة معينة؟\nإيه مشكلتهم؟\nحب الشباب؟ بهتان البشرة؟ جفاف أو حساسية؟\nإيه الحل اللي هيلاقوه عندك؟\nمنتج طبيعي؟ سريع النتائج؟ سعره مناسب؟\nـــــــــــــــــــــــــــــــــــــــــ\nمثال بسيط:\nلو بشرتك بهتة ومحتاجة ترطيب عميق، جربي كريمنا الطبيعي الغني بالفيتامينات\nهيدي لبشرتك النضارة اللي تستحقيها من أول أسبوع وبسعر يناسبك\nـــــــــــــــــــــــــــــــــــــــــ\nاكتبي إعلانك في الكومنتات، حتى لو عن منتج خيالي، وهنناقش إزاي تخليه أكثر جاذبية وواقعية.\nبشرتك زي الجمهور، لو عرفتي تفهميها، هتلاقي الحل اللي يرضيها\n\nـــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "سر البشرة المثالية يبدأ بفهم احتياجاتها\n.\n.\n.\nحتى لو مش خبيرة عناية بالبشرة، تعالي نجرب تمرين بسيط النهارده:\n\nاكتبي إعلان عن منتج خيالي للعناية بالبشرة.\nده هيساعدك تفكري في احتياجات جمهورك بطريقة إبداعية.\nـــــــــــــــــــــــــــــــــــــــــ\nالتاسك عبارة عن:\nاكتبي إعلان بسيط يجاوب على الأسئلة دي:\nمين جمهورك؟\nمراهقات؟ أمهات؟ بنات بتعاني من مشاكل بشرة معينة؟\nإيه مشكلتهم؟\nحب الشباب؟ بهتان البشرة؟ جفاف أو حساسية؟\nإيه الحل اللي هيلاقوه عندك؟\nمنتج طبيعي؟ سريع النتائج؟ سعره مناسب؟\nـــــــــــــــــــــــــــــــــــــــــ\nمثال بسيط:\nلو بشرتك بهتة ومحتاجة ترطيب عميق، جربي كريمنا الطبيعي الغني بالفيتامينات\nهيدي لبشرتك النضارة اللي تستحقيها من أول أسبوع وبسعر يناسبك\nـــــــــــــــــــــــــــــــــــــــــ\nاكتبي إعلانك في الكومنتات، حتى لو عن منتج خيالي، وهنناقش إزاي تخليه أكثر جاذبية وواقعية.\nبشرتك زي الجمهور، لو عرفتي تفهميها، هتلاقي الحل اللي يرضيها\n\nـــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة", en: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "16 يناير 2025", en: "16 Jan 2025" },
      image:   "assets/img/archive/post43_1.jpg",
      excerpt: { ar: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة", en: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة" },
      text:    { ar: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة\n.\nيعني لو كنتي بتكتبي إعلان لمنتج ماء معدني، هتكون الجملة كالآتي:\nماء معدني نقي 100%، ينعشك ويجدد طاقتك طول اليوم\nعشان تبقي دايماً مليانة نشاط\nإزاي شايفين الإعلان ده؟\nسهل، بسيط، وفيه التركيز على الفائدة.\nدلوقتي دورك\nجربي تكتبي إعلان في كومنت لمنتج بتحبيه، وخليني أشوف إزاي هتستخدمين الكلمات لجذب جمهورك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "النهاردة هنتكلم عن كتابة إعلان تسويقي بطريقة بسيطة وجذابة\n.\nيعني لو كنتي بتكتبي إعلان لمنتج ماء معدني، هتكون الجملة كالآتي:\nماء معدني نقي 100%، ينعشك ويجدد طاقتك طول اليوم\nعشان تبقي دايماً مليانة نشاط\nإزاي شايفين الإعلان ده؟\nسهل، بسيط، وفيه التركيز على الفائدة.\nدلوقتي دورك\nجربي تكتبي إعلان في كومنت لمنتج بتحبيه، وخليني أشوف إزاي هتستخدمين الكلمات لجذب جمهورك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب", en: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "12 يناير 2025", en: "12 Jan 2025" },
      image:   "assets/img/archive/post48_1.jpg",
      excerpt: { ar: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب الناس لمنتجاتك أو خدماتك؟", en: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب الناس لمنتجاتك أو خدماتك؟" },
      text:    { ar: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب الناس لمنتجاتك أو خدماتك؟\nتعالي نتخيل سوا:\nلو عندك متجر صغير لبيع الإكسسوارات، إيه النوع اللي هتختاريه للترويج لمنتجاتك؟\nالقصة:\nتخيلي إنك كتبتي قصة بسيطة عن بنت اشترت إكسسوار منك.\nحكيتي إزاي كانت بتدور على حاجة بسيطة تعبر عن شخصيتها، وإزاي بعد ما لبسته حست بثقة أكتر وبدأت تاخد إعجاب من كل اللي حواليها.\nالقصة دي مش بس بتأثر في مشاعر الناس، لكن كمان بتخليهم يشوفوا المنتج كجزء من حياتهم\n.\nـــــــــــــــــــــــــــــــــــــــــ\nالصورة:\nجربتي تنشري صورة لإكسسواراتك بتصميم جذاب، مع تفاصيل زي السعر والخامات.\n\nالصورة دي هتكون مفيدة جداً لو هدفك إن الناس تاخد فكرة واضحة وسريعة عن المنتج قبل ما تطلبه.\nـــــــــــــــــــــــــــــــــــــــــ\nالفيديو التعليمي:\nطيب... فكرتي تعملي فيديو بسيط يوضح إزاي تنسقي إكسسواراتك مع لبسك اليومي؟\n\nزي إنك تقولي: 'الإكسسوار ده هيليق جداً مع الفستان الأبيض في المناسبات البسيطة، وده ممكن تلبسيه مع الجينز لإطلالة كاجوال\nالفيديو مش بس هيعلم الناس، لكنه كمان هيخليهم يشوفوا منتجك بطريقة عملية وجذابة.\nـــــــــــــــــــــــــــــــــــــــــ\nكل نوع من دول له هدفه الخاص، واختيار النوع الصح بيكون على حسب جمهورك والرسالة اللي عايزة توصليها.\nـــــــــــــــــــــــــــــــــــــــــ\nدلوقتي الدور عليك/ي\nإيه النوع اللي شايفة إنه هيناسب مشروعك؟ وليه؟\nشاركيني رأيك في التعليقات\nولو حابة تطبقي كل اللي بتتعلميه تطبقه وتطوري مهاراتك أكتر، مستنياكي تعبتي مسج علي الواتساب\n[...] عشان اضيف في الجروب الخاص بينا\n#farha_moumen_shaban\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n#ContentStory", en: "عمرك فكرتي إن المحتوى اللي بتقدميه ممكن يكون هو المفتاح لجذب الناس لمنتجاتك أو خدماتك؟\nتعالي نتخيل سوا:\nلو عندك متجر صغير لبيع الإكسسوارات، إيه النوع اللي هتختاريه للترويج لمنتجاتك؟\nالقصة:\nتخيلي إنك كتبتي قصة بسيطة عن بنت اشترت إكسسوار منك.\nحكيتي إزاي كانت بتدور على حاجة بسيطة تعبر عن شخصيتها، وإزاي بعد ما لبسته حست بثقة أكتر وبدأت تاخد إعجاب من كل اللي حواليها.\nالقصة دي مش بس بتأثر في مشاعر الناس، لكن كمان بتخليهم يشوفوا المنتج كجزء من حياتهم\n.\nـــــــــــــــــــــــــــــــــــــــــ\nالصورة:\nجربتي تنشري صورة لإكسسواراتك بتصميم جذاب، مع تفاصيل زي السعر والخامات.\n\nالصورة دي هتكون مفيدة جداً لو هدفك إن الناس تاخد فكرة واضحة وسريعة عن المنتج قبل ما تطلبه.\nـــــــــــــــــــــــــــــــــــــــــ\nالفيديو التعليمي:\nطيب... فكرتي تعملي فيديو بسيط يوضح إزاي تنسقي إكسسواراتك مع لبسك اليومي؟\n\nزي إنك تقولي: 'الإكسسوار ده هيليق جداً مع الفستان الأبيض في المناسبات البسيطة، وده ممكن تلبسيه مع الجينز لإطلالة كاجوال\nالفيديو مش بس هيعلم الناس، لكنه كمان هيخليهم يشوفوا منتجك بطريقة عملية وجذابة.\nـــــــــــــــــــــــــــــــــــــــــ\nكل نوع من دول له هدفه الخاص، واختيار النوع الصح بيكون على حسب جمهورك والرسالة اللي عايزة توصليها.\nـــــــــــــــــــــــــــــــــــــــــ\nدلوقتي الدور عليك/ي\nإيه النوع اللي شايفة إنه هيناسب مشروعك؟ وليه؟\nشاركيني رأيك في التعليقات\nولو حابة تطبقي كل اللي بتتعلميه تطبقه وتطوري مهاراتك أكتر، مستنياكي تعبتي مسج علي الواتساب\n[...] عشان اضيف في الجروب الخاص بينا\n#farha_moumen_shaban\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n#ContentStory" },
      url:     ""
    },
    {
      title:   { ar: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خ", en: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خ" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "11 يناير 2025", en: "11 Jan 2025" },
      image:   "assets/img/archive/post49_1.jpg",
      excerpt: { ar: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خالص", en: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خالص" },
      text:    { ar: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خالص\nتعالوا أقولكم الفرق بطريقة بسيطة:\nكتابة المحتوى (Content Writing):\nهنا بنتكلم عن الكلمة المكتوبة .\nسواء مقال، بوست، أو حتى سكربت فيديو.\nكتابة المحتوى هي اللي بتخلي الكلام يوصل للقلب والعقل في نفس الوقت.\nالكلمة هي البداية، زي لما تعملي وصفة أكل والكلام هو التتبيلة.\nـــــــــــــــــــــــــــــــــــــــــ\nصناعة المحتوى (Content Creation):\nهنا الموضوع أوسع شويتين\n\nبتشمل كتابة النصوص، تصوير الفيديوهات، تصميم الصور، وحتى تسجيل البودكاست.\nدي العملية اللي بتحول الأفكار لكلام، صور، وأصوات جذابة.\nـــــــــــــــــــــــــــــــــــــــــ\nإزاي الاتنين بيشتغلوا مع بعض؟\nكتابة المحتوى هي الأساس بتكتب الفكرة أو الرسالة اللي عايزة توصليها\n.\nصانع المحتوى بياخد النص ده ويطوره لفيديو، صورة، أو أي حاجة تانية تخطف الأنظار.\nـــــــــــــــــــــــــــــــــــــــــ\nتخيلوا معايا السيناريو ده:\nإعلان مكتوب: عندنا العرض اللي هيخلي حياتك أسهل بكتير... سجل دلوقتي\nمع فيديو مضحك عن شخص بيحاول يعمل كل حاجة بنفسه وبيتعب جداً\n.\nالنتيجة؟\nالجملة جذبت الناس، الفيديو خلاهم يفهموا الفكرة، والتصميم أكد إن المنتج جذاب ومهم.\nالكتابة بتحكي القصة.\nالفيديو والتصميم بيحولوها لحاجة تعيش معاكِ.\nـــــــــــــــــــــــــــــــــــــــــ\nباختصار، الكلمة بتوصل العقل، والصورة بتخطف العين، والفيديو بيزرع الفكرة في دماغك للأبد\nـــــــــــــــــــــــــــــــــــــــــ\nعلى فكرة، لو عايز تطبق كل اللي استفدت منه وتبدأ تطور شغلك، متاح جروب خاص نشتغل فيه خطوة بخطوة\nابعتلي واتساب\n[...] عشان اضيفك للجروب ونبدأ مع بعض.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "كتابة المحتوى وصناعة المحتوى... فاكرين إنهم نفس المجال؟ لا خالص\nتعالوا أقولكم الفرق بطريقة بسيطة:\nكتابة المحتوى (Content Writing):\nهنا بنتكلم عن الكلمة المكتوبة .\nسواء مقال، بوست، أو حتى سكربت فيديو.\nكتابة المحتوى هي اللي بتخلي الكلام يوصل للقلب والعقل في نفس الوقت.\nالكلمة هي البداية، زي لما تعملي وصفة أكل والكلام هو التتبيلة.\nـــــــــــــــــــــــــــــــــــــــــ\nصناعة المحتوى (Content Creation):\nهنا الموضوع أوسع شويتين\n\nبتشمل كتابة النصوص، تصوير الفيديوهات، تصميم الصور، وحتى تسجيل البودكاست.\nدي العملية اللي بتحول الأفكار لكلام، صور، وأصوات جذابة.\nـــــــــــــــــــــــــــــــــــــــــ\nإزاي الاتنين بيشتغلوا مع بعض؟\nكتابة المحتوى هي الأساس بتكتب الفكرة أو الرسالة اللي عايزة توصليها\n.\nصانع المحتوى بياخد النص ده ويطوره لفيديو، صورة، أو أي حاجة تانية تخطف الأنظار.\nـــــــــــــــــــــــــــــــــــــــــ\nتخيلوا معايا السيناريو ده:\nإعلان مكتوب: عندنا العرض اللي هيخلي حياتك أسهل بكتير... سجل دلوقتي\nمع فيديو مضحك عن شخص بيحاول يعمل كل حاجة بنفسه وبيتعب جداً\n.\nالنتيجة؟\nالجملة جذبت الناس، الفيديو خلاهم يفهموا الفكرة، والتصميم أكد إن المنتج جذاب ومهم.\nالكتابة بتحكي القصة.\nالفيديو والتصميم بيحولوها لحاجة تعيش معاكِ.\nـــــــــــــــــــــــــــــــــــــــــ\nباختصار، الكلمة بتوصل العقل، والصورة بتخطف العين، والفيديو بيزرع الفكرة في دماغك للأبد\nـــــــــــــــــــــــــــــــــــــــــ\nعلى فكرة، لو عايز تطبق كل اللي استفدت منه وتبدأ تطور شغلك، متاح جروب خاص نشتغل فيه خطوة بخطوة\nابعتلي واتساب\n[...] عشان اضيفك للجروب ونبدأ مع بعض.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعد", en: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعد" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "10 يناير 2025", en: "10 Jan 2025" },
      image:   "assets/img/archive/post50_1.jpg",
      excerpt: { ar: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعدي عليها من غير ما تلاحظيها؟؟", en: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعدي عليها من غير ما تلاحظيها؟؟" },
      text:    { ar: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعدي عليها من غير ما تلاحظيها؟؟\n.\n.\n.\n\nخليني أوضحلك:\nـــــــــــــــــــــــــــــــــــــــــ\nتخيلي إنك بتدوري على كريم للبشرة، ولقيتي إعلان مكتوب فيه:\nيعمل على ترطيب البشرة بعمق ويدوم لـ24 ساعة، مع تركيبة خفيفة تناسب كل أنواع البشرة.\nـــــــــــــــــــــــــــــــــــــــــ\nوفي نفس الوقت شوفتي إعلان تاني مكتوب فيه:\nكريم للبشرة متوفر لدينا.\nـــــــــــــــــــــــــــــــــــــــــ\nأكيد الإعلان الأول شدك أكتر، صح؟\nلأنه مش بس وصف المنتج، لكنه خلاك تتخيلي النتيجة وتفكري في الفائدة اللي هتحصلي عليها.\nوده بالظبط دور كتابة المحتوى: إنها توصلك الشعور اللي يخليكِ تقرري تشتري المنتج أو الخدمة.\nالكلمة الصح بتبيع، بتبني ثقة، وبتحكي قصة\nلو عندك مشروع وعايزة توصلي للعملاء بشكل مؤثر وجذاب فا كتابة المحتوى هي المفتاح\n.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "عمرك فكرتي ليه في إعلانات بتلفت انتباهك و إعلانات تانيه بتعدي عليها من غير ما تلاحظيها؟؟\n.\n.\n.\n\nخليني أوضحلك:\nـــــــــــــــــــــــــــــــــــــــــ\nتخيلي إنك بتدوري على كريم للبشرة، ولقيتي إعلان مكتوب فيه:\nيعمل على ترطيب البشرة بعمق ويدوم لـ24 ساعة، مع تركيبة خفيفة تناسب كل أنواع البشرة.\nـــــــــــــــــــــــــــــــــــــــــ\nوفي نفس الوقت شوفتي إعلان تاني مكتوب فيه:\nكريم للبشرة متوفر لدينا.\nـــــــــــــــــــــــــــــــــــــــــ\nأكيد الإعلان الأول شدك أكتر، صح؟\nلأنه مش بس وصف المنتج، لكنه خلاك تتخيلي النتيجة وتفكري في الفائدة اللي هتحصلي عليها.\nوده بالظبط دور كتابة المحتوى: إنها توصلك الشعور اللي يخليكِ تقرري تشتري المنتج أو الخدمة.\nالكلمة الصح بتبيع، بتبني ثقة، وبتحكي قصة\nلو عندك مشروع وعايزة توصلي للعملاء بشكل مؤثر وجذاب فا كتابة المحتوى هي المفتاح\n.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "أهلاً بالمبدعين", en: "أهلاً بالمبدعين" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "6 يناير 2025", en: "6 Jan 2025" },
      image:   "assets/img/archive/post54_1.jpg",
      excerpt: { ar: "أهلاً بالمبدعين", en: "أهلاً بالمبدعين" },
      text:    { ar: "أهلاً بالمبدعين\n.\n.\n.\nمن فترة بدأت أسمع عن الذكاء الاصطناعي (AI)، وكنت بقول في بالي: \"هو في ذكاء أكتر مني؟\nبس لما بدأت أتعلمه، اكتشفت إنه مش بس فكرة، ده سلاح يخليك أسرع، أذكى، و مبدع\nليه الذكاء الاصطناعي مهم؟\nبيوفرلك وقتك.\nيطور شغلك بأفكار جديدة.\nبيخليك تسبق بخطوة في أي مجال.\n----------------------------------------\nالتدريب الجاي هيغير فكرتك عن الذكاء الاصطناعي:\nالمعاد : 15 يناير 2025 – الساعة 9 مساء .\nالمدرب باسم رمضان – مصمم جرافيك محترف متخصص في السوشيال ميديا وخبير في أدوات الـ AI.\nهنتعلم مع بعض:\nاستخدام أدوات الذكاء الاصطناعي في التصميم والإبداع.\nأسرار تطور شغلك بشكل عملي.\nأفضل التقنيات اللي هتساعدك تنجز شغلك بسرعة واحترافية.\n-------------------------------------\nعايز تحضر؟ بسيطة جداً\nاعمل كومنت بـ\"مهتم\" وهبعتلك لينك الجروب الخاص بالتدريب على طول\nما تفوتش الفرصة، خلينا نبدأ رحلة التطوير مع بعض\nأخيراً أحب أقولك الذكاء الاصطناعي مش هيحل مكانك...\nبس هيخليك تقول: 'أنا كنت فين عنه من زمان؟\n#farha_moumen_shaban\n#AI", en: "أهلاً بالمبدعين\n.\n.\n.\nمن فترة بدأت أسمع عن الذكاء الاصطناعي (AI)، وكنت بقول في بالي: \"هو في ذكاء أكتر مني؟\nبس لما بدأت أتعلمه، اكتشفت إنه مش بس فكرة، ده سلاح يخليك أسرع، أذكى، و مبدع\nليه الذكاء الاصطناعي مهم؟\nبيوفرلك وقتك.\nيطور شغلك بأفكار جديدة.\nبيخليك تسبق بخطوة في أي مجال.\n----------------------------------------\nالتدريب الجاي هيغير فكرتك عن الذكاء الاصطناعي:\nالمعاد : 15 يناير 2025 – الساعة 9 مساء .\nالمدرب باسم رمضان – مصمم جرافيك محترف متخصص في السوشيال ميديا وخبير في أدوات الـ AI.\nهنتعلم مع بعض:\nاستخدام أدوات الذكاء الاصطناعي في التصميم والإبداع.\nأسرار تطور شغلك بشكل عملي.\nأفضل التقنيات اللي هتساعدك تنجز شغلك بسرعة واحترافية.\n-------------------------------------\nعايز تحضر؟ بسيطة جداً\nاعمل كومنت بـ\"مهتم\" وهبعتلك لينك الجروب الخاص بالتدريب على طول\nما تفوتش الفرصة، خلينا نبدأ رحلة التطوير مع بعض\nأخيراً أحب أقولك الذكاء الاصطناعي مش هيحل مكانك...\nبس هيخليك تقول: 'أنا كنت فين عنه من زمان؟\n#farha_moumen_shaban\n#AI" },
      url:     ""
    },
    {
      title:   { ar: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن", en: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن" },
      kind:    { ar: "إعلان عرض", en: "Offer ad" },
      date:    { ar: "17 أبريل 2026", en: "17 Apr 2026" },
      image:   "assets/img/archive/post00_1.jpg",
      excerpt: { ar: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن", en: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن" },
      text:    { ar: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن\"\nالساندوتش ده متصمم عشان يرضي معدتك وقلبك مع بعض\n.\nليه تجربنا؟\nجودة مفيش فيها كلام.\nتتبيلة أصلية بتوديك في حتة تانية.\nشكل يجوع الشبعان\nمنشن صاحبك اللي مبيشبعش من الشاورما\nوقوله \"عليك المرة دي\"\nـــــــــــــــــــــــ\nالفترة الجاية قررت إن الصفحة متبقاش بس لعرض الشغل، لكن تكون مكان بنتعلم فيه سوا.\nهبدأ أشارككم أسرار وخبايا في مجالي كتابة المحتوى (Content Writing) و الجرافيك ديزاين (Graphic Design).\nمن أول \"إزاي تطلع فكرة كرييتف\" لحد \"إزاي تخرج تصميم يخطف العين ويريح العميل\"\nالميكروفون معاكم:\nلو فيه سؤال محيرك، معلومة معينة حابب تعرفها، أو حتى مشكلة بتواجهك في المجالين دول.. سيبها ليا في كومنت وهرد عليها بالتفصيل في الفيديوهات أو البوستات الجاية.\nانتظروا ؟\n#farha_moumen_shaban\n#Creative_works\nCreative Works", en: "في ناس بتعمل شاورما، وفي ناس بتعمل \"فن\"\nالساندوتش ده متصمم عشان يرضي معدتك وقلبك مع بعض\n.\nليه تجربنا؟\nجودة مفيش فيها كلام.\nتتبيلة أصلية بتوديك في حتة تانية.\nشكل يجوع الشبعان\nمنشن صاحبك اللي مبيشبعش من الشاورما\nوقوله \"عليك المرة دي\"\nـــــــــــــــــــــــ\nالفترة الجاية قررت إن الصفحة متبقاش بس لعرض الشغل، لكن تكون مكان بنتعلم فيه سوا.\nهبدأ أشارككم أسرار وخبايا في مجالي كتابة المحتوى (Content Writing) و الجرافيك ديزاين (Graphic Design).\nمن أول \"إزاي تطلع فكرة كرييتف\" لحد \"إزاي تخرج تصميم يخطف العين ويريح العميل\"\nالميكروفون معاكم:\nلو فيه سؤال محيرك، معلومة معينة حابب تعرفها، أو حتى مشكلة بتواجهك في المجالين دول.. سيبها ليا في كومنت وهرد عليها بالتفصيل في الفيديوهات أو البوستات الجاية.\nانتظروا ؟\n#farha_moumen_shaban\n#Creative_works\nCreative Works" },
      url:     ""
    },
    {
      title:   { ar: "البداية كانت من ولا حاجة", en: "البداية كانت من ولا حاجة" },
      kind:    { ar: "حكاية", en: "Story" },
      date:    { ar: "5 أغسطس 2025", en: "5 Aug 2025" },
      image:   "assets/img/archive/post13_1.jpg",
      excerpt: { ar: "البداية كانت من ولا حاجة", en: "البداية كانت من ولا حاجة" },
      text:    { ar: "البداية كانت من ولا حاجة\nأنا مكنتش مصممة، ومكنش عندي خلفية في التصميم،\nبس كان عندي حاجة أهم:\nحب التجربة وحب الجمال.\nكل اللي كان معايا موبايل بسيط\nومن هنا بدأت الرحلة...\nمن أول تصميم… لحب كبير\nفاكرة أول مرة فتحت Canva،\nمش فاهمة أي حاجة، بس متحمسة جداً\nجربت أختار خط، أغير لون، أحط صورة…\nوطلع شكل بسيط، بس خلاني فخورة جداً\nومن وقتها، التصميم بقى جزء من يومي.\nكل تصميم بعمله، بحس إني باعبر عن حاجة جوايا.\nالتصميم علمني كتير\nعلمني الصبر: مفيش تصميم بيطلع حلو من أول محاولة.\nعلمني المثابرة: كنت بجرب وأغلط وأعيد تاني، ومش بستسلم.\nعلمني أشوف الجمال في التفاصيل الصغيرة: الخط، اللون، المسافات… كل حاجة ليها معنى.\nمش بس أداة… ده أسلوب تفكير\nمع الوقت، بقيت أفهم إن التصميم مش مجرد شغل،\nده فن ورسالة.\nإزاي توصل فكرة أو إحساس من غير كلام كتير.\nإزاي تخلي العين ترتاح… والمعلومة توصل.\nولو إنت لسه بتبدأ…\nعايزة أقولك:\nمش لازم تبدأ بإمكانيات كبيرة.\nابدأ من الموبايل، ابدأ من حبك للتجربة.\nالاستمرارية هي السر…\nوكل يوم هتتعلم حاجة جديدة، وكل مرة هتحس بفرق.\nوأخيراً…\nأنا فخورة بكل تصميم عملته،\nحتى لو بسيط، حتى لو كان في البداية مش قوي.\nلإن كل تصميم كان خطوة في طريقي،\nوكل تجربة كانت درس، وكل تطور بسيط كان إنجاز.\nالتصميم بقى جزء مني…\nوكل يوم، بحبه أكتر\n#farha_moumen_shaban", en: "البداية كانت من ولا حاجة\nأنا مكنتش مصممة، ومكنش عندي خلفية في التصميم،\nبس كان عندي حاجة أهم:\nحب التجربة وحب الجمال.\nكل اللي كان معايا موبايل بسيط\nومن هنا بدأت الرحلة...\nمن أول تصميم… لحب كبير\nفاكرة أول مرة فتحت Canva،\nمش فاهمة أي حاجة، بس متحمسة جداً\nجربت أختار خط، أغير لون، أحط صورة…\nوطلع شكل بسيط، بس خلاني فخورة جداً\nومن وقتها، التصميم بقى جزء من يومي.\nكل تصميم بعمله، بحس إني باعبر عن حاجة جوايا.\nالتصميم علمني كتير\nعلمني الصبر: مفيش تصميم بيطلع حلو من أول محاولة.\nعلمني المثابرة: كنت بجرب وأغلط وأعيد تاني، ومش بستسلم.\nعلمني أشوف الجمال في التفاصيل الصغيرة: الخط، اللون، المسافات… كل حاجة ليها معنى.\nمش بس أداة… ده أسلوب تفكير\nمع الوقت، بقيت أفهم إن التصميم مش مجرد شغل،\nده فن ورسالة.\nإزاي توصل فكرة أو إحساس من غير كلام كتير.\nإزاي تخلي العين ترتاح… والمعلومة توصل.\nولو إنت لسه بتبدأ…\nعايزة أقولك:\nمش لازم تبدأ بإمكانيات كبيرة.\nابدأ من الموبايل، ابدأ من حبك للتجربة.\nالاستمرارية هي السر…\nوكل يوم هتتعلم حاجة جديدة، وكل مرة هتحس بفرق.\nوأخيراً…\nأنا فخورة بكل تصميم عملته،\nحتى لو بسيط، حتى لو كان في البداية مش قوي.\nلإن كل تصميم كان خطوة في طريقي،\nوكل تجربة كانت درس، وكل تطور بسيط كان إنجاز.\nالتصميم بقى جزء مني…\nوكل يوم، بحبه أكتر\n#farha_moumen_shaban" },
      url:     ""
    },,
    {
      title:   { ar: "إزاي تستخدم السوشيال ميديا لمصلحتك؟", en: "إزاي تستخدم السوشيال ميديا لمصلحتك؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٦ يناير ٢٠٢٦", en: "January 6, 2026" },
      image:   "assets/img/archive/post01_1.jpg",
      excerpt: { ar: "إزاي تستخدم السوشيال ميديا لمصلحتك؟", en: "إزاي تستخدم السوشيال ميديا لمصلحتك؟" },
      text:    { ar: "إزاي تستخدم السوشيال ميديا لمصلحتك؟\n.\n.\nالسوشيال ميديا مش مجرد وقت بنضيعه،\nولو استخدمتها صح ممكن تبقى أداة قوية تغير حياتك فعلاً.\n____________________\nأول حاجة لازم تفهمها إنك لما تمسك الموبايل،\nيكون عندك سبب واضح.\nداخل تتعلم؟ تتواصل؟ تشتغل؟\nمش داخل علشان “نشوف في إيه”.\n___________________\nاستخدم السوشيال ميديا كمدرسة مفتوحة:\nتابع ناس بتشارك خبراتها الحقيقية\nاسمع بودكاست أو محتوى تعليمي\nاتعلم من تجارب غيرك بدل ما تقارن نفسك بيهم\n___________________\nخلي عندك وعي إن اللي بتشوفه مش الحقيقة الكاملة.\nمعظم اللي على السوشيال ميديا لحظات مختارة،\nمش الحياة بكل ضغوطها وتعبها.\nفما تحاكمش نفسك على أساس حياة حد تاني.\n___________________\nلو بتفكر تطور نفسك أو شغلك:\nاستخدم السوشيال ميديا في بناء علاقات مفيدة\nشارك أفكارك حتى لو بسيطة\nاعرض شغلك وتعلم إزاي تسوّق لنفسك\nتابع المجالات اللي عايز تدخلها\n___________________\nالسوشيال ميديا ممكن تبقى مصدر دخل،\nمش بس وسيلة ترفيه.\nبس ده محتاج وعي وصبر واستمرارية.\n___________________\nخلي عندك قاعدة: لو المحتوى ما بيضيفش حاجة… يبقى مش ليك.\nولو بيستهلك طاقتك… ابعد عنه فوراً.\n___________________\nقسم استخدامك:\nوقت للتعلم\nوقت للتواصل\nووقت ترفيه بسيط بدون إسراف\nوما تنساش أهم نقطة:\nالسوشيال ميديا ما تعوضش الحياة الحقيقية.\n___________________\nنجاحك الحقيقي بيبان في:\nإنجازاتك على أرض الواقع\nتطورك الشخصي\nعلاقاتك القريبة\nاستخدمها كوسيلة،\nمش كبديل عن حياتك.\n___________________\nالسوشيال ميديا هتديك على قد ما تديها…\nوعي، تركيز، وهدف.\nلو دخلت من غير هدف،\nهتطلع من غير مكسب.\nاختار تكون المستخدم،\nمش الضحية.\n#farha_moumen_shaban\n#Socialmedia", en: "إزاي تستخدم السوشيال ميديا لمصلحتك؟\n.\n.\nالسوشيال ميديا مش مجرد وقت بنضيعه،\nولو استخدمتها صح ممكن تبقى أداة قوية تغير حياتك فعلاً.\n____________________\nأول حاجة لازم تفهمها إنك لما تمسك الموبايل،\nيكون عندك سبب واضح.\nداخل تتعلم؟ تتواصل؟ تشتغل؟\nمش داخل علشان “نشوف في إيه”.\n___________________\nاستخدم السوشيال ميديا كمدرسة مفتوحة:\nتابع ناس بتشارك خبراتها الحقيقية\nاسمع بودكاست أو محتوى تعليمي\nاتعلم من تجارب غيرك بدل ما تقارن نفسك بيهم\n___________________\nخلي عندك وعي إن اللي بتشوفه مش الحقيقة الكاملة.\nمعظم اللي على السوشيال ميديا لحظات مختارة،\nمش الحياة بكل ضغوطها وتعبها.\nفما تحاكمش نفسك على أساس حياة حد تاني.\n___________________\nلو بتفكر تطور نفسك أو شغلك:\nاستخدم السوشيال ميديا في بناء علاقات مفيدة\nشارك أفكارك حتى لو بسيطة\nاعرض شغلك وتعلم إزاي تسوّق لنفسك\nتابع المجالات اللي عايز تدخلها\n___________________\nالسوشيال ميديا ممكن تبقى مصدر دخل،\nمش بس وسيلة ترفيه.\nبس ده محتاج وعي وصبر واستمرارية.\n___________________\nخلي عندك قاعدة: لو المحتوى ما بيضيفش حاجة… يبقى مش ليك.\nولو بيستهلك طاقتك… ابعد عنه فوراً.\n___________________\nقسم استخدامك:\nوقت للتعلم\nوقت للتواصل\nووقت ترفيه بسيط بدون إسراف\nوما تنساش أهم نقطة:\nالسوشيال ميديا ما تعوضش الحياة الحقيقية.\n___________________\nنجاحك الحقيقي بيبان في:\nإنجازاتك على أرض الواقع\nتطورك الشخصي\nعلاقاتك القريبة\nاستخدمها كوسيلة،\nمش كبديل عن حياتك.\n___________________\nالسوشيال ميديا هتديك على قد ما تديها…\nوعي، تركيز، وهدف.\nلو دخلت من غير هدف،\nهتطلع من غير مكسب.\nاختار تكون المستخدم،\nمش الضحية.\n#farha_moumen_shaban\n#Socialmedia" },
      url:     ""
    },
    {
      title:   { ar: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:", en: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٥ يناير ٢٠٢٦", en: "January 5, 2026" },
      image:   "assets/img/archive/post02_1.jpg",
      excerpt: { ar: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:", en: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:" },
      text:    { ar: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:\nعايز أغير إيه؟ وعايز أبقى أحسن في إيه\n.\n.\nبس في حاجة أساسية ناس كتير بتغفل عنها، وهي علاقتنا بالسوشيال ميديا.\nإحنا بقينا نبدأ يومنا بالموبايل ونختمه بالموبايل،\nScroll من غير هدف، ساعات بتعدي، وطاقة بتضيع، وفي الآخر نحس إن اليوم خلص وإحنا ما عملناش حاجة حقيقية.\nخليني أكون صريح معاك:\nالسوشيال ميديا مش وحشة، ومش حلوة على طول.\nهي أداة… وانت اللي بتحدد هتستخدمها إزاي.\nمميزاتها كبيرة:\nتواصل مع ناس من كل مكان\nفرص شغل وتعلم\nمحتوى تعليمي\nأفكار وتجارب مختلفة\nلكن عيوبها أكبر لما نسيبها من غير تحكم:\nضياع وقت\nتشتت ذهني\nمقارنة مستمرة بالغير\nضغط نفسي من غير ما نحس\nإدمان يخليك تمسك الموبايل حتى وانت مش محتاجه\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالمشكلة الحقيقية مش في السوشيال ميديا،\nالمشكلة إننا بقينا نستخدمها كهرب من الواقع بدل ما تكون وسيلة تخدمنا.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاسأل نفسك بصراحة:\nآخر مرة قعدت ساعة على السوشيال ميديا، استفدت بإيه؟\nهل قربتك من أهدافك ولا بعدتك؟\nهل خرجت منها بطاقة ولا بإرهاق؟\nلو الإجابة مش مريحة، يبقى لازم تقف وقفة حقيقية مع نفسك.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nبداية السنة الجديدة فرصة ممتازة إنك:\nتعيد ترتيب أولوياتك\nتتحكم في وقتك\nوتسترجع تركيزك\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمش مطلوب منك تقفل كل حساباتك،\nالمطلوب إنك تستخدم بوعي.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالبوست الجاي هعرفك علي خطوات هتساعدك انك تستخدم السوشيال ميديا بوعي اكتر\n#farha_moumen_shaban\n#Socialmedia", en: "مع بداية سنة جديدة، طبيعي كل واحد فينا بيفكر:\nعايز أغير إيه؟ وعايز أبقى أحسن في إيه\n.\n.\nبس في حاجة أساسية ناس كتير بتغفل عنها، وهي علاقتنا بالسوشيال ميديا.\nإحنا بقينا نبدأ يومنا بالموبايل ونختمه بالموبايل،\nScroll من غير هدف، ساعات بتعدي، وطاقة بتضيع، وفي الآخر نحس إن اليوم خلص وإحنا ما عملناش حاجة حقيقية.\nخليني أكون صريح معاك:\nالسوشيال ميديا مش وحشة، ومش حلوة على طول.\nهي أداة… وانت اللي بتحدد هتستخدمها إزاي.\nمميزاتها كبيرة:\nتواصل مع ناس من كل مكان\nفرص شغل وتعلم\nمحتوى تعليمي\nأفكار وتجارب مختلفة\nلكن عيوبها أكبر لما نسيبها من غير تحكم:\nضياع وقت\nتشتت ذهني\nمقارنة مستمرة بالغير\nضغط نفسي من غير ما نحس\nإدمان يخليك تمسك الموبايل حتى وانت مش محتاجه\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالمشكلة الحقيقية مش في السوشيال ميديا،\nالمشكلة إننا بقينا نستخدمها كهرب من الواقع بدل ما تكون وسيلة تخدمنا.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاسأل نفسك بصراحة:\nآخر مرة قعدت ساعة على السوشيال ميديا، استفدت بإيه؟\nهل قربتك من أهدافك ولا بعدتك؟\nهل خرجت منها بطاقة ولا بإرهاق؟\nلو الإجابة مش مريحة، يبقى لازم تقف وقفة حقيقية مع نفسك.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nبداية السنة الجديدة فرصة ممتازة إنك:\nتعيد ترتيب أولوياتك\nتتحكم في وقتك\nوتسترجع تركيزك\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمش مطلوب منك تقفل كل حساباتك،\nالمطلوب إنك تستخدم بوعي.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالبوست الجاي هعرفك علي خطوات هتساعدك انك تستخدم السوشيال ميديا بوعي اكتر\n#farha_moumen_shaban\n#Socialmedia" },
      url:     ""
    },
    {
      title:   { ar: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «", en: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٦ أغسطس ٢٠٢٥", en: "August 6, 2025" },
      image:   "assets/img/archive/post11_1.jpg",
      excerpt: { ar: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «", en: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «" },
      text:    { ar: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «\n.\n.\n.\nلو سألتك: إيه أكتر حاجة ممكن تضيع مستقبلك؟\nالإجابة ببساطة: التسويف.\nالتسويف سرق من ناس كتير أجمل سنين عمرهم\nفجأة تلاقي نفسك عديت الـ30 ولسه بتحاول تبدأ من أول وجديد\nكتاب \"القضاء على التسويف\" لـ عدنان عنتر وضح المشكلة من جذورها، وقدم خطة عملية بـ 20 خطوة تساعدك فعلاً تبدأ وتكمل.\nأول حاجة لازم تعرفها:\nمش كل تأجيل اسمه تسويف.\nومش كل مسوف كسول، لكن كل كسول أكيد بيسوف\nأسباب التسويف كتير، أهمها:\nمفيش رؤية واضحة.\nالخوف من الفشل أو النقد.\nالسعي للكمال بشكل مرضي.\nالكسل والخمول (أحيانًا بسبب مشاكل نفسية أو صحية).\nوهم إن لسه في وقت!\nالحل؟ الكتاب قدم خطوات واضحة، منها:\nحدد رؤيتك وأهدافك.\nكسر أهدافك الكبيرة لمهام صغيرة يومية.\nراقب سلوكك وكافئ نفسك على أي تقدم.\nاحذف، فوض، أو جمّع المهام لو تقدر.\nوافتكر دايماً: \"قليل دائم خير من كثير منقطع\".\nأهم خطوة؟\nابدأ دلوقتي... مش بعد شوية\n#التسويف #تنمية_ذاتية #إدارة_الوقت #ابدأ_الآن #كتاب_ملخص #عدنان_عنتر #قوة_الإنجاز #مكافحة_التسويف #نصائح_حياتية#farha_moumen_shaban", en: "» كل تسويف هو تأجيل ..وليس كل تأجيل هو تسويف «\n.\n.\n.\nلو سألتك: إيه أكتر حاجة ممكن تضيع مستقبلك؟\nالإجابة ببساطة: التسويف.\nالتسويف سرق من ناس كتير أجمل سنين عمرهم\nفجأة تلاقي نفسك عديت الـ30 ولسه بتحاول تبدأ من أول وجديد\nكتاب \"القضاء على التسويف\" لـ عدنان عنتر وضح المشكلة من جذورها، وقدم خطة عملية بـ 20 خطوة تساعدك فعلاً تبدأ وتكمل.\nأول حاجة لازم تعرفها:\nمش كل تأجيل اسمه تسويف.\nومش كل مسوف كسول، لكن كل كسول أكيد بيسوف\nأسباب التسويف كتير، أهمها:\nمفيش رؤية واضحة.\nالخوف من الفشل أو النقد.\nالسعي للكمال بشكل مرضي.\nالكسل والخمول (أحيانًا بسبب مشاكل نفسية أو صحية).\nوهم إن لسه في وقت!\nالحل؟ الكتاب قدم خطوات واضحة، منها:\nحدد رؤيتك وأهدافك.\nكسر أهدافك الكبيرة لمهام صغيرة يومية.\nراقب سلوكك وكافئ نفسك على أي تقدم.\nاحذف، فوض، أو جمّع المهام لو تقدر.\nوافتكر دايماً: \"قليل دائم خير من كثير منقطع\".\nأهم خطوة؟\nابدأ دلوقتي... مش بعد شوية\n#التسويف #تنمية_ذاتية #إدارة_الوقت #ابدأ_الآن #كتاب_ملخص #عدنان_عنتر #قوة_الإنجاز #مكافحة_التسويف #نصائح_حياتية#farha_moumen_shaban" },
      url:     ""
    },
    {
      title:   { ar: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟", en: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٨ أبريل ٢٠٢٥", en: "April 8, 2025" },
      image:   "assets/img/archive/post18_1.jpg",
      excerpt: { ar: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟", en: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟" },
      text:    { ar: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟\n.\n.\n.\nفي كل مكان بنسمع جملة:\nاتبع شغفك، واشتغل في الحاجة اللي بتحبها، وهتكون سعيد للأبد\nلكن هل الكلام ده حقيقي؟\nهل فعلاً أي حد بيشتغل في شغفه بيكون ناجح ومستقر؟\nولا دي مجرد خدعة؟\n....................................\nفي الواقع، فكرة \"الشغف هو الحل لكل شيء\" ممكن تكون أكبر خدعة وقعنا فيها.\nمش معنى إنك بتحب حاجة، إنك تقدر تحولها لمصدر دخل مستقر.\nومش كل الناس عندهم رفاهية اختيار شغلهم بناءً على الشغف بس.\n....................................\nالنهاردة هنتكلم عن الحقيقة وراء خدعة الشغف، الفرق بين العمل من أجل الشغف والعمل من أجل الحياة، وإزاي تقدر تلاقي التوازن الصح بينهم.\n---\nأولًا: ليه فكرة \"الشغف هو الحل\" ممكن تكون خدعة؟\nالشغف بيتغير مع الوقت:\nاللي بتحبه النهاردة، ممكن بعد ٥ سنين تلاقي نفسك زهقت منه.\nتخيل إنك بنيت مستقبلك كله على حاجة معينة، وبعدين اكتشفت إنك مش بتحبها بنفس الدرجة؟\nمثال:\nشخص كان بيحب التصوير، وقرر يشتغل مصور، وبعد فترة اكتشف إنه فقد الحماس، وبقى مجرد ضغط شغل عادي.\n....................................\nمش كل شغف مربح أو مطلوب في السوق:\nممكن تحب حاجة، لكن السوق مش محتاجها، أو المنافسة فيها شرسة جداً، أو مش هتقدر توفر ليك دخل ثابت.\nمثال:\nشخص بيحب الرسم التقليدي، لكن ماقدرش يلاقي فرص كفاية تجيبله دخل كويس، فاضطر يشتغل في مجال مختلف.\n....................................\nلما الشغف يبقى شغل، ممكن يتحول لعبء:\nفيه فرق كبير بين إنك تعمل حاجة بتحبها وقت ما تحب، وإنك تكون مجبر تعملها عشان ده مصدر رزقك.\nمثال:\nحد بيحب الكتابة، لكن لما بدأ يشتغل ككاتب، لقى نفسه مضطر يكتب عن مواضيع مش بيحبها، ويلتزم بمواعيد تسليم صارمة، فبقى يشعر بالإجهاد بدل المتعة.\n....................................\nالظروف والتحمل المالي بيفرقوا:\nمش كل حد عنده رفاهية إنه يبدأ مشروع في شغفه، أو ياخد وقت عشان يطور نفسه فيه.\nناس كتير محتاجة دخل ثابت عشان تعيش، فمش هينفع يراهن على حاجة غير مضمونة.\nمثال:\nشخص عنده مسؤوليات مالية، مش هيقدر يسيب شغله الحالي عشان يجري ورا شغفه اللي مش واضح إذا كان هيجيب فلوس ولا لأ.\n........................................................................\nثانياً : الفرق بين العمل من أجل الشغف والعمل من أجل الحياة\nالعمل من أجل الشغف\nده لما يكون شغلك هو الحاجة اللي بتحبها، وبتستمتع بيها حتى لو فيها صعوبات.\nالمميزات:\nمتعة وإبداع في الشغل.\nدافع داخلي قوي للتطور.\nإحساس بالإنجاز لما تعمل حاجة بتحبها.\nالعيوب:\nمش دايماً بيكون مربح أو مستقر.\nممكن يتحول لضغط نفسي لو أصبح مصدر رزقك الوحيد.\nمحتاج وقت طويل عشان يتحول لمصدر دخل كافي.\nمثال:\nحد بيحب المزيكا، وقرر يكون موسيقي مستقل، لكنه بيواجه صعوبة في تحقيق دخل ثابت، فاضطر يشتغل شغل إضافي عشان يغطي مصاريفه.\n....................................................................\nالعمل من أجل الحياة\nده لما يكون الشغل مجرد وسيلة لتحقيق الاستقرار المادي، حتى لو مش الحاجة اللي بتحبها.\nالمميزات:\nمصدر دخل ثابت.\nبيديك أمان وظيفي وحياة مستقرة.\nمش شرط تحبه، المهم إنك بتعرف تعمل المطلوب.\nالعيوب:\nممكن يكون ممل .\nممكن تحس إنك مضطر تشتغل حاجة مش بتحبها لمجرد الفلوس.\nأحياناً بيأخذ وقتك وجهدك بالكامل، فتنسى شغفك.\nمثال:\nحد بيشتغل في وظيفة إدارية، مش حاببها لكنها بتوفر له حياة مستقرة، فبيقدر في وقت فراغه يمارس شغفه في التصوير.\n........................................................................\nثالثاً: إزاي تلاقي التوازن بين الشغف والعمل؟\nمش لازم يكون شغفك هو شغلك الأساسي:\nممكن تشتغل في وظيفة مستقرة، وتخصص وقت لشغفك كهواية أو مشروع جانبي.\nفكر في مجالات تجمع بين الشغف والدخل:\nدور على مجالات تقدر تحقق فيها توازن بين الشغف والاستقرار المادي.\nاتعلم مهارات تضمن لك دخل حتى لو بعيد عن شغفك:\nمش غلط يكون عندك وظيفة توفر لك أمان مادي، وفي نفس الوقت تشتغل على شغفك في وقت فراغك.\nجرب قبل ما تاخد خطوة كبيرة:\nقبل ما تسيب شغلك وتبدأ حاجة جديدة، جربها بشكل جانبي الأول، وشوف إذا كانت فعلاً مناسبة ليك كمهنة ولا لأ.\n........................................................................\nالخلاصة: مش كل حاجة لازم تبقى شغف\nالشغف لوحده مش كفاية، لازم يكون فيه واقعية.\nمش شرط تشتغل في اللي بتحبه، لكن ممكن تلاقي توازن بين الشغف والاستقرار.\nالشغف مش ضمان للنجاح، لكن الشطارة إنك تلاقي طريقة تخلي شغلك وحياتك متوازنين.\nمش لازم تشتغل في اللي بتحبه، لكن لازم تلاقي طريقة تخليك تحب اللي بتعمله، أو على الأقل تستفيد منه بأفضل طريقة\n#farha_moumen_shaban\n1", en: "خدعة الشغف.. هل لازم تشتغل في اللي بتحبه؟\n.\n.\n.\nفي كل مكان بنسمع جملة:\nاتبع شغفك، واشتغل في الحاجة اللي بتحبها، وهتكون سعيد للأبد\nلكن هل الكلام ده حقيقي؟\nهل فعلاً أي حد بيشتغل في شغفه بيكون ناجح ومستقر؟\nولا دي مجرد خدعة؟\n....................................\nفي الواقع، فكرة \"الشغف هو الحل لكل شيء\" ممكن تكون أكبر خدعة وقعنا فيها.\nمش معنى إنك بتحب حاجة، إنك تقدر تحولها لمصدر دخل مستقر.\nومش كل الناس عندهم رفاهية اختيار شغلهم بناءً على الشغف بس.\n....................................\nالنهاردة هنتكلم عن الحقيقة وراء خدعة الشغف، الفرق بين العمل من أجل الشغف والعمل من أجل الحياة، وإزاي تقدر تلاقي التوازن الصح بينهم.\n---\nأولًا: ليه فكرة \"الشغف هو الحل\" ممكن تكون خدعة؟\nالشغف بيتغير مع الوقت:\nاللي بتحبه النهاردة، ممكن بعد ٥ سنين تلاقي نفسك زهقت منه.\nتخيل إنك بنيت مستقبلك كله على حاجة معينة، وبعدين اكتشفت إنك مش بتحبها بنفس الدرجة؟\nمثال:\nشخص كان بيحب التصوير، وقرر يشتغل مصور، وبعد فترة اكتشف إنه فقد الحماس، وبقى مجرد ضغط شغل عادي.\n....................................\nمش كل شغف مربح أو مطلوب في السوق:\nممكن تحب حاجة، لكن السوق مش محتاجها، أو المنافسة فيها شرسة جداً، أو مش هتقدر توفر ليك دخل ثابت.\nمثال:\nشخص بيحب الرسم التقليدي، لكن ماقدرش يلاقي فرص كفاية تجيبله دخل كويس، فاضطر يشتغل في مجال مختلف.\n....................................\nلما الشغف يبقى شغل، ممكن يتحول لعبء:\nفيه فرق كبير بين إنك تعمل حاجة بتحبها وقت ما تحب، وإنك تكون مجبر تعملها عشان ده مصدر رزقك.\nمثال:\nحد بيحب الكتابة، لكن لما بدأ يشتغل ككاتب، لقى نفسه مضطر يكتب عن مواضيع مش بيحبها، ويلتزم بمواعيد تسليم صارمة، فبقى يشعر بالإجهاد بدل المتعة.\n....................................\nالظروف والتحمل المالي بيفرقوا:\nمش كل حد عنده رفاهية إنه يبدأ مشروع في شغفه، أو ياخد وقت عشان يطور نفسه فيه.\nناس كتير محتاجة دخل ثابت عشان تعيش، فمش هينفع يراهن على حاجة غير مضمونة.\nمثال:\nشخص عنده مسؤوليات مالية، مش هيقدر يسيب شغله الحالي عشان يجري ورا شغفه اللي مش واضح إذا كان هيجيب فلوس ولا لأ.\n........................................................................\nثانياً : الفرق بين العمل من أجل الشغف والعمل من أجل الحياة\nالعمل من أجل الشغف\nده لما يكون شغلك هو الحاجة اللي بتحبها، وبتستمتع بيها حتى لو فيها صعوبات.\nالمميزات:\nمتعة وإبداع في الشغل.\nدافع داخلي قوي للتطور.\nإحساس بالإنجاز لما تعمل حاجة بتحبها.\nالعيوب:\nمش دايماً بيكون مربح أو مستقر.\nممكن يتحول لضغط نفسي لو أصبح مصدر رزقك الوحيد.\nمحتاج وقت طويل عشان يتحول لمصدر دخل كافي.\nمثال:\nحد بيحب المزيكا، وقرر يكون موسيقي مستقل، لكنه بيواجه صعوبة في تحقيق دخل ثابت، فاضطر يشتغل شغل إضافي عشان يغطي مصاريفه.\n....................................................................\nالعمل من أجل الحياة\nده لما يكون الشغل مجرد وسيلة لتحقيق الاستقرار المادي، حتى لو مش الحاجة اللي بتحبها.\nالمميزات:\nمصدر دخل ثابت.\nبيديك أمان وظيفي وحياة مستقرة.\nمش شرط تحبه، المهم إنك بتعرف تعمل المطلوب.\nالعيوب:\nممكن يكون ممل .\nممكن تحس إنك مضطر تشتغل حاجة مش بتحبها لمجرد الفلوس.\nأحياناً بيأخذ وقتك وجهدك بالكامل، فتنسى شغفك.\nمثال:\nحد بيشتغل في وظيفة إدارية، مش حاببها لكنها بتوفر له حياة مستقرة، فبيقدر في وقت فراغه يمارس شغفه في التصوير.\n........................................................................\nثالثاً: إزاي تلاقي التوازن بين الشغف والعمل؟\nمش لازم يكون شغفك هو شغلك الأساسي:\nممكن تشتغل في وظيفة مستقرة، وتخصص وقت لشغفك كهواية أو مشروع جانبي.\nفكر في مجالات تجمع بين الشغف والدخل:\nدور على مجالات تقدر تحقق فيها توازن بين الشغف والاستقرار المادي.\nاتعلم مهارات تضمن لك دخل حتى لو بعيد عن شغفك:\nمش غلط يكون عندك وظيفة توفر لك أمان مادي، وفي نفس الوقت تشتغل على شغفك في وقت فراغك.\nجرب قبل ما تاخد خطوة كبيرة:\nقبل ما تسيب شغلك وتبدأ حاجة جديدة، جربها بشكل جانبي الأول، وشوف إذا كانت فعلاً مناسبة ليك كمهنة ولا لأ.\n........................................................................\nالخلاصة: مش كل حاجة لازم تبقى شغف\nالشغف لوحده مش كفاية، لازم يكون فيه واقعية.\nمش شرط تشتغل في اللي بتحبه، لكن ممكن تلاقي توازن بين الشغف والاستقرار.\nالشغف مش ضمان للنجاح، لكن الشطارة إنك تلاقي طريقة تخلي شغلك وحياتك متوازنين.\nمش لازم تشتغل في اللي بتحبه، لكن لازم تلاقي طريقة تخليك تحب اللي بتعمله، أو على الأقل تستفيد منه بأفضل طريقة\n#farha_moumen_shaban\n1" },
      url:     ""
    },
    {
      title:   { ar: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"", en: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٦ أبريل ٢٠٢٥", en: "April 6, 2025" },
      image:   "assets/img/archive/post19_1.jpg",
      excerpt: { ar: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"", en: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"" },
      text:    { ar: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"\n.\n.\n.\nفي يوم من الأيام، حد قالك إن الحب هو الحاجة الوحيدة اللي بتخلي أي علاقة تستمر؟\nالحقيقة إن ده أكبر كدبة سمعناها عن العلاقات\nالحب مهم، لكنه مش كفاية لوحده.. لأن في علاقات بتبدأ بحب قوي، ومع ذلك بتنتهي بخيبة أمل... ليه؟\n....................................\nأسباب فشل العلاقات رغم وجود الحب:\nقلة التفاهم والاحترام :\nالحب ممكن يخليك تتحمل شوية اختلافات، لكن لو كل يوم فيه سوء تفاهم، أو كل طرف شايف إنه الصح والتاني الغلط، العلاقة بتتحول لمعركة مش لشراكة\nمثال: حد في العلاقة بيحب الخصوصية والمساحة الشخصية، والتاني بيحب يكون متواجد طول الوقت.. لو مفيش تفاهم، ده هيحس بالإهمال، والتاني هيحس بالخنقة\n....................................\nالتواصل الضعيف :\nأوقات كتير المشاكل مش بتكون في الفعل نفسه، لكن في عدم القدرة على التعبير عنه، أو في سوء فهم الكلام والتصرفات\nمثال:\nواحد زعلان ومتضايق، لكن بدل ما يعبر عن اللي مضايقه، بيقرر يتجاهل الطرف التاني.. التاني بيحس إنه مرفوض، فبيبدأ يبعد هو كمان.. وهنا تبدأ المسافات تكبر من غير ما حد ياخد باله\n....................................\nالتوقعات الغير واقعية :\nمشكلتنا في الحب إننا بنتوقع حاجات مش حقيقية\nبنتوقع إن الشخص اللي معانا يكون مثالي، يقرأ أفكارنا، يفهمنا بدون ما نتكلم، يفضل يحبنا بنفس الطريقة للأبد.. لكن الحقيقة إن كلنا بنتغير مع الوقت، والضغوط بتأثر علينا\nمثال:\nحد بيتوقع إن شريكه يهتم بيه طول الوقت زي أول العلاقة، لكن بعد فترة، ضغوط الشغل أو الظروف بتغير الأولويات.. لو مفيش تفاهم، هيبدأ الشك والاتهامات\n....................................\nفقدان التقدير والاهتمام\nالعلاقات مش بس حب وكلام جميل في البداية، العلاقة محتاجة اهتمام وتقدير مستمر، لأن الإهمال بيقتل المشاعر ببطء\nمثال:\nلو حد في العلاقة دايماً هو اللي بيبادر بالاهتمام، والتاني بيتعامل كأن ده حق مكتسب.. في يوم هيتعب، وهيبدأ يحس إنه مش مقدر، ووقتها العلاقة هتبدأ تنهار\n....................................\nالتحكم والغيرة الزيادة\nالغيرة مطلوبة، لكن لما تتحول لشك وتحكم، بتخنق العلاقة\nكل واحد ليه حياته الشخصية، لو العلاقة بقت كلها قيود ومراقبة، الطرف التاني هيبدأ يحس بالضغط وهيفكر في الانسحاب\nمثال:\nحد بيتصل بشريكه ١٠ مرات في اليوم لمجرد التأكد هو فين، أو بيدخل يشوف آخر ظهور على واتساب كل شوية.. ده مش حب، ده عدم ثقة\n....................................\nاختلاف الأهداف والقيم\nممكن نحب شخص جداً، لكن لو قيمنا مختلفة، هنفضل في صراع\nالحب مبيخليناش نتقبل حاجة ضد مبادئنا، ولو استمرينا في العلاقة، هيكون فيه ضغط نفسي رهيب\nمثال:\nواحد بيحلم بالسفر والاستقرار بره البلد، والتاني عايز يفضل جنب أهله.. لو مفيش نقطة التقاء، الحب لوحده مش هيحل المشكلة\n....................................\nالخلاصة: الحب وحده مش كفاية\nعشان العلاقة تنجح، محتاجة حاجات تانية مع الحب:\nتفاهم واحترام\nتواصل واضح وصريح\nاهتمام مستمر وتقدير\nاحترام المساحة الشخصية\nأهداف مشتركة وتفاهم على المستقبل\nالحب زي العربية، محتاج بنزين عشان تمشي، والوقود هنا هو الاحترام، التفاهم، والاهتمام\n#farha_moumen_shaban", en: "\"الحب مش كفاية.. ليه العلاقات بتبوظ؟\"\n.\n.\n.\nفي يوم من الأيام، حد قالك إن الحب هو الحاجة الوحيدة اللي بتخلي أي علاقة تستمر؟\nالحقيقة إن ده أكبر كدبة سمعناها عن العلاقات\nالحب مهم، لكنه مش كفاية لوحده.. لأن في علاقات بتبدأ بحب قوي، ومع ذلك بتنتهي بخيبة أمل... ليه؟\n....................................\nأسباب فشل العلاقات رغم وجود الحب:\nقلة التفاهم والاحترام :\nالحب ممكن يخليك تتحمل شوية اختلافات، لكن لو كل يوم فيه سوء تفاهم، أو كل طرف شايف إنه الصح والتاني الغلط، العلاقة بتتحول لمعركة مش لشراكة\nمثال: حد في العلاقة بيحب الخصوصية والمساحة الشخصية، والتاني بيحب يكون متواجد طول الوقت.. لو مفيش تفاهم، ده هيحس بالإهمال، والتاني هيحس بالخنقة\n....................................\nالتواصل الضعيف :\nأوقات كتير المشاكل مش بتكون في الفعل نفسه، لكن في عدم القدرة على التعبير عنه، أو في سوء فهم الكلام والتصرفات\nمثال:\nواحد زعلان ومتضايق، لكن بدل ما يعبر عن اللي مضايقه، بيقرر يتجاهل الطرف التاني.. التاني بيحس إنه مرفوض، فبيبدأ يبعد هو كمان.. وهنا تبدأ المسافات تكبر من غير ما حد ياخد باله\n....................................\nالتوقعات الغير واقعية :\nمشكلتنا في الحب إننا بنتوقع حاجات مش حقيقية\nبنتوقع إن الشخص اللي معانا يكون مثالي، يقرأ أفكارنا، يفهمنا بدون ما نتكلم، يفضل يحبنا بنفس الطريقة للأبد.. لكن الحقيقة إن كلنا بنتغير مع الوقت، والضغوط بتأثر علينا\nمثال:\nحد بيتوقع إن شريكه يهتم بيه طول الوقت زي أول العلاقة، لكن بعد فترة، ضغوط الشغل أو الظروف بتغير الأولويات.. لو مفيش تفاهم، هيبدأ الشك والاتهامات\n....................................\nفقدان التقدير والاهتمام\nالعلاقات مش بس حب وكلام جميل في البداية، العلاقة محتاجة اهتمام وتقدير مستمر، لأن الإهمال بيقتل المشاعر ببطء\nمثال:\nلو حد في العلاقة دايماً هو اللي بيبادر بالاهتمام، والتاني بيتعامل كأن ده حق مكتسب.. في يوم هيتعب، وهيبدأ يحس إنه مش مقدر، ووقتها العلاقة هتبدأ تنهار\n....................................\nالتحكم والغيرة الزيادة\nالغيرة مطلوبة، لكن لما تتحول لشك وتحكم، بتخنق العلاقة\nكل واحد ليه حياته الشخصية، لو العلاقة بقت كلها قيود ومراقبة، الطرف التاني هيبدأ يحس بالضغط وهيفكر في الانسحاب\nمثال:\nحد بيتصل بشريكه ١٠ مرات في اليوم لمجرد التأكد هو فين، أو بيدخل يشوف آخر ظهور على واتساب كل شوية.. ده مش حب، ده عدم ثقة\n....................................\nاختلاف الأهداف والقيم\nممكن نحب شخص جداً، لكن لو قيمنا مختلفة، هنفضل في صراع\nالحب مبيخليناش نتقبل حاجة ضد مبادئنا، ولو استمرينا في العلاقة، هيكون فيه ضغط نفسي رهيب\nمثال:\nواحد بيحلم بالسفر والاستقرار بره البلد، والتاني عايز يفضل جنب أهله.. لو مفيش نقطة التقاء، الحب لوحده مش هيحل المشكلة\n....................................\nالخلاصة: الحب وحده مش كفاية\nعشان العلاقة تنجح، محتاجة حاجات تانية مع الحب:\nتفاهم واحترام\nتواصل واضح وصريح\nاهتمام مستمر وتقدير\nاحترام المساحة الشخصية\nأهداف مشتركة وتفاهم على المستقبل\nالحب زي العربية، محتاج بنزين عشان تمشي، والوقود هنا هو الاحترام، التفاهم، والاهتمام\n#farha_moumen_shaban" },
      url:     ""
    },
    {
      title:   { ar: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"", en: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٤ أبريل ٢٠٢٥", en: "April 4, 2025" },
      image:   "assets/img/archive/post20_1.jpg",
      excerpt: { ar: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"", en: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"" },
      text:    { ar: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"\n.\n.\n.\nخليني أسألك سؤال بسيط: لو معاك مليون جنيه دلوقتي، هل هتحل كل مشاكلك؟\nغالباً أول إجابة هتكون: \"أكيد طبعاً\"، بس خليني أوضح لك حاجة.. الفلوس مش العصاية السحرية اللي هتغير حياتك، ولو كانت هي الحل، مكنش شفنا ناس أغنياء بيعانوا من نفس المشاكل اللي بتواجهك دلوقتي\n....................................\nالفلوس مش هي العصا السحرية\nالفلوس ممكن تفتح لك أبواب، بس لو أنت مش مستعد، مش هتعرف تدخل منها أصلاً\nالفكرة مش إنك تحتاج فلوس عشان تتحرك، الفكرة إنك تتحرك وبعدها الفلوس هتلاقي طريقها ليك\n....................................\nمثال للبنات:\nبتحلمي تبدأي مشروعك، وبتقولي: \"لو معايا فلوس، كنت بدأت على طول\"\nطيب خليني أسألك:\nهل عندك خطة واضحة؟\nهل درستي السوق؟\nهل عندك مهارات تسويق؟\nلو الإجابة \"لأ\"، فالمشكلة مش في الفلوس، المشكلة إنك مش مستعدة\n....................................\nمثال للشباب:\nبتقول: \"مش لاقي فرصة شغل كويسة، محتاج فلوس آخد كورسات\"\nطيب النت مليان كورسات مجانية، يوتيوب حرفياً جامعة مفتوحة لأي حد عايز يتعلم، في ناس بدأت من الصفر ووصلت لأعلى المناصب، الفرق إنهم ركزوا على الحلول بدل ما يعلقوا فشلهم على الفلوس\n....................................\nالحل؟ مش سحري، لكنه بسيط\nغير طريقة تفكيرك :\nبدل ما تسأل \"إزاي أجيب فلوس؟\"\nاسأل \"إزاي أستغل اللي معايا بأفضل طريقة؟\"\nاستغل الموارد اللي حواليك :\nالنت مليان فرص، التطوع بيكسبك خبرة، التعلم الذاتي بقا أسهل من أي وقت فات\nابدأ حتى لو مش جاهز تمامًا :\nالنجاح مش بيجي وانت قاعد بتخطط، النجاح بيجي وانت بتجرب وتعدل على خطتك وانت ماشي\n....................................\nلو الفلوس بتحل كل حاجة، ليه لسه في ناس أغنياء بيشتكوا من حياتهم؟؟\n....................................\nالخلاصة:\nالمشكلة عمرها ما كانت الفلوس، المشكلة كانت دايماً في الطريقة اللي بتشوف بيها الأمور\nالفلوس بتساعدك تتحرك، لكن اللي بيمشي في الطريق هو انت.. مش فلوسك\n#farha_moumen_shaban\n1", en: "\"مشكلتك مش حلها فلوس.. المشكلة حلها فيك\"\n.\n.\n.\nخليني أسألك سؤال بسيط: لو معاك مليون جنيه دلوقتي، هل هتحل كل مشاكلك؟\nغالباً أول إجابة هتكون: \"أكيد طبعاً\"، بس خليني أوضح لك حاجة.. الفلوس مش العصاية السحرية اللي هتغير حياتك، ولو كانت هي الحل، مكنش شفنا ناس أغنياء بيعانوا من نفس المشاكل اللي بتواجهك دلوقتي\n....................................\nالفلوس مش هي العصا السحرية\nالفلوس ممكن تفتح لك أبواب، بس لو أنت مش مستعد، مش هتعرف تدخل منها أصلاً\nالفكرة مش إنك تحتاج فلوس عشان تتحرك، الفكرة إنك تتحرك وبعدها الفلوس هتلاقي طريقها ليك\n....................................\nمثال للبنات:\nبتحلمي تبدأي مشروعك، وبتقولي: \"لو معايا فلوس، كنت بدأت على طول\"\nطيب خليني أسألك:\nهل عندك خطة واضحة؟\nهل درستي السوق؟\nهل عندك مهارات تسويق؟\nلو الإجابة \"لأ\"، فالمشكلة مش في الفلوس، المشكلة إنك مش مستعدة\n....................................\nمثال للشباب:\nبتقول: \"مش لاقي فرصة شغل كويسة، محتاج فلوس آخد كورسات\"\nطيب النت مليان كورسات مجانية، يوتيوب حرفياً جامعة مفتوحة لأي حد عايز يتعلم، في ناس بدأت من الصفر ووصلت لأعلى المناصب، الفرق إنهم ركزوا على الحلول بدل ما يعلقوا فشلهم على الفلوس\n....................................\nالحل؟ مش سحري، لكنه بسيط\nغير طريقة تفكيرك :\nبدل ما تسأل \"إزاي أجيب فلوس؟\"\nاسأل \"إزاي أستغل اللي معايا بأفضل طريقة؟\"\nاستغل الموارد اللي حواليك :\nالنت مليان فرص، التطوع بيكسبك خبرة، التعلم الذاتي بقا أسهل من أي وقت فات\nابدأ حتى لو مش جاهز تمامًا :\nالنجاح مش بيجي وانت قاعد بتخطط، النجاح بيجي وانت بتجرب وتعدل على خطتك وانت ماشي\n....................................\nلو الفلوس بتحل كل حاجة، ليه لسه في ناس أغنياء بيشتكوا من حياتهم؟؟\n....................................\nالخلاصة:\nالمشكلة عمرها ما كانت الفلوس، المشكلة كانت دايماً في الطريقة اللي بتشوف بيها الأمور\nالفلوس بتساعدك تتحرك، لكن اللي بيمشي في الطريق هو انت.. مش فلوسك\n#farha_moumen_shaban\n1" },
      url:     ""
    },
    {
      title:   { ar: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك", en: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٢ أبريل ٢٠٢٥", en: "April 2, 2025" },
      image:   "assets/img/archive/post21_1.jpg",
      excerpt: { ar: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك", en: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك" },
      text:    { ar: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك\n.\n.\n.\nعمرك حسيت إنك دايماً بتقع في نفس المشكلة؟\nبتتعامل مع ناس بتظلمك، بتواجه مواقف مش عادلة، وكل مرة بتقول: \"ليه بيحصل معايا كده؟\" ممكن تكون الإجابة أبسط مما تتخيل، بس الحقيقة اللي محدش بيقولها لك هي:\nمشكلتك مش فيهم بس.. ممكن تكون فيك كمان\n....................................\nليه بنشوف نفس المشاكل بتتكرر؟\nفي حياتنا، دايماً بنحاول ندور على حد نلومه.. الأهل، الصحاب، الشغل، الظروف، المجتمع\nلكن الحقيقة إننا في كتير من الأوقات بنكون إحنا السبب في تكرار نفس الأخطاء، سواء كان بعلمنا أو بدون قصد.\n....................................\nمثال للبنات:\nبتحسي إن كل العلاقات اللي بتدخليها بتنتهي بنفس الطريقة؟\nإنك دايماً بتتعرفي على حد في الأول يكون مهتم وبعدها يهملك؟\nممكن تكون المشكلة مش فيهم بس، ممكن يكون عندك نمط معين في اختيار الأشخاص أو طريقة تعامل بتدي إشارات غلط بدون ما تحسي.\n....................................\nمثال للشباب:\nحسيت قبل كده إنك مهما غيرت شغلك، برضو مش بتترقى أو مش بتاخد فرص كويسة؟\nيمكن الموضوع مش بس إن مديرك ظالم، يمكن تكون مش بتطور نفسك كفاية، أو بتتجنب المسؤوليات اللي تثبت إنك تستحق الترقية.\n....................................\nإزاي تعرف إذا كنت جزء من المشكلة؟\nاسأل نفسك: هل كل الناس بتعاملني بنفس الطريقة؟\nلو الإجابة \"أيوه\"، فده معناه إن في نمط معين عندك بيخلي الناس يتصرفوا كده معاك.\nهل بكرر نفس القرارات بدون ما آخد بالي؟\nلو كل مرة بختار نفس النوعية من الناس، أو بتعامل بنفس الأسلوب، طبيعي إني ألاقي نفس النتيجة.\nهل أنا فعلاً بحاول أفهم المشكلة ولا بدور على شماعة؟\nلأن الاعتراف بالمشكلة هو أول خطوة لحلها.\n....................................\nطب الحل؟ إزاي أغير ده؟\nراقب تصرفاتك بوعي: مش كل الناس حواليك غلط، حاول تلاحظ ردود أفعالك وسلوكياتك وتأثيرها على الآخرين.\nغير الطريقة اللي بتختار بيها الناس والمواقف: جربي (أو جرب) تقرب من أشخاص مختلفين، خد قرارات جديدة، اختبر نفسك في ظروف جديدة.\nاسأل ناس محايدة عن رأيهم: ممكن حد قريب منك يلاحظ فيك حاجة إنت مش واخد بالك منها.\nطور نفسك باستمرار: سواء كان على المستوى الشخصي أو العملي، النجاح مش حظ، النجاح قرارات صغيرة بتاخدها كل يوم.\n....................................\nكلمة أخيرة:\nمش معنى إنك جزء من المشكلة إنك أنت المشكلة\nكلنا بنتعلم وبنتطور، وأكبر قوة عندك هي قدرتك على التغيير.\nاختياراتك النهارده هي اللي بتحدد مستقبلك بكرة.. فهل هتفضل تكرر نفس الأخطاء، ولا هتبدأ تاخد قرارات مختلفة؟\n#farha_moumen_shaban", en: "هل مشكلتك فيك ولا فيهم؟ الحقيقة اللي محدش بيقولها لك\n.\n.\n.\nعمرك حسيت إنك دايماً بتقع في نفس المشكلة؟\nبتتعامل مع ناس بتظلمك، بتواجه مواقف مش عادلة، وكل مرة بتقول: \"ليه بيحصل معايا كده؟\" ممكن تكون الإجابة أبسط مما تتخيل، بس الحقيقة اللي محدش بيقولها لك هي:\nمشكلتك مش فيهم بس.. ممكن تكون فيك كمان\n....................................\nليه بنشوف نفس المشاكل بتتكرر؟\nفي حياتنا، دايماً بنحاول ندور على حد نلومه.. الأهل، الصحاب، الشغل، الظروف، المجتمع\nلكن الحقيقة إننا في كتير من الأوقات بنكون إحنا السبب في تكرار نفس الأخطاء، سواء كان بعلمنا أو بدون قصد.\n....................................\nمثال للبنات:\nبتحسي إن كل العلاقات اللي بتدخليها بتنتهي بنفس الطريقة؟\nإنك دايماً بتتعرفي على حد في الأول يكون مهتم وبعدها يهملك؟\nممكن تكون المشكلة مش فيهم بس، ممكن يكون عندك نمط معين في اختيار الأشخاص أو طريقة تعامل بتدي إشارات غلط بدون ما تحسي.\n....................................\nمثال للشباب:\nحسيت قبل كده إنك مهما غيرت شغلك، برضو مش بتترقى أو مش بتاخد فرص كويسة؟\nيمكن الموضوع مش بس إن مديرك ظالم، يمكن تكون مش بتطور نفسك كفاية، أو بتتجنب المسؤوليات اللي تثبت إنك تستحق الترقية.\n....................................\nإزاي تعرف إذا كنت جزء من المشكلة؟\nاسأل نفسك: هل كل الناس بتعاملني بنفس الطريقة؟\nلو الإجابة \"أيوه\"، فده معناه إن في نمط معين عندك بيخلي الناس يتصرفوا كده معاك.\nهل بكرر نفس القرارات بدون ما آخد بالي؟\nلو كل مرة بختار نفس النوعية من الناس، أو بتعامل بنفس الأسلوب، طبيعي إني ألاقي نفس النتيجة.\nهل أنا فعلاً بحاول أفهم المشكلة ولا بدور على شماعة؟\nلأن الاعتراف بالمشكلة هو أول خطوة لحلها.\n....................................\nطب الحل؟ إزاي أغير ده؟\nراقب تصرفاتك بوعي: مش كل الناس حواليك غلط، حاول تلاحظ ردود أفعالك وسلوكياتك وتأثيرها على الآخرين.\nغير الطريقة اللي بتختار بيها الناس والمواقف: جربي (أو جرب) تقرب من أشخاص مختلفين، خد قرارات جديدة، اختبر نفسك في ظروف جديدة.\nاسأل ناس محايدة عن رأيهم: ممكن حد قريب منك يلاحظ فيك حاجة إنت مش واخد بالك منها.\nطور نفسك باستمرار: سواء كان على المستوى الشخصي أو العملي، النجاح مش حظ، النجاح قرارات صغيرة بتاخدها كل يوم.\n....................................\nكلمة أخيرة:\nمش معنى إنك جزء من المشكلة إنك أنت المشكلة\nكلنا بنتعلم وبنتطور، وأكبر قوة عندك هي قدرتك على التغيير.\nاختياراتك النهارده هي اللي بتحدد مستقبلك بكرة.. فهل هتفضل تكرر نفس الأخطاء، ولا هتبدأ تاخد قرارات مختلفة؟\n#farha_moumen_shaban" },
      url:     ""
    },
    {
      title:   { ar: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم", en: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٣ فبراير ٢٠٢٥", en: "February 13, 2025" },
      image:   "assets/img/archive/post28_1.jpg",
      excerpt: { ar: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم", en: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم" },
      text:    { ar: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم\n.\n.\n.\n\"مش كل حاجة في دور الأب والأم بتتعلق بالماديات... الاهتمام، الاحتواء، والاستماع هما اللي بيصنعوا الفرق الحقيقي.\nالأذية النفسية أحيانًا بتيجي من أقرب الناس لينا، وده بيأثر علينا أكتر من أي حاجة تانية.\nاسمعوا ولادكم، حسوا بيهم، وافتكروا إن دوركم مش بس مسؤولية، لكنه حب ورعاية حقيقية.\n\"\n#farha_moumen_shaban\n#دور_الأهل #الاحتواء_مش_رفاهية #اسمعوا_ولادكم #الدعم_النفسي\n", en: "دور الأهل مش فلوس بس... الاهتمام والاستماع حق لأبنائكم\n.\n.\n.\n\"مش كل حاجة في دور الأب والأم بتتعلق بالماديات... الاهتمام، الاحتواء، والاستماع هما اللي بيصنعوا الفرق الحقيقي.\nالأذية النفسية أحيانًا بتيجي من أقرب الناس لينا، وده بيأثر علينا أكتر من أي حاجة تانية.\nاسمعوا ولادكم، حسوا بيهم، وافتكروا إن دوركم مش بس مسؤولية، لكنه حب ورعاية حقيقية.\n\"\n#farha_moumen_shaban\n#دور_الأهل #الاحتواء_مش_رفاهية #اسمعوا_ولادكم #الدعم_النفسي\n" },
      url:     ""
    },
    {
      title:   { ar: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟", en: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٢٢ يناير ٢٠٢٥", en: "January 22, 2025" },
      image:   "assets/img/archive/post37_1.jpg",
      excerpt: { ar: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟", en: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟" },
      text:    { ar: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟\n.\n.\n.\nالرياضة مش بس بتفيد جسمك، كمان بتأثر بشكل إيجابي على عقلك.\n\nمن تحسين المزاج والقدرة على التركيز لزيادة مستوى الطاقة، فوائد الرياضة كتير ومتنوعة.\nلو ضمنت الرياضة في روتينك، هتحس بفارق كبير في حياتك اليومية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nفوائد الرياضة للعقل والجسم:\nتحسين الصحة الجسدية: تقوية العضلات، تحسين اللياقة البدنية، والحفاظ على الوزن المثالي.\nتقليل التوتر والقلق: ممارسة الرياضة بتساعد في إفراز هرمونات السعادة زي الأندورفين.\nزيادة التركيز والإنتاجية: الرياضة بتساعد على تنشيط الدورة الدموية وبالتالي تحسين التركيز.\nتحسين النوم: الرياضة بتنظم مواعيد النوم وتساعدك تنام بشكل أعمق وأكثر راحة.\nتعزيز الثقة بالنفس: الجسم السليم بيساعد على تحسين الصورة الذاتية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالرياضة مش بس لجسمك، دي لصحة عقلك كمان\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتاسك :\nاكتبوا 3 عناوين مختلفة للبوست\nحاولوا تكون العناوين جذابة وتشجع الناس على التفاعل والقراءة\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nشاركوا العناوين في الكومنتات، وأنا هساعدكم لو محتاجين أفكار إضافية\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "فوائد الرياضة للعقل والجسم: ليه لازم تدمجيها في روتينك اليومي؟\n.\n.\n.\nالرياضة مش بس بتفيد جسمك، كمان بتأثر بشكل إيجابي على عقلك.\n\nمن تحسين المزاج والقدرة على التركيز لزيادة مستوى الطاقة، فوائد الرياضة كتير ومتنوعة.\nلو ضمنت الرياضة في روتينك، هتحس بفارق كبير في حياتك اليومية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nفوائد الرياضة للعقل والجسم:\nتحسين الصحة الجسدية: تقوية العضلات، تحسين اللياقة البدنية، والحفاظ على الوزن المثالي.\nتقليل التوتر والقلق: ممارسة الرياضة بتساعد في إفراز هرمونات السعادة زي الأندورفين.\nزيادة التركيز والإنتاجية: الرياضة بتساعد على تنشيط الدورة الدموية وبالتالي تحسين التركيز.\nتحسين النوم: الرياضة بتنظم مواعيد النوم وتساعدك تنام بشكل أعمق وأكثر راحة.\nتعزيز الثقة بالنفس: الجسم السليم بيساعد على تحسين الصورة الذاتية.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالرياضة مش بس لجسمك، دي لصحة عقلك كمان\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتاسك :\nاكتبوا 3 عناوين مختلفة للبوست\nحاولوا تكون العناوين جذابة وتشجع الناس على التفاعل والقراءة\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nشاركوا العناوين في الكومنتات، وأنا هساعدكم لو محتاجين أفكار إضافية\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "سر محدش هيقولك عليه", en: "سر محدش هيقولك عليه" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٢١ يناير ٢٠٢٥", en: "January 21, 2025" },
      image:   "assets/img/archive/post38_1.jpg",
      excerpt: { ar: "سر محدش هيقولك عليه", en: "سر محدش هيقولك عليه" },
      text:    { ar: "سر محدش هيقولك عليه\n.\n.\n.\nالعنوان الجذاب :\nمش بس مجرد كلمات، ده أول خطوة في جذب انتباه المتابعين وتوجيههم لمحتواك.\nيعني لو لقيت عنوان يشد الانتباه، هتضمن إن الناس هيفتحوا البوست أو المقال علشان يشوفوا إيه اللي جوا.\nالعنوان هو اللي بيخلي الناس تفكر قبل ما يتابعوا المحتوى.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nليه العنوان الجذاب مهم؟\nالعنوان هو البوابة الأولى للمحتوى بتاعك.\nلو كان جذاب، هيسحب القارئ ليه وهيخليه حابب يقرأ اكتر.\nالعنوان هو العامل اللي يفرق بين النجاح أو الفشل في جذب المتابعين\n.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nنصائح لكتابة عنوان جذاب:\nكون واضح ومباشرة: خلي العنوان بسيط وواضح عشان المتابع يعرف بالضبط إيه اللي هيتعلمه أو هيفيده من البوست.\nاستخدم الأسئلة: الأسئلة بتثير الفضول.\nزي \"إزاي تكتسبي مهارات جديدة بسرعة؟\"\n\nاستخدم الأرقام: الناس بتفضل العناوين اللي فيها أرقام، لأنها بتدي إحساس بالترتيب وسهولة الفهم.\nزي \"5 خطوات لكتابة عنوان قوي\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nهل عايزة تجذبي انتباه جمهورك؟ 7 أسرار لكتابة عناوين لا تقاوم\nده عنوان مش بس جذاب، ده بيعرض حل عملي وبيثير الفضول.\nخلي عناوينك دايماً ذو قيمة وجاذبية علشان تضمن تفاعل قوي\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتاسك :\nاختار/ي موضوع من المواضيع اللي بتحب/ي تكتب/ي عنها، واعمل/ي ليه عنوان جذاب باستخدام النصائح اللي اتكلمنا عنها في البوست ده\nشاركيني العنوان في التعليقات، وأنا هساعدك لو محتاجة تعديلات أو أفكار إضافية\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "سر محدش هيقولك عليه\n.\n.\n.\nالعنوان الجذاب :\nمش بس مجرد كلمات، ده أول خطوة في جذب انتباه المتابعين وتوجيههم لمحتواك.\nيعني لو لقيت عنوان يشد الانتباه، هتضمن إن الناس هيفتحوا البوست أو المقال علشان يشوفوا إيه اللي جوا.\nالعنوان هو اللي بيخلي الناس تفكر قبل ما يتابعوا المحتوى.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nليه العنوان الجذاب مهم؟\nالعنوان هو البوابة الأولى للمحتوى بتاعك.\nلو كان جذاب، هيسحب القارئ ليه وهيخليه حابب يقرأ اكتر.\nالعنوان هو العامل اللي يفرق بين النجاح أو الفشل في جذب المتابعين\n.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nنصائح لكتابة عنوان جذاب:\nكون واضح ومباشرة: خلي العنوان بسيط وواضح عشان المتابع يعرف بالضبط إيه اللي هيتعلمه أو هيفيده من البوست.\nاستخدم الأسئلة: الأسئلة بتثير الفضول.\nزي \"إزاي تكتسبي مهارات جديدة بسرعة؟\"\n\nاستخدم الأرقام: الناس بتفضل العناوين اللي فيها أرقام، لأنها بتدي إحساس بالترتيب وسهولة الفهم.\nزي \"5 خطوات لكتابة عنوان قوي\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nهل عايزة تجذبي انتباه جمهورك؟ 7 أسرار لكتابة عناوين لا تقاوم\nده عنوان مش بس جذاب، ده بيعرض حل عملي وبيثير الفضول.\nخلي عناوينك دايماً ذو قيمة وجاذبية علشان تضمن تفاعل قوي\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nتاسك :\nاختار/ي موضوع من المواضيع اللي بتحب/ي تكتب/ي عنها، واعمل/ي ليه عنوان جذاب باستخدام النصائح اللي اتكلمنا عنها في البوست ده\nشاركيني العنوان في التعليقات، وأنا هساعدك لو محتاجة تعديلات أو أفكار إضافية\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ", en: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٧ يناير ٢٠٢٥", en: "January 17, 2025" },
      image:   "assets/img/archive/post42_1.jpg",
      excerpt: { ar: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ", en: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ" },
      text:    { ar: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ\n\n.\n.\n.\nليه القراءة والبحث مهمين جداً ؟\nقبل ما تبدأ تكتب أي حاجة، اسأل نفسك: إيه اللي عندي أقدر أقدمه للناس؟\nالقراءة بتفتح دماغك لأفكار جديدة.\nوقت ما تقرأ في مجالك، هتعرف إيه اللي الناس محتاجاه، وتبقى جاهز تجاوب على أسئلتهم.\nالبحث هو سلاحك السري، مش كل حاجة بنكتبها من خيالنا، المصادر الموثوقة والأمثلة الواقعية هتخلي كلامك أقوى.\nمثال بسيط:\nلو بتكتب عن تنظيم الوقت، اقرأ كتاب زي (إدارة الوقت)، أو أبحث عن قصص نجاح لأشخاص استفادوا من جدول يومي منظم.\nهتلاقي أفكار واقعية تستخدمها في كتاباتك.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nأدوات مجانية هتساعدك تبدأ\nلو مبتدئ وعايز أدوات سهلة توفر عليك وقت ومجهود، جرب الحاجات دي:\nGoogle Docs:\nعشان تكتب وتنظم أفكارك أونلاين ببساطة.\nGrammarly:\nبيصحح الأخطاء اللغوية والنحوية ويوضح إزاي تطور أسلوبك.\nنصيحة : لما تكتب، ركز على لغة سهلة وكلمات بتلمس القارئ، وابعد عن المصطلحات المعقدة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تخلي كتاباتك ملفتة؟\nاستخدم قصص قصيرة أو أمثلة واقعية تربط الفكرة بالواقع.\nأكتب بأسلوب بسيط وخاطب القارئ كأنه صاحبك.\nركز على العناوين القوية اللي تجذب الانتباه (زي العنوان ده\n).\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاختصر نصيحة النهارده:\nلو عايز الناس تهتم بكتاباتك، اسأل نفسك دائماً:\nهل اللي بكتبه هيضيف ليهم؟\nوابدأ بـ: قراءة، بحث، وأدوات بسيطة\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n", en: "سر الكتابة الناجحة: اقرأ، أبحث، وابدأ\n\n.\n.\n.\nليه القراءة والبحث مهمين جداً ؟\nقبل ما تبدأ تكتب أي حاجة، اسأل نفسك: إيه اللي عندي أقدر أقدمه للناس؟\nالقراءة بتفتح دماغك لأفكار جديدة.\nوقت ما تقرأ في مجالك، هتعرف إيه اللي الناس محتاجاه، وتبقى جاهز تجاوب على أسئلتهم.\nالبحث هو سلاحك السري، مش كل حاجة بنكتبها من خيالنا، المصادر الموثوقة والأمثلة الواقعية هتخلي كلامك أقوى.\nمثال بسيط:\nلو بتكتب عن تنظيم الوقت، اقرأ كتاب زي (إدارة الوقت)، أو أبحث عن قصص نجاح لأشخاص استفادوا من جدول يومي منظم.\nهتلاقي أفكار واقعية تستخدمها في كتاباتك.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nأدوات مجانية هتساعدك تبدأ\nلو مبتدئ وعايز أدوات سهلة توفر عليك وقت ومجهود، جرب الحاجات دي:\nGoogle Docs:\nعشان تكتب وتنظم أفكارك أونلاين ببساطة.\nGrammarly:\nبيصحح الأخطاء اللغوية والنحوية ويوضح إزاي تطور أسلوبك.\nنصيحة : لما تكتب، ركز على لغة سهلة وكلمات بتلمس القارئ، وابعد عن المصطلحات المعقدة.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تخلي كتاباتك ملفتة؟\nاستخدم قصص قصيرة أو أمثلة واقعية تربط الفكرة بالواقع.\nأكتب بأسلوب بسيط وخاطب القارئ كأنه صاحبك.\nركز على العناوين القوية اللي تجذب الانتباه (زي العنوان ده\n).\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nاختصر نصيحة النهارده:\nلو عايز الناس تهتم بكتاباتك، اسأل نفسك دائماً:\nهل اللي بكتبه هيضيف ليهم؟\nوابدأ بـ: قراءة، بحث، وأدوات بسيطة\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي\n" },
      url:     ""
    },
    {
      title:   { ar: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية ا", en: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية ا" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٥ يناير ٢٠٢٥", en: "January 15, 2025" },
      image:   "assets/img/archive/post44_1.jpg",
      excerpt: { ar: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية ا", en: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية ا" },
      text:    { ar: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية انك تتخصص في مجال معين\n.\nليه التخصص مهم؟\nوقت ما بتختاري مجال محدد لكتابة المحتوى، بتكوني قادرة تقدمي قيمة حقيقية لجمهورك.\nالناس دايماً بتدور علي خبراء في مجالات معينة، مش مجرد شخص بيكتب معلومات عامة.\nلما تكوني متخصصة، هتكوني مصدر موثوق فيه للجمهور\nـــــــــــــــــــــــــــــــــــــــــ\nإزاي تختاري المجال؟\nحاجة بتحبيها: لو عندك شغف بمجال معين، زي التكنولوجيا أو الموضة، هيكون أسهل ليكي تكتبي محتوى فيه.\nلو بتحبي تقري، ممكن تكتبي محتوى عن الكتب أو الأدب.\nـــــــــــــــــــــــــــــــــــــــــ\nطلب السوق: خلي بالك من المجالات المطلوبة.\nمثلًا، مجالات زي الصحة والعافية، والتسويق الرقمي، والتعليم دايماً بيكونوا في طلب كبير.\nـــــــــــــــــــــــــــــــــــــــــ\nمهاراتك: لو عندك خلفية علمية أو خبرة في مجال معين، هتقدر تكتبي محتوى أكتر احترافية وتكوني فعلاً مميزة فيه.\nـــــــــــــــــــــــــــــــــــــــــ\nأمثلة على المجالات:\nالتكنولوجيا: لو عندك شغف بالتقنية، تكتبي عن الأجهزة الحديثة، البرمجيات، أو الابتكارات الجديدة في المجال\n.\nالصحة والعافية: لو مهتمة باللياقة البدنية أو التغذية السليمة، ممكن تكتبي عن أحدث الأبحاث الطبية أو التمارين الرياضية\n.\nالتسويق الرقمي: لو عندك خبرة في السوشيال ميديا أو تحسين محركات البحث (SEO)، ده مجال واسع بيحتاج محتوى احترافي\n.\nالمالية الشخصية: لو كنتي مهتمة بإدارة الأموال أو الاستثمار، هتكوني قادر على كتابة محتوى يساعد الناس في تحسين وضعهم المالي\n.\nـــــــــــــــــــــــــــــــــــــــــ\nالمهارات اللازمة لكل مجال:\nتكنولوجيا: معرفة بالأدوات التقنية والبرمجيات الحديثة.\nصحة وعافية: خلفية علمية في الصحة، التغذية، أو الرياضة.\nتسويق رقمي: فهم لمنصات السوشيال ميديا والأدوات التحليلية.\nمالية شخصية: معرفة جيدة بالاقتصاد وإدارة الأموال.\nـــــــــــــــــــــــــــــــــــــــــ\nالمهارات مش بتيجي في يوم وليلة، بس لو مشيت خطوة خطوة هتوصل\nـــــــــــــــــــــــــــــــــــــــــ\nلو مش متأكدة من المجال اللي يناسبك، جربي تكتبي في مجالات مختلفة وشوفي إيه الأقرب ليكي، وابدأي تطوري مهاراتك فيه.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "النهاردة هنتكلم عن إزاي تختاري المجال المناسب لكتابة المحتوى، وأهمية انك تتخصص في مجال معين\n.\nليه التخصص مهم؟\nوقت ما بتختاري مجال محدد لكتابة المحتوى، بتكوني قادرة تقدمي قيمة حقيقية لجمهورك.\nالناس دايماً بتدور علي خبراء في مجالات معينة، مش مجرد شخص بيكتب معلومات عامة.\nلما تكوني متخصصة، هتكوني مصدر موثوق فيه للجمهور\nـــــــــــــــــــــــــــــــــــــــــ\nإزاي تختاري المجال؟\nحاجة بتحبيها: لو عندك شغف بمجال معين، زي التكنولوجيا أو الموضة، هيكون أسهل ليكي تكتبي محتوى فيه.\nلو بتحبي تقري، ممكن تكتبي محتوى عن الكتب أو الأدب.\nـــــــــــــــــــــــــــــــــــــــــ\nطلب السوق: خلي بالك من المجالات المطلوبة.\nمثلًا، مجالات زي الصحة والعافية، والتسويق الرقمي، والتعليم دايماً بيكونوا في طلب كبير.\nـــــــــــــــــــــــــــــــــــــــــ\nمهاراتك: لو عندك خلفية علمية أو خبرة في مجال معين، هتقدر تكتبي محتوى أكتر احترافية وتكوني فعلاً مميزة فيه.\nـــــــــــــــــــــــــــــــــــــــــ\nأمثلة على المجالات:\nالتكنولوجيا: لو عندك شغف بالتقنية، تكتبي عن الأجهزة الحديثة، البرمجيات، أو الابتكارات الجديدة في المجال\n.\nالصحة والعافية: لو مهتمة باللياقة البدنية أو التغذية السليمة، ممكن تكتبي عن أحدث الأبحاث الطبية أو التمارين الرياضية\n.\nالتسويق الرقمي: لو عندك خبرة في السوشيال ميديا أو تحسين محركات البحث (SEO)، ده مجال واسع بيحتاج محتوى احترافي\n.\nالمالية الشخصية: لو كنتي مهتمة بإدارة الأموال أو الاستثمار، هتكوني قادر على كتابة محتوى يساعد الناس في تحسين وضعهم المالي\n.\nـــــــــــــــــــــــــــــــــــــــــ\nالمهارات اللازمة لكل مجال:\nتكنولوجيا: معرفة بالأدوات التقنية والبرمجيات الحديثة.\nصحة وعافية: خلفية علمية في الصحة، التغذية، أو الرياضة.\nتسويق رقمي: فهم لمنصات السوشيال ميديا والأدوات التحليلية.\nمالية شخصية: معرفة جيدة بالاقتصاد وإدارة الأموال.\nـــــــــــــــــــــــــــــــــــــــــ\nالمهارات مش بتيجي في يوم وليلة، بس لو مشيت خطوة خطوة هتوصل\nـــــــــــــــــــــــــــــــــــــــــ\nلو مش متأكدة من المجال اللي يناسبك، جربي تكتبي في مجالات مختلفة وشوفي إيه الأقرب ليكي، وابدأي تطوري مهاراتك فيه.\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "النهاردة هنتكلم عن الفرق بين المحتوى", en: "النهاردة هنتكلم عن الفرق بين المحتوى" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٤ يناير ٢٠٢٥", en: "January 14, 2025" },
      image:   "assets/img/archive/post46_1.jpg",
      excerpt: { ar: "النهاردة هنتكلم عن الفرق بين المحتوى", en: "النهاردة هنتكلم عن الفرق بين المحتوى" },
      text:    { ar: "النهاردة هنتكلم عن الفرق بين المحتوى\nوالمحتوى\n، وهنشوف مع بعض مثالين عن نفس الموضوع علشان نقدر نفرق بينهم.\nالموضوع: منتج لتنظيف البشرة\nمحتوى\n:\nجربي منظفنا الطبيعي للبشرة، مكون من أعشاب طبيعية وخاله من المواد الكيميائية\n.\nبيخلي بشرة نقية ومشرقة في أسبوع\n.\nتركيبة فريدة تهتم بصحة بشرتك وتحافظ عليها من أي آثار سلبية.\nـــــــــــــــــــــــــــــــــــــــــ\nمحتوى\n:\nمنتج تنظيف للبشرة.\nللشراء، تواصلوا معنا\nـــــــــــــــــــــــــــــــــــــــــ\nالفرق؟ المحتوى\nبيركز على الفائدة، بيشرح تفاصيل المنتج، ويبين إزاي هيساعد في حل المشكلة.\nكمان بيستخدم كلمات جذابة وتوضح الفرق اللي هيحصل.\nـــــــــــــــــــــــــــــــــــــــــ\nبينما المحتوى\nبسيط جداً، ما فيهوش جاذبية، وما بيشرحش إزاي هيفيد العميل أصلا.\nـــــــــــــــــــــــــــــــــــــــــ\nخلي بالك\nالمحتوى\nهو اللي بيشجع الناس على التفاعل معاك وبيخليهم حابين يشتروا أو يتابعوا أكتر.\nلو حابة تبدأي وتتعلمي إزاي تكتبي محتوى مؤثر، في جروب خاص للتطبيق مع بعض\n\nابعتيلي واتساب علشان نبدأ سوا\n010 05085989\n\"\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "النهاردة هنتكلم عن الفرق بين المحتوى\nوالمحتوى\n، وهنشوف مع بعض مثالين عن نفس الموضوع علشان نقدر نفرق بينهم.\nالموضوع: منتج لتنظيف البشرة\nمحتوى\n:\nجربي منظفنا الطبيعي للبشرة، مكون من أعشاب طبيعية وخاله من المواد الكيميائية\n.\nبيخلي بشرة نقية ومشرقة في أسبوع\n.\nتركيبة فريدة تهتم بصحة بشرتك وتحافظ عليها من أي آثار سلبية.\nـــــــــــــــــــــــــــــــــــــــــ\nمحتوى\n:\nمنتج تنظيف للبشرة.\nللشراء، تواصلوا معنا\nـــــــــــــــــــــــــــــــــــــــــ\nالفرق؟ المحتوى\nبيركز على الفائدة، بيشرح تفاصيل المنتج، ويبين إزاي هيساعد في حل المشكلة.\nكمان بيستخدم كلمات جذابة وتوضح الفرق اللي هيحصل.\nـــــــــــــــــــــــــــــــــــــــــ\nبينما المحتوى\nبسيط جداً، ما فيهوش جاذبية، وما بيشرحش إزاي هيفيد العميل أصلا.\nـــــــــــــــــــــــــــــــــــــــــ\nخلي بالك\nالمحتوى\nهو اللي بيشجع الناس على التفاعل معاك وبيخليهم حابين يشتروا أو يتابعوا أكتر.\nلو حابة تبدأي وتتعلمي إزاي تكتبي محتوى مؤثر، في جروب خاص للتطبيق مع بعض\n\nابعتيلي واتساب علشان نبدأ سوا\n010 05085989\n\"\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟", en: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٣ يناير ٢٠٢٥", en: "January 13, 2025" },
      image:   "assets/img/archive/post47_1.jpg",
      excerpt: { ar: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟", en: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟" },
      text:    { ar: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟\n.\n.\n.\nالجميل في الكتابة إنها مش محصورة على فئة معينة، أي حد ممكن يبدأ.\nسواء كنتي طالبة، موظفة، أو حتى ربة منزل، لو عندك شغف بالكلمات وحب تعبير عن الأفكار، فممكن تكوني كاتبة محتوى\nـــــــــــــــــــــــــــــــــــــــــ\nإيه المهارات اللي هتحتاجيها ككاتبة محتوى؟\nالإبداع:\nالكتابة مش مجرد كلمات مرصوصة جنب بعضها.\nلازم تبتكري وتقدري تفكري في أفكار جديدة تجذب انتباه القارئ\nزي ما بنقول: \"مفيش حاجة مملة زي محاضرات الجامعة\nـــــــــــــــــــــــــــــــــــــــــ\nمهارات البحث:\nالكتابة محتاجة شوية جهد.\nلازم تكوني قادرة على البحث وتحصيل المعلومات بكل دقة.\nمش ضروري تكوني خريجة صحافة عشان تكتبي، لكن لما تجيبي معلومة دقيقة، ده هيخلي الناس يتابعوك ويثقوا فيك.\nـــــــــــــــــــــــــــــــــــــــــ\nالتكيف مع الجمهور:\nلكل جمهور طريقته في التفاعل، والكتابة لازم تتناسب معاه.\nهل جمهورك شباب مهتمين بالتكنولوجيا؟\nولا ناس بتحب الموضة؟\nفكر في كل تفاصيل الجمهور عشان تكتب بالطريقة المناسبة.\nـــــــــــــــــــــــــــــــــــــــــ\nتنظيم الأفكار:\nالكتابة الممتازه هي الكتابة المرتبة\nخلي كلامك واضح وسهل للقارئ، متخليش الجمل طويلة ومعقدة عشان الناس ما يضيعوش وسط المعلومات.\nـــــــــــــــــــــــــــــــــــــــــ\nاستخدام أدوات الكتابة:\nمع الوقت، هتحتاجي تتعلمي شوية أدوات بتساعدك في تحسين المحتوى.\nزي \"Canva\" للتصاميم أو \"Grammarly\" لمراجعة النصوص.\nـــــــــــــــــــــــــــــــــــــــــ\nقصص نجاح لأشخاص بدأوا من الصفر... زيك\nقصة هالة:\nكانت بتشتغل في وظيفة بسيطة، وكان عندها حلم إنها تبدأ شغلها الخاص.\n\nقررت تكتب في مدونة صغيرة عن مواضيع بتهمها، زي القراءة.\nفي البداية، كانت بتكتب مقالات بسيطة ومعندهاش جمهور كبير.\nلكن ما استسلمتش، وبدأت تتعلم ازاي تطور كتابتها وتستخدم تقنيات SEO.\nمرت شهور، وبدأت المدونة تجذب الزوار، وفي النهاية بدأت شركات كبيرة تعرض عليها كتابة محتوى.\nهالة مش بس كاتبة محتوى ناجحة، كمان بتدرب غيرها على الكتابة\nهالة قدرت تبدأ من الصفر، أكيد أنت كمان تقدر\nده كله ممكن يحصل ليكي لو بدأتي صح واشتغلتي على تطوير مهاراتك\nـــــــــــــــــــــــــــــــــــــــــ\nلو حابة تبدأي وتطبقي كل اللي اتعلمتيه ، عملت ليكم جروب خاص للتطب\n010 05085989 010 05085989  عشان اضيفك ونبدأ رحلة النجاح\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "\"هل فكرتي قبل كده إنك ممكن تبقي كاتبة محتوى؟\n.\n.\n.\nالجميل في الكتابة إنها مش محصورة على فئة معينة، أي حد ممكن يبدأ.\nسواء كنتي طالبة، موظفة، أو حتى ربة منزل، لو عندك شغف بالكلمات وحب تعبير عن الأفكار، فممكن تكوني كاتبة محتوى\nـــــــــــــــــــــــــــــــــــــــــ\nإيه المهارات اللي هتحتاجيها ككاتبة محتوى؟\nالإبداع:\nالكتابة مش مجرد كلمات مرصوصة جنب بعضها.\nلازم تبتكري وتقدري تفكري في أفكار جديدة تجذب انتباه القارئ\nزي ما بنقول: \"مفيش حاجة مملة زي محاضرات الجامعة\nـــــــــــــــــــــــــــــــــــــــــ\nمهارات البحث:\nالكتابة محتاجة شوية جهد.\nلازم تكوني قادرة على البحث وتحصيل المعلومات بكل دقة.\nمش ضروري تكوني خريجة صحافة عشان تكتبي، لكن لما تجيبي معلومة دقيقة، ده هيخلي الناس يتابعوك ويثقوا فيك.\nـــــــــــــــــــــــــــــــــــــــــ\nالتكيف مع الجمهور:\nلكل جمهور طريقته في التفاعل، والكتابة لازم تتناسب معاه.\nهل جمهورك شباب مهتمين بالتكنولوجيا؟\nولا ناس بتحب الموضة؟\nفكر في كل تفاصيل الجمهور عشان تكتب بالطريقة المناسبة.\nـــــــــــــــــــــــــــــــــــــــــ\nتنظيم الأفكار:\nالكتابة الممتازه هي الكتابة المرتبة\nخلي كلامك واضح وسهل للقارئ، متخليش الجمل طويلة ومعقدة عشان الناس ما يضيعوش وسط المعلومات.\nـــــــــــــــــــــــــــــــــــــــــ\nاستخدام أدوات الكتابة:\nمع الوقت، هتحتاجي تتعلمي شوية أدوات بتساعدك في تحسين المحتوى.\nزي \"Canva\" للتصاميم أو \"Grammarly\" لمراجعة النصوص.\nـــــــــــــــــــــــــــــــــــــــــ\nقصص نجاح لأشخاص بدأوا من الصفر... زيك\nقصة هالة:\nكانت بتشتغل في وظيفة بسيطة، وكان عندها حلم إنها تبدأ شغلها الخاص.\n\nقررت تكتب في مدونة صغيرة عن مواضيع بتهمها، زي القراءة.\nفي البداية، كانت بتكتب مقالات بسيطة ومعندهاش جمهور كبير.\nلكن ما استسلمتش، وبدأت تتعلم ازاي تطور كتابتها وتستخدم تقنيات SEO.\nمرت شهور، وبدأت المدونة تجذب الزوار، وفي النهاية بدأت شركات كبيرة تعرض عليها كتابة محتوى.\nهالة مش بس كاتبة محتوى ناجحة، كمان بتدرب غيرها على الكتابة\nهالة قدرت تبدأ من الصفر، أكيد أنت كمان تقدر\nده كله ممكن يحصل ليكي لو بدأتي صح واشتغلتي على تطوير مهاراتك\nـــــــــــــــــــــــــــــــــــــــــ\nلو حابة تبدأي وتطبقي كل اللي اتعلمتيه ، عملت ليكم جروب خاص للتطب\n010 05085989 010 05085989  عشان اضيفك ونبدأ رحلة النجاح\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض", en: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٩ يناير ٢٠٢٥", en: "January 9, 2025" },
      image:   "assets/img/archive/post51_1.jpg",
      excerpt: { ar: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض", en: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض" },
      text:    { ar: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض\n.\n.\n.\nيا جماعة الخير، لو عندك موهبة الكلام الكتير (زيي\n)، أو بتحب تقعد تحلل البوستات وتقول: \"كان ممكن يكتبها أحسن، يبقى البوست ده ليك\nخلونا ندخل في المهم ونتكلم عن:\nإيه هي كتابة المحتوى؟\nببساطة، كتابة المحتوى زي لما تحاول تقنع صحابك تخرجوا ع الكافيه اللي بتحبه... لازم كلامك يبقى مرتب ومقنع\nكتابة المحتوى هي فن تحويل الأفكار لكلام مكتوب يشد الناس ويفهمهم ويخليهم يكملوا للآخر، مهما كان الموضوع (حتى لو طريقة عمل الشاي\n)\n-----------------------------------------\nليه كتابة المحتوى مهمة في عصر \"الشير\"؟\nبصراحة، العصر ده كله ضغط... ضغط شير، لايك، وكومنت.\n\nفلو محتواك مش قوي، هيعدي كأنك مش موجود\n-----------------------------------------\nكتابة المحتوى بتساعدك في:\nتوصيل فكرتك بوضوح (بدل ما تقعد تقول: أنا كان قصدي... لا لأ قصدي التاني )\nتبني هويتك الرقمية وتسيب بصمة (مش بس في قلوب الناس، كمان في تريندات السوشيال)\nتجذب الانتباه وسط زحمة البوستات (يعني تخطف الأضواء كده زي نجم الشباك)\n-----------------------------------------\nأنواع المحتوى اللي ممكن تتعلمها:\nحاجات تكتبها عشان تعلم الناس (مش تفتي، علم بجد يا باشا )\nكلام جذاب يخلي الناس تعملك لايك وشير.\nسكريبتات للفيديوهات اللي هتخلي الناس تقول: \"عاش يا مبدع.\n-----------------------------------------\nالسلسلة دي معمولة مخصوص عشانك يا مبدع/ة\nهتتعلم الأساسيات، هتطبق معايا، وهتطلع كاتب محتوى مميز\n(ايوه مميز، محتواك هيتكلم عنك).\nتابعني وخليك معايا خطوة بخطوة، عشان نوصل مع بعض لمحتوى يشد الناس ويحقق اللي في دماغك\n-----------------------------------------\nلو حابب تكون في الجروب وتطبق كل كلمة استفدتها من البوست، ابعت على الرقم\n010 05085989 على واتساب: اسمك الثلاثي عربي وكتابة محتوى.\nمستنيك عشان تبدأ أول خطوة في مشوار النجاح\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي", en: "محتوى بمليون دولار؟ تعالوا نتعلم مع بعض\n.\n.\n.\nيا جماعة الخير، لو عندك موهبة الكلام الكتير (زيي\n)، أو بتحب تقعد تحلل البوستات وتقول: \"كان ممكن يكتبها أحسن، يبقى البوست ده ليك\nخلونا ندخل في المهم ونتكلم عن:\nإيه هي كتابة المحتوى؟\nببساطة، كتابة المحتوى زي لما تحاول تقنع صحابك تخرجوا ع الكافيه اللي بتحبه... لازم كلامك يبقى مرتب ومقنع\nكتابة المحتوى هي فن تحويل الأفكار لكلام مكتوب يشد الناس ويفهمهم ويخليهم يكملوا للآخر، مهما كان الموضوع (حتى لو طريقة عمل الشاي\n)\n-----------------------------------------\nليه كتابة المحتوى مهمة في عصر \"الشير\"؟\nبصراحة، العصر ده كله ضغط... ضغط شير، لايك، وكومنت.\n\nفلو محتواك مش قوي، هيعدي كأنك مش موجود\n-----------------------------------------\nكتابة المحتوى بتساعدك في:\nتوصيل فكرتك بوضوح (بدل ما تقعد تقول: أنا كان قصدي... لا لأ قصدي التاني )\nتبني هويتك الرقمية وتسيب بصمة (مش بس في قلوب الناس، كمان في تريندات السوشيال)\nتجذب الانتباه وسط زحمة البوستات (يعني تخطف الأضواء كده زي نجم الشباك)\n-----------------------------------------\nأنواع المحتوى اللي ممكن تتعلمها:\nحاجات تكتبها عشان تعلم الناس (مش تفتي، علم بجد يا باشا )\nكلام جذاب يخلي الناس تعملك لايك وشير.\nسكريبتات للفيديوهات اللي هتخلي الناس تقول: \"عاش يا مبدع.\n-----------------------------------------\nالسلسلة دي معمولة مخصوص عشانك يا مبدع/ة\nهتتعلم الأساسيات، هتطبق معايا، وهتطلع كاتب محتوى مميز\n(ايوه مميز، محتواك هيتكلم عنك).\nتابعني وخليك معايا خطوة بخطوة، عشان نوصل مع بعض لمحتوى يشد الناس ويحقق اللي في دماغك\n-----------------------------------------\nلو حابب تكون في الجروب وتطبق كل كلمة استفدتها من البوست، ابعت على الرقم\n010 05085989 على واتساب: اسمك الثلاثي عربي وكتابة محتوى.\nمستنيك عشان تبدأ أول خطوة في مشوار النجاح\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي" },
      url:     ""
    },
    {
      title:   { ar: "جمعه مباركة عليكم جميعاً في", en: "جمعه مباركة عليكم جميعاً في" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٢٧ ديسمبر ٢٠٢٤", en: "December 27, 2024" },
      image:   "assets/img/archive/post56_1.jpg",
      excerpt: { ar: "جمعه مباركة عليكم جميعاً في", en: "جمعه مباركة عليكم جميعاً في" },
      text:    { ar: "جمعه مباركة عليكم جميعاً في\n\n.\n.\nالنهاردة هبدأ معاكم أول جزء من سلسلتنا الجديدة \"30 بوست\" اللي هتكون مليانة أسئلة، تدريبات، معلومات، ونصايح هتفيدكم بشكل كبير في حياتك\nوأول سؤال معانا: إيه العادات اليومية اللي بتعملها علشان توصل للي عايز تحققه؟\nيعني لو عايز تبقى بطل في الشغل، ولا تكسر الدنيا في الدراسة، ولا حتى تكبر عضلاتك في الجيم أو تبدأ في مجال...\nشاركوني عاداتكم اللي بتساعدكم تحققوا أهدافكم\nمنتظره كومنت منك لطيف يا عزيزي عشان نتعلم كلنا من بعض\n#farha_moumen_shaban\n3", en: "جمعه مباركة عليكم جميعاً في\n\n.\n.\nالنهاردة هبدأ معاكم أول جزء من سلسلتنا الجديدة \"30 بوست\" اللي هتكون مليانة أسئلة، تدريبات، معلومات، ونصايح هتفيدكم بشكل كبير في حياتك\nوأول سؤال معانا: إيه العادات اليومية اللي بتعملها علشان توصل للي عايز تحققه؟\nيعني لو عايز تبقى بطل في الشغل، ولا تكسر الدنيا في الدراسة، ولا حتى تكبر عضلاتك في الجيم أو تبدأ في مجال...\nشاركوني عاداتكم اللي بتساعدكم تحققوا أهدافكم\nمنتظره كومنت منك لطيف يا عزيزي عشان نتعلم كلنا من بعض\n#farha_moumen_shaban\n3" },
      url:     ""
    },
    {
      title:   { ar: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع", en: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "٩ نوفمبر ٢٠٢٤", en: "November 9, 2024" },
      image:   "",
      excerpt: { ar: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع", en: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع" },
      text:    { ar: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع\n.\n.\n.\nهل فكرت في يوم إنك تكتب إعلانات تجذب الناس وتخليهم يضحكوا؟\nلو مفيش عندك خبرة في الكتابة، ما فيش مشكلة\nفي التحدي ده هنتعلم مع بعض خطوة بخطوة ونحول الكتابة لأسلوب جذاب يجذب الانتباه!\nالتحدي هيكون لمدة 7 أيام، وهنركز على كتابة إعلانات بطريقة جديدة وفكاهية، جذابة.\nكل يوم هنتعلم حاجة جديدة، هحطلكم مصادر تقدروا تِطوّروا بيها مهاراتكم وتطبقوا معانا في التحدي!\nلو مش متأكد لو ده ليك ولا لأ، قول لنفسك: \"ليه لأ؟!\"\nالمحتوى هتتعلم فيه:\nإزاي تكتب إعلانات مميزة وملفتة للنظر .\nاستخدام الميمز والأفيهات المشهورة في الإعلانات.\nإزاي تحول فكرة بسيطة لإعلان مبتكر.\nالمصادر: هبعتلكم مصادر تساعدكم تطوروا من نفسكم!\nلينك الجروب:\nhttps://chat.whatsapp.com/Eu9ycHZQYmvGPOFUY7GGVy\nخليها فرصة لكتابة إعلانات مبتكرة وخفيفة تضيف لمسة كوميدية لعملك\nهل أنت جاهز للتحدي يجميل؟!\n#farha_moumen_shaban\n#f_c_w\n#تحدي_كتابة_اعلانات", en: "تحدي كتابة المحتوى (الإعلانات) – 7 أيام من الإبداع\n.\n.\n.\nهل فكرت في يوم إنك تكتب إعلانات تجذب الناس وتخليهم يضحكوا؟\nلو مفيش عندك خبرة في الكتابة، ما فيش مشكلة\nفي التحدي ده هنتعلم مع بعض خطوة بخطوة ونحول الكتابة لأسلوب جذاب يجذب الانتباه!\nالتحدي هيكون لمدة 7 أيام، وهنركز على كتابة إعلانات بطريقة جديدة وفكاهية، جذابة.\nكل يوم هنتعلم حاجة جديدة، هحطلكم مصادر تقدروا تِطوّروا بيها مهاراتكم وتطبقوا معانا في التحدي!\nلو مش متأكد لو ده ليك ولا لأ، قول لنفسك: \"ليه لأ؟!\"\nالمحتوى هتتعلم فيه:\nإزاي تكتب إعلانات مميزة وملفتة للنظر .\nاستخدام الميمز والأفيهات المشهورة في الإعلانات.\nإزاي تحول فكرة بسيطة لإعلان مبتكر.\nالمصادر: هبعتلكم مصادر تساعدكم تطوروا من نفسكم!\nلينك الجروب:\nhttps://chat.whatsapp.com/Eu9ycHZQYmvGPOFUY7GGVy\nخليها فرصة لكتابة إعلانات مبتكرة وخفيفة تضيف لمسة كوميدية لعملك\nهل أنت جاهز للتحدي يجميل؟!\n#farha_moumen_shaban\n#f_c_w\n#تحدي_كتابة_اعلانات" },
      url:     ""
    },
    {
      title:   { ar: "\" من الفتيات إلى الرائدات \"", en: "\" من الفتيات إلى الرائدات \"" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٨ أكتوبر ٢٠٢٤", en: "October 18, 2024" },
      image:   "",
      excerpt: { ar: "\" من الفتيات إلى الرائدات \"", en: "\" من الفتيات إلى الرائدات \"" },
      text:    { ar: "\" من الفتيات إلى الرائدات \"\n...\n.\n.\n.\n.\n---\nنصائح للبنات تحت سن العشرين\nهتكلم معاكي النهاردة  يا جميلة عن مرحلة مهمة جداً في حياتك يا جميلة\nاتحدي نفسك وخليكي مغامرة\nبلاش تخافي من الفشل لانه جزء من الحياة، جربي حاجات جديدة حتي لو أول تجربة ليكي زي مثلاً (تنزلي جيم أو تتعلمي عزف .... إلخ)، أحب أقولك يا جميلة أن تجاربك لحاجات جديدة هتساعدك أنك تكتشفي مهاراتك، مهما كانت التجربه ناجحة أو لا فا هتساعدك يكون عندك علي الأقل خبره او معرفه\nاختاري علاقات صحية\nاختاري صحابك بعناية، ركزي علي أنك تكوني محاطه بأشخاص إيجابية يدعموكي ويشجعوكي انك تحققي احلامك ، خليكي متأكده أن العلاقات الصحية بتساعدك تعززي ثقتك في نفسك وتنجحي، لازم تكوني علاقات مع ناس عندها نفس اهتماماتك من حيث أنهم عايزين ينجحوا و يحققوا أهدافهم... إلخ\nاستغلي كل الفرص المتاحة\nلو في فرصة شغل أو تطوع في كيان أو منظمة أو فريق استغلي الفرصة لأن ده هيساعدك تكتسبي خبرات، يكون عندك تجارب مع سوق العمل أو إزاي تتعملي مع الاشخاص اللي حواليك، افتكري أن الفرص مش بتتكرر فا كوني جاهزة دايماً عشان تستفادي\nخليكي واثقة في نفسك\nثقتك في نفسك هي أول خطوة عشان تنجحي. اتعلمي انك تؤمني بقدراتك.\nاسمعي نفسك\nافهمي احتياجاتك و اتواصلي مع مشاعرك، خذي وقت للتفكير في كل حاجه بتسعدك وتخليكي مبسوطة .\nتقبلي النقد\nالنقد هو فرصة للتعلم وتحسين نفسك. بلاش تأخدي النقد بشكل سلبي يقلل من ثقتك بنفسك.\nانضمي لفعاليات وأنشطة تطوعية\nالمشاركة في الأنشطة التطوعية بتفتح لكي أبواب جديدة وتساعدك انك تتعرفي على أشخاص جديدة وتطويري مهاراتك، بالإضافة أنها بتعزز من إحساسك بالإنتماء للمجتمع.\nاهتمي بصحتك النفسية\nالصحة النفسية مهمة زي الصحة الجسدية. حافظي على ممارسة التأمل أو اليوغا، أو تقضي وقت في الطبيعة. اتعلمي إزاي تديري ضغوط الحياة بطريقة صحية.\nدربي نفسك على التخطيط\nوضع أهداف وخطط مستقبلية خطوة مهمة. ابدأي بتحديد كل حاجه عايزة توصلي ليهت، وخلي عندك خطوات واضحة عشان توصلي .\nتقبلي نفسك بكل ما فيها\nاعرفي أن كل واحد فينا عنده عيوب ومميزات. اتعلمي تحبي نفسك زي ما انتي وتكوني متصالحة مع عيوبك، و اشتغلي على تطوير نفسك بطريقة إيجابية.\nبلاش تهملي وقتك للترفيه\nاستمتعي بوقتك وخصصي وقت للهوايات اللي بتحبيها. الترفيه بيساعدك أنك تعززي طاقتك.\nكوني دايماً متابعه التطورات الاجتماعية والثقافية\nمواكبة الأخبار والتطورات في العالم هتساعدك انك تفهمي ايه اللي بيحصل حواليكي.\nتجنبي المقارنات\nبلاش تقارني نفسك بالأشخاص اللي حواليكي، كل واحد عنده مسار مختلف. ركزي على تحقيق أهدافك وتطوير نفسك بدلاً من انك تتابعي غيرك وتركزي معاهم اكتر من نفسك.\nاحفظي أسرارك وخصوصياتك\nاتعلمي إزاي تحافظي على أسرارك وتكوني حذرة في مشاركة المعلومات الشخصية. الخصوصية مهمة في بناء العلاقات الصحية.\nاهتمي بمظهرك الخارجي\nحافظي على أن تكوني مرتبة ونظيفة، المظهر بيعكس شخصيتك. اهتمي بعناية بجسمك وصحتك، ده هيقوي ثقتك بنفسك.\nخلي عندك حدود في العلاقات\nاتعلمي إزاي تعملي حدود صحية في علاقاتك. احترام حدودك هيساعدك على الشعور بالأمان وهيعزز من احترام الآخرين لكي.\nكوني دايما متفائلة\nالتفاؤل ليه تأثير إيجابي على حياتك. حاولي تشوفي الجانب المشرق في كل موقف، واشتغلي على تطوير عقلية إيجابية.\nاسمعي لغيرك\nاستفيدي من خبرات الناس اللي عندهم خبره واتعلمي من نصايحهم. الاستماع الجيد ليهم ممكن يفتح لكي آفاق جديدة.\nاحتفلي بإنجازاتك الصغيرة\nاتحفلي بنجاحاتك، مهما كانت صغيرة. الاحتفال بالإنجازات بيعزز من ثقتك و بيشجعك تكملي .\nخليكي حذرة في اختياراتك\nأتأكدي من اتخاذ قرارات صح، سواء في صحاب أو دراسه أو حتى الهوايات. اختياراتك تؤثر على مسار حياتك.\nاتجنبي العلاقات السلبية\nابعدي عن أي شخص هياثر سلبًا على طاقتك وحياتك. حاولي أن تكوني محاطة بأشخاص يدعموكي.\nخليكي مرنة في مواجهة التحديات\nبلاش تخلي التحديات تعيقك، لكن استخدميها كفرص للتعلم و التطوير. المرونة تساعدك على التكيف مع الظروف المختلفة.\nأتعلمي إدارة الوقت\nاتعلمي إزاي تنظمي وقتك بشكل فعال. التخطيط الكويس  هيساعدك على تحقيق أهدافك من غير ضغط.\nبلاش تكوني  أنانيه\nكوني دايما مستعدة أنك تساعدي وتدعمي غيرك. التعاون والتعاطف بيعزز من الروابط الاجتماعية.\n#farha_moumen_shaban\n#تطوير_الذات\n#قصص_ملهمة\n#حياة_مليئة_بالإلهام\n#نجاح_غير_محدود\n#قوة_الفتيات", en: "\" من الفتيات إلى الرائدات \"\n...\n.\n.\n.\n.\n---\nنصائح للبنات تحت سن العشرين\nهتكلم معاكي النهاردة  يا جميلة عن مرحلة مهمة جداً في حياتك يا جميلة\nاتحدي نفسك وخليكي مغامرة\nبلاش تخافي من الفشل لانه جزء من الحياة، جربي حاجات جديدة حتي لو أول تجربة ليكي زي مثلاً (تنزلي جيم أو تتعلمي عزف .... إلخ)، أحب أقولك يا جميلة أن تجاربك لحاجات جديدة هتساعدك أنك تكتشفي مهاراتك، مهما كانت التجربه ناجحة أو لا فا هتساعدك يكون عندك علي الأقل خبره او معرفه\nاختاري علاقات صحية\nاختاري صحابك بعناية، ركزي علي أنك تكوني محاطه بأشخاص إيجابية يدعموكي ويشجعوكي انك تحققي احلامك ، خليكي متأكده أن العلاقات الصحية بتساعدك تعززي ثقتك في نفسك وتنجحي، لازم تكوني علاقات مع ناس عندها نفس اهتماماتك من حيث أنهم عايزين ينجحوا و يحققوا أهدافهم... إلخ\nاستغلي كل الفرص المتاحة\nلو في فرصة شغل أو تطوع في كيان أو منظمة أو فريق استغلي الفرصة لأن ده هيساعدك تكتسبي خبرات، يكون عندك تجارب مع سوق العمل أو إزاي تتعملي مع الاشخاص اللي حواليك، افتكري أن الفرص مش بتتكرر فا كوني جاهزة دايماً عشان تستفادي\nخليكي واثقة في نفسك\nثقتك في نفسك هي أول خطوة عشان تنجحي. اتعلمي انك تؤمني بقدراتك.\nاسمعي نفسك\nافهمي احتياجاتك و اتواصلي مع مشاعرك، خذي وقت للتفكير في كل حاجه بتسعدك وتخليكي مبسوطة .\nتقبلي النقد\nالنقد هو فرصة للتعلم وتحسين نفسك. بلاش تأخدي النقد بشكل سلبي يقلل من ثقتك بنفسك.\nانضمي لفعاليات وأنشطة تطوعية\nالمشاركة في الأنشطة التطوعية بتفتح لكي أبواب جديدة وتساعدك انك تتعرفي على أشخاص جديدة وتطويري مهاراتك، بالإضافة أنها بتعزز من إحساسك بالإنتماء للمجتمع.\nاهتمي بصحتك النفسية\nالصحة النفسية مهمة زي الصحة الجسدية. حافظي على ممارسة التأمل أو اليوغا، أو تقضي وقت في الطبيعة. اتعلمي إزاي تديري ضغوط الحياة بطريقة صحية.\nدربي نفسك على التخطيط\nوضع أهداف وخطط مستقبلية خطوة مهمة. ابدأي بتحديد كل حاجه عايزة توصلي ليهت، وخلي عندك خطوات واضحة عشان توصلي .\nتقبلي نفسك بكل ما فيها\nاعرفي أن كل واحد فينا عنده عيوب ومميزات. اتعلمي تحبي نفسك زي ما انتي وتكوني متصالحة مع عيوبك، و اشتغلي على تطوير نفسك بطريقة إيجابية.\nبلاش تهملي وقتك للترفيه\nاستمتعي بوقتك وخصصي وقت للهوايات اللي بتحبيها. الترفيه بيساعدك أنك تعززي طاقتك.\nكوني دايماً متابعه التطورات الاجتماعية والثقافية\nمواكبة الأخبار والتطورات في العالم هتساعدك انك تفهمي ايه اللي بيحصل حواليكي.\nتجنبي المقارنات\nبلاش تقارني نفسك بالأشخاص اللي حواليكي، كل واحد عنده مسار مختلف. ركزي على تحقيق أهدافك وتطوير نفسك بدلاً من انك تتابعي غيرك وتركزي معاهم اكتر من نفسك.\nاحفظي أسرارك وخصوصياتك\nاتعلمي إزاي تحافظي على أسرارك وتكوني حذرة في مشاركة المعلومات الشخصية. الخصوصية مهمة في بناء العلاقات الصحية.\nاهتمي بمظهرك الخارجي\nحافظي على أن تكوني مرتبة ونظيفة، المظهر بيعكس شخصيتك. اهتمي بعناية بجسمك وصحتك، ده هيقوي ثقتك بنفسك.\nخلي عندك حدود في العلاقات\nاتعلمي إزاي تعملي حدود صحية في علاقاتك. احترام حدودك هيساعدك على الشعور بالأمان وهيعزز من احترام الآخرين لكي.\nكوني دايما متفائلة\nالتفاؤل ليه تأثير إيجابي على حياتك. حاولي تشوفي الجانب المشرق في كل موقف، واشتغلي على تطوير عقلية إيجابية.\nاسمعي لغيرك\nاستفيدي من خبرات الناس اللي عندهم خبره واتعلمي من نصايحهم. الاستماع الجيد ليهم ممكن يفتح لكي آفاق جديدة.\nاحتفلي بإنجازاتك الصغيرة\nاتحفلي بنجاحاتك، مهما كانت صغيرة. الاحتفال بالإنجازات بيعزز من ثقتك و بيشجعك تكملي .\nخليكي حذرة في اختياراتك\nأتأكدي من اتخاذ قرارات صح، سواء في صحاب أو دراسه أو حتى الهوايات. اختياراتك تؤثر على مسار حياتك.\nاتجنبي العلاقات السلبية\nابعدي عن أي شخص هياثر سلبًا على طاقتك وحياتك. حاولي أن تكوني محاطة بأشخاص يدعموكي.\nخليكي مرنة في مواجهة التحديات\nبلاش تخلي التحديات تعيقك، لكن استخدميها كفرص للتعلم و التطوير. المرونة تساعدك على التكيف مع الظروف المختلفة.\nأتعلمي إدارة الوقت\nاتعلمي إزاي تنظمي وقتك بشكل فعال. التخطيط الكويس  هيساعدك على تحقيق أهدافك من غير ضغط.\nبلاش تكوني  أنانيه\nكوني دايما مستعدة أنك تساعدي وتدعمي غيرك. التعاون والتعاطف بيعزز من الروابط الاجتماعية.\n#farha_moumen_shaban\n#تطوير_الذات\n#قصص_ملهمة\n#حياة_مليئة_بالإلهام\n#نجاح_غير_محدود\n#قوة_الفتيات" },
      url:     ""
    },
    {
      title:   { ar: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!", en: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٦ أكتوبر ٢٠٢٤", en: "October 16, 2024" },
      image:   "",
      excerpt: { ar: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!", en: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!" },
      text:    { ar: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!\nعلى مدار الفترة اللي فاتت، اتكلمنا عن مجموعة مواضيع أساسية لكل مصمم جرافيك، زي:\n1. المكونات الأساسية للتصميم: اتعرفنا على العناصر الأساسية زي الخطوط، الألوان، الأشكال، وتناسق العناصر.\n2. اختيار الألوان في التصميم: اتكلمنا عن علم الألوان، تأثير الألوان على المشاعر، وإزاي تختار الألوان المناسبة لكل تصميم.\n3. اختيار الخطوط: اتعرفنا على أهمية الخطوط في توصيل الرسالة، وازاي نختار الأنواع المناسبة بناءً على هدف التصميم.\n4. اختيار الصور في التصميم: شاركتكم نصايح عشان تختاروا الصور بجودة عالية وحقوق الملكية، و تتأكد من التناسق بين الصورة وبقية عناصر التصميم.\nالسلسلة دي كانت خطوة أولى لفهم أساسيات الجرافيك ديزاين، لكن دي مجرد البداية!\nلو حابين تتعمقوا أكتر، تابعوني عشان الجاي هيكون فيه كورسات ومعلومات أكتر لتطوير مهاراتكم.\nمتنسوش تراجعوا البوستات اللي فاتت لو فاتكم أي موضوع!\n#farha_moumen_shaban #تصميم_جرافيك #أساسيات_التصميم #تعليم_التصميم #إبداع #احتراف_التصميم #فن_التصميم", en: "وصلنا لنهاية سلسلة تعليم أساسيات الجرافيك ديزاين!\nعلى مدار الفترة اللي فاتت، اتكلمنا عن مجموعة مواضيع أساسية لكل مصمم جرافيك، زي:\n1. المكونات الأساسية للتصميم: اتعرفنا على العناصر الأساسية زي الخطوط، الألوان، الأشكال، وتناسق العناصر.\n2. اختيار الألوان في التصميم: اتكلمنا عن علم الألوان، تأثير الألوان على المشاعر، وإزاي تختار الألوان المناسبة لكل تصميم.\n3. اختيار الخطوط: اتعرفنا على أهمية الخطوط في توصيل الرسالة، وازاي نختار الأنواع المناسبة بناءً على هدف التصميم.\n4. اختيار الصور في التصميم: شاركتكم نصايح عشان تختاروا الصور بجودة عالية وحقوق الملكية، و تتأكد من التناسق بين الصورة وبقية عناصر التصميم.\nالسلسلة دي كانت خطوة أولى لفهم أساسيات الجرافيك ديزاين، لكن دي مجرد البداية!\nلو حابين تتعمقوا أكتر، تابعوني عشان الجاي هيكون فيه كورسات ومعلومات أكتر لتطوير مهاراتكم.\nمتنسوش تراجعوا البوستات اللي فاتت لو فاتكم أي موضوع!\n#farha_moumen_shaban #تصميم_جرافيك #أساسيات_التصميم #تعليم_التصميم #إبداع #احتراف_التصميم #فن_التصميم" },
      url:     ""
    },
    {
      title:   { ar: "إزاي تختار الصور المناسبة في التصميم؟", en: "إزاي تختار الصور المناسبة في التصميم؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٥ أكتوبر ٢٠٢٤", en: "October 15, 2024" },
      image:   "",
      excerpt: { ar: "إزاي تختار الصور المناسبة في التصميم؟", en: "إزاي تختار الصور المناسبة في التصميم؟" },
      text:    { ar: "إزاي تختار الصور المناسبة في التصميم؟\n.\n.\n.\nالنهاردة هنتكلم عن عنصر مهم جدًا في التصميم الجرافيكي، وهو اختيار الصور المناسبة.\nالصور بتعتبر واحدة من أقوى الوسائل البصرية اللي بتعزز رسالتك وتخلي التصميم أكتر جاذبية.\nالنهاردة هشرحلكم إزاي تختاروا الصور الصح لتصميماتكم، وإيه اللي لازم تاخدوا بالكم منه.\n1. جودة الصورة:\nأول حاجة لازم تتأكدوا منها هي جودة الصورة.\nالصور بجودة عالية بتدي انطباع احترافي للتصميم وبتخلي المظهر العام متماسك.\nالصور اللي جودتها ضعيفه أو فيها بكسلة بتقلل من قيمة التصميم.\nنصيحة: حاولوا تستخدموا صور بدقة 300 DPI أو أكتر لو التصميم هيكون للطباعة.\nأما للتصميمات الرقمية، 72 DPI كافية.\n2. أهمية الصلة بالموضوع:\nالصور اللي بتستخدموها لازم تكون متعلقة بالرسالة اللي عايزين توصلوها.\nمثلًا، لو التصميم بيكون عن الطبيعة أو البيئة، لازم تختاروا صور خضرة، أشجار، أو مشاهد طبيعية.\nنصيحة: الصور اللي بتختاروها لازم تكون مناسبة لنوع الجمهور اللي بتستهدفوه.\nلو الجمهور شاب، اختاروا صور حديثة وعصرية، ولو الجمهور أكثر احترافية، استخدموا صور رسمية .\n3. تجنب استخدام الصور المُكررة:\nحاولوا تتجنبوا استخدام الصور المتكررة أو اللي كتير من الناس شافوها، لأنها بتفقد التأثير البصري وبتكون مملة.\nنصيحة: اعتمدوا على مواقع زي \"Unsplash\" و\"Pixabay\" لو محتاج صور جديدة وغير تقليدية.\n4. تنسيق الصورة مع العناصر:\nمهم إن الصورة تكون متناسقة مع الخطوط والألوان اللي بتستخدموها في التصميم.\nلازم تكون الصورة جزء متكامل مع التصميم، مش مجرد إضافة.\nنصيحة: حاولوا توحدوا الألوان في التصميم، أو استخدموا فلاتر أو تعديل على الألوان عشان الصورة تتناغم مع باقي العناصر.\n5. استخدام الصور الرمزية أو التوضيحية:\nلو التصميم بيستهدف توصيل معلومة معينة بشكل سريع، ممكن تعتمدوا على الصور الرمزية (Icons) أو التوضيحية (Illustrations).\nبتكون فعالة في توصيل الفكرة بدون تفاصيل معقدة.\nأخيراً، الصور بتلعب دور كبير في نجاح التصميم.\nاختيار الصور الصح بيدي التصميم لمسة مميزة وبيخلي الرسالة اللي عايزين توصلوها أوضح وأقوى.\nتابعوني في البوستات الجاية، هنتكلم عن أسرار تصميم الجرافيك!\n#farha_moumen_shaban #اختيار_الصور #تصميم_جرافيك #أساسيات_التصميم #فن_التصميم #إبداع #تعليم_التصميم", en: "إزاي تختار الصور المناسبة في التصميم؟\n.\n.\n.\nالنهاردة هنتكلم عن عنصر مهم جدًا في التصميم الجرافيكي، وهو اختيار الصور المناسبة.\nالصور بتعتبر واحدة من أقوى الوسائل البصرية اللي بتعزز رسالتك وتخلي التصميم أكتر جاذبية.\nالنهاردة هشرحلكم إزاي تختاروا الصور الصح لتصميماتكم، وإيه اللي لازم تاخدوا بالكم منه.\n1. جودة الصورة:\nأول حاجة لازم تتأكدوا منها هي جودة الصورة.\nالصور بجودة عالية بتدي انطباع احترافي للتصميم وبتخلي المظهر العام متماسك.\nالصور اللي جودتها ضعيفه أو فيها بكسلة بتقلل من قيمة التصميم.\nنصيحة: حاولوا تستخدموا صور بدقة 300 DPI أو أكتر لو التصميم هيكون للطباعة.\nأما للتصميمات الرقمية، 72 DPI كافية.\n2. أهمية الصلة بالموضوع:\nالصور اللي بتستخدموها لازم تكون متعلقة بالرسالة اللي عايزين توصلوها.\nمثلًا، لو التصميم بيكون عن الطبيعة أو البيئة، لازم تختاروا صور خضرة، أشجار، أو مشاهد طبيعية.\nنصيحة: الصور اللي بتختاروها لازم تكون مناسبة لنوع الجمهور اللي بتستهدفوه.\nلو الجمهور شاب، اختاروا صور حديثة وعصرية، ولو الجمهور أكثر احترافية، استخدموا صور رسمية .\n3. تجنب استخدام الصور المُكررة:\nحاولوا تتجنبوا استخدام الصور المتكررة أو اللي كتير من الناس شافوها، لأنها بتفقد التأثير البصري وبتكون مملة.\nنصيحة: اعتمدوا على مواقع زي \"Unsplash\" و\"Pixabay\" لو محتاج صور جديدة وغير تقليدية.\n4. تنسيق الصورة مع العناصر:\nمهم إن الصورة تكون متناسقة مع الخطوط والألوان اللي بتستخدموها في التصميم.\nلازم تكون الصورة جزء متكامل مع التصميم، مش مجرد إضافة.\nنصيحة: حاولوا توحدوا الألوان في التصميم، أو استخدموا فلاتر أو تعديل على الألوان عشان الصورة تتناغم مع باقي العناصر.\n5. استخدام الصور الرمزية أو التوضيحية:\nلو التصميم بيستهدف توصيل معلومة معينة بشكل سريع، ممكن تعتمدوا على الصور الرمزية (Icons) أو التوضيحية (Illustrations).\nبتكون فعالة في توصيل الفكرة بدون تفاصيل معقدة.\nأخيراً، الصور بتلعب دور كبير في نجاح التصميم.\nاختيار الصور الصح بيدي التصميم لمسة مميزة وبيخلي الرسالة اللي عايزين توصلوها أوضح وأقوى.\nتابعوني في البوستات الجاية، هنتكلم عن أسرار تصميم الجرافيك!\n#farha_moumen_shaban #اختيار_الصور #تصميم_جرافيك #أساسيات_التصميم #فن_التصميم #إبداع #تعليم_التصميم" },
      url:     ""
    },
    {
      title:   { ar: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟", en: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٤ أكتوبر ٢٠٢٤", en: "October 14, 2024" },
      image:   "",
      excerpt: { ar: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟", en: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟" },
      text:    { ar: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟\n.\n.\n.\nالنهاردة هنتكلم عن عنصر مهم جدًا في عالم التصميم، وهو استخدام الخطوط.\nالخطوط مش بس بتحدد شكل النص، لكن كمان بتأثر على الرسالة اللي عايزين توصلوها لجمهوركم.\nفي البوست ده، هشرحلكم إزاي تختاروا الخطوط المناسبة، وأهمية تنسيقها بشكل فعّال لأنها جزء لا يتجزأ من التصميم.\n1. فهم أنواع الخطوط:\nالخطوط serif:\nالخطوط اللي فيها زوايا أو زوائد في نهاية الأحرف، زي خط \"Times New Roman\".\nبيدي إحساس بالاحترافية والثقة، وغالبًا بتستخدم في تصميمات الكتب والمطبوعات.\nالخطوط sans-serif:\nالخطوط اللي ما فيهاش زوائد، زي \"Arial\" و\"Helvetica\". بتتميز بأنها حديثة وسهلة القراءة، وبتستخدم كثير في التصميمات الرقمية.\nالخطوط الزخرفية:\nالخطوط الفنية أو المزخرفة، زي: \"Lobster\" و\"Pacifico\". بتسخدم لإضافة لمسة فنية أو لجذب الانتباه، لكن لازم نكون حذرين في استخدامها لأنها ممكن تأثر سلبًا على قراءة النص لو تم استخدامها بشكل مفرط.\n2. اختيار الخط المناسب:\nلما تختاروا خط التصميم، حاولوا تتأكدوا إنه متوافق مع هوية العلامة التجارية أو الرسالة اللي عايزين توصلوها.\nهنا شوية نصائح لاختيار الخط المناسب:\nالتناسق: استخدموا خطين مختلفين على الأكثر في التصميم. مثلاً، ممكن استخدام خط serif للعناوين وخط sans-serif للنصوص.\nده هيخلي التصميم مرتب وأكثر جاذبية.\nحجم الخط: تتأكد إن حجم الخط مناسب ويكون سهل القراءة.\nالعناوين بتكون أكبر من النصوص العادية، وده بيساعد في التمييز بينهم.\nالتباعد: لازم تكونوا حريص على التباعد بين الحروف والكلمات.\nتباعد مناسب بين الكلمات بيعزز  التصميم وبيكون أنيق.\n3. تأثير الخطوط على المشاعر:\nالخطوط مش بس شكل، لكن كمان لها تأثير على مشاعر الجمهور.\nهنا شوية نصائح:\nالخطوط الجادة: مثل serif، بتعبر عن الاحترافية والثقة، وبالتالي مثالية للمجالات المالية والقانونية.\nالخطوط العصرية: مثل sans-serif، بتعبر عن الحداثة والراحة، وغالبًا تستخدم في التصميمات التكنولوجية والإبداعية.\nالخطوط المزخرفة: تضيف طابع فني، لكن استخدامها بيحتاج أن يكون بشكل مدروس عشان ما يشتت انتباه القارئ.\n4. اختبار الخطوط:\nقبل ما تقرروا الخط النهائي، جربوا توليفات مختلفة في التصميم بتاعكم.\nاستخدموا أدوات زي: \"Canva\" أو \"Adobe Fonts\" لتجربة خطوط متنوعة ومعرفة الأنسب.\nفي النهاية، استخدام الخطوط بشكل فعال هيحسن من جودة تصميماتكم، ويعزز من قوة الرسالة اللي عايزين توصلوها.\nتابعوني في البوستات الجاية، هتكلم عن مواضيع أكتر عن فن التصميم وأسراره!\n#farha_moumen_shaban #استخدام_الخطوط #تصميم_جرافيك #فن_التصميم #أساسيات_التصميم #إبداع #تعليم_التصميم", en: "إزاي تستخدم الخطوط بشكل فعال في التصميم؟\n.\n.\n.\nالنهاردة هنتكلم عن عنصر مهم جدًا في عالم التصميم، وهو استخدام الخطوط.\nالخطوط مش بس بتحدد شكل النص، لكن كمان بتأثر على الرسالة اللي عايزين توصلوها لجمهوركم.\nفي البوست ده، هشرحلكم إزاي تختاروا الخطوط المناسبة، وأهمية تنسيقها بشكل فعّال لأنها جزء لا يتجزأ من التصميم.\n1. فهم أنواع الخطوط:\nالخطوط serif:\nالخطوط اللي فيها زوايا أو زوائد في نهاية الأحرف، زي خط \"Times New Roman\".\nبيدي إحساس بالاحترافية والثقة، وغالبًا بتستخدم في تصميمات الكتب والمطبوعات.\nالخطوط sans-serif:\nالخطوط اللي ما فيهاش زوائد، زي \"Arial\" و\"Helvetica\". بتتميز بأنها حديثة وسهلة القراءة، وبتستخدم كثير في التصميمات الرقمية.\nالخطوط الزخرفية:\nالخطوط الفنية أو المزخرفة، زي: \"Lobster\" و\"Pacifico\". بتسخدم لإضافة لمسة فنية أو لجذب الانتباه، لكن لازم نكون حذرين في استخدامها لأنها ممكن تأثر سلبًا على قراءة النص لو تم استخدامها بشكل مفرط.\n2. اختيار الخط المناسب:\nلما تختاروا خط التصميم، حاولوا تتأكدوا إنه متوافق مع هوية العلامة التجارية أو الرسالة اللي عايزين توصلوها.\nهنا شوية نصائح لاختيار الخط المناسب:\nالتناسق: استخدموا خطين مختلفين على الأكثر في التصميم. مثلاً، ممكن استخدام خط serif للعناوين وخط sans-serif للنصوص.\nده هيخلي التصميم مرتب وأكثر جاذبية.\nحجم الخط: تتأكد إن حجم الخط مناسب ويكون سهل القراءة.\nالعناوين بتكون أكبر من النصوص العادية، وده بيساعد في التمييز بينهم.\nالتباعد: لازم تكونوا حريص على التباعد بين الحروف والكلمات.\nتباعد مناسب بين الكلمات بيعزز  التصميم وبيكون أنيق.\n3. تأثير الخطوط على المشاعر:\nالخطوط مش بس شكل، لكن كمان لها تأثير على مشاعر الجمهور.\nهنا شوية نصائح:\nالخطوط الجادة: مثل serif، بتعبر عن الاحترافية والثقة، وبالتالي مثالية للمجالات المالية والقانونية.\nالخطوط العصرية: مثل sans-serif، بتعبر عن الحداثة والراحة، وغالبًا تستخدم في التصميمات التكنولوجية والإبداعية.\nالخطوط المزخرفة: تضيف طابع فني، لكن استخدامها بيحتاج أن يكون بشكل مدروس عشان ما يشتت انتباه القارئ.\n4. اختبار الخطوط:\nقبل ما تقرروا الخط النهائي، جربوا توليفات مختلفة في التصميم بتاعكم.\nاستخدموا أدوات زي: \"Canva\" أو \"Adobe Fonts\" لتجربة خطوط متنوعة ومعرفة الأنسب.\nفي النهاية، استخدام الخطوط بشكل فعال هيحسن من جودة تصميماتكم، ويعزز من قوة الرسالة اللي عايزين توصلوها.\nتابعوني في البوستات الجاية، هتكلم عن مواضيع أكتر عن فن التصميم وأسراره!\n#farha_moumen_shaban #استخدام_الخطوط #تصميم_جرافيك #فن_التصميم #أساسيات_التصميم #إبداع #تعليم_التصميم" },
      url:     ""
    },
    {
      title:   { ar: "إزاي تختار الألوان المناسبة في التصميم؟", en: "إزاي تختار الألوان المناسبة في التصميم؟" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٣ أكتوبر ٢٠٢٤", en: "October 13, 2024" },
      image:   "",
      excerpt: { ar: "إزاي تختار الألوان المناسبة في التصميم؟", en: "إزاي تختار الألوان المناسبة في التصميم؟" },
      text:    { ar: "إزاي تختار الألوان المناسبة في التصميم؟\nالنهاردة عايزة أكلمكم عن حاجة مهمة جدًا في عالم التصميم، وهي اختيار الألوان المناسبة.\nالألوان مش بس بتحدد شكل التصميم، لكن كمان بتأثر على المشاعر والتفاعل مع الجمهور، ودي حاجة ممكن تحدد نجاح التصميم أو فشله.\nخلوني أشرحلكم إزاي تختاروا الألوان المناسبة، وازاي كل لون بيأثر على الرسالة اللي عايزين توصلوها.\nـــــــــــــــــــــــــــــــــــــــــ\n1. فهم علم الألوان:\nالألوان الأساسية: دي هي الألوان الأساسية اللي بنبني عليها كل الألوان .\nعندنا الأحمر، الأزرق، والأصفر : هتلاقوا الألوان دي بتستخدم في تصميمات كتير كقاعدة لتنفيذ الألوان الثانوية والتكميلية.\nالألوان الثانوية: الألوان التانية اللي بتنتج من مزج الألوان الأساسية.\nزي: البرتقالي بييجي من مزج الأحمر والأصفر، والأخضر من مزج الأزرق والأصفر.\nاستخدام الألوان الثانوية بيضيف عمق للتصميم وبيخليها أكتر حيوية.\nالألوان التكميلية: هي الألوان اللي بتكون متقابلة على دائرة الألوان. زي الأزرق والبرتقالي. استخدام الألوان التكميلية بيبرز التصميم ويضيف تأثير بصري قوي وجذاب، ويخلي التصميم يظهر بشكل أفضل.\nـــــــــــــــــــــــــــــــــــــــــ\n2. تأثير الألوان على المشاعر:\nالأحمر:\nاللون ده بيعبر عن الطاقة والشغف.\nغالبًا بنشوفه في الحملات التسويقية لأنه بيجذب الانتباه بشكل كبير.\nلو عندك منتج رياضي أو خدمة تحفيزية، استخدم الأحمر لخلق شعور بالحماس.\nالأزرق:\nاللون الأزرق بيعبر عن الهدوء والثقة. كتير من الشركات المالية والتقنية بتستخدمه في تصميم الهوية البصرية بتاعتها لأنه بيوفر شعور بالموثوقية والأمان.\nالأخضر:\nاللون الأخضر بيعبر عن الطبيعة والنمو.\nلو بتصمم حاجة ليها علاقة بالبيئة أو الصحة، الأخضر هو الاختيار المثالي لأنه يعكس الاستدامة والطبيعة.\nالأصفر:\nالأصفر بيعبر عن السعادة والطاقة، لكن لازم يُستخدم بحذر.\nلو كان مفرط، ممكن يسبب الإزعاج.\nبس في إعلانات موجهة للأطفال أو الشباب، هيكون ليها تأثير إيجابي ويضيف إحساس بالحيوية.\nـــــــــــــــــــــــــــــــــــــــــ\n3. اختبار الألوان:\nقبل ما تختاروا الألوان النهائية، من المهم تجربوا توليفات الألوان المختلفة على التصميم بتاعكم.\nأدوات زي \"Adobe Color\" أو \"Coolors\" هتساعدكم في تجربة ألوان متنوعة و الإختيار الأنسب لتصميمكم.\nـــــــــــــــــــــــــــــــــــــــــ\n4. تأثير الثقافة:\nلازم تحطوا في اعتباركم التأثير الثقافي للألوان، لأن الألوان ممكن معناها يكون حاجه مختلفة في ثقافات مختلفة.\nزي : اللون الأبيض في بعض الثقافات يُعتبر رمز للسلام، ولكن في ثقافات تاني ممكن يكون بيعبر عن الحزن أو الحزن.\nفي النهاية، اختيار الألوان المناسبة هو عملية محتاجة تفكير وإبداع.\nاتعلموا  إزاي تستخدموا الألوان بشكل صح لان ده هيساعدكم انك تعززوا من جودة تصميماتكم وهتكون اكتر تأثير على الجمهور.\nتابعوني في البوستات الجاية، هنتكلم عن أسرار تصميم الجرافيك وكيفية تحسين مهاراتكم في المجال!\n#farha_moumen_shaban #اختيار_الألوان #تصميم_جرافيك #فن_التصميم #أساسيات_التصميم #إبداع #تعليم_التصميم", en: "إزاي تختار الألوان المناسبة في التصميم؟\nالنهاردة عايزة أكلمكم عن حاجة مهمة جدًا في عالم التصميم، وهي اختيار الألوان المناسبة.\nالألوان مش بس بتحدد شكل التصميم، لكن كمان بتأثر على المشاعر والتفاعل مع الجمهور، ودي حاجة ممكن تحدد نجاح التصميم أو فشله.\nخلوني أشرحلكم إزاي تختاروا الألوان المناسبة، وازاي كل لون بيأثر على الرسالة اللي عايزين توصلوها.\nـــــــــــــــــــــــــــــــــــــــــ\n1. فهم علم الألوان:\nالألوان الأساسية: دي هي الألوان الأساسية اللي بنبني عليها كل الألوان .\nعندنا الأحمر، الأزرق، والأصفر : هتلاقوا الألوان دي بتستخدم في تصميمات كتير كقاعدة لتنفيذ الألوان الثانوية والتكميلية.\nالألوان الثانوية: الألوان التانية اللي بتنتج من مزج الألوان الأساسية.\nزي: البرتقالي بييجي من مزج الأحمر والأصفر، والأخضر من مزج الأزرق والأصفر.\nاستخدام الألوان الثانوية بيضيف عمق للتصميم وبيخليها أكتر حيوية.\nالألوان التكميلية: هي الألوان اللي بتكون متقابلة على دائرة الألوان. زي الأزرق والبرتقالي. استخدام الألوان التكميلية بيبرز التصميم ويضيف تأثير بصري قوي وجذاب، ويخلي التصميم يظهر بشكل أفضل.\nـــــــــــــــــــــــــــــــــــــــــ\n2. تأثير الألوان على المشاعر:\nالأحمر:\nاللون ده بيعبر عن الطاقة والشغف.\nغالبًا بنشوفه في الحملات التسويقية لأنه بيجذب الانتباه بشكل كبير.\nلو عندك منتج رياضي أو خدمة تحفيزية، استخدم الأحمر لخلق شعور بالحماس.\nالأزرق:\nاللون الأزرق بيعبر عن الهدوء والثقة. كتير من الشركات المالية والتقنية بتستخدمه في تصميم الهوية البصرية بتاعتها لأنه بيوفر شعور بالموثوقية والأمان.\nالأخضر:\nاللون الأخضر بيعبر عن الطبيعة والنمو.\nلو بتصمم حاجة ليها علاقة بالبيئة أو الصحة، الأخضر هو الاختيار المثالي لأنه يعكس الاستدامة والطبيعة.\nالأصفر:\nالأصفر بيعبر عن السعادة والطاقة، لكن لازم يُستخدم بحذر.\nلو كان مفرط، ممكن يسبب الإزعاج.\nبس في إعلانات موجهة للأطفال أو الشباب، هيكون ليها تأثير إيجابي ويضيف إحساس بالحيوية.\nـــــــــــــــــــــــــــــــــــــــــ\n3. اختبار الألوان:\nقبل ما تختاروا الألوان النهائية، من المهم تجربوا توليفات الألوان المختلفة على التصميم بتاعكم.\nأدوات زي \"Adobe Color\" أو \"Coolors\" هتساعدكم في تجربة ألوان متنوعة و الإختيار الأنسب لتصميمكم.\nـــــــــــــــــــــــــــــــــــــــــ\n4. تأثير الثقافة:\nلازم تحطوا في اعتباركم التأثير الثقافي للألوان، لأن الألوان ممكن معناها يكون حاجه مختلفة في ثقافات مختلفة.\nزي : اللون الأبيض في بعض الثقافات يُعتبر رمز للسلام، ولكن في ثقافات تاني ممكن يكون بيعبر عن الحزن أو الحزن.\nفي النهاية، اختيار الألوان المناسبة هو عملية محتاجة تفكير وإبداع.\nاتعلموا  إزاي تستخدموا الألوان بشكل صح لان ده هيساعدكم انك تعززوا من جودة تصميماتكم وهتكون اكتر تأثير على الجمهور.\nتابعوني في البوستات الجاية، هنتكلم عن أسرار تصميم الجرافيك وكيفية تحسين مهاراتكم في المجال!\n#farha_moumen_shaban #اختيار_الألوان #تصميم_جرافيك #فن_التصميم #أساسيات_التصميم #إبداع #تعليم_التصميم" },
      url:     ""
    },
    {
      title:   { ar: "كن صانع التغيير", en: "كن صانع التغيير" },
      kind:    { ar: "كتابة محتوى", en: "Content writing" },
      date:    { ar: "١٢ أكتوبر ٢٠٢٤", en: "October 12, 2024" },
      image:   "",
      excerpt: { ar: "كن صانع التغيير", en: "كن صانع التغيير" },
      text:    { ar: "كن صانع التغيير\n\"....\n.\n.\n.\nالمكونات الأساسية للتصميم\nلو بتفكر/ي تدخل عالم الجرافيك ديزاين، من المهم تعرف المكونات الأساسية اللي هتساعدك/ي في انك تعمل تصميمات مميزة.\nبالنسبة ليا، فهم العناصر هو المفتاح لنجاح أي تصميم.\n1. الألوان:\nالألوان مش بس بتخلي معني للتصميم، لكنها كمان بتأثر على مشاعر الجمهور.\nاختيار الألوان المناسبة بيخلي التصميم جذاب ويعكس الهوية المطلوبة.\nأنا بحب أستخدم الألوان المتناسقة علشان أحقق تأثير إيجابي.\nـــــــــــــــــــــــــــــــــــــــــ\n2. الخطوط:\nالخط جزء أساسي من أي تصميم.\nاختيار الخط المناسب مش بس بيخلي شكل التصميم جميل، لكن كمان بيساعدك في توصيل الرسالة بشكل واضح.\nحاول/ي تختار خطوط تكون واضحة وسهلة القراءة وتعكس شخصية المشروع.\nـــــــــــــــــــــــــــــــــــــــــ\n3. التنسيق:\nالترتيب المحكم للعناصر في التصميم هو اللي بيعمل التوازن البصري.\nالمحاذاة الصح واستخدام التوازن بين العناصر بيساعد في أنه يخلي التصميم جذاب سهل في الفهم.\nـــــــــــــــــــــــــــــــــــــــــ\n4. الصور: الصور هي عنصر رئيسي في التصميم، وبتعزز الرسالة اللي عايز توصلها.\nتأكد/ي من اختيار صور عالية الجودة تعكس الفكرة أو الرسالة اللي عايز توصلها .\nـــــــــــــــــــــــــــــــــــــــــ\n5. المساحة البيضاء:\nالمساحة البيضاء مهمة جدًا!\nاستخدامها بشكل صح هيساعدك في تحسين التوازن البصري ويبقا في إحساس بالراحة.\nالتصميم مش لازم يكون مليان بالتفاصيل، المساحات بتعزز من وضوح التصميم.\nـــــــــــــــــــــــــــــــــــــــــ\nالجرافيك ديزاين هو مجال مليء بالإبداع والتنوع، واهتمامك بانك تفهم المكونات هيكون ليه تأثير كبير على نجاح تصميماتك.\nتابعوني للبوستات الجاية، لأننا هنتناول جوانب تانية مهمة في تصميم الجرافيك!\n#farha_moumen_shaban\n#جرافيك_ديزاين #تصميم_جرافيك #أساسيات_التصميم #فن_التصميم #تعليم_الجرافيك", en: "كن صانع التغيير\n\"....\n.\n.\n.\nالمكونات الأساسية للتصميم\nلو بتفكر/ي تدخل عالم الجرافيك ديزاين، من المهم تعرف المكونات الأساسية اللي هتساعدك/ي في انك تعمل تصميمات مميزة.\nبالنسبة ليا، فهم العناصر هو المفتاح لنجاح أي تصميم.\n1. الألوان:\nالألوان مش بس بتخلي معني للتصميم، لكنها كمان بتأثر على مشاعر الجمهور.\nاختيار الألوان المناسبة بيخلي التصميم جذاب ويعكس الهوية المطلوبة.\nأنا بحب أستخدم الألوان المتناسقة علشان أحقق تأثير إيجابي.\nـــــــــــــــــــــــــــــــــــــــــ\n2. الخطوط:\nالخط جزء أساسي من أي تصميم.\nاختيار الخط المناسب مش بس بيخلي شكل التصميم جميل، لكن كمان بيساعدك في توصيل الرسالة بشكل واضح.\nحاول/ي تختار خطوط تكون واضحة وسهلة القراءة وتعكس شخصية المشروع.\nـــــــــــــــــــــــــــــــــــــــــ\n3. التنسيق:\nالترتيب المحكم للعناصر في التصميم هو اللي بيعمل التوازن البصري.\nالمحاذاة الصح واستخدام التوازن بين العناصر بيساعد في أنه يخلي التصميم جذاب سهل في الفهم.\nـــــــــــــــــــــــــــــــــــــــــ\n4. الصور: الصور هي عنصر رئيسي في التصميم، وبتعزز الرسالة اللي عايز توصلها.\nتأكد/ي من اختيار صور عالية الجودة تعكس الفكرة أو الرسالة اللي عايز توصلها .\nـــــــــــــــــــــــــــــــــــــــــ\n5. المساحة البيضاء:\nالمساحة البيضاء مهمة جدًا!\nاستخدامها بشكل صح هيساعدك في تحسين التوازن البصري ويبقا في إحساس بالراحة.\nالتصميم مش لازم يكون مليان بالتفاصيل، المساحات بتعزز من وضوح التصميم.\nـــــــــــــــــــــــــــــــــــــــــ\nالجرافيك ديزاين هو مجال مليء بالإبداع والتنوع، واهتمامك بانك تفهم المكونات هيكون ليه تأثير كبير على نجاح تصميماتك.\nتابعوني للبوستات الجاية، لأننا هنتناول جوانب تانية مهمة في تصميم الجرافيك!\n#farha_moumen_shaban\n#جرافيك_ديزاين #تصميم_جرافيك #أساسيات_التصميم #فن_التصميم #تعليم_الجرافيك" },
      url:     ""
    },
    {
      title:   { ar: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!", en: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٢٠ مارس ٢٠٢٥", en: "March 20, 2025" },
      image:   "assets/img/archive/post23_1.jpg",
      excerpt: { ar: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!", en: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!" },
      text:    { ar: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!\n.\n.\n.\nلا يا حبايبي، ده كان مجرد الـ loading screen قبل ما يبدأ الجيم الجديد\nللناس اللي كانوا مستنيين أشوف مستقبلي وأقول \"خلاص كده\"، أحب أقولكم: \"Hold my tea\"\n، لأن اللي جاي غير متوقع تماماً\nبعد العيد، استعدوا للمفاجآت اللي هتقلب كل المقاييس\nسواء كنت من عشاق الفيديوهات، أو نفسك تتعلم حاجة جديدة، أو محتاج حد يديك دفعة في طريقك... الفترة اللي جاية هيكون فيها اللي يناسب الكل\nأما دلوقتي، رمضان شغال وانا بجهز لحاجات هتخليك تقول: \"هو أنا كنت فين من ده؟!\"\nفـ اعمل فولو دلوقتي عشان ما يفوتكش أي حاجة، واستعد، لأن اللي جاي... هيكون أقوى من أي حاجة فاتت\nكل سنة وأنتم طيبين، واستنوني بعد العيد، اللي جاي ميتفوتش\n#farha_moumen_shaban", en: "كنتوا فاكرين إني خلاص؟ إني وقفت شغل وقعدت أراجع شريط حياتي؟!\n.\n.\n.\nلا يا حبايبي، ده كان مجرد الـ loading screen قبل ما يبدأ الجيم الجديد\nللناس اللي كانوا مستنيين أشوف مستقبلي وأقول \"خلاص كده\"، أحب أقولكم: \"Hold my tea\"\n، لأن اللي جاي غير متوقع تماماً\nبعد العيد، استعدوا للمفاجآت اللي هتقلب كل المقاييس\nسواء كنت من عشاق الفيديوهات، أو نفسك تتعلم حاجة جديدة، أو محتاج حد يديك دفعة في طريقك... الفترة اللي جاية هيكون فيها اللي يناسب الكل\nأما دلوقتي، رمضان شغال وانا بجهز لحاجات هتخليك تقول: \"هو أنا كنت فين من ده؟!\"\nفـ اعمل فولو دلوقتي عشان ما يفوتكش أي حاجة، واستعد، لأن اللي جاي... هيكون أقوى من أي حاجة فاتت\nكل سنة وأنتم طيبين، واستنوني بعد العيد، اللي جاي ميتفوتش\n#farha_moumen_shaban" },
      url:     ""
    },
    {
      title:   { ar: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لب", en: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لب" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٣١ يناير ٢٠٢٥", en: "January 31, 2025" },
      image:   "assets/img/archive/post29_1.jpg",
      excerpt: { ar: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لب", en: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لب" },
      text:    { ar: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لبان\nانا:\n#farha_moumen_shaban", en: "لما العميل يقولي: عايز إعلان إبداعي يشد الناس، بس الميزانية قد علبة لبان\nانا:\n#farha_moumen_shaban" },
      url:     ""
    },
    {
      title:   { ar: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختل", en: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختل" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٥ يناير ٢٠٢٥", en: "January 5, 2025" },
      image:   "assets/img/archive/post55_1.jpg",
      excerpt: { ar: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختل", en: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختل" },
      text:    { ar: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختلفة ومنظمة أكتر\n.\n.\n.\nعملت لكم بلانر مخصوص للبنات، مصمم بكل حب عشان تساعدكم:\nتنظموا وقتكم وتحققوا أهدافكم.\nتتابعوا إنجازاتكم بكل سهولة.\nوتعيشوا كل يوم بطاقة إيجابية وترتيب.\nوالحلو كمان إن البلانر لسه مش كامل\nليه؟ لأن رأيكم هو الأهم\nحابين أضيف أي حاجة جديدة؟\nأو محتاجين يكون البلانر لكل شهر لوحده؟\nبلغوني هنا في الكومنتات أو الرسائل، وأنا هشتغل على كل اقتراحاتكم عشان أقدمه لكم بأفضل شكل يناسبكم\n.\nالبلانر هيكون جاهز خلال يومين إن شاء الله\nالهدية دي مني ليكم بمناسبة السنة الجديدة، عشان تبدأوا 2025 بطريقة منظمة ومميزة\nhttps://drive.google.com/.../168ZuQT32ioH9lPUUb4tlfjdlQbk...\n#farha_moumen_shaban\n#planners", en: "سنة 2025 بدأت، وقررت أجهز ليكم هدية مميزة جداً عشان تكون السنة دي مختلفة ومنظمة أكتر\n.\n.\n.\nعملت لكم بلانر مخصوص للبنات، مصمم بكل حب عشان تساعدكم:\nتنظموا وقتكم وتحققوا أهدافكم.\nتتابعوا إنجازاتكم بكل سهولة.\nوتعيشوا كل يوم بطاقة إيجابية وترتيب.\nوالحلو كمان إن البلانر لسه مش كامل\nليه؟ لأن رأيكم هو الأهم\nحابين أضيف أي حاجة جديدة؟\nأو محتاجين يكون البلانر لكل شهر لوحده؟\nبلغوني هنا في الكومنتات أو الرسائل، وأنا هشتغل على كل اقتراحاتكم عشان أقدمه لكم بأفضل شكل يناسبكم\n.\nالبلانر هيكون جاهز خلال يومين إن شاء الله\nالهدية دي مني ليكم بمناسبة السنة الجديدة، عشان تبدأوا 2025 بطريقة منظمة ومميزة\nhttps://drive.google.com/.../168ZuQT32ioH9lPUUb4tlfjdlQbk...\n#farha_moumen_shaban\n#planners" },
      url:     ""
    },
    {
      title:   { ar: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كب", en: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كب" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٢٤ نوفمبر ٢٠٢٤", en: "November 24, 2024" },
      image:   "",
      excerpt: { ar: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كب", en: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كب" },
      text:    { ar: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كبيرة جاية!\n.\n.\n.\nمشروع التخرج مش مجرد شغل عادي، ده خطوة نحو تحقيق الأحلام، وكل تصميم فيه حكاية وإبداع مختلف.\nاستعدوا تشوفوا أقوى مشاريع التخرج اللي هتخطف الأنظار وتتكلم عنها كل الدفعة!\nتابعونا علشان نشوف سوا لحظة التتويج بأجمل الأفكار وأفضل التصميمات.\nالمفاجآت مش هتنتهي... خليكوا جاهزين للحماس اللي هيكسر كل التوقعات\nدلوقتي نقول: شغلنا بيتكلم عننا\nانتظرونا قريب جداً مع بداية الإبداع الحقيقية.\"\n#farha_moumen_shaban #ابداع_بدون_حدود #fypシ゚ #pixlab\n+8", en: "\"دي آخر شغل وآخر تصميمات، لما نقول كده يبقى لازم تتأكدوا إن في حاجة كبيرة جاية!\n.\n.\n.\nمشروع التخرج مش مجرد شغل عادي، ده خطوة نحو تحقيق الأحلام، وكل تصميم فيه حكاية وإبداع مختلف.\nاستعدوا تشوفوا أقوى مشاريع التخرج اللي هتخطف الأنظار وتتكلم عنها كل الدفعة!\nتابعونا علشان نشوف سوا لحظة التتويج بأجمل الأفكار وأفضل التصميمات.\nالمفاجآت مش هتنتهي... خليكوا جاهزين للحماس اللي هيكسر كل التوقعات\nدلوقتي نقول: شغلنا بيتكلم عننا\nانتظرونا قريب جداً مع بداية الإبداع الحقيقية.\"\n#farha_moumen_shaban #ابداع_بدون_حدود #fypシ゚ #pixlab\n+8" },
      url:     ""
    },
    {
      title:   { ar: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:", en: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٢٠ نوفمبر ٢٠٢٤", en: "November 20, 2024" },
      image:   "",
      excerpt: { ar: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:", en: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:" },
      text:    { ar: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:\nقولتلك زمان، لو متعرفش حاجة عن المجال، أنا هخليك تعمل أجمد تصميم في الدنيا\nبس العيب إنك مصدقتش، صح؟\nطب بص بقى، ده شغل ناس لسه مبتدئين، يادوب خدوا الأساسيات\n.\nيعني لسه بيتعلموا يفرقوا بين لون التركواز ولون اللبني (وأهو كله بحر\n)\nبس خليني أقولك الحقيقة المُرة: لو الناس دي قررت تشتغل على نفسها شوية، والله العظيم هيبقوا أجمد مني أنا شخصيًا... ساعتها هبطل تصميم وأروح أبيع كنافة على عربية\n.\nبص للشغل، واستوعب إن الاحترافية دي لسه في بدايتها. يعني لو فاكر إنك مش هتعرف، يبقى فكرتك غلط\nكله محتاج شوية تعب... وحبة إصرار... وأهو كوباية شاي مع تفاؤل عشان الطريق يبقى أسهل\n.\nهتلاقي في الكومنتات قصه كل تصميم\n#farha_moumen_shaban\n#كامب_الجرافيك_ديزاين\n#بيكس_لاب\n#ابداع_بدون_حدود\n+11", en: "\"عارفة إن الوقت متأخر، بس حبيت أقول كلمتين مهمين:\nقولتلك زمان، لو متعرفش حاجة عن المجال، أنا هخليك تعمل أجمد تصميم في الدنيا\nبس العيب إنك مصدقتش، صح؟\nطب بص بقى، ده شغل ناس لسه مبتدئين، يادوب خدوا الأساسيات\n.\nيعني لسه بيتعلموا يفرقوا بين لون التركواز ولون اللبني (وأهو كله بحر\n)\nبس خليني أقولك الحقيقة المُرة: لو الناس دي قررت تشتغل على نفسها شوية، والله العظيم هيبقوا أجمد مني أنا شخصيًا... ساعتها هبطل تصميم وأروح أبيع كنافة على عربية\n.\nبص للشغل، واستوعب إن الاحترافية دي لسه في بدايتها. يعني لو فاكر إنك مش هتعرف، يبقى فكرتك غلط\nكله محتاج شوية تعب... وحبة إصرار... وأهو كوباية شاي مع تفاؤل عشان الطريق يبقى أسهل\n.\nهتلاقي في الكومنتات قصه كل تصميم\n#farha_moumen_shaban\n#كامب_الجرافيك_ديزاين\n#بيكس_لاب\n#ابداع_بدون_حدود\n+11" },
      url:     ""
    },
    {
      title:   { ar: "المسج دي بتوصلني كتير", en: "المسج دي بتوصلني كتير" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "١٤ نوفمبر ٢٠٢٤", en: "November 14, 2024" },
      image:   "",
      excerpt: { ar: "المسج دي بتوصلني كتير", en: "المسج دي بتوصلني كتير" },
      text:    { ar: "المسج دي بتوصلني كتير\n.\n.\n.\nأولًا، لو انضميت للجروب من غير ما تقرأ البوست وتعرف الهدف، ده مش مسئوليتي\nأنا حطيت كل التفاصيل، ووضحت كل حاجة، وانت اللي قررت تنضم.\nلو كنت جاي تتعلم وتطور نفسك، ده هدفنا مع بعض. لو مش جاي عشان ده، يبقى ده اختيارك\nوطبعًا، في أي تدريب أو كامب بعمله، اللي ما بيلتزمش مش مكانه هنا، سواء كان سلم تاسك قبلي أو لا.\nلو المهم عندك إنك تسلم في الوقت وتلتزم، هتوصل للهدف، لكن لو مش فاضي لده، يبقى احنا مش في نفس الطريقه مع بعض .\nهقولها بوضوح: ما فيش صحاب أو زملاء في الكامب ده، في الآخر ده عمل والتزام، و مش هسمح لاي حد ينضم لمجرد الترفيه.\nمفيش حاجة اسمها \"أنا بعرف الشخص ده فخليه يعدي\"، لأن ده مش بس مش هيأثر على الكامب، وأنا مش هقبل حاجة زي دي.\nعشان كده لو مش جاي عشان تشتغل بجد وتلتزم، ممكن تبقى خارج الحسبة\nلأن اللي بيفشل في تسليم المهام هيبقى خارج، مهما كانت الظروف.\nالالتزام هو اللي هيوصلنا للهدف، وأنا هنا عشان أساعدك توصل لأقصى إمكانياتك.\nفي النهاية: لو مش هتبذل جهد، أنا مش هقدر أساعدك\nلو عايز تتعلم وتطور، احنا هنا مع بعض.\n1", en: "المسج دي بتوصلني كتير\n.\n.\n.\nأولًا، لو انضميت للجروب من غير ما تقرأ البوست وتعرف الهدف، ده مش مسئوليتي\nأنا حطيت كل التفاصيل، ووضحت كل حاجة، وانت اللي قررت تنضم.\nلو كنت جاي تتعلم وتطور نفسك، ده هدفنا مع بعض. لو مش جاي عشان ده، يبقى ده اختيارك\nوطبعًا، في أي تدريب أو كامب بعمله، اللي ما بيلتزمش مش مكانه هنا، سواء كان سلم تاسك قبلي أو لا.\nلو المهم عندك إنك تسلم في الوقت وتلتزم، هتوصل للهدف، لكن لو مش فاضي لده، يبقى احنا مش في نفس الطريقه مع بعض .\nهقولها بوضوح: ما فيش صحاب أو زملاء في الكامب ده، في الآخر ده عمل والتزام، و مش هسمح لاي حد ينضم لمجرد الترفيه.\nمفيش حاجة اسمها \"أنا بعرف الشخص ده فخليه يعدي\"، لأن ده مش بس مش هيأثر على الكامب، وأنا مش هقبل حاجة زي دي.\nعشان كده لو مش جاي عشان تشتغل بجد وتلتزم، ممكن تبقى خارج الحسبة\nلأن اللي بيفشل في تسليم المهام هيبقى خارج، مهما كانت الظروف.\nالالتزام هو اللي هيوصلنا للهدف، وأنا هنا عشان أساعدك توصل لأقصى إمكانياتك.\nفي النهاية: لو مش هتبذل جهد، أنا مش هقدر أساعدك\nلو عايز تتعلم وتطور، احنا هنا مع بعض.\n1" },
      url:     ""
    },
    {
      title:   { ar: "شوفوا شغل مصممين كامب الجرافيك ديزاين!", en: "شوفوا شغل مصممين كامب الجرافيك ديزاين!" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "١٤ نوفمبر ٢٠٢٤", en: "November 14, 2024" },
      image:   "",
      excerpt: { ar: "شوفوا شغل مصممين كامب الجرافيك ديزاين!", en: "شوفوا شغل مصممين كامب الجرافيك ديزاين!" },
      text:    { ar: "شوفوا شغل مصممين كامب الجرافيك ديزاين!\n.\n.\nإيه رأيكم في التصميمات اللي تم تصميمها المنضمين للكامب (الجرافيك ديزاين)؟\nده كله معمول بالتليفون\nيعني، مفيش فوتوشوب هنا، ولا كمبيوترات خارقة.\nكل التصميمات دي اتعملت باستخدام بيكس لاب على التليفون!\nلو كنتوا فاكرين إن التصميمات الكبيرة محتاجة أجهزة ضخمة، يبقى أنتم في المكان الغلط، لأننا في كامب الجرافيك ديزاين بنتحكم في الإبداع من إيدينا!\n.\nفي الكومنتات قصه كل تصميم\n#كامب_الجرافيك_ديزاين #تصميمات_بالتليفون #بيكس_لاب #ابداع_بدون_حدود\n#farha_moumen_shaban\n+10", en: "شوفوا شغل مصممين كامب الجرافيك ديزاين!\n.\n.\nإيه رأيكم في التصميمات اللي تم تصميمها المنضمين للكامب (الجرافيك ديزاين)؟\nده كله معمول بالتليفون\nيعني، مفيش فوتوشوب هنا، ولا كمبيوترات خارقة.\nكل التصميمات دي اتعملت باستخدام بيكس لاب على التليفون!\nلو كنتوا فاكرين إن التصميمات الكبيرة محتاجة أجهزة ضخمة، يبقى أنتم في المكان الغلط، لأننا في كامب الجرافيك ديزاين بنتحكم في الإبداع من إيدينا!\n.\nفي الكومنتات قصه كل تصميم\n#كامب_الجرافيك_ديزاين #تصميمات_بالتليفون #بيكس_لاب #ابداع_بدون_حدود\n#farha_moumen_shaban\n+10" },
      url:     ""
    },
    {
      title:   { ar: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر م", en: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر م" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "١١ نوفمبر ٢٠٢٤", en: "November 11, 2024" },
      image:   "",
      excerpt: { ar: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر م", en: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر م" },
      text:    { ar: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر مان التصميم، صح؟\nالنهارده بقى، أحب أقولكوا، في الكامب ده إحنا مش سوبر مان وبس، إحنا نينجا التصميم!\nوكل اللي هتشوفوه جزء من شغلهم.\nفاكرين لما كنتوا مبتدئين وكل واحد فيكم يقول \"يا لهوي، هنتعلم إزاي التصميم ده؟!\nأقولك، النهارده تقدر تقعد تقول: \"أنا فنان بقى!\"\nعايز تصدق؟ شوف الشغل اللي عمله الشباب، وكلهم مبتدئين! يعني بالعربي، مش محتاج جهاز جبار ولا برامج معقدة، محتاج شوية مجهود وعزيمة، والباقي هيجي معانا في الكامب\nلو جاهز تدخل المغامرة وتتحول لنينجا الجرافيك، أنتظر الموسم التاني\n#farha_moumen_shaban\n#جرافيكديزاين\n+11", en: "طيب يا جرافيك ديزاينر المستقبل، مصدقتوش لما قولتلكم إني هخليكوا سوبر مان التصميم، صح؟\nالنهارده بقى، أحب أقولكوا، في الكامب ده إحنا مش سوبر مان وبس، إحنا نينجا التصميم!\nوكل اللي هتشوفوه جزء من شغلهم.\nفاكرين لما كنتوا مبتدئين وكل واحد فيكم يقول \"يا لهوي، هنتعلم إزاي التصميم ده؟!\nأقولك، النهارده تقدر تقعد تقول: \"أنا فنان بقى!\"\nعايز تصدق؟ شوف الشغل اللي عمله الشباب، وكلهم مبتدئين! يعني بالعربي، مش محتاج جهاز جبار ولا برامج معقدة، محتاج شوية مجهود وعزيمة، والباقي هيجي معانا في الكامب\nلو جاهز تدخل المغامرة وتتحول لنينجا الجرافيك، أنتظر الموسم التاني\n#farha_moumen_shaban\n#جرافيكديزاين\n+11" },
      url:     ""
    },
    {
      title:   { ar: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهم", en: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهم" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٦ نوفمبر ٢٠٢٤", en: "November 6, 2024" },
      image:   "",
      excerpt: { ar: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهم", en: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهم" },
      text:    { ar: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهمة قبل ما ندخل في الجد\n:\nأولًا، العدد في الكامب محدود جدًا - 10 بس يا نجم، علشان كل واحد فيكم يطلع بفايدة حقيقية! يعني لو ناوي، لازم تجهز حالًا\n.\nوثانيًا، الكامب مجاني بالكامل! يعني محدش يقول \"في كام؟\" علشان إحنا جايين نعلم، مش نبيع\n.\nركّز معايا، هيكون فيه تاسكات يومية وشغل متواصل كل شوية، فلو فاكر إنك جاي تاخد صور سيلفي معانا وتروّق... يبقى بنقولك زي ما أحمد حلمي قال: \"انت متعرفش أنا مين؟!\"\n.\nالشغل شغل يا باشا، والتاسكات ليها مواعيد صارمة للتسليم، مفيش حاجة اسمها \"مش هقدر أسلم\"!\nاللي مش ملتزم يبقى مش مكمل معانا ببساطة\n.\nكمان، معنديش حاجة اسمها \"بالصحوبية أو بالحب في الكامب\"!\nده زي ما محمد سعد قال: \"مفيش حد فوق القانون!\"\n. هنشتغل باحترافية، واللي يلتزم هو اللي هيستفيد.\nلو إنت جاهز تدخل على الجد وتبدأ رحلة تصميم بجد... حط كومنت حلو تحت، واعمل منشن لصاحبك اللي بتحب تشتغل معاه.\nوخليك متابع، لأن العدد محدود واللي جايين ملتزمين ومتحمسين!\nلينك الجروب في أول كومنت هتعمل إنضمام، اتواصل معاكم كلكم عشان أعرف إيه مدي معرفتكم بالجرافيك ديزاين عشان نبدأ بداية صح\nيلا بينا نوصل لأحلى شغل ونتعلم مع بعض\n#farha_moumen_shaban\n#كامب_جرافيك_ديزاين\n#ابدأ_من_التليفون\n#رحلة_التصميم", en: "\"عزيزي المصمم اللي جواك... افتح ودانك كويس عشان نوضح بعض الحاجات المهمة قبل ما ندخل في الجد\n:\nأولًا، العدد في الكامب محدود جدًا - 10 بس يا نجم، علشان كل واحد فيكم يطلع بفايدة حقيقية! يعني لو ناوي، لازم تجهز حالًا\n.\nوثانيًا، الكامب مجاني بالكامل! يعني محدش يقول \"في كام؟\" علشان إحنا جايين نعلم، مش نبيع\n.\nركّز معايا، هيكون فيه تاسكات يومية وشغل متواصل كل شوية، فلو فاكر إنك جاي تاخد صور سيلفي معانا وتروّق... يبقى بنقولك زي ما أحمد حلمي قال: \"انت متعرفش أنا مين؟!\"\n.\nالشغل شغل يا باشا، والتاسكات ليها مواعيد صارمة للتسليم، مفيش حاجة اسمها \"مش هقدر أسلم\"!\nاللي مش ملتزم يبقى مش مكمل معانا ببساطة\n.\nكمان، معنديش حاجة اسمها \"بالصحوبية أو بالحب في الكامب\"!\nده زي ما محمد سعد قال: \"مفيش حد فوق القانون!\"\n. هنشتغل باحترافية، واللي يلتزم هو اللي هيستفيد.\nلو إنت جاهز تدخل على الجد وتبدأ رحلة تصميم بجد... حط كومنت حلو تحت، واعمل منشن لصاحبك اللي بتحب تشتغل معاه.\nوخليك متابع، لأن العدد محدود واللي جايين ملتزمين ومتحمسين!\nلينك الجروب في أول كومنت هتعمل إنضمام، اتواصل معاكم كلكم عشان أعرف إيه مدي معرفتكم بالجرافيك ديزاين عشان نبدأ بداية صح\nيلا بينا نوصل لأحلى شغل ونتعلم مع بعض\n#farha_moumen_shaban\n#كامب_جرافيك_ديزاين\n#ابدأ_من_التليفون\n#رحلة_التصميم" },
      url:     ""
    },
    {
      title:   { ar: "\"هخليك مصمم اشطر بهاء سلطان؟\"", en: "\"هخليك مصمم اشطر بهاء سلطان؟\"" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٥ نوفمبر ٢٠٢٤", en: "November 5, 2024" },
      image:   "",
      excerpt: { ar: "\"هخليك مصمم اشطر بهاء سلطان؟\"", en: "\"هخليك مصمم اشطر بهاء سلطان؟\"" },
      text:    { ar: "\"هخليك مصمم اشطر بهاء سلطان؟\"\n.\n.\n.\nيا جماعة، كلنا عارفين إن التصميم موهبة، بس هل ليك الجرأة إنك تبدأ أول خطوة؟\nالنهاردة بقدم ليكم كامب الجرافيك الجامد جموده، فرصة مش بس لتعلم الجرافيك، لكن كمان لتجربة جديدة\nوخبرة هتخليك أعظم من بهاء سلطان وتبقا مصمم اكتر منه\n.\nتفاصيل الكامب:\nمدة الكامب: أسبوع كامل مقسم لـ6 أيام تفاعلية، وفي اليوم السابع هيكون مشروع تخرجك\n\nعدد المشاركين: 10 أشخاص فقط!\nيعني يا إما هتكون من المميزين، يا إما هتكتفي بشغلك على اليوتيوب!\nنظام الكامب هيكون إيه؟\nهنتعلم على برنامج بيكس لاب، وصدقني، مش هتحتاج فوتوشوب ولا كمبيوتر.\nبس خليك عارف: \"اللي عايز ينجح، يبقى لازم يتعب!\"\nفي الكامب ده، هنركز على إنه مش مجرد ترفيه\n.\nتاسكات يومية، متابعة، ومراجعة لحد ما تقول: \"إيه ده، أنا خلاص بقت شغلتي!؟\"\nطيب، إيه الفرق بين الكامب واليوتيوب؟\nأنت ممكن تتفرج على فيديوهات، لكن مين هيكون معاك في كل خطوة؟!\nمن هيتابعك ويقول لك: \"يا عم، مش كده!\" أو \"اللون ده مش هيعجب حد!\" زي ما قال توفيق الدقن!\nإزاي تستعد للكامب؟\nأول حاجة، الالتزام هو المفتاح\nلو فاكر إنك هتجي وتتعلم كده وخلاص، فمع السلامة!\nلأننا عايزين ناس جادة وعندها شغف حقيقي تتعلم وتعمل أحلي شغل\n.\nمش ناقصين أي حد نص نص ميكونش هيلتزم\n.\nلو انت جاهز!\nأحب أقولك، هتتعلم من الصفر، ومش هتندم.\nحط في دماغك إن التصميم فن، ومحتاج صبر وممارسة\n.\nلو عايز تتحدى نفسك وتكون نجم التصميم، أعمل كومنت حلو، واعمل منشن لخمسة من أصحابك اللي عايزين يحسوا بالمغامرة دي معاك!\nلينك الجروب:\nhttps://chat.whatsapp.com/BPyDpyfgEhh5UXRwOiZ3d6\nهل أنت جاهز للمغامرة؟\nفي الكامب، هنتعلم كل حاجة عن الجرافيك: من الألوان، الخطوط، للتنسيق. زي ما قال عمرو دياب: \"والله ما أنت لوحدك.\" إحنا معاك خطوة بخطوة!\nمش بس هتتعلم، لأ، هتكون جزء من عيلة التصميم\n.\nهتتعرف على ناس بنفس اهتماماتك، وهتعمل صداقات جديدة\n.\nيلاا نبدأ رحلة التصميم سوا\n!\nزي ما قال أحمد حلمي: \"اللي عايز يكون مشهور، لازم يشتغل بجد!\"\n#Farha_moumen_shaban\n#كامب_جرافيك_ديزاين\n#ابدأ_من_التليفون\n#تحدي_التصميم_من_الموبايل", en: "\"هخليك مصمم اشطر بهاء سلطان؟\"\n.\n.\n.\nيا جماعة، كلنا عارفين إن التصميم موهبة، بس هل ليك الجرأة إنك تبدأ أول خطوة؟\nالنهاردة بقدم ليكم كامب الجرافيك الجامد جموده، فرصة مش بس لتعلم الجرافيك، لكن كمان لتجربة جديدة\nوخبرة هتخليك أعظم من بهاء سلطان وتبقا مصمم اكتر منه\n.\nتفاصيل الكامب:\nمدة الكامب: أسبوع كامل مقسم لـ6 أيام تفاعلية، وفي اليوم السابع هيكون مشروع تخرجك\n\nعدد المشاركين: 10 أشخاص فقط!\nيعني يا إما هتكون من المميزين، يا إما هتكتفي بشغلك على اليوتيوب!\nنظام الكامب هيكون إيه؟\nهنتعلم على برنامج بيكس لاب، وصدقني، مش هتحتاج فوتوشوب ولا كمبيوتر.\nبس خليك عارف: \"اللي عايز ينجح، يبقى لازم يتعب!\"\nفي الكامب ده، هنركز على إنه مش مجرد ترفيه\n.\nتاسكات يومية، متابعة، ومراجعة لحد ما تقول: \"إيه ده، أنا خلاص بقت شغلتي!؟\"\nطيب، إيه الفرق بين الكامب واليوتيوب؟\nأنت ممكن تتفرج على فيديوهات، لكن مين هيكون معاك في كل خطوة؟!\nمن هيتابعك ويقول لك: \"يا عم، مش كده!\" أو \"اللون ده مش هيعجب حد!\" زي ما قال توفيق الدقن!\nإزاي تستعد للكامب؟\nأول حاجة، الالتزام هو المفتاح\nلو فاكر إنك هتجي وتتعلم كده وخلاص، فمع السلامة!\nلأننا عايزين ناس جادة وعندها شغف حقيقي تتعلم وتعمل أحلي شغل\n.\nمش ناقصين أي حد نص نص ميكونش هيلتزم\n.\nلو انت جاهز!\nأحب أقولك، هتتعلم من الصفر، ومش هتندم.\nحط في دماغك إن التصميم فن، ومحتاج صبر وممارسة\n.\nلو عايز تتحدى نفسك وتكون نجم التصميم، أعمل كومنت حلو، واعمل منشن لخمسة من أصحابك اللي عايزين يحسوا بالمغامرة دي معاك!\nلينك الجروب:\nhttps://chat.whatsapp.com/BPyDpyfgEhh5UXRwOiZ3d6\nهل أنت جاهز للمغامرة؟\nفي الكامب، هنتعلم كل حاجة عن الجرافيك: من الألوان، الخطوط، للتنسيق. زي ما قال عمرو دياب: \"والله ما أنت لوحدك.\" إحنا معاك خطوة بخطوة!\nمش بس هتتعلم، لأ، هتكون جزء من عيلة التصميم\n.\nهتتعرف على ناس بنفس اهتماماتك، وهتعمل صداقات جديدة\n.\nيلاا نبدأ رحلة التصميم سوا\n!\nزي ما قال أحمد حلمي: \"اللي عايز يكون مشهور، لازم يشتغل بجد!\"\n#Farha_moumen_shaban\n#كامب_جرافيك_ديزاين\n#ابدأ_من_التليفون\n#تحدي_التصميم_من_الموبايل" },
      url:     ""
    },
    {
      title:   { ar: "\"تعالى.. وهنعمل منك مصمم محترف!\"", en: "\"تعالى.. وهنعمل منك مصمم محترف!\"" },
      kind:    { ar: "كوبي إعلان — كورس", en: "Course ad copy" },
      date:    { ar: "٢ نوفمبر ٢٠٢٤", en: "November 2, 2024" },
      image:   "",
      excerpt: { ar: "\"تعالى.. وهنعمل منك مصمم محترف!\"", en: "\"تعالى.. وهنعمل منك مصمم محترف!\"" },
      text:    { ar: "\"تعالى.. وهنعمل منك مصمم محترف!\"\n.\n.\n.\nيا جماعة، لو لسه مش عارف تبدأ ازاي في عالم التصميم، تعالى معانا الكامب، وإن شاء الله نطلعك \"أستاذ جرافيك ديزاين\"، وتبقى نجم الليتات كلها\n.\nهنبدأ مع بعض خطوة خطوة، وخليني أقولك... مستعد تشوف أفيهات لحد الفجر؟\nإزاي بدأت أصلاً في الجرافيك؟\nأول مرة حد شافني بشتغل جرافيك على التليفون قال ليا \"إنتي جايه تهزري ؟\"\n\nزي ما هنيدي قال: \"هم دول اللي جابو آخرتي\"!\nوفعلاً، بدأت أتعلم وأعمل تصميمات بسيطة جداً، كلها بهدف واحد: أوصل فن الجرافيك للكل، من غير جهاز مكلف ولا برامج صعبة.\nالتليفون هو سلاح التصميم! بصراحة في ناس بتسألني:\n\"إزاي بتصمم على التليفون بس؟\"\nفباخد نفسي كده وأقول ليهم زي عادل إمام: \"ما تقلقوش، كله هيعدي\"\nلأن التصميم مش في الجهاز، التصميم في دماغك يا سكر\n!\nوصدقني، تليفونك ده يقدر يطلعك نجم التصميم بس أهم حاجة تكون عارف \"هتدخل بإيدك ولا برجلك\" زي ما قالها عبد الباسط حمودة\n.\nمش بس كلام، دي تاسكات بجد! متتخيلش إننا في الكامب جايين نضحك وبس\n!\nهيكون تاسكات كل يوم، وهتقعد تصمم وتصمم لحد ما تقول: \"هو مفيش شغل غير عندي؟!\"\nزي ما أحمد حلمي قالها.\nأنا مش عايزك تكون مبتديء، أنا عايزك تكون سوبرمان الجرافيك\n.\nالألوان والخطوط أهم من أي حاجة!\nلو بتحب تختار ألوان زي ما تحب تختار طعم الجاتوه، يبقى هقولك \"بلاش فلسفة بقى!\"\n\nأنا هعلمك إزاي تمزج الألوان زي الرسامين الكبار، وصدقني، لما تتقن الخطوط والتنسيق، الناس هتقول \"ده عامل ديزاين يخللي الحجر يدمع!\" زي ما قالها أحمد زكي!\nليه لازم تكون ملتزم في الكامب؟\nأيوة، هو مجاني بس مش لأي حد! لو داخل تهزر، فبره على طول\nمش ناقصين أي حد نص نص، عايزين ناس جادة وعندها حماس تتعلم بجد، يعني اللي جاي مش جاهز زي ما محمد سعد قال: \"أنت متعرفش أنا مين؟\"\nلو إنت جاهز تبقى مصمم محترف، وتبهر كل اللي حواليك، اعمل منشن لخمس صحابك اللي دايمًا بيقولوا: \"نفسي أتعلم حاجة جديدة!\"\nوعلق بكومنت حلو، وخليها مغامرة هنفتكرها سوا!\n#farha_moumen_shaban\n#ديزاين_بلا_فوتوشوب\n#جرافيك_ديزاين_بالتليفون\n#كامب_جرافيك_ديزاين\n#تحدي_التصميم_من_الموبايل\n#ابدأ_من_التليفون", en: "\"تعالى.. وهنعمل منك مصمم محترف!\"\n.\n.\n.\nيا جماعة، لو لسه مش عارف تبدأ ازاي في عالم التصميم، تعالى معانا الكامب، وإن شاء الله نطلعك \"أستاذ جرافيك ديزاين\"، وتبقى نجم الليتات كلها\n.\nهنبدأ مع بعض خطوة خطوة، وخليني أقولك... مستعد تشوف أفيهات لحد الفجر؟\nإزاي بدأت أصلاً في الجرافيك؟\nأول مرة حد شافني بشتغل جرافيك على التليفون قال ليا \"إنتي جايه تهزري ؟\"\n\nزي ما هنيدي قال: \"هم دول اللي جابو آخرتي\"!\nوفعلاً، بدأت أتعلم وأعمل تصميمات بسيطة جداً، كلها بهدف واحد: أوصل فن الجرافيك للكل، من غير جهاز مكلف ولا برامج صعبة.\nالتليفون هو سلاح التصميم! بصراحة في ناس بتسألني:\n\"إزاي بتصمم على التليفون بس؟\"\nفباخد نفسي كده وأقول ليهم زي عادل إمام: \"ما تقلقوش، كله هيعدي\"\nلأن التصميم مش في الجهاز، التصميم في دماغك يا سكر\n!\nوصدقني، تليفونك ده يقدر يطلعك نجم التصميم بس أهم حاجة تكون عارف \"هتدخل بإيدك ولا برجلك\" زي ما قالها عبد الباسط حمودة\n.\nمش بس كلام، دي تاسكات بجد! متتخيلش إننا في الكامب جايين نضحك وبس\n!\nهيكون تاسكات كل يوم، وهتقعد تصمم وتصمم لحد ما تقول: \"هو مفيش شغل غير عندي؟!\"\nزي ما أحمد حلمي قالها.\nأنا مش عايزك تكون مبتديء، أنا عايزك تكون سوبرمان الجرافيك\n.\nالألوان والخطوط أهم من أي حاجة!\nلو بتحب تختار ألوان زي ما تحب تختار طعم الجاتوه، يبقى هقولك \"بلاش فلسفة بقى!\"\n\nأنا هعلمك إزاي تمزج الألوان زي الرسامين الكبار، وصدقني، لما تتقن الخطوط والتنسيق، الناس هتقول \"ده عامل ديزاين يخللي الحجر يدمع!\" زي ما قالها أحمد زكي!\nليه لازم تكون ملتزم في الكامب؟\nأيوة، هو مجاني بس مش لأي حد! لو داخل تهزر، فبره على طول\nمش ناقصين أي حد نص نص، عايزين ناس جادة وعندها حماس تتعلم بجد، يعني اللي جاي مش جاهز زي ما محمد سعد قال: \"أنت متعرفش أنا مين؟\"\nلو إنت جاهز تبقى مصمم محترف، وتبهر كل اللي حواليك، اعمل منشن لخمس صحابك اللي دايمًا بيقولوا: \"نفسي أتعلم حاجة جديدة!\"\nوعلق بكومنت حلو، وخليها مغامرة هنفتكرها سوا!\n#farha_moumen_shaban\n#ديزاين_بلا_فوتوشوب\n#جرافيك_ديزاين_بالتليفون\n#كامب_جرافيك_ديزاين\n#تحدي_التصميم_من_الموبايل\n#ابدأ_من_التليفون" },
      url:     ""
    }

  ],

  /* ---------- ٧-ج. المدونة (blogspot) ---------- */
  /* مقالات المدونة: العنوان والتاريخ والمقتطف زي ما هما، واللينك بيفتح المقال كامل.
     القسم مخفي تلقائيًا لو القائمة فاضية. */
  blog: [
    {
      title:   { ar: "\"عايز تكتب كلمتين يقلبوا الدنيا؟؟", en: "\"عايز تكتب كلمتين يقلبوا الدنيا؟؟" },
      date:    { ar: "٤ أكتوبر ٢٠٢٤", en: "4 Oct 2024" },
      excerpt: { ar: "\"عايز تكتب كلمتين يقلبوا الدنيا؟! اكتشف سر كتابة المحتوى اللي بيبيع ويصنع النجوم!\" كتابة المحتوى هي واحدة من أهم المهارات اللي اكتشفتها مؤخرًا واللي…", en: "\"عايز تكتب كلمتين يقلبوا الدنيا؟! اكتشف سر كتابة المحتوى اللي بيبيع ويصنع النجوم!\" كتابة المحتوى هي واحدة من أهم المهارات اللي اكتشفتها مؤخرًا واللي…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/10/blog-post.html"
    },
    {
      title:   { ar: "الفرق مش بسيط بس محتاج 5 تركيز ll ٣٠ يوم محتوي", en: "الفرق مش بسيط بس محتاج 5 تركيز ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "٢٥ يناير ٢٠٢٤", en: "25 Jan 2024" },
      excerpt: { ar: "الموضوع التامن من ٣٠ يوم محتوي تعرف الفرق بين content creator And content writer تعرف طبيعة عمل كل منهم والفرق بينهم ؟؟ ناس كتير جدا من الشغالين فى…", en: "الموضوع التامن من ٣٠ يوم محتوي تعرف الفرق بين content creator And content writer تعرف طبيعة عمل كل منهم والفرق بينهم ؟؟ ناس كتير جدا من الشغالين فى…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/5-ll.html"},
    {
      title:   { ar: "عشر دقايق تركيز لـ 365يوم نجاح ll ٣٠ يوم نجاح", en: "عشر دقايق تركيز لـ 365يوم نجاح ll ٣٠ يوم نجاح" },
      series:  { ar: "٣٠ يوم نجاح", en: "٣٠ يوم نجاح" },
      date:    { ar: "٢٤ يناير ٢٠٢٤", en: "24 Jan 2024" },
      excerpt: { ar: "الموضوع السابع من ٣٠ يوم محتوي بلاش تقرأ بسرعه، اقرأ بتركيز لان دي مش مجرد موضوع وبس، افتكر أن بلغتك قبل ما نبدأ في الموضوع الاساسي هعرفك علي اتنين…", en: "الموضوع السابع من ٣٠ يوم محتوي بلاش تقرأ بسرعه، اقرأ بتركيز لان دي مش مجرد موضوع وبس، افتكر أن بلغتك قبل ما نبدأ في الموضوع الاساسي هعرفك علي اتنين…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/365-ll.html"},
    {
      title:   { ar: "صفقه أقوي وأفضل منصات كورسات مجانا ll ٣٠ يوم محتوي", en: "صفقه أقوي وأفضل منصات كورسات مجانا ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "٢٤ يناير ٢٠٢٤", en: "24 Jan 2024" },
      excerpt: { ar: "الموضوع السادس من ٣٠ يوم محتوي صفقه أقوي من صفقات الشاذلي محتاج اخد كورسات بس معنديش وقت لـ Off line مش معايا مقابل مادي كفايه عشان اخد كورس معتمد…", en: "الموضوع السادس من ٣٠ يوم محتوي صفقه أقوي من صفقات الشاذلي محتاج اخد كورسات بس معنديش وقت لـ Off line مش معايا مقابل مادي كفايه عشان اخد كورس معتمد…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/ll_24.html"},
    {
      title:   { ar: "هعرفك مين التوكسيك في حياتك ll ٣٠ يوم محتوي", en: "هعرفك مين التوكسيك في حياتك ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "٢٢ يناير ٢٠٢٤", en: "22 Jan 2024" },
      excerpt: { ar: "الموضوع الخامس من ٣٠ يوم محتوي أنت فاشل عمرك ما هتوصل لحاجه في حياتك أنت  متستهلش كل اللي أنت فيه سوري كنت بهزر مش قصدي تزعل في حياتنا ناس مش هما…", en: "الموضوع الخامس من ٣٠ يوم محتوي أنت فاشل عمرك ما هتوصل لحاجه في حياتك أنت  متستهلش كل اللي أنت فيه سوري كنت بهزر مش قصدي تزعل في حياتنا ناس مش هما…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/ll_22.html"},
    {
      title:   { ar: "هعرفك كتب هتغير اسلوب حياتك وتفكيرك ll ٣٠ يوم محتوي", en: "هعرفك كتب هتغير اسلوب حياتك وتفكيرك ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "١٨ يناير ٢٠٢٤", en: "18 Jan 2024" },
      excerpt: { ar: "الموضوع الرابع من ٣٠ يوم محتوي لو أنت شخص مش مهتم بالكتب والقراءة بشكل عام يبقا فاتك كتير جداً جداً بوست النهارده هرشح ليك كتب هتخليك تحب الكتب…", en: "الموضوع الرابع من ٣٠ يوم محتوي لو أنت شخص مش مهتم بالكتب والقراءة بشكل عام يبقا فاتك كتير جداً جداً بوست النهارده هرشح ليك كتب هتخليك تحب الكتب…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/ll_18.html"},
    {
      title:   { ar: "هعرفك إزاي تقدر تحول حياتك 180° للاحسن ll ٣٠ يوم محتوي", en: "هعرفك إزاي تقدر تحول حياتك 180° للاحسن ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "١٧ يناير ٢٠٢٤", en: "17 Jan 2024" },
      excerpt: { ar: "الموضوع التالت في ٣٠ يوم محتوي العادات تعتبر جزء مهم في حياه كل شخص فينا زي مثلا : القهوه كل صبح بس في فرق بين عاده متكرره و عاده متغيره والفرق…", en: "الموضوع التالت في ٣٠ يوم محتوي العادات تعتبر جزء مهم في حياه كل شخص فينا زي مثلا : القهوه كل صبح بس في فرق بين عاده متكرره و عاده متغيره والفرق…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/180-ll.html"},
    {
      title:   { ar: "هعرفك ازاي تعمل صفقه من تليفونك ll ٣٠ يوم محتوي", en: "هعرفك ازاي تعمل صفقه من تليفونك ll ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "١٧ يناير ٢٠٢٤", en: "17 Jan 2024" },
      excerpt: { ar: "الموضوع التاني من ٣٠ يوم محتوي مين فينا مش معاه تليفون ؟! مش هقولك عاملين صفقه تليفونات بس هعرفك ازاي تعمل صفقه من تليفونك أولا  :  بدل ما تضيع وقت…", en: "الموضوع التاني من ٣٠ يوم محتوي مين فينا مش معاه تليفون ؟! مش هقولك عاملين صفقه تليفونات بس هعرفك ازاي تعمل صفقه من تليفونك أولا  :  بدل ما تضيع وقت…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/ll.html"},
    {
      title:   { ar: "هعرفك ازاي مكتونش شخص عشوائي Il ٣٠ يوم محتوي", en: "هعرفك ازاي مكتونش شخص عشوائي Il ٣٠ يوم محتوي" },
      series:  { ar: "٣٠ يوم محتوي", en: "٣٠ يوم محتوي" },
      date:    { ar: "١٧ يناير ٢٠٢٤", en: "17 Jan 2024" },
      excerpt: { ar: "الموضوع الاول من ( 30 يوم محتوي ) عدم إنجاز اي مهام ! تدمير حياتك، وقله النوم دي كلها مشاكل ممكن تواجهه أي حد بس المشكله في أن التشتت قادر يحول حياتك…", en: "الموضوع الاول من ( 30 يوم محتوي ) عدم إنجاز اي مهام ! تدمير حياتك، وقله النوم دي كلها مشاكل ممكن تواجهه أي حد بس المشكله في أن التشتت قادر يحول حياتك…" },
      url:     "https://farhamoumenshaban311.blogspot.com/2024/01/il.html"}
  ],

  /* ---------- ٧. شهادات ---------- */
  /* القسم ده مخفي لحد ما تحطي أول شهادة.
     عشان تضيفي واحدة: خدي البلوك اللي تحت كمثال، شيل التعليق اللي حواليه، واملي البيانات.
     من غير صور، الحرف الأول من الاسم هو الأفاتار. */
  testimonials: [
    /*
    {
      name: { ar: "اسم صاحب الشهادة", en: "Name" },
      role: { ar: "حضر تدريب كتابة المحتوى", en: "Content writing trainee" },
      text: { ar: "نص الشهادة زي ما وصل بالحرف", en: "Testimonial text as received" }
    },
    */
  ],

  /* ---------- ٧-ب. إنجازاتي ---------- */
  /* تدريبات قدمتها، شهادات، وجهات اشتغلت معاها. كل سطر = بلوك.
     org: الجهة | title: اسم التدريب أو الشهادة | year: السنة | note: سطر تفاصيل (سيبه "" لو مش عايزه)
     القسم مخفي تلقائيًا لو القائمة فاضية. */
  achievements: [
    {
      org:   { ar: "أكاديمية تفكيري", en: "Tafteery Academy" },
      title: { ar: "محاضرة «كتابة المحتوى»", en: "Content writing lecture" },
      kind:  { ar: "محاضرة", en: "Lecture" },
      year:  { ar: "٢٠٢٢", en: "2022" },
      note:  { ar: "محاضرة عن كتابة المحتوى ومحاورها: العنوان، المقدمة، الجسم، الخاتمة، والطلب.", en: "A lecture on content writing and its five pillars: headline, intro, body, closing and the call to action." }
    },
    {
      org:   { ar: "مراكز شباب مصر بسوهاج", en: "Egypt Youth Centres, Sohag" },
      title: { ar: "شهادة تقدير — يوم معلومة", en: "Certificate of appreciation — Information Day" },
      kind:  { ar: "شهادة", en: "Certificate" },
      year:  { ar: "٢٠٢١", en: "2021" },
      note:  { ar: "شهادة تقدير «لجهودكم المبذولة للارتقاء بالفريق الإعلامي لصفحة مراكز شباب مصر بسوهاج» خلال يوم معلومة، بتاريخ ١٢ مايو ٢٠٢١م.", en: "A certificate of appreciation for efforts to develop the media team's page for Egypt Youth Centres in Sohag during Information Day, dated 12 May 2021." }
    },
    {
      org:   { ar: "كامب الجرافيك ديزاين", en: "Graphic design camp" },
      title: { ar: "مشروع التخرج وأفضل المبدعين", en: "Graduation projects and the best creatives" },
      kind:  { ar: "نتيجة متدرب", en: "Trainee work" },
      year:  { ar: "٢٠٢٤", en: "2024" },
      note:  { ar: "مشروع التخرج وأفضل المبدعين\nخلصنا الكامب، وأحب أقولكم قد إيه فخورة بكل عضو مميز، مجتهد، وممتاز شارك معانا\nشغل مشروع التخرج بتاعكم فعلاً بيشهد قد إيه أنتم مبدعين، وده مش كلام وخلاص، ده واقع شفته في كل تصميم نزل\nبجد زعلانة إن الكامب خلص، بس عايزة أقولكم إن اللي بدأناه مع بعض ما خلصش\nلكل شخص قدم شغل في الكامب، أنا هنا عشان أساعدكم توصلوا لشغل في مجال الجرافيك ديزاين، وبشكل مجاني 100%.\nهساعدكم تعرفوا إزاي تلاقوا الفرص المناسبة، وإزاي تخلوا شغلكم يلمع ويبان بشكل احترافي قدام العملاء\nده أقل حاجة ممكن أقدمها ليكم لأنكم تستحقوا التقدير ده بتميزكم\nولأنكم تستاهلوا كل دعم، خلي شغلكم يتكلم عنكم ويجذب الانتباه زي ما الأفيه بيقول: \"ده تصميمي يا بشر!\"\nمستنيا أشوفكم بتبدعوا أكتر وتوصلوا لأعلى المستويات. خلوا التصميم شغفكم، والنجاح حليفكم\n#تصميم #جرافيك_ديزاين #كامب_الجرافيك #farha_moumen_shaban", en: "مشروع التخرج وأفضل المبدعين\nخلصنا الكامب، وأحب أقولكم قد إيه فخورة بكل عضو مميز، مجتهد، وممتاز شارك معانا\nشغل مشروع التخرج بتاعكم فعلاً بيشهد قد إيه أنتم مبدعين، وده مش كلام وخلاص، ده واقع شفته في كل تصميم نزل\nبجد زعلانة إن الكامب خلص، بس عايزة أقولكم إن اللي بدأناه مع بعض ما خلصش\nلكل شخص قدم شغل في الكامب، أنا هنا عشان أساعدكم توصلوا لشغل في مجال الجرافيك ديزاين، وبشكل مجاني 100%.\nهساعدكم تعرفوا إزاي تلاقوا الفرص المناسبة، وإزاي تخلوا شغلكم يلمع ويبان بشكل احترافي قدام العملاء\nده أقل حاجة ممكن أقدمها ليكم لأنكم تستحقوا التقدير ده بتميزكم\nولأنكم تستاهلوا كل دعم، خلي شغلكم يتكلم عنكم ويجذب الانتباه زي ما الأفيه بيقول: \"ده تصميمي يا بشر!\"\nمستنيا أشوفكم بتبدعوا أكتر وتوصلوا لأعلى المستويات. خلوا التصميم شغفكم، والنجاح حليفكم\n#تصميم #جرافيك_ديزاين #كامب_الجرافيك #farha_moumen_shaban" },
      images: [
        "assets/img/students/camp-1.jpg",
        "assets/img/students/camp-2.jpg",
        "assets/img/students/camp-3.jpg",
        "assets/img/students/camp-4.jpg",
        "assets/img/students/camp-5.jpg",
        "assets/img/students/camp-6.jpg",
        "assets/img/students/camp-7.jpg"
      ]
    },
    {
      org:   { ar: "كامب الجرافيك ديزاين", en: "Graphic design camp" },
      title: { ar: "كامب الجرافيك ديزاين — ٧ أيام", en: "Graphic design camp — 7 days" },
      kind:  { ar: "دورة/برنامج قدّمته", en: "Course / programme" },
      year:  { ar: "٢٠٢٥", en: "2025" },
      note:  { ar: "كامب مكثف ٧ أيام: ٦ أيام شغل جامد وتاسكات يومية، واليوم السابع مشروع تخرج. كله من الموبايل على Canva وPixellab.", en: "A 7-day intensive camp: six days of work and daily tasks, and a graduation project on day seven. All of it from a phone, on Canva and Pixellab." },
      images: ["assets/img/archive/post15_1.jpg"]
    },
    {
      org:   { ar: "حكاية محتوى", en: "Story of Content" },
      title: { ar: "حكاية محتوى — ١٦ يوم", en: "Story of Content — 16 days" },
      kind:  { ar: "دورة/برنامج قدّمته", en: "Course / programme" },
      year:  { ar: "٢٠٢٥", en: "2025" },
      note:  { ar: "١٦ يوم متواصلين من الكتابة والتعلم والإبداع، بتاسكات يومية على كتابة المحتوى.", en: "Sixteen straight days of writing, learning and making, with daily content-writing tasks." },
      images: ["assets/img/archive/post34_1.jpg"]
    }
  ],

  /* ---------- ٨. الفورم ---------- */
  /* مفتاح Web3Forms — الرسايل بتوصل على إيميلك من غير أي سيرفر */
  formKey: "b5b3aaf9-2933-41ec-8624-60ea41e0b38b",

  /* ---------- ٩. نصوص ثابتة (مش محتاجة تغيير) ---------- */
  ui: {
    ar: { editHint: "وضع التعديل: الأجزاء المعلّمة هي اللي تقدري تغيّريها من ملف content.js" },
    en: { editHint: "Edit mode: highlighted parts can be changed from content.js" }
  }
};
