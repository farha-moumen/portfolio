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
    { id: "behance",   label: { ar: "بيهانس", en: "Behance" }, url: "https://www.behance.net/farha_moumen_shaban" }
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

  /* ---------- ٥. الأعمال ---------- */
  /* عشان تضيفي مشروع: انسخي بلوك { ... } كامل وحطيه في الأول، واملي البيانات.
     الصورة تتحط في assets/img/projects/ وبعدين تكتبي مسارها في image. */
  projects: [
    {
      title:   { ar: "تصميم سوشيال ميديا", en: "Social media design" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-1.jpg",
      summary: { ar: "إعلان ليمون بالنعناع: ألوان صيف وإضاءة تفتح النفس.", en: "A lemon and mint drink ad: summer colour and light that freshens the frame." },
      body:    { ar: "إعلان لمشروب. الشغل كله كان على الصورة: إضاءة تفتح النفس، وخلفية صيف، وتفاصيل صغيرة بتفرق في إعلان بيتشاف على الموبايل.", en: "An ad for a drink. The work was all in the image: fresh light, a summer background, and the small details that matter in an ad seen on a phone." },
      link:    "https://www.behance.net/gallery/234923909/Social-media-design"
    },
    {
      title:   { ar: "إعلان قهوة", en: "Coffee ad" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-2.jpg",
      summary: { ar: "إعلان قهوة دافي: خلفية كرافت ورسم يدوي وحبوب بن قدام.", en: "A warm coffee ad: kraft background, hand-drawn lines and beans up front." },
      body:    { ar: "إعلان لحساب قهوة. عايزة الصورة تحس فيها بريحة البن، فخليت الخلفية كرافت والرسم خفيف، والمنتج هو بطل الصورة.", en: "An ad for a coffee account. I wanted the image to smell of coffee, so the background is kraft, the drawing is light, and the product is the hero." },
      link:    "https://www.behance.net/gallery/234924069/Coffee-ad"
    },
    {
      title:   { ar: "تصميم سوشيال", en: "Social design" },
      category:{ ar: "سوشيال ميديا",       en: "Social media" },
      year:    "2024",
      image:   "assets/img/projects/project-3.jpg",
      summary: { ar: "إعلان كيك بسيط: أحمر وأبيض، ومن غير زحمة.", en: "A simple cake ad: red and white, and nothing crowding it." },
      body:    { ar: "إعلان لحلويات. كل حاجة في نص الصورة: لون واحد قوي، والكيكة في النص، وكلام قليل بيقول كل حاجة.", en: "An ad for a dessert product. Everything sits in the middle: one strong colour, the cake in the centre, and very little copy saying it all." },
      link:    "https://www.behance.net/gallery/234924015/Social-design"
    },
    {
      title:   { ar: "لوجو وتصميم كلية التجارة", en: "Logo and design for the Faculty of Commerce" },
      category:{ ar: "هوية بصرية",         en: "Brand identity" },
      year:    "2023",
      image:   "assets/img/projects/project-4.jpg",
      summary: { ar: "شعار كلية التجارة: دايرة بخط عربي وإنجليزي ورموز بتقول التخصص.", en: "A logo for the Faculty of Commerce: a circle with Arabic and English type and symbols for the field." },
      body:    { ar: "شغل هوية لكلية التجارة من الفكرة للتنفيذ. الشعار دايرة عشان ينفع في الاستخدامات الرسمية، وجواه عناصر بسيطة بتحكي التخصص بالعربي والإنجليزي.", en: "Identity work for the Faculty of Commerce, from idea to execution. The mark is a circle so it holds up in official use, with simple elements telling the field in Arabic and English." },
      link:    "https://www.behance.net/gallery/234924565/Logo-and-design-for-the-Faculty-of-Commerce"
    },
    {
      title:   { ar: "غلاف نوت", en: "Notebook cover" },
      category:{ ar: "تصميم طباعي",        en: "Print design" },
      year:    "2024",
      image:   "assets/img/projects/project-5.jpg",
      summary: { ar: "غلاف دفتر ٢٠٢٥، بموك أب ورقي هادي.", en: "A 2025 planner cover in a calm paper mockup." },
      body:    { ar: "غلاف دفتر سنوي، من اختيار الشكل والخطوط لحد الموك أب اللي بيوري الشكل النهائي.", en: "A yearly notebook cover, from the shape and type through to the mockup that shows the finished thing." },
      link:    "https://www.behance.net/gallery/234924129/_"
    },
    {
      title:   { ar: "تصميم كارت", en: "Card design" },
      category:{ ar: "تصميم طباعي",        en: "Print design" },
      year:    "2024",
      image:   "assets/img/projects/project-6.jpg",
      summary: { ar: "كارت شخصي بسيط، ومقروء على مقاس صغير.", en: "A simple personal card that stays readable at a small size." },
      body:    { ar: "كارت شخصي. عايزاه يبان محترف من أول نظرة، ويبقى مقروء على مقاس صغير.", en: "A personal card. I wanted it to look professional at first glance and stay readable small." },
      link:    "https://www.behance.net/gallery/234923641/Card-design"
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
      year:  { ar: "٢٠٢٢", en: "2022" },
      note:  { ar: "محاضرة عن كتابة المحتوى ومحاورها: العنوان، المقدمة، الجسم، الخاتمة، والطلب.", en: "A lecture on content writing and its five pillars: headline, intro, body, closing and the call to action." }
    },
    {
      org:   { ar: "مراكز شباب مصر بسوهاج", en: "Egypt Youth Centres, Sohag" },
      title: { ar: "شهادة تقدير — يوم معلومة", en: "Certificate of appreciation — Information Day" },
      year:  { ar: "٢٠٢١", en: "2021" },
      note:  { ar: "شهادة تقدير «لجهودكم المبذولة للارتقاء بالفريق الإعلامي لصفحة مراكز شباب مصر بسوهاج» خلال يوم معلومة، بتاريخ ١٢ مايو ٢٠٢١م.", en: "A certificate of appreciation for efforts to develop the media team's page for Egypt Youth Centres in Sohag during Information Day, dated 12 May 2021." }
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
