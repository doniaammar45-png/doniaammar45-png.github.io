/* ==========================================================================
   DONIA AMMAR — PORTFOLIO CONTENT FILE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to update your website.
   - Every text that appears on the site has an English (en) and Arabic (ar)
     version:  { en: "English text", ar: "النص العربي" }
   - Leave a value as "" (empty) when you don't have it yet. The site will
     hide it or show a clear "not added yet" state — it never invents data.
   - After editing, save the file and refresh the page.
   - Tip: keep the commas and quotes exactly as they are. If the site stops
     loading after an edit, a missing comma or quote is the usual cause.
   ========================================================================== */

window.SITE_DATA = {

  /* ------------------------------------------------------------------------
     1. SITE SETTINGS
     ------------------------------------------------------------------------ */
  config: {
    defaultLanguage: "en",              // "en" or "ar"

    // Your live website address after deploying (used for sharing links).
    // Example: "https://doniaammar.github.io/portfolio/"
    siteUrl: "https://doniaammar.com/",

    // Contact form — create a free form at https://formspree.io and paste the
    // endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
    // While this is empty the form does NOT send; visitors are offered
    // WhatsApp / email instead.
    formspreeEndpoint: "",

    // Your CV. Put the PDF in assets/documents/ and set available: true.
    cv: {
      path: "assets/documents/Donia Ammar CV.pdf",
      available: true
    },

    // Hero image. Leave "" to show the "DA" monogram design (no photo).
    // If you ever want a photo: put it in assets/images/ and write its path here.
    profilePhoto: "",

    // Optional background showreel in the hero (muted, looping MP4).
    // Leave mp4 empty to use the animated gradient background only.
    heroShowreel: {
      mp4: "",                         // e.g. "assets/videos/showreel.mp4"
      poster: ""                       // e.g. "assets/images/showreel-poster.jpg"
    },

    // Campaign dashboard: show metrics that have no data as
    // "Data not available" (true) or hide them completely (false).
    showUnavailableMetrics: true
  },

  /* ------------------------------------------------------------------------
     2. CONTACT DETAILS  (leave "" until you have the real link)
     ------------------------------------------------------------------------ */
  contact: {
    // WhatsApp number in international format, digits only, no + or spaces.
    // Example for Egypt: "201001234567"
    whatsapp: "201206836474",
    whatsappMessage: {
      en: "Hi Donia, I found your portfolio and I'd like to talk about a project.",
      ar: "مرحباً دنيا، اطلعت على أعمالك وأود التحدث معك بخصوص مشروع."
    },
    email: "doniaammar61@yahoo.com",          // e.g. "hello@doniaammar.com"
    linkedin: "https://www.linkedin.com/in/donia-ammar-3373a4222/",       // full URL, e.g. "https://www.linkedin.com/in/your-name"
    behance: "https://www.behance.net/eea6d81e",        // full URL
    facebook: "",       // full URL
    instagram: ""       // full URL
  },

  /* ------------------------------------------------------------------------
     3. HERO — rotating titles under your name
     ------------------------------------------------------------------------ */
  heroTitles: [
    { en: "Digital Marketing Specialist", ar: "أخصائية تسويق رقمي" },
    { en: "AI Video Creator",             ar: "صانعة فيديو بالذكاء الاصطناعي" },
    { en: "Social Media Specialist",      ar: "أخصائية وسائل تواصل اجتماعي" },
    { en: "Content Creator",              ar: "صانعة محتوى" },
    { en: "Marketing Strategist",         ar: "مخططة استراتيجيات تسويق" }
  ],

  /* ------------------------------------------------------------------------
     4. ABOUT — education & professional development
     status: "completed" | "in-progress" | "to-confirm"
     Only set "completed" once you have actually finished it.
     ------------------------------------------------------------------------ */
  education: [
    {
      title: { en: "Bachelor's Degree in Civil Engineering", ar: "بكالوريوس الهندسة المدنية" },
      org:   { en: "Alexandria University", ar: "جامعة الإسكندرية" },
      type: "degree",
      status: "completed",
      year: ""
    },
    {
      title: { en: "Digital Marketing Certificate", ar: "شهادة التسويق الرقمي" },
      org:   { en: "ESLSCA Business School", ar: "مدرسة إسلسكا لإدارة الأعمال" },
      type: "certificate",
      status: "completed",
      year: "2026"
    },
    {
      title: { en: "Digital Marketing Certificate", ar: "شهادة التسويق الرقمي" },
      org:   { en: "The American University in Cairo", ar: "الجامعة الأمريكية بالقاهرة" },
      type: "certificate",
      status: "to-confirm",
      year: ""
    },
    {
      title: { en: "Google Digital Marketing & E-commerce Professional Certificate", ar: "شهادة جوجل الاحترافية في التسويق الرقمي والتجارة الإلكترونية" },
      org:   { en: "Google", ar: "جوجل" },
      type: "certificate",
      status: "to-confirm",
      year: ""
    },
    {
      title: { en: "Meta Social Media Marketing Professional Certificate", ar: "شهادة ميتا الاحترافية في التسويق عبر وسائل التواصل" },
      org:   { en: "Meta", ar: "ميتا" },
      type: "certificate",
      status: "to-confirm",
      year: ""
    },
    {
      title: { en: "Brand Management", ar: "إدارة العلامات التجارية" },
      org:   { en: "University of Virginia", ar: "جامعة فيرجينيا" },
      type: "certificate",
      status: "to-confirm",
      year: ""
    }
  ],

  /* ------------------------------------------------------------------------
     5. SERVICES
     icon: video | strategy | ads | social | content | analytics
     ------------------------------------------------------------------------ */
  services: [
    {
      icon: "video",
      title: { en: "AI Commercial Video Production", ar: "إنتاج إعلانات فيديو بالذكاء الاصطناعي" },
      desc:  { en: "Cinematic, AI-powered commercials that make products look and feel premium — built for ads and social feeds.",
               ar: "إعلانات سينمائية مدعومة بالذكاء الاصطناعي تُظهر المنتجات بصورة فاخرة، مصممة للإعلانات ومنصات التواصل." },
      items: {
        en: ["Cinematic product advertisements", "AI-generated promotional videos", "Product animation", "Creative storytelling", "Short-form commercial videos"],
        ar: ["إعلانات منتجات سينمائية", "فيديوهات ترويجية بالذكاء الاصطناعي", "تحريك المنتجات", "سرد قصصي إبداعي", "إعلانات فيديو قصيرة"]
      }
    },
    {
      icon: "strategy",
      title: { en: "Digital Marketing Strategy", ar: "استراتيجية التسويق الرقمي" },
      desc:  { en: "Structured, research-led plans that connect your audience, your message and your business goals.",
               ar: "خطط منظمة مبنية على البحث تربط بين جمهورك ورسالتك وأهداف عملك." },
      items: {
        en: ["Marketing plans", "Competitor analysis", "Market research", "Customer journey mapping", "Audience segmentation", "Campaign planning"],
        ar: ["خطط تسويقية", "تحليل المنافسين", "أبحاث السوق", "رسم رحلة العميل", "تقسيم الجمهور", "تخطيط الحملات"]
      }
    },
    {
      icon: "ads",
      title: { en: "Paid Advertising", ar: "الإعلانات المدفوعة" },
      desc:  { en: "Campaigns set up with a clear structure, tracked carefully and optimised against the metrics that matter.",
               ar: "حملات ببنية واضحة، تُتابَع بدقة ويتم تحسينها وفق المؤشرات المهمة." },
      items: {
        en: ["Meta Ads", "Facebook and Instagram campaigns", "Google Ads", "Campaign optimisation", "Performance reporting"],
        ar: ["إعلانات ميتا", "حملات فيسبوك وإنستغرام", "إعلانات جوجل", "تحسين الحملات", "تقارير الأداء"]
      }
    },
    {
      icon: "social",
      title: { en: "Social Media Management", ar: "إدارة وسائل التواصل الاجتماعي" },
      desc:  { en: "Consistent, on-brand channels with a plan behind every post and a review behind every month.",
               ar: "حسابات متسقة مع هوية العلامة، بخطة وراء كل منشور ومراجعة نهاية كل شهر." },
      items: {
        en: ["Content calendars", "Content creation", "Community management", "Social media strategy", "Performance analysis"],
        ar: ["تقويم المحتوى", "إنشاء المحتوى", "إدارة المجتمع", "استراتيجية التواصل الاجتماعي", "تحليل الأداء"]
      }
    },
    {
      icon: "content",
      title: { en: "Content Creation", ar: "صناعة المحتوى" },
      desc:  { en: "Ideas, scripts and short-form video that stop the scroll and say something worth remembering.",
               ar: "أفكار ونصوص وفيديوهات قصيرة توقف التمرير وتترك رسالة تُتذكَّر." },
      items: {
        en: ["Reels and short-form videos", "Advertising copywriting", "Creative concepts", "Scriptwriting", "Visual storytelling"],
        ar: ["ريلز وفيديوهات قصيرة", "كتابة نصوص إعلانية", "أفكار إبداعية", "كتابة السيناريو", "سرد قصصي بصري"]
      }
    },
    {
      icon: "analytics",
      title: { en: "Marketing Analytics", ar: "تحليلات التسويق" },
      desc:  { en: "Clear reporting that turns platform data into decisions — what worked, what didn't, what to do next.",
               ar: "تقارير واضحة تحوّل بيانات المنصات إلى قرارات: ما الذي نجح، وما الذي لم ينجح، وما الخطوة التالية." },
      items: {
        en: ["Google Analytics", "Meta Ads Manager", "KPI tracking", "Campaign reporting", "Conversion tracking fundamentals"],
        ar: ["جوجل أناليتكس", "مدير إعلانات ميتا", "متابعة مؤشرات الأداء", "تقارير الحملات", "أساسيات تتبع التحويلات"]
      }
    }
  ],

  /* ------------------------------------------------------------------------
     6. PORTFOLIO
     ------------------------------------------------------------------------
     Categories used by the filter buttons. Keep "all" first.            */
  portfolioCategories: [
    { id: "all",        label: { en: "All Projects",        ar: "كل المشاريع" } },
    { id: "ai",         label: { en: "AI Commercials",      ar: "إعلانات بالذكاء الاصطناعي" } },
    { id: "product",    label: { en: "Product Ads",         ar: "إعلانات المنتجات" } },
    { id: "food",       label: { en: "Food & Beverage",     ar: "الأطعمة والمشروبات" } },
    { id: "beauty",     label: { en: "Beauty & Skincare",   ar: "التجميل والعناية بالبشرة" } },
    { id: "healthcare", label: { en: "Healthcare",          ar: "الرعاية الصحية" } },
    { id: "automotive", label: { en: "Automotive",          ar: "السيارات" } },
    { id: "social",     label: { en: "Social Media",        ar: "وسائل التواصل" } },
    { id: "campaigns",  label: { en: "Marketing Campaigns", ar: "حملات تسويقية" } }
  ],

  /* Designs (images) shown first in the portfolio section -------------------
     file → name of the image in assets/images/clinic-designs/
            (needs file.webp and a smaller file-800.webp)
     w, h → real size of the full image in pixels
     A new design also needs its <a class="design"> line in index.html.      */
  designs: [
    { file: "smile-plan", w: 1408, h: 1136, title: { en: "Every smile has a plan", ar: "كل ابتسامة ليها خطة" }, field: { en: "Dental clinic", ar: "عيادة أسنان" } },
    { file: "dental-implants", w: 1360, h: 768, title: { en: "Every tooth has its place", ar: "كل سن له مكان" }, field: { en: "Dental implants", ar: "زراعة الأسنان" } },
    { file: "general-surgery", w: 1600, h: 899, title: { en: "The decision starts with understanding the case", ar: "القرار بيبدأ بفهم الحالة" }, field: { en: "General surgery", ar: "جراحة عامة ومناظير" } },
    { file: "before-endoscopy", w: 1600, h: 899, title: { en: "Before the endoscopy, ask", ar: "قبل المنظار... اسأل" }, field: { en: "Gastroenterology", ar: "جهاز هضمي ومناظير" } },
    { file: "bariatric-questions", w: 1600, h: 899, title: { en: "Before the decision, ask", ar: "قبل القرار... اسأل" }, field: { en: "Bariatric surgery", ar: "جراحات السمنة" } }
  ],

  /* Projects ----------------------------------------------------------------
     HOW TO ADD A VIDEO:
       video.url   → a YouTube link, YouTube Shorts link, Vimeo link,
                     or a local file like "assets/videos/coffee.mp4"
       video.aspect→ "16:9" (horizontal), "9:16" (vertical), or "1:1" (square)
     thumbnail     → e.g. "assets/thumbnails/coffee.jpg"  ("" = designed cover)
     type          → "concept" (personal / spec work) or "client" (real client)
     placeholder   → true until you add the real video. While true, the card
                     shows a clear "Video coming soon" label.
     Use projectType "client" ONLY for real, delivered client work.
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "yt-short-1",
      title: { en: "Donia Ammar Personal Brand", ar: "دنيا عمّار - براند شخصي" },
      categories: ["ai"],
      description: { en: "", ar: "" },
      details: { en: "", ar: "" },
      tools: [],
      duration: "",
      type: "concept",
      placeholder: false,
      thumbnail: "https://i.ytimg.com/vi/_2r4hz7w3bY/oardefault.jpg",
      video: { url: "https://youtube.com/shorts/_2r4hz7w3bY", aspect: "9:16" }
    },
    {
      id: "yt-short-2",
      title: { en: "Dental Clinic", ar: "عيادة أسنان" },
      categories: ["healthcare", "social"],
      description: { en: "", ar: "" },
      details: { en: "", ar: "" },
      tools: [],
      duration: "",
      type: "concept",
      placeholder: false,
      thumbnail: "https://i.ytimg.com/vi/6qOkISHkGE4/oardefault.jpg",
      video: { url: "https://youtube.com/shorts/6qOkISHkGE4", aspect: "9:16" }
    },
    {
      id: "compound-come-home",
      title: { en: "Luxury Compound — Come Home to Yourself", ar: "إعلان كمبوند سكني — ارجع لنفسك" },
      categories: ["ai"],
      description: { en: "A cinematic AI real estate ad that moves from the rush of the city to the calm of a private compound home.",
                     ar: "إعلان عقاري سينمائي بالذكاء الاصطناعي ينقلك من زحمة المدينة لهدوء البيت في كمبوند خاص." },
      details: { en: "", ar: "" },
      tools: [],
      duration: "0:25",
      type: "concept",
      placeholder: false,
      thumbnail: "assets/images/video-1%201.jpg",
      video: { url: "assets/videos/video-1.mp4", aspect: "9:16" }
    },
    {
      id: "compound-exceptional-living",
      title: { en: "Exceptional Living — Real Estate Ad", ar: "إعلان عقاري — حياة استثنائية" },
      categories: ["ai"],
      description: { en: "A luxury AI real estate ad showcasing interiors and villas, ending with payment plans and a call to book a private viewing.",
                     ar: "إعلان عقاري فاخر بالذكاء الاصطناعي يعرض التصميمات الداخلية والفيلات، وينتهي بخطط السداد ودعوة لحجز معاينة خاصة." },
      details: { en: "", ar: "" },
      tools: [],
      duration: "0:36",
      type: "concept",
      placeholder: false,
      thumbnail: "assets/images/video-2.jpg",
      video: { url: "assets/videos/video-2.mp4", aspect: "9:16" }
    },
    {
      id: "chocolate-milk",
      title: { en: "Chocolate Milk Product Commercial", ar: "إعلان منتج حليب بالشوكولاتة" },
      categories: ["ai", "product", "food"],
      description: { en: "A cinematic AI commercial concept for a chocolate milk drink.",
                     ar: "فكرة إعلان سينمائي بالذكاء الاصطناعي لمشروب حليب بالشوكولاتة." },
      details: { en: "", ar: "" },     // longer write-up shown in the video window
      tools: [],                       // e.g. ["Grok", "CapCut"]
      duration: "0:24",                    // e.g. "0:30"
      type: "concept",
      placeholder: false,
      thumbnail: "https://i.ytimg.com/vi/R2FPP1sdDnI/oardefault.jpg",
      video: { url: "https://youtube.com/shorts/R2FPP1sdDnI", aspect: "9:16" }
    },
    {
      id: "saudi-event",
      title: { en: "Saudi Event Promo", ar: "إعلان فعالية في السعودية" },
      categories: ["ai", "campaigns"],
      description: { en: "A cinematic AI promo video for an event in Saudi Arabia.",
                     ar: "فيديو ترويجي سينمائي بالذكاء الاصطناعي لفعالية في السعودية." },
      details: { en: "", ar: "" },
      tools: [],
      duration: "0:30",
      type: "concept",
      placeholder: false,
      thumbnail: "assets/images/saudia-event.jpg",
      video: { url: "assets/videos/saudia-event.mp4", aspect: "9:16" }
    },
    {
      id: "yt-short-3",
      title: { en: "Discover Dubai", ar: "اكتشف دبي" },
      categories: ["ai", "campaigns"],
      description: { en: "An AI video about discovering Dubai.", ar: "فيديو بالذكاء الاصطناعي عن اكتشاف دبي." },
      details: { en: "", ar: "" },
      tools: [],
      duration: "",
      type: "concept",
      placeholder: false,
      thumbnail: "https://i.ytimg.com/vi/NPnZkm1-xzg/oardefault.jpg",
      video: { url: "https://youtube.com/shorts/NPnZkm1-xzg", aspect: "9:16" }
    },
    {
      id: "grok-video-1",
      title: { en: "Video AI", ar: "فيديو بالذكاء الاصطناعي" },
      categories: ["ai"],
      description: { en: "", ar: "" },
      details: { en: "", ar: "" },
      tools: ["Grok"],
      duration: "0:10",
      type: "concept",
      placeholder: false,
      thumbnail: "",
      video: { url: "assets/videos/grok-video-3e20cddb-e0f1-4b14-b7b4-bb735c5f3252.mp4", aspect: "9:16" }
    },
    {
      id: "family-breakfast",
      title: { en: "Family Breakfast Commercial", ar: "إعلان فطار العيلة" },
      categories: ["ai", "food"],
      description: { en: "A warm AI commercial built around a family breakfast moment.",
                     ar: "إعلان دافئ بالذكاء الاصطناعي حول لحظة فطار مع العيلة." },
      details: { en: "", ar: "" },
      tools: [],
      duration: "0:20",
      type: "concept",
      placeholder: false,
      thumbnail: "assets/images/video-1209.jpg",
      video: { url: "assets/videos/video-1209.mp4", aspect: "9:16" }
    }
  ],

  /* ------------------------------------------------------------------------
     7. CASE STUDIES
     label: "actual"   → real campaign with real, verifiable results
            "proposed" → a strategy you proposed (not yet executed / no results)
            "concept"  → a self-initiated or study project
     draft: true hides the case study from the site until you've finished writing it.
     Each section is a list of short paragraphs or bullet points.
     An empty list [] shows "To be added".
     NEVER add results you can't verify.
     ------------------------------------------------------------------------ */
  caseStudies: [
    {
      id: "bright-reasons",
      title: { en: "Bright Reasons", ar: "برايت ريزنز" },
      subtitle: { en: "Meta Ads · Campaign setup and performance review", ar: "إعداد حملات ميتا وتحليل الأداء" },
      label: "actual",
      draft: false,
      scope: {
        en: ["Digital marketing strategy", "Brand positioning", "Content planning", "Social media management", "Meta Ads campaign structure", "Awareness campaigns", "Video campaigns", "Messaging campaigns", "Campaign performance analysis"],
        ar: ["استراتيجية التسويق الرقمي", "تموضع العلامة التجارية", "تخطيط المحتوى", "إدارة وسائل التواصل", "هيكلة حملات إعلانات ميتا", "حملات التوعية", "حملات الفيديو", "حملات الرسائل", "تحليل أداء الحملات"]
      },
      sections: {
  "overview": {
    "en": [
      "I set up three Meta campaigns for Bright Reasons, a marketing service for small businesses in Egypt. This review covers 4 December 2026 only."
    ],
    "ar": [
      "أعددت ثلاث حملات على ميتا لخدمات برايت ريزنز لأصحاب المشروعات الصغيرة في مصر. التحليل ليوم ٤ ديسمبر ٢٠٢٦ فقط."
    ]
  },
  "challenge": {
    "en": [
      "The campaigns had different goals. I needed to separate low-cost exposure from evidence that someone wanted to start a conversation."
    ],
    "ar": [
      "كان المطلوب معرفة تكلفة الوصول والمشاهدة، ثم تقييم قدرة حملة الرسائل على بدء محادثات مع أصحاب المشروعات."
    ]
  },
  "objectives": {
    "en": [
      "Measure reach, ThruPlays and messaging conversations separately. A conversation alone does not establish a qualified lead or a sale."
    ],
    "ar": [
      "قياس الوصول ومشاهدات ThruPlay والمحادثات كلٌّ على حدة. بدء محادثة وحده لا يثبت وجود عميل مؤهل أو عملية بيع."
    ]
  },
  "strategy": {
    "en": [
      "I assigned each campaign a primary measure and a daily budget. I compared morning and evening snapshots using the same date filter in Meta Ads Manager."
    ],
    "ar": [
      "حددت لكل حملة مقياسًا أساسيًا وميزانية يومية، وقارنت نتائج الصباح والمساء باستخدام فلتر اليوم نفسه في مدير إعلانات ميتا."
    ]
  },
  "implementation": {
    "en": [
      "Awareness · One ad set and one ad. Daily budget EGP 200.",
      "Video views · One ad set with two video ads. Daily budget EGP 200.",
      "Messages · Automatic messaging destination. Daily budget EGP 300."
    ],
    "ar": [
      "الوعي · مجموعة إعلانية واحدة وإعلان واحد بميزانية يومية ٢٠٠ جنيه.",
      "مشاهدات الفيديو · مجموعة إعلانية تضم إعلانَي فيديو بميزانية يومية ٢٠٠ جنيه.",
      "الرسائل · اختيار تلقائي لوجهة المراسلة بميزانية يومية ٣٠٠ جنيه."
    ]
  },
  "results": {
    "en": [
      "Awareness reached 45,044 people for EGP 194.57, or EGP 4.32 per 1,000 people reached.",
      "Video ads generated 2,620 ThruPlays for EGP 195.68, about EGP 0.075 each.",
      "Messages went from 0 conversations in the morning to 1 at the last check. Spend and cost per conversation were both EGP 211.62.",
      "Total spend across all three campaigns was EGP 601.87 on 4 December 2026."
    ],
    "ar": [
      "الوعي · وصل الإعلان إلى ٤٥٬٠٤٤ شخصًا بإنفاق ١٩٤٫٥٧ جنيه، بتكلفة ٤٫٣٢ جنيه لكل ألف شخص تم الوصول إليهم.",
      "الفيديو · ٢٬٦٢٠ مشاهدة ThruPlay بإنفاق ١٩٥٫٦٨ جنيه، أي نحو ٠٫٠٧٥ جنيه للمشاهدة.",
      "الرسائل · صفر محادثات صباحًا ومحادثة واحدة في آخر متابعة. بلغ الإنفاق ٢١١٫٦٢ جنيه وتكلفة المحادثة ٢١١٫٦٢ جنيه.",
      "إجمالي الإنفاق على الحملات الثلاث يوم ٤ ديسمبر ٢٠٢٦ بلغ ٦٠١٫٨٧ جنيه."
    ]
  },
  "learnings": {
    "en": [
      "Between evening checks, another EGP 58.76 went to Messages without a second conversation. My recommendation was to pause spending and test two openings with the same audience, offer and budget. I would compare cost per qualified conversation before scaling."
    ],
    "ar": [
      "زاد إنفاق الرسائل ٥٨٫٧٦ جنيه بين متابعتين مساءً من غير محادثة ثانية. أوصيت بإيقاف الإنفاق مؤقتًا واختبار افتتاحيتين للإعلان مع تثبيت الجمهور والعرض والميزانية، ثم مقارنة تكلفة المحادثة المؤهلة قبل زيادة الإنفاق."
    ]
  }
},
      images: [],      // e.g. ["assets/case-studies/bright-reasons-1.jpg"]
      pdf: ""          // e.g. "assets/case-studies/bright-reasons.pdf"
    },
    {
      id: "industrial-b2b",
      title: { en: "Industrial B2B Marketing", ar: "التسويق الصناعي بين الشركات" },
      subtitle: { en: "Lead generation strategy for an industrial company", ar: "استراتيجية توليد عملاء محتملين لشركة صناعية" },
      label: "proposed",
      draft: true,
      scope: {
        en: ["Business overview", "Market research", "Competitor analysis", "Target audience", "Lead generation strategy", "Content strategy", "Website and landing page recommendations", "Campaign objectives"],
        ar: ["نظرة عامة على النشاط", "أبحاث السوق", "تحليل المنافسين", "الجمهور المستهدف", "استراتيجية توليد العملاء المحتملين", "استراتيجية المحتوى", "توصيات الموقع وصفحات الهبوط", "أهداف الحملات"]
      },
      sections: {
        overview:       { en: [], ar: [] },
        challenge:      { en: [], ar: [] },
        objectives:     { en: [], ar: [] },
        strategy:       { en: [], ar: [] },
        implementation: { en: [], ar: [] },
        results:        { en: [], ar: [] },
        learnings:      { en: [], ar: [] }
      },
      images: [],
      pdf: ""
    },
    {
      id: "skincare-ecommerce",
      title: { en: "E-commerce Skincare Strategy", ar: "استراتيجية تجارة إلكترونية لمنتجات العناية بالبشرة" },
      subtitle: { en: "Go-to-market and paid acquisition plan", ar: "خطة دخول السوق واستقطاب العملاء عبر الإعلانات" },
      label: "concept",
      draft: true,
      scope: {
        en: ["Market opportunity", "Customer personas", "Competitor analysis", "Product positioning", "Customer acquisition strategy", "Paid advertising funnel", "Marketing budget planning", "Proposed KPIs"],
        ar: ["فرصة السوق", "شخصيات العملاء", "تحليل المنافسين", "تموضع المنتج", "استراتيجية استقطاب العملاء", "مسار الإعلانات المدفوعة", "تخطيط ميزانية التسويق", "مؤشرات الأداء المقترحة"]
      },
      sections: {
        overview:       { en: [], ar: [] },
        challenge:      { en: [], ar: [] },
        objectives:     { en: [], ar: [] },
        strategy:       { en: [], ar: [] },
        implementation: { en: [], ar: [] },
        results:        { en: [], ar: [] },
        learnings:      { en: [], ar: [] }
      },
      images: [],
      pdf: ""
    }
  ],

  /* ------------------------------------------------------------------------
     8. CAMPAIGN PERFORMANCE DASHBOARD
     Put REAL numbers only. value: null means "no data".
     format: "number" | "percent" | "currency"
     Example: { key: "ctr", value: 2.4, format: "percent" }
     ------------------------------------------------------------------------ */
  dashboard: {
    source: { en: "Bright Reasons · Meta Ads Manager · 4 December 2026 · Last check of the day", ar: "برايت ريزنز · مدير إعلانات ميتا · آخر متابعة يوم ٤ ديسمبر ٢٠٢٦" },
    currency: "EGP",
    metrics: [
  {
    "key": "reach",
    "label": {
      "en": "Awareness reach",
      "ar": "الوصول في حملة الوعي"
    },
    "value": 45044,
    "format": "number"
  },
  {
    "key": "thruplays",
    "label": {
      "en": "Video ThruPlays",
      "ar": "مشاهدات ThruPlay"
    },
    "value": 2620,
    "format": "number"
  },
  {
    "key": "conversations",
    "label": {
      "en": "Messaging conversations",
      "ar": "المحادثات التي بدأت"
    },
    "value": 1,
    "format": "number"
  },
  {
    "key": "costPerConversation",
    "label": {
      "en": "Cost per conversation",
      "ar": "تكلفة المحادثة الواحدة"
    },
    "value": 211.62,
    "format": "currency"
  },
  {
    "key": "messageSpend",
    "label": {
      "en": "Messages spend",
      "ar": "إنفاق حملة الرسائل"
    },
    "value": 211.62,
    "format": "currency"
  },
  {
    "key": "spend",
    "label": {
      "en": "Total spend · 3 campaigns",
      "ar": "إجمالي إنفاق الحملات الثلاث"
    },
    "value": 601.87,
    "format": "currency"
  }
],
    // Optional bar chart. Add real values to show it, e.g.
    // chart: { title: {en:"Reach by month", ar:"الوصول شهرياً"},
    //          labels: ["Jan","Feb","Mar"], values: [12000, 18500, 24100] }
    chart: { title: { en: "", ar: "" }, labels: [], values: [] }
  },

  /* ------------------------------------------------------------------------
     9. TOOLS & SKILLS  (no percentages, no "expert" claims)
     ------------------------------------------------------------------------ */
  tools: [
    "Meta Ads Manager", "Meta Business Suite", "Google Ads", "Google Analytics 4",
    "Google Keyword Planner", "Canva", "CapCut", "Grok", "ChatGPT", "Claude",
    "Notion", "Metricool", "Power BI", "AI Video Generation Tools"
  ],

  skillGroups: [
    { title: { en: "Digital Marketing", ar: "التسويق الرقمي" },
      items: { en: ["Marketing plans", "Market research", "Competitor analysis", "Customer journeys"],
               ar: ["الخطط التسويقية", "أبحاث السوق", "تحليل المنافسين", "رحلات العملاء"] } },
    { title: { en: "Paid Advertising", ar: "الإعلانات المدفوعة" },
      items: { en: ["Campaign structure", "Audience targeting", "Budget planning", "Optimisation"],
               ar: ["هيكلة الحملات", "استهداف الجمهور", "تخطيط الميزانية", "التحسين"] } },
    { title: { en: "AI Content Production", ar: "إنتاج المحتوى بالذكاء الاصطناعي" },
      items: { en: ["Prompting for video", "Storyboarding", "Editing", "Sound & pacing"],
               ar: ["كتابة الأوامر للفيديو", "القصة المصورة", "المونتاج", "الصوت والإيقاع"] } },
    { title: { en: "Marketing Analytics", ar: "تحليلات التسويق" },
      items: { en: ["KPI tracking", "Reporting", "Dashboards", "Insights"],
               ar: ["متابعة المؤشرات", "التقارير", "لوحات المتابعة", "استخلاص الرؤى"] } },
    { title: { en: "Social Media Management", ar: "إدارة وسائل التواصل" },
      items: { en: ["Content calendars", "Community management", "Scheduling", "Platform best practice"],
               ar: ["تقويم المحتوى", "إدارة المجتمع", "جدولة المنشورات", "أفضل ممارسات المنصات"] } },
    { title: { en: "Creative Strategy", ar: "الاستراتيجية الإبداعية" },
      items: { en: ["Concepts", "Copywriting", "Scriptwriting", "Visual storytelling"],
               ar: ["الأفكار الإبداعية", "كتابة الإعلانات", "كتابة السيناريو", "السرد البصري"] } }
  ],

  /* ------------------------------------------------------------------------
     10. CERTIFICATIONS
     issuer: "google" | "meta" | "eslsca" | "auc" | "uva"
     status: "completed" | "in-progress" | "to-confirm"
     logo:   path to a logo image, or "" for a text badge
     file:   certificate image or PDF, e.g. "assets/certificates/google.pdf"
     credentialUrl: verification link from the issuer
     ------------------------------------------------------------------------ */
  certifications: [
    { issuer: "google", logo: "", status: "to-confirm", issueDate: "", credentialUrl: "", file: "",
      name: { en: "Google Digital Marketing & E-commerce Professional Certificate", ar: "شهادة جوجل الاحترافية في التسويق الرقمي والتجارة الإلكترونية" } },
    { issuer: "meta", logo: "", status: "to-confirm", issueDate: "", credentialUrl: "", file: "",
      name: { en: "Meta Social Media Marketing Professional Certificate", ar: "شهادة ميتا الاحترافية في التسويق عبر وسائل التواصل" } },
    { issuer: "eslsca", logo: "", status: "completed", issueDate: "December 2026", credentialUrl: "", file: "assets/certificates/ESLESCA%20CERTIFICATE.pdf",
      name: { en: "Digital Marketing Certificate", ar: "شهادة التسويق الرقمي" } },
    { issuer: "auc", logo: "", status: "to-confirm", issueDate: "", credentialUrl: "", file: "",
      name: { en: "Digital Marketing Certificate", ar: "شهادة التسويق الرقمي" } },
    { issuer: "uva", logo: "", status: "to-confirm", issueDate: "", credentialUrl: "", file: "",
      name: { en: "Brand Management", ar: "إدارة العلامات التجارية" } }
  ],

  certIssuers: {
    google: { short: "G",   name: { en: "Google", ar: "جوجل" } },
    meta:   { short: "M",   name: { en: "Meta", ar: "ميتا" } },
    eslsca: { short: "ES",  name: { en: "ESLSCA Business School", ar: "إسلسكا" } },
    auc:    { short: "AUC", name: { en: "American University in Cairo", ar: "الجامعة الأمريكية بالقاهرة" } },
    uva:    { short: "UVA", name: { en: "University of Virginia", ar: "جامعة فيرجينيا" } }
  },

  /* ------------------------------------------------------------------------
     11. CONTACT FORM OPTIONS
     ------------------------------------------------------------------------ */
  budgetOptions: [
    { en: "Under $500",        ar: "أقل من 500 دولار" },
    { en: "$500 – $1,500",     ar: "500 – 1,500 دولار" },
    { en: "$1,500 – $5,000",   ar: "1,500 – 5,000 دولار" },
    { en: "$5,000+",           ar: "أكثر من 5,000 دولار" },
    { en: "Not sure yet",      ar: "لم أحدد بعد" }
  ],

  /* ------------------------------------------------------------------------
     12. INTERFACE TEXT (headings, buttons, labels) — English & Arabic
     ------------------------------------------------------------------------ */
  ui: {
    en: {
      "meta.title": "Donia Ammar — Digital Marketing Specialist & AI Video Creator",
      "meta.description": "Explore Donia Ammar’s AI video ads, Meta and Google Ads services, and social media work. Based in Alexandria, Egypt, available for remote projects in the UAE.",
      "skip": "Skip to content",
      "nav.home": "Home", "nav.about": "About", "nav.services": "Services", "nav.portfolio": "Portfolio",
      "nav.cases": "Case Studies", "nav.certs": "Certifications", "nav.blog": "Blog", "nav.contact": "Contact",
      "nav.cv": "Download CV", "nav.menu": "Open menu", "nav.close": "Close menu",
      "lang.switch": "العربية", "lang.label": "Switch to Arabic",

      "hero.name": "DONIA AMMAR",
      "hero.title": "Digital Marketing Specialist & AI Video Creator",
      "hero.tagline": "Where Marketing Strategy Meets Cinematic Creativity.",
      "hero.desc": "I plan Meta and Google Ads campaigns and create AI video ads. Explore my work for real estate, food and healthcare, from the first idea to the final cut.",
      "hero.now": "Working as",
      "hero.work": "Explore My Work", "hero.hire": "Hire Me", "hero.cv": "Download CV",
      "hero.location": "Alexandria, Egypt · Egypt, UAE & remote worldwide",
      "hero.photoAlt": "Portrait of Donia Ammar", "hero.emblemAlt": "Donia Ammar monogram",
      "hero.scroll": "Scroll", "hero.chipA": "AI Video", "hero.chipB": "Strategy",

      "about.kicker": "About",
      "about.title": "An engineer's mind for marketing.",
      "about.p1": "I'm Donia Ammar, a digital marketing professional with a background in civil engineering. My engineering experience has developed my analytical thinking, problem-solving abilities, attention to detail, and structured approach to project management.",
      "about.p2": "Today, I combine these skills with digital marketing, creative storytelling, social media management, advertising strategies, and AI-powered video production.",
      "about.p3": "My goal is to create marketing experiences that are visually compelling, strategically focused, and aligned with real business objectives.",
      "about.f1": "Based in", "about.f1v": "Alexandria, Egypt",
      "about.f2": "Working with", "about.f2v": "Egypt, UAE & remote",
      "about.f3": "Languages", "about.f3v": "Arabic & English",
      "about.edu": "Education & professional development",
      "status.completed": "Completed", "status.in-progress": "In progress", "status.to-confirm": "Status to be confirmed",

      "services.kicker": "Services",
      "services.title": "Digital marketing and AI video services",
      "services.intro": "Choose the support you need, from social media management and paid ads to video production and campaign reporting.",

      "portfolio.kicker": "Portfolio",
      "portfolio.title": "AI video ads and commercial projects",
      "portfolio.intro": "Watch real estate ads, product videos and short promos. Each project is marked as client work or a creative concept.",
      "designs.kicker": "Concept designs · 5 clinic ads",
      "designs.title": "Social media designs for medical clinics",
      "designs.intro": "Arabic ad designs for dental, surgery and endoscopy clinics. Each one answers a question patients ask before they book.",
      "designs.open": "View design",
      "portfolio.filter": "Filter projects",
      "portfolio.play": "Play video", "portfolio.view": "View project",
      "portfolio.concept": "Concept Project", "portfolio.client": "Client Project",
      "portfolio.soon": "Video coming soon",
      "portfolio.notAdded": "This video hasn't been added yet. It will appear here soon.",
      "portfolio.tools": "Tools used", "portfolio.duration": "Duration", "portfolio.category": "Category",
      "portfolio.empty": "No projects in this category yet.",
      "portfolio.count": "projects",

      "cases.kicker": "Case studies",
      "cases.title": "Digital marketing case studies",
      "cases.intro": "Strategy work, clearly labelled: real campaigns, proposed strategies and conceptual projects are never mixed up.",
      "cases.actual": "Real campaign", "cases.proposed": "Proposed strategy", "cases.concept": "Conceptual project",
      "cases.draft": "Draft — being written",
      "cases.scope": "What it covers",
      "cases.read": "Read case study", "cases.pdf": "Download PDF",
      "cases.todo": "To be added.",
      "cases.images": "Project images",
      "cases.s.overview": "Project overview", "cases.s.challenge": "Business challenge", "cases.s.objectives": "Marketing objectives",
      "cases.s.strategy": "Strategy", "cases.s.implementation": "Implementation",
      "cases.s.results.actual": "Results", "cases.s.results.other": "Proposed KPIs",
      "cases.s.learnings": "Key learnings",
      "cases.resultsNote": "Only verified results are published here.",

      "dash.kicker": "Results",
      "dash.title": "Bright Reasons | Meta Ads",
      "dash.intro": "4 December 2026 · One day of activity. The Messages campaign generated one conversation, so its spend equals its cost per conversation.",
      "dash.na": "Data not available",
      "dash.empty": "No campaign results have been published yet.",
      "dash.source": "Source",
      "dash.tracked": "KPIs that will be reported here:",

      "tools.kicker": "Toolkit",
      "tools.title": "Tools & skills",
      "tools.tools": "Tools I work with",
      "tools.skills": "Skill areas",

      "certs.kicker": "Certifications",
      "certs.title": "Marketing certifications",
      "certs.intro": "Certificates are marked completed only once they are confirmed.",
      "certs.all": "All", "certs.issued": "Issued", "certs.view": "View Certificate",
      "certs.credential": "Verify credential", "certs.fileSoon": "Certificate file coming soon",
      "certs.dateTbc": "Date to be added",

      "contact.kicker": "Contact",
      "contact.title": "Discuss your marketing project",
      "contact.intro": "Tell me about your brand, your goal and your timeline. I reply to every message.",
      "contact.whatsapp": "Chat on WhatsApp", "contact.email": "Send an email",
      "contact.notSet": "Not added yet",
      "contact.find": "Find me online",
      "form.name": "Name", "form.email": "Email", "form.company": "Company name",
      "form.service": "Service required", "form.budget": "Project budget", "form.message": "Project description",
      "form.optional": "optional", "form.choose": "Choose one", "form.other": "Something else",
      "form.submit": "Send message", "form.sending": "Sending…",
      "form.success": "Thank you — your message has been sent. I'll get back to you soon.",
      "form.error": "Sorry, the message couldn't be sent. Please try again or use WhatsApp or email.",
      "form.notConfigured": "Your message is ready.",
      "form.notConfiguredAlt": "Choose how to send it:",
      "form.copy": "Copy message", "form.copied": "Copied",
      "form.req": "Please fill in this field.", "form.badEmail": "Please enter a valid email address.",

      "footer.rights": "All rights reserved.", "footer.top": "Back to top",
      "toast.cvSoon": "The CV will be available to download soon.",
      "modal.close": "Close"
    },

    ar: {
      "meta.title": "دنيا عمّار — أخصائية تسويق رقمي وصانعة فيديو بالذكاء الاصطناعي",
      "meta.description": "شاهد نماذج إعلانات الفيديو بالذكاء الاصطناعي وأعمال دنيا عمّار في إدارة السوشيال ميديا وحملات ميتا وجوجل. متاحة للعمل من الإسكندرية وعن بُعد في مصر والإمارات.",
      "skip": "انتقل إلى المحتوى",
      "nav.home": "الرئيسية", "nav.about": "نبذة عني", "nav.services": "الخدمات", "nav.portfolio": "الأعمال",
      "nav.cases": "دراسات الحالة", "nav.certs": "الشهادات", "nav.blog": "المدونة", "nav.contact": "تواصل",
      "nav.cv": "تحميل السيرة الذاتية", "nav.menu": "فتح القائمة", "nav.close": "إغلاق القائمة",
      "lang.switch": "English", "lang.label": "التبديل إلى الإنجليزية",

      "hero.name": "دنيا عمّار",
      "hero.title": "أخصائية تسويق رقمي وصانعة فيديو بالذكاء الاصطناعي",
      "hero.tagline": "حيث تلتقي استراتيجية التسويق بالإبداع السينمائي.",
      "hero.desc": "بخطط لحملات ميتا وجوجل وبنتج إعلانات فيديو بالذكاء الاصطناعي. شوف نماذج أعمالي في العقارات والأغذية والعيادات، من الفكرة لحد المونتاج.",
      "hero.now": "أعمل كـ",
      "hero.work": "استكشف أعمالي", "hero.hire": "تعاون معي", "hero.cv": "تحميل السيرة الذاتية",
      "hero.location": "الإسكندرية، مصر · مصر والإمارات والعمل عن بُعد",
      "hero.photoAlt": "صورة دنيا عمّار", "hero.emblemAlt": "شعار دنيا عمّار",
      "hero.scroll": "مرّر", "hero.chipA": "فيديو بالذكاء الاصطناعي", "hero.chipB": "استراتيجية",

      "about.kicker": "نبذة عني",
      "about.title": "عقل مهندسة في عالم التسويق.",
      "about.p1": "أنا دنيا عمّار، متخصصة في التسويق الرقمي بخلفية في الهندسة المدنية. طوّرت خبرتي الهندسية لديّ التفكير التحليلي، والقدرة على حل المشكلات، والاهتمام بالتفاصيل، والأسلوب المنظم في إدارة المشاريع.",
      "about.p2": "واليوم أجمع بين هذه المهارات والتسويق الرقمي، والسرد القصصي الإبداعي، وإدارة وسائل التواصل الاجتماعي، واستراتيجيات الإعلان، وإنتاج الفيديو بالذكاء الاصطناعي.",
      "about.p3": "هدفي هو صناعة تجارب تسويقية جذابة بصرياً، واضحة الاستراتيجية، ومتوافقة مع أهداف الأعمال الحقيقية.",
      "about.f1": "مقيمة في", "about.f1v": "الإسكندرية، مصر",
      "about.f2": "أعمل مع", "about.f2v": "مصر والإمارات وعن بُعد",
      "about.f3": "اللغات", "about.f3v": "العربية والإنجليزية",
      "about.edu": "التعليم والتطوير المهني",
      "status.completed": "مكتملة", "status.in-progress": "قيد الدراسة", "status.to-confirm": "الحالة قيد التأكيد",

      "services.kicker": "الخدمات",
      "services.title": "خدمات التسويق الرقمي وإنتاج الفيديو بالذكاء الاصطناعي",
      "services.intro": "اختار الخدمة المناسبة لمشروعك، من إدارة صفحات السوشيال ميديا والإعلانات الممولة لإنتاج الفيديو وتحليل نتائج الحملات.",

      "portfolio.kicker": "الأعمال",
      "portfolio.title": "نماذج إعلانات الفيديو بالذكاء الاصطناعي",
      "portfolio.intro": "شوف إعلانات عقارية وفيديوهات منتجات ومقاطع ترويجية قصيرة. كل مشروع موضّح إذا كان لعميل أو نموذجًا إبداعيًا.",
      "designs.kicker": "نماذج تصميم · ٥ إعلانات عيادات",
      "designs.title": "تصميمات سوشيال ميديا للعيادات",
      "designs.intro": "إعلانات لعيادات الأسنان والجراحة والمناظير، كل تصميم بيرد على سؤال بيدور في بال المريض قبل ما يحجز.",
      "designs.open": "عرض التصميم",
      "portfolio.filter": "تصفية المشاريع",
      "portfolio.play": "تشغيل الفيديو", "portfolio.view": "عرض المشروع",
      "portfolio.concept": "مشروع فكرة", "portfolio.client": "مشروع لعميل",
      "portfolio.soon": "الفيديو قريباً",
      "portfolio.notAdded": "لم تتم إضافة هذا الفيديو بعد، وسيظهر هنا قريباً.",
      "portfolio.tools": "الأدوات المستخدمة", "portfolio.duration": "المدة", "portfolio.category": "التصنيف",
      "portfolio.empty": "لا توجد مشاريع في هذا التصنيف بعد.",
      "portfolio.count": "مشاريع",

      "cases.kicker": "دراسات الحالة",
      "cases.title": "دراسات حالة في التسويق الرقمي",
      "cases.intro": "أعمال استراتيجية بتصنيف واضح: الحملات الحقيقية والاستراتيجيات المقترحة والمشاريع المفاهيمية لا تختلط أبداً.",
      "cases.actual": "حملة حقيقية", "cases.proposed": "استراتيجية مقترحة", "cases.concept": "مشروع مفاهيمي",
      "cases.draft": "مسودة — قيد الكتابة",
      "cases.scope": "ما تتناوله الدراسة",
      "cases.read": "اقرأ دراسة الحالة", "cases.pdf": "تحميل PDF",
      "cases.todo": "ستتم الإضافة لاحقاً.",
      "cases.images": "صور المشروع",
      "cases.s.overview": "نظرة عامة", "cases.s.challenge": "التحدي", "cases.s.objectives": "الأهداف التسويقية",
      "cases.s.strategy": "الاستراتيجية", "cases.s.implementation": "التنفيذ",
      "cases.s.results.actual": "النتائج", "cases.s.results.other": "مؤشرات الأداء المقترحة",
      "cases.s.learnings": "أهم الدروس",
      "cases.resultsNote": "تُنشر هنا النتائج الموثقة فقط.",

      "dash.kicker": "النتائج",
      "dash.title": "برايت ريزنز | حملات ميتا",
      "dash.intro": "نتائج يوم ٤ ديسمبر ٢٠٢٦ فقط. سجلت حملة الرسائل محادثة واحدة، لذلك تساوت تكلفة المحادثة مع إجمالي إنفاق حملة الرسائل.",
      "dash.na": "البيانات غير متوفرة",
      "dash.empty": "لم تُنشر نتائج حملات بعد.",
      "dash.source": "المصدر",
      "dash.tracked": "المؤشرات التي ستُعرض هنا:",

      "tools.kicker": "الأدوات",
      "tools.title": "الأدوات والمهارات",
      "tools.tools": "الأدوات التي أعمل بها",
      "tools.skills": "مجالات المهارات",

      "certs.kicker": "الشهادات",
      "certs.title": "شهادات التسويق الرقمي",
      "certs.intro": "لا تُوصف الشهادة بأنها مكتملة إلا بعد التأكد منها.",
      "certs.all": "الكل", "certs.issued": "تاريخ الإصدار", "certs.view": "عرض الشهادة",
      "certs.credential": "التحقق من الشهادة", "certs.fileSoon": "ملف الشهادة قريباً",
      "certs.dateTbc": "سيُضاف التاريخ",

      "contact.kicker": "تواصل",
      "contact.title": "خلّينا نتكلم عن مشروعك",
      "contact.intro": "أخبرني عن علامتك التجارية وهدفك وجدولك الزمني. أرد على كل رسالة.",
      "contact.whatsapp": "تحدث عبر واتساب", "contact.email": "أرسل بريداً إلكترونياً",
      "contact.notSet": "لم يُضف بعد",
      "contact.find": "تجدني على",
      "form.name": "الاسم", "form.email": "البريد الإلكتروني", "form.company": "اسم الشركة",
      "form.service": "الخدمة المطلوبة", "form.budget": "ميزانية المشروع", "form.message": "وصف المشروع",
      "form.optional": "اختياري", "form.choose": "اختر", "form.other": "خدمة أخرى",
      "form.submit": "إرسال الرسالة", "form.sending": "جارٍ الإرسال…",
      "form.success": "شكراً لك — تم إرسال رسالتك وسأرد عليك قريباً.",
      "form.error": "عذراً، تعذّر إرسال الرسالة. حاول مرة أخرى أو تواصل عبر واتساب أو البريد.",
      "form.notConfigured": "رسالتك جاهزة.",
      "form.notConfiguredAlt": "اختر طريقة الإرسال:",
      "form.copy": "نسخ الرسالة", "form.copied": "تم النسخ",
      "form.req": "يرجى ملء هذا الحقل.", "form.badEmail": "يرجى إدخال بريد إلكتروني صحيح.",

      "footer.rights": "جميع الحقوق محفوظة.", "footer.top": "العودة للأعلى",
      "toast.cvSoon": "ستتوفر السيرة الذاتية للتحميل قريباً.",
      "modal.close": "إغلاق"
    }
  }
};
