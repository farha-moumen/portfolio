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
