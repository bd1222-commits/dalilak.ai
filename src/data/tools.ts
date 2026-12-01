import { ToolCategory, ToolItem } from "@/types/catalog";

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    slug: "vibe-coding",
    nameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    descriptionAr:
      "أدوات التطوير بالذكاء الاصطناعي وبناء المواقع والتطبيقات التفاعلية بسرعة.",
    sortOrder: 1,
  },
  {
    slug: "hosting-databases",
    nameAr: "الاستضافة وقواعد البيانات",
    descriptionAr:
      "منصات نشر المواقع وإدارة المستودعات وقواعد البيانات السحابية.",
    sortOrder: 2,
  },
  {
    slug: "ai-design-production",
    nameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    descriptionAr:
      "أدوات المحادثة والتصميم وتحرير الصور والصوت والفيديو ونماذج الذكاء الاصطناعي.",
    sortOrder: 3,
  },
  {
    slug: "marketing-automation",
    nameAr: "التسويق والأتمتة وأدوات المشاريع",
    descriptionAr:
      "أدوات النماذج، التسويق البريدي، أتمتة المهام، وبناء تطبيقات المشاريع.",
    sortOrder: 4,
  },
];

export const QUICK_CATEGORIES = [
  "صناعة المحتوى",
  "بناء المواقع والتطبيقات",
  "التصميم",
  "الكتابة",
  "الصوت والفيديو",
  "الأتمتة",
] as const;

