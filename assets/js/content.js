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
      image:   "assets/img/archive/post45_1.jpg",
      excerpt: { ar: "عايز تكون جزء من رحله كتابة المحتوي؟", en: "عايز تكون جزء من رحله كتابة المحتوي؟" },
      text:    { ar: "عايز تكون جزء من رحله كتابة المحتوي؟\n.\n.\n.\nفي الفيديو ده شرحت كل التفاصيل\n:\nمين اللي ينفع ينضم؟\nومين ممكن الجروب مش يكون مناسب ليه؟\nلو عندك أي سؤال أو محتاج/ة توضيح، تواصل معايا مباشرة على الواتساب:\n[...]\nانضم وابدأ رحلتك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي See less", en: "عايز تكون جزء من رحله كتابة المحتوي؟\n.\n.\n.\nفي الفيديو ده شرحت كل التفاصيل\n:\nمين اللي ينفع ينضم؟\nومين ممكن الجروب مش يكون مناسب ليه؟\nلو عندك أي سؤال أو محتاج/ة توضيح، تواصل معايا مباشرة على الواتساب:\n[...]\nانضم وابدأ رحلتك\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي See less" },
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
      text:    { ar: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟\n.\n.\n.\nلو بتكتب محتوى، تعمل إعلان، أو حتى تسوق منتج، أهم خطوة تبدأ بيها هي:\nتعرف جمهورك المستهدف.\nالجمهور هو مفتاح نجاح أي رسالة توصلها، ولو معرفتش تتكلم بلغتهم، هيبقى كل شغلك ضايع\n.\n---\nما هو الجمهور المستهدف؟\nالجمهور المستهدف هم الأشخاص اللي بتوجه لهم المحتوى أو الإعلان.\nدول الناس اللي عندهم مشكلة أو احتياج منتجك أو محتواك بيحاول يحله.\nببساطة، هما \"الناس اللي محتاجينك\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nكيف تحدد جمهورك؟\nلتحديد جمهورك، اسأل نفسك الأسئلة دي:\nمين هما؟\nهل هما رجال؟ نساء؟ شباب؟ أطفال؟\nهل عندهم اهتمامات معينة؟\nإيه مشكلتهم؟\nهل بيعانوا من حاجة معينة؟\n(مثلاً: بشرة دهنية، قشرة شعر، صعوبة في إدارة الوقت).\nإيه اللي بيدوروا عليه؟\nحل سريع؟ منتج طبيعي؟ محتوى تعليمي؟\nفين بيتواجدوا؟\nهل هما أكتر نشاطاً على:\nإنستجرام؟\nتيك توك؟\nفيسبوك؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تتكلم مع جمهورك؟\nاستخدم لغتهم:\nلو جمهورك شباب، استخدم لغة خفيفة وبسيطة.\nلو جمهورك محترفين، خلي أسلوبك رسمي ومهني.\nقدم ليهم حلول مباشرة:\nما تضيعش وقتهم في شرح طويل، ابدأ بمشكلتهم وقدم الحل.\nاستخدم أمثلة حقيقية:\nالناس بتحب تشوف حاجات واقعية قريبة منهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nلو جمهورك بنات في سن العشرينات بيعانوا من بشرة دهنية:\nبشرتك دهنية وبتلمع طول الوقت؟\nجربي غسولنا الطبيعي اللي هينظف بشرتك ويقلل الدهون، ويخليها نضرة طول اليوم\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالجمهور زي الصحاب، لو ما تكلمتش بلغتهم، هيطنشوك\nشارك في الكومنتات: مين جمهورك المستهدف؟\nجاوب على الأسئلة وخلينا نساعدك تتواصل معاهم بشكل أفضل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي See less\nFarha Moumen shaban\nEducation website\nWhatsApp", en: "ما هو الجمهور المستهدف؟ وكيف تتحدث معه؟\n.\n.\n.\nلو بتكتب محتوى، تعمل إعلان، أو حتى تسوق منتج، أهم خطوة تبدأ بيها هي:\nتعرف جمهورك المستهدف.\nالجمهور هو مفتاح نجاح أي رسالة توصلها، ولو معرفتش تتكلم بلغتهم، هيبقى كل شغلك ضايع\n.\n---\nما هو الجمهور المستهدف؟\nالجمهور المستهدف هم الأشخاص اللي بتوجه لهم المحتوى أو الإعلان.\nدول الناس اللي عندهم مشكلة أو احتياج منتجك أو محتواك بيحاول يحله.\nببساطة، هما \"الناس اللي محتاجينك\"\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nكيف تحدد جمهورك؟\nلتحديد جمهورك، اسأل نفسك الأسئلة دي:\nمين هما؟\nهل هما رجال؟ نساء؟ شباب؟ أطفال؟\nهل عندهم اهتمامات معينة؟\nإيه مشكلتهم؟\nهل بيعانوا من حاجة معينة؟\n(مثلاً: بشرة دهنية، قشرة شعر، صعوبة في إدارة الوقت).\nإيه اللي بيدوروا عليه؟\nحل سريع؟ منتج طبيعي؟ محتوى تعليمي؟\nفين بيتواجدوا؟\nهل هما أكتر نشاطاً على:\nإنستجرام؟\nتيك توك؟\nفيسبوك؟\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nإزاي تتكلم مع جمهورك؟\nاستخدم لغتهم:\nلو جمهورك شباب، استخدم لغة خفيفة وبسيطة.\nلو جمهورك محترفين، خلي أسلوبك رسمي ومهني.\nقدم ليهم حلول مباشرة:\nما تضيعش وقتهم في شرح طويل، ابدأ بمشكلتهم وقدم الحل.\nاستخدم أمثلة حقيقية:\nالناس بتحب تشوف حاجات واقعية قريبة منهم.\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nمثال عملي:\nلو جمهورك بنات في سن العشرينات بيعانوا من بشرة دهنية:\nبشرتك دهنية وبتلمع طول الوقت؟\nجربي غسولنا الطبيعي اللي هينظف بشرتك ويقلل الدهون، ويخليها نضرة طول اليوم\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\nالجمهور زي الصحاب، لو ما تكلمتش بلغتهم، هيطنشوك\nشارك في الكومنتات: مين جمهورك المستهدف؟\nجاوب على الأسئلة وخلينا نساعدك تتواصل معاهم بشكل أفضل\nـــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــــ\n#farha_moumen_shaban\n#ContentStory\n#ContentCreation\n#StoryOfContent\n#CreativeContent\n#ContentJourney\n#حكاية_محتوى\n#كتابة_المحتوى\n#رحلة_المحتوى\n#محتوى_مميز\n#محتوى_إبداعي See less\nFarha Moumen shaban\nEducation website\nWhatsApp" },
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
    },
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