export const TOOLS_DATA: ToolItem[] = [
  // المجموعة الأولى: الفايب كودينغ وبناء المواقع والتطبيقات
  {
    id: "tool-01",
    slug: "google-ai-studio",
    name: "Google AI Studio",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات", "الكتابة"],
    shortDescriptionAr:
      "أداة تتيح لك إنشاء المواقع والتطبيقات وتجربة نماذج الذكاء الاصطناعي، بالإضافة إلى توليد الأصوات والتعامل مع تقنيات الذكاء الاصطناعي.",
    detailedOverviewAr:
      "تساعدك Google AI Studio على اختبار نماذج جوجل مباشرة في المتصفح وبناء النماذج الأولية واستخراج مفاتيح الربط البرمجي لمشاريعك.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "توفر طبقة مجانية لتجربة النماذج وبناء النماذج الأولية ضمن حدود طلبات يومية محددة في الموقع الرسمي.",
    freePlanFeaturesAr: [
      "تجربة النماذج النصية ومتعددة الوسائط في المتصفح",
      "تصدير الكود بلغات متعددة مثل TypeScript وPython",
      "إنشاء مشاريع وتطبيقات أولية بسرعة",
    ],
    arabicSupportAr: "يدعم العربية في المحتوى والنتائج",
    officialUrl: "https://aistudio.google.com/",
    isFeatured: true,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 1,
  },
  {
    id: "tool-02",
    slug: "lovable",
    name: "Lovable",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات", "التصميم"],
    shortDescriptionAr:
      "أداة تتيح لك بناء مواقع وتطبيقات ويب كاملة بمجرد كتابة وصف فكرتك، مع إمكانية التعديل المباشر والربط بقواعد البيانات.",
    detailedOverviewAr:
      "تتيح Lovable تحويل الأوصاف النصية إلى واجهات وتطبيقات ويب قابلة للتعديل والمزامنة مع GitHub وSupabase.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتيح رصيد رسائل مجاني محدود يومياً وشهرياً لبناء وتجربة المشاريع الأولية وفق سياسة المنصة.",
    freePlanFeaturesAr: [
      "توليد واجهات وتدفقات عمل من الأوامر النصية",
      "مزامنة مباشرة مع مستودعات GitHub",
      "تكامل ميسّر مع قاعدة بيانات التطبيق",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم بناء مواقع عربية RTL",
    officialUrl: "https://lovable.dev/",
    isFeatured: true,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 2,
  },
  {
    id: "tool-03",
    slug: "bolt-new",
    name: "Bolt.new",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "بيئة عمل في المتصفح تتيح لك إنشاء وتشغيل وتعديل تطبيقات الويب والمواقع بسرعة من خلال الأوامر النصية.",
    detailedOverviewAr:
      "تمكنك Bolt.new من كتابة وصف المشروع لتقوم بتجهيز الملفات وتشغيل الموقع ومعاينته وتعديله مباشرة في المتصفح.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تمنح رصيد استخدام مجاني محدود يناسب تجربة الأفكار وبناء النماذج الأولية.",
    freePlanFeaturesAr: [
      "بيئة تشغيل كاملة داخل المتصفح",
      "دعم أطر العمل الحديثة مثل Next.js وReact",
      "معاينة فورية وتعديل تفاعلي على المشروع",
    ],
    arabicSupportAr: "واجهة إنجليزية وتنتج مواقع تدعم العربية عند الطلب",
    officialUrl: "https://bolt.new/",
    isFeatured: true,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 3,
  },
  {
    id: "tool-04",
    slug: "v0",
    name: "v0",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات", "التصميم"],
    shortDescriptionAr:
      "أداة تساعدك على تصميم وإنشاء واجهات ومكونات المواقع الجاهزة للنسخ والاستخدام انطلاقاً من وصف نصي أو صورة.",
    detailedOverviewAr:
      "تساعد v0 المصممين والمطورين على تحويل الأفكار أو الصور إلى مكونات واجهة React وTailwind CSS جاهزة للاستخدام.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتوفر خطة مجانية برصيد شهري محدود لتوليد الواجهات والمكونات.",
    freePlanFeaturesAr: [
      "توليد مكونات React وNext.js وTailwind CSS",
      "معاينة فورية وتكرار التعديلات بالمحادثة",
      "نشر سريع للمعاينة على الويب",
    ],
    arabicSupportAr: "واجهة إنجليزية مع إمكانية توليد واجهات عربية RTL",
    officialUrl: "https://v0.dev/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 4,
  },
  {
    id: "tool-05",
    slug: "cursor",
    name: "Cursor",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "محرر أكواد يعتمد على الذكاء الاصطناعي لمساعدتك في كتابة الشيفرة البرمجية وتعديل ملفات المشروع وفهم الأخطاء وإصلاحها.",
    detailedOverviewAr:
      "يوفر Cursor محادثة ذكية مع ملفات مشروعك وإكمالاً تلقائياً للأكواد مع القدرة على تنفيذ التعديلات في عدة ملفات.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "يقدم باقة Hobby مجانية بحدود استخدام شهرية محدودة، مع فترة تجربة للمزايا المتقدمة.",
    freePlanFeaturesAr: [
      "فهم سياق المشروع والملفات المتعددة",
      "تعديل الأكواد واقتراح الإصلاحات مباشرة",
      "واجهة مألوفة لمستخدمي VS Code",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم النصوص والتعليقات العربية",
    officialUrl: "https://www.cursor.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 5,
  },
  {
    id: "tool-06",
    slug: "github-copilot",
    name: "GitHub Copilot",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "مساعد برمجي يعمل داخل محرر الأكواد لاقتراح الأسطر البرمجية وإكمال الدوال والإجابة عن أسئلة البرمجة أثناء العمل.",
    detailedOverviewAr:
      "يساعدك GitHub Copilot على تسريع كتابة الأكواد وشرح الدوال واكتشاف الأخطاء مباشرة داخل محرر الأكواد.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتوفر خطة مجانية بحدود شهرية للإكمالات والمحادثات، مع إتاحة موسعة للطلاب الموثقين.",
    freePlanFeaturesAr: [
      "إكمال تلقائي للأكواد أثناء الكتابة",
      "محادثة برمجية مدمجة داخل المحرر",
      "تكامل مباشر مع حسابات GitHub",
    ],
    arabicSupportAr: "واجهة إنجليزية مع إمكانية طرح الأسئلة بالعربية",
    officialUrl: "https://github.com/features/copilot",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 6,
  },

  // المجموعة الثانية: الاستضافة وقواعد البيانات
  {
    id: "tool-07",
    slug: "github",
    name: "GitHub",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة لحفظ الأكواد البرمجية وإدارة نسخ المشاريع والتعاون عليها، مع إمكانية نشر المواقع البسيطة مجاناً.",
    detailedOverviewAr:
      "يعد GitHub المكان الأساسي لحفظ ملفات المشاريع وتتبع التعديلات وربطها بخدمات الاستضافة والنشر التلقائي.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "يتيح مستودعات عامة وخاصة مجاناً مع حدود لاستخدام التشغيل التلقائي واستضافة GitHub Pages.",
    freePlanFeaturesAr: [
      "مستودعات غير محدودة عامة وخاصة",
      "استضافة مواقع ثابتة عبر GitHub Pages",
      "ربط مباشر مع منصات النشر والاستضافة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم الملفات والوثائق العربية",
    officialUrl: "https://github.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 7,
  },
  {
    id: "tool-08",
    slug: "cloudflare-pages",
    name: "Cloudflare Pages",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "خدمة لاستضافة ونشر المواقع وتطبيقات الويب بسرعة عالية وحماية مجانية عبر ربطها بمستودع المشروع.",
    detailedOverviewAr:
      "تتيح Cloudflare Pages نشر المواقع مباشرة من GitHub مع شهادة أمان SSL مجانية وتوزيع سريع عبر الشبكة العالمية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تقدم خطة مجانية مناسبة للمواقع الشخصية والمشاريع الصغيرة ضمن حدود البناء الشهرية.",
    freePlanFeaturesAr: [
      "ربط نطاق مخصص وشهادة SSL مجانية",
      "توزيع عالمي للمحتوى بسرعة عالية",
      "معاينة تلقائية لكل تحديث في المشروع",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم كامل لاستضافة المواقع العربية",
    officialUrl: "https://pages.cloudflare.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 8,
  },
  {
    id: "tool-09",
    slug: "vercel",
    name: "Vercel",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة لاستضافة ونشر المواقع وتطبيقات الويب الحديثة بسهولة، خاصة مشاريع Next.js وReact، مع معاينة تلقائية لكل تحديث.",
    detailedOverviewAr:
      "تسمح Vercel بنشر تطبيقات الويب خلال دقائق عبر ربط مستودع GitHub مع روابط معاينة فورية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "باقة Hobby مجانية للاستخدام الشخصي وغير التجاري مع حدود لحجم البيانات والاستخدام.",
    freePlanFeaturesAr: [
      "تكامل أصلي مع Next.js وReact",
      "شهادات أمان SSL وروابط معاينة فورية",
      "مناسبة لإطلاق المشاريع الشخصية",
    ],
    arabicSupportAr: "واجهة إنجليزية وتستضيف المواقع العربية بكفاءة",
    officialUrl: "https://vercel.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 9,
  },
  {
    id: "tool-10",
    slug: "netlify",
    name: "Netlify",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة لنشر واستضافة المواقع وتطبيقات الويب مباشرة من ملفات المشروع أو GitHub مع إعدادات جاهزة للنطاقات والنماذج.",
    detailedOverviewAr:
      "تساعدك Netlify على نشر موقعك عبر السحب والإفلات أو الربط مع Git خلال دقائق.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "توفر باقة مجانية للمشاريع الأولية بحدود شهرية لدقائق البناء ونقل البيانات.",
    freePlanFeaturesAr: [
      "نشر سريع عبر Git أو رفع الملفات مباشرة",
      "معالجة نماذج تواصل بسيطة دون خادم منفصل",
      "دعم النطاقات المخصصة وشهادات SSL",
    ],
    arabicSupportAr: "واجهة إنجليزية وتدعم نشر المواقع العربية بالكامل",
    officialUrl: "https://www.netlify.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 10,
  },
  {
    id: "tool-11",
    slug: "supabase",
    name: "Supabase",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة توفر قاعدة بيانات PostgreSQL ونظام تسجيل دخول وتخزين ملفات لتشغيل المواقع والتطبيقات بسهولة.",
    detailedOverviewAr:
      "تمنحك Supabase قاعدة بيانات علائقية وإدارة مستخدمين وتخزين صور وملفات مع واجهات برمجية جاهزة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتيح باقة مجانية لعدد محدود من المشاريع النشطة مع سعة تخزين محددة وفق شروط المنصة.",
    freePlanFeaturesAr: [
      "قاعدة بيانات PostgreSQL حقيقية",
      "نظام مصادقة جاهز للمستخدمين",
      "تخزين ملفات وصور وربط سهل مع Next.js",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم كامل لتخزين النصوص العربية",
    officialUrl: "https://supabase.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 11,
  },
  {
    id: "tool-12",
    slug: "firebase",
    name: "Firebase",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة من جوجل تمنحك قاعدة بيانات ونظام مصادقة مستخدمين واستضافة لتشغيل تطبيقات الويب والهواتف.",
    detailedOverviewAr:
      "تساعد Firebase مطوري الويب وتطبيقات الهواتف على تشغيل قواعد البيانات والمصادقة والإشعارات بسرعة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "باقة Spark مجانية بحدود استخدام يومية وشهرية، بينما تتطلب الترقية ربط بطاقة دفع عند تجاوز الحدود.",
    freePlanFeaturesAr: [
      "قاعدة بيانات Firestore والمصادقة السريعة",
      "استضافة تطبيقات ويب ثابتة",
      "تكامل قوي مع تطبيقات الجوال",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم تخزين ومعالجة النصوص العربية",
    officialUrl: "https://firebase.google.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 12,
  },

  // المجموعة الثالثة: الذكاء الاصطناعي والتصميم والإنتاج
  {
    id: "tool-13",
    slug: "chatgpt",
    name: "ChatGPT",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["الكتابة", "صناعة المحتوى", "بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "مساعد ذكاء اصطناعي للمحادثة يساعدك في كتابة النصوص وتلخيص المعلومات وتوليد الأفكار والمساعدة في البرمجة.",
    detailedOverviewAr:
      "يساعد ChatGPT الطلاب وصناع المحتوى والمطورين في صياغة المحتوى وتنظيم الأفكار وحل المشكلات اليومية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "يتاح مجاناً مع حدود استخدام للنماذج المتقدمة والملفات والصور وفق سياسة الاستخدام.",
    freePlanFeaturesAr: [
      "فهم وصياغة جيدة للغة العربية",
      "مساعدة في الكتابة والتخطيط والبرمجة",
      "تحليل الملفات ضمن الحدود المجانية",
    ],
    arabicSupportAr: "يدعم العربية بالكامل",
    officialUrl: "https://chatgpt.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 13,
  },
  {
    id: "tool-14",
    slug: "gemini",
    name: "Gemini",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["الكتابة", "صناعة المحتوى"],
    shortDescriptionAr:
      "مساعد ذكاء اصطناعي من جوجل للبحث وكتابة المحتوى وتلخيص المستندات والإجابة عن الأسئلة باللغة العربية وغيرها.",
    detailedOverviewAr:
      "يتميز Gemini بفهم طبيعي للغة العربية وقدرات بحث وتلخيص تساعد في الدراسة وصناعة المحتوى.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "يوفر استخداماً مجانياً عبر حساب جوجل بينما تتطلب المزايا الأعلى اشتراكاً مدفوعاً.",
    freePlanFeaturesAr: [
      "دعم قوي وطبيعي للغة العربية",
      "تلخيص المستندات والأفكار البحثية",
      "توافر سهل عبر الويب وتطبيقات الهاتف",
    ],
    arabicSupportAr: "يدعم العربية بالكامل",
    officialUrl: "https://gemini.google.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 14,
  },
  {
    id: "tool-15",
    slug: "gamma",
    name: "Gamma",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["صناعة المحتوى", "التصميم", "الكتابة"],
    shortDescriptionAr:
      "أداة لإنشاء العروض التقديمية والمستندات والصفحات التعريفية بسرعة انطلاقاً من فكرة أو نص مكتوب.",
    detailedOverviewAr:
      "تحول Gamma أفكارك ومسوداتك النصية إلى شرائح عرض منسقة قابلة للتعديل والمشاركة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تمنح رصيد توليد مبدئي محدود في الباقة المجانية مع ظهور شعار المنصة عند التصدير.",
    freePlanFeaturesAr: [
      "إنشاء عروض تقديمية باللغة العربية تلقائياً",
      "قوالب نظيفة وسهلة التعديل",
      "تصدير ومشاركة مباشرة عبر رابط أو ملف",
    ],
    arabicSupportAr: "يدعم العربية في إنشاء المحتوى والعروض",
    officialUrl: "https://gamma.app/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 15,
  },
  {
    id: "tool-16",
    slug: "figma",
    name: "Figma",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["التصميم", "بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "أداة لتصميم واجهات المواقع والتطبيقات والمنشورات وبناء النماذج الأولية مباشرة عبر المتصفح.",
    detailedOverviewAr:
      "تعد Figma أداة عملية لتصميم واجهات المستخدم والهويات البصرية والعمل التشاركي عبر الويب.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "باقة Starter المجانية تتيح العمل الشخصي بحدود على عدد الملفات في الفرق المشتركة.",
    freePlanFeaturesAr: [
      "تصميم واجهات المواقع والتطبيقات بدقة عالية",
      "مسودات شخصية ومكتبة إضافات مجانية",
      "دعم الكتابة العربية واتجاه RTL",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم الكتابة العربية واتجاه RTL",
    officialUrl: "https://www.figma.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 16,
  },
  {
    id: "tool-17",
    slug: "photopea",
    name: "Photopea",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["التصميم", "صناعة المحتوى"],
    shortDescriptionAr:
      "محرر صور وتصاميم مجاني يعمل مباشرة داخل المتصفح لتعديل الصور وملفات PSD دون الحاجة إلى تثبيت برامج.",
    detailedOverviewAr:
      "يوفر Photopea أدوات تحرير صور وطبقات متقدمة لتصميم الأغلفة والمنشورات مباشرة من المتصفح.",
    freePlanType: "مجاني بالكامل",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "الاستخدام الأساسي مجاني بالكامل داخل المتصفح ومدعوم بإعلانات جانبية.",
    freePlanFeaturesAr: [
      "يعمل دون تسجيل دخول أو تثبيت برامج",
      "يدعم صيغ PSD وSVG وPNG وPDF",
      "دعم جيد للخطوط العربية وملفات التصميم",
    ],
    arabicSupportAr: "يدعم العربية بالكامل في الواجهة والنصوص",
    officialUrl: "https://www.photopea.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 17,
  },
  {
    id: "tool-18",
    slug: "2short-ai",
    name: "2short.ai",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["الصوت والفيديو", "صناعة المحتوى"],
    shortDescriptionAr:
      "أداة لتحويل الفيديوهات الطويلة إلى مقاطع قصيرة عمودية مناسبة لمنصات Reels وShorts تلقائياً.",
    detailedOverviewAr:
      "تساعد 2short.ai صناع المحتوى على استخراج أبرز اللقطات من فيديوهات يوتيوب وتنسيقها عمودياً.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتوفر باقة مجانية بدقائق تحليل شهرية محدودة لتجربة الأداة.",
    freePlanFeaturesAr: [
      "استخراج تلقائي لأهم مقاطع الفيديو",
      "تأطير عمودي مناسب للمنصات القصيرة",
      "إضافة ترجمة نصية للمقاطع المدعومة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم محدود للترجمة العربية",
    officialUrl: "https://2short.ai/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 18,
  },
  {
    id: "tool-19",
    slug: "elevenlabs",
    name: "ElevenLabs",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["الصوت والفيديو", "صناعة المحتوى"],
    shortDescriptionAr:
      "أداة لتحويل النصوص المكتوبة إلى تعليق صوتي واقعي باللغة العربية ولغات أخرى للاستخدام في الفيديوهات والمحتوى.",
    detailedOverviewAr:
      "تتيح ElevenLabs إنتاج تعليق صوتي واضح وطبيعي للفيديوهات والكتب الصوتية والمشاريع التعليمية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتيح رصيداً شهرياً محدوداً للأحرف مع قيود على الاستخدام التجاري في الباقة المجانية.",
    freePlanFeaturesAr: [
      "جودة صوت طبيعية وتنويع في النبرات",
      "دعم اللغة العربية الفصحى وبعض اللهجات",
      "تصدير ملفات صوتية جاهزة للمونتاج",
    ],
    arabicSupportAr: "يدعم العربية في توليد الصوت بوضوح عالٍ",
    officialUrl: "https://elevenlabs.io/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 19,
  },
  {
    id: "tool-20",
    slug: "hugging-face",
    name: "Hugging Face",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["صناعة المحتوى", "بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "منصة مفتوحة لاستكشاف وتجربة وتشغيل آلاف نماذج وتطبيقات الذكاء الاصطناعي في النصوص والصور والصوت.",
    detailedOverviewAr:
      "تستضيف Hugging Face نماذج مفتوحة المصدر ومساحات تفاعلية تمكّنك من تجربة أدوات ذكاء اصطناعي متنوعة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "استكشاف النماذج وتشغيل المساحات الأساسية مجاني، بينما تخضع موارد المعالجة المتقدمة لحدود.",
    freePlanFeaturesAr: [
      "الوصول لآلاف النماذج المفتوحة المصدر",
      "تجربة تطبيقات ذكاء اصطناعي مجانية في المتصفح",
      "مورد غني للمطورين والباحثين والطلاب",
    ],
    arabicSupportAr: "واجهة إنجليزية وتستضيف نماذج متعددة تدعم العربية",
    officialUrl: "https://huggingface.co/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 20,
  },

  // المجموعة الرابعة: التسويق والأتمتة وأدوات المشاريع
  {
    id: "tool-21",
    slug: "tally",
    name: "Tally",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["الأتمتة", "صناعة المحتوى"],
    shortDescriptionAr:
      "أداة سهلة لإنشاء نماذج التسجيل والاستبيانات واستقبال ردود المستخدمين ومشاركتها أو ربطها بجداول البيانات.",
    detailedOverviewAr:
      "تسمح Tally ببناء نماذج احترافية بأسلوب الكتابة البسيط وتضمينها في المواقع أو مشاركتها عبر رابط.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تقدم باقة مجانية سخية لمعظم ميزات بناء النماذج والردود الأساسية مع بقاء شعار Tally.",
    freePlanFeaturesAr: [
      "إنشاء نماذج واستبيانات سريعة بدون كود",
      "دعم جيد للنصوص العربية وتضمينها في المواقع",
      "ربط مباشر مع جداول البيانات وأدوات الأتمتة",
    ],
    arabicSupportAr: "يدعم العربية في النماذج والأسئلة والردود",
    officialUrl: "https://tally.so/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 21,
  },
  {
    id: "tool-22",
    slug: "brevo",
    name: "Brevo",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["الأتمتة", "صناعة المحتوى"],
    shortDescriptionAr:
      "منصة لإدارة القوائم البريدية وإرسال النشرات الإخبارية ورسائل التسويق عبر البريد الإلكتروني لمتابعيك وعملائك.",
    detailedOverviewAr:
      "تساعد Brevo أصحاب المشاريع وصناع المحتوى على جمع المشتركين وإرسال الرسائل المنظمة ومتابعة التفاعل.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتوفر خطة مجانية محدودة بعدد الإرسالات اليومية وتخزين جهات الاتصال.",
    freePlanFeaturesAr: [
      "محرر قوالب بريدية سهل الاستخدام",
      "إنشاء نماذج اشتراك للمواقع",
      "تقارير أساسية لفتح الرسائل والنقرات",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم إرسال رسائل عربية RTL",
    officialUrl: "https://www.brevo.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 22,
  },
  {
    id: "tool-23",
    slug: "make-com",
    name: "Make.com",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["الأتمتة"],
    shortDescriptionAr:
      "أداة لربط التطبيقات والخدمات معاً بصرياً لأتمتة المهام المتكررة ونقل البيانات تلقائياً دون كتابة كود.",
    detailedOverviewAr:
      "تتيح Make.com بناء مسارات عمل تلقائية بين النماذج والجداول والبريد والذكاء الاصطناعي لتوفير الوقت.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "تتيح الباقة المجانية عدداً محدوداً من السيناريوهات النشطة والعمليات الشهرية.",
    freePlanFeaturesAr: [
      "مخطط بصري واضح لربط الخطوات والخدمات",
      "مئات التكاملات الجاهزة مع تطبيقات الويب",
      "مناسبة لأتمتة مهام المشاريع الصغيرة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم معالجة ونقل النصوص العربية",
    officialUrl: "https://www.make.com/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 23,
  },
  {
    id: "tool-24",
    slug: "remove-bg",
    name: "remove.bg",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["التصميم", "صناعة المحتوى"],
    shortDescriptionAr:
      "أداة بسيطة لإزالة خلفية الصور تلقائياً خلال ثوانٍ لتجهيز صور المنتجات والتصاميم.",
    detailedOverviewAr:
      "تساعد remove.bg صناع المحتوى والمتاجر في تفريغ صور المنتجات والأشخاص بنقرة واحدة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "التحميل بدقة المعاينة القياسية متاح مجاناً، بينما تتطلب الصور عالية الدقة رصيداً مدفوعاً.",
    freePlanFeaturesAr: [
      "تفريغ فوري لخلفية الصور",
      "تبديل الخلفية بألوان أو صور جاهزة",
      "مفيدة لصور المنتجات والعروض",
    ],
    arabicSupportAr: "واجهة إنجليزية وبسيطة جداً في الاستخدام",
    officialUrl: "https://www.remove.bg/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 24,
  },
  {
    id: "tool-25",
    slug: "flutterflow",
    name: "FlutterFlow",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["بناء المواقع والتطبيقات", "التصميم"],
    shortDescriptionAr:
      "أداة بصرية لبناء تطبيقات الهواتف والويب بالسحب والإفلات مع إمكانية ربطها بقاعدة البيانات.",
    detailedOverviewAr:
      "تسمح FlutterFlow بتصميم شاشات تطبيقات أندرويد وiOS والويب بصرياً مع ربط مباشر بـ Firebase وSupabase.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "الباقة المجانية مناسبة للتعلم وبناء التطبيقات ومعاينتها، بينما يتطلب تصدير الكود والنشر ترقية مدفوعة.",
    freePlanFeaturesAr: [
      "بناء واجهات تطبيقات الهواتف بصرياً",
      "ربط مباشر مع Firebase وSupabase",
      "مناسبة لتصميم النماذج الأولية للتطبيقات",
    ],
    arabicSupportAr: "واجهة إنجليزية وتدعم بناء تطبيقات عربية RTL",
    officialUrl: "https://www.flutterflow.io/",
    isFeatured: false,
    isDemoData: false,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 25,
  },
];
