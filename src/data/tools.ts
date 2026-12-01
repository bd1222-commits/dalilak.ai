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
  // =========================================================================
  // المجموعة الأولى: الفايب كودينغ وبناء المواقع والتطبيقات
  // =========================================================================
  {
    id: "tool-01",
    slug: "google-ai-studio",
    name: "Google AI Studio",
    categorySlug: "vibe-coding",
    categoryNameAr: "الفايب كودينغ وبناء المواقع والتطبيقات",
    quickTags: ["بناء المواقع والتطبيقات", "الكتابة"],
    shortDescriptionAr:
      "بيئة من جوجل لتجربة نماذج Gemini وتطوير البرومبتات والحصول على مفاتيح API للنماذج الأولية.",
    detailedOverviewAr:
      "تساعدك Google AI Studio على اختبار نماذج الذكاء الاصطناعي مباشرة في المتصفح وتوليد كود جاهز للدمج في تطبيقات الويب والمشاريع الناشئة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتيح طبقة مجانية للاستخدام التجريبي ومفاتيح API بحدود طلبات يومية ومعدل استخدام محدد — تحقق من الحدود الرسمية قبل الاعتماد التجاري.",
    freePlanFeaturesAr: [
      "تجربة النماذج النصية ومتعددة الوسائط في المتصفح",
      "تصدير الكود بلغات متعددة مثل TypeScript وPython",
      "مناسبة للنماذج الأولية ومشاريع الفايب كودينغ",
    ],
    arabicSupportAr: "يدعم العربية في المحتوى والنتائج",
    officialUrl: "https://aistudio.google.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة مخصصة لإضافة فيديو شرح عربي للأداة لاحقاً",
    isFeatured: true,
    isDemoData: true,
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
      "منصة فايب كودينغ لتحويل الأوصاف النصية إلى تطبيقات ويب متكاملة بواجهة حديثة وربط مع قواعد البيانات.",
    detailedOverviewAr:
      "تتيح Lovable بناء تطبيقات ويب كاملة انطلاقاً من وصف فكرتك بالعربية أو الإنجليزية، مع إمكانية الربط مع GitHub وSupabase.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: توفر باقة مجانية برصيد رسائل محدود يومياً/شهرياً للمشاريع التجريبية — راجع تفاصيل الرصيد الحالية في الموقع الرسمي.",
    freePlanFeaturesAr: [
      "توليد واجهات وتدفقات عمل من الأوامر النصية",
      "مزامنة مباشرة مع مستودعات GitHub",
      "تكامل ميسّر مع قاعدة بيانات Supabase",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم كتابة وبناء مواقع عربية RTL",
    officialUrl: "https://lovable.dev/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة مخصصة لفيديو شرح بناء تطبيق متكامل عبر Lovable",
    isFeatured: true,
    isDemoData: true,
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
      "محرر ومولّد تطبيقات ويب متكامل يعمل داخل المتصفح لتشغيل وتعديل ونشر المشاريع فوراً.",
    detailedOverviewAr:
      "تمكنك Bolt.new من كتابة وصف التطبيق لتقوم بتثبيت الحزم وتشغيل الخادم ومعاينة النتيجة مباشرة من المتصفح دون إعداد معقد.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تمنح رصيد استخدام مجاني محدود بالرموز (Tokens) يناسب تجربة النماذج الأولية — يُرجى مراجعة حدود الباقة المجانية في الموقع الرسمي.",
    freePlanFeaturesAr: [
      "بيئة تشغيل كاملة داخل المتصفح",
      "دعم أطر العمل الحديثة مثل Next.js وReact",
      "إمكانية التعديل التفاعلي على الكود والمعاينة الفورية",
    ],
    arabicSupportAr: "واجهة إنجليزية وتنتج مواقع تدعم العربية عند الطلب",
    officialUrl: "https://bolt.new/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة مخصصة لفيديو شرح عملي لإنشاء صفحة هبوط",
    isFeatured: true,
    isDemoData: true,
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
      "أداة من Vercel لتوليد واجهات ومكونات React وTailwind CSS انطلاقاً من الأوصاف أو الصور.",
    detailedOverviewAr:
      "تساعد v0 المصممين والمطورين على تحويل الأفكار أو لقطات الشاشة إلى مكونات واجهة منظمة جاهزة للنسخ أو النشر السريع.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتوفر خطة مجانية برصيد شهري محدود لتوليد الواجهات — راجع صفحة الباقات الرسمية لمعرفة السقف الحالي.",
    freePlanFeaturesAr: [
      "توليد مكونات React وNext.js وTailwind CSS",
      "معاينة فورية وتكرار التعديلات بالمحادثة",
      "تصدير ونشر سريع على منصة Vercel",
    ],
    arabicSupportAr: "واجهة إنجليزية مع إمكانية توليد واجهات عربية RTL",
    officialUrl: "https://v0.dev/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح تصميم واجهة عربية عبر v0",
    isFeatured: false,
    isDemoData: true,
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
      "محرر أكواد مدعوم بالذكاء الاصطناعي لفهم مشروعك بالكامل وتوليد وتعديل الملفات بذكاء.",
    detailedOverviewAr:
      "يوفر Cursor تجربة برمجة متقدمة عبر الدردشة مع قاعدة الكود، الإكمال التلقائي الذكي، وتنفيذ التعديلات عبر عدة ملفات.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: يقدم باقة Hobby مجانية بحدود استخدام شهرية محدودة، مع فترة تجريبية مؤقتة للمزايا المتقدمة — تحقق من صفحة التسعير الرسمية.",
    freePlanFeaturesAr: [
      "فهم سياق المشروع والملفات المتعددة",
      "تعديل الأكواد واقتراح الإصلاحات مباشرة داخل المحرر",
      "مبني على بيئة مألوفة لمستخدمي VS Code",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم التعليقات والنصوص العربية داخل الكود",
    officialUrl: "https://www.cursor.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح استخدام Cursor للمبتدئين",
    isFeatured: true,
    isDemoData: true,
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
      "مساعد برمجي مدمج داخل محررات الأكواد لإكمال الشيفرة البرمجية والإجابة عن الأسئلة التقنية.",
    detailedOverviewAr:
      "يساعدك GitHub Copilot على تسريع كتابة الأكواد واكتشاف الأخطاء وشرح الدوال مباشرة داخل VS Code وغيره من المحررات.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتوفر خطة مجانية بحدود شهرية للإكمالات والمحادثات، مع مزايا إضافية للطلاب الموثقين — راجع شروط GitHub الرسمية.",
    freePlanFeaturesAr: [
      "إكمال تلقائي للأكواد أثناء الكتابة",
      "محادثة برمجية مدمجة داخل المحرر",
      "تكامل مباشر مع حسابات GitHub",
    ],
    arabicSupportAr: "واجهة إنجليزية مع إمكانية طرح الأسئلة البرمجية بالعربية",
    officialUrl: "https://github.com/features/copilot",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح تفعيل الخطة المجانية",
    isFeatured: false,
    isDemoData: true,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 6,
  },

  // =========================================================================
  // المجموعة الثانية: الاستضافة وقواعد البيانات
  // =========================================================================
  {
    id: "tool-07",
    slug: "github",
    name: "GitHub",
    categorySlug: "hosting-databases",
    categoryNameAr: "الاستضافة وقواعد البيانات",
    quickTags: ["بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "المنصة الأشهر لحفظ الأكواد وإدارة الإصدارات والتعاون البرمجي مع استضافة مجانية للمواقع الثابتة.",
    detailedOverviewAr:
      "يعد GitHub الركيزة الأساسية لحفظ مشاريعك وربطها بمنصات النشر السريع مثل Vercel وNetlify وCloudflare Pages.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: يتيح مستودعات عامة وخاصة مجاناً للمستخدمين مع حدود لاستخدام Actions وGitHub Pages — راجع التفاصيل الرسمية.",
    freePlanFeaturesAr: [
      "مستودعات غير محدودة عامة وخاصة",
      "استضافة مواقع ثابتة عبر GitHub Pages",
      "ربط مباشر مع أدوات الفايب كودينغ والاستضافة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم الملفات والوثائق العربية",
    officialUrl: "https://github.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح رفع أول مشروع على GitHub",
    isFeatured: false,
    isDemoData: true,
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
      "منصة استضافة فائقة السرعة لنشر المواقع وتطبيقات الويب عبر شبكة Cloudflare العالمية.",
    detailedOverviewAr:
      "تتيح Cloudflare Pages نشر مشاريع الويب مباشرة من GitHub مع شهادات أمان SSL مجانية وسرعة استجابة عالية في المنطقة العربية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تقدم خطة مجانية مناسبة للمواقع الشخصية والمشاريع الصغيرة مع حدود على عدد عمليات البناء الشهرية — تحقق من الوثائق الرسمية.",
    freePlanFeaturesAr: [
      "ربط نطاق مخصص وشهادة SSL مجانية",
      "توزيع عالمي للمحتوى بسرعة عالية",
      "معاينة تلقائية لكل تحديث في المستودع",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم كامل لاستضافة المواقع العربية",
    officialUrl: "https://pages.cloudflare.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح النشر على Cloudflare Pages",
    isFeatured: false,
    isDemoData: true,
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
      "المنصة السحابية المطوِّرة لإطار Next.js لنشر تطبيقات الويب بسهولة وبأداء عالٍ.",
    detailedOverviewAr:
      "تسمح Vercel بنشر تطبيقات React وNext.js بنقرة واحدة عبر ربط مستودع GitHub مع روابط معاينة تلقائية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: باقة Hobby مخصصة للاستخدام الشخصي وغير التجاري مع حدود لحجم البيانات والاستدعاءات — راجع شروط الاستخدام الرسمية.",
    freePlanFeaturesAr: [
      "تكامل أصلي مع Next.js وReact",
      "شهادات أمان SSL وروابط معاينة فورية",
      "مناسبة لاختبار وإطلاق المشاريع الشخصية",
    ],
    arabicSupportAr: "واجهة إنجليزية مع استضافة ممتازة لتطبيقات RTL العربية",
    officialUrl: "https://vercel.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح نشر مشروع Next.js",
    isFeatured: true,
    isDemoData: true,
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
      "منصة سحابية حديثة لبناء ونشر المواقع والتطبيقات مع دعم النماذج والوظائف السحابية.",
    detailedOverviewAr:
      "تساعدك Netlify على نشر موقعك عبر السحب والإفلات أو الربط مع Git خلال دقائق، مع أدوات مدمجة لإدارة النطاقات.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: توفر باقة مجانية للمشاريع الأولية بحدود شهرية لدقائق البناء ونقل البيانات — تحقق من الموقع الرسمي.",
    freePlanFeaturesAr: [
      "نشر سريع عبر Git أو رفع الملفات مباشرة",
      "معالجة نماذج تواصل بسيطة دون خادم منفصل",
      "دعم النطاقات المخصصة وشهادات SSL",
    ],
    arabicSupportAr: "واجهة إنجليزية وتدعم نشر المواقع العربية بالكامل",
    officialUrl: "https://www.netlify.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح نشر موقع مجاني عبر Netlify",
    isFeatured: false,
    isDemoData: true,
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
      "منصة خلفية متكاملة تعتمد على PostgreSQL وتوفر قواعد البيانات والمصادقة وتخزين الملفات.",
    detailedOverviewAr:
      "تمنحك Supabase قاعدة بيانات علائقية قوية ونظام تسجيل دخول وواجهات برمجية جاهزة لتشغيل تطبيقات الويب بسرعة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتيح باقة مجانية لعدد محدود من المشاريع النشطة مع سعة تخزين محددة وإيقاف مؤقت عند عدم النشاط — تحقق من الموقع الرسمي.",
    freePlanFeaturesAr: [
      "قاعدة بيانات PostgreSQL حقيقية وموثوقة",
      "نظام مصادقة جاهز للمستخدمين",
      "واجهات API تلقائية وسهولة ربط مع Next.js",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم تخزين النصوص العربية بترميز UTF-8",
    officialUrl: "https://supabase.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح إنشاء قاعدة بيانات في Supabase",
    isFeatured: true,
    isDemoData: true,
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
      "منصة تطوير تطبيقات من جوجل تقدم قواعد بيانات لحظية، مصادقة مستخدمين، واستضافة ويب.",
    detailedOverviewAr:
      "تساعد Firebase مطوري الويب وتطبيقات الجوال على بناء الميزات الخلفية بسرعة عبر باقة Spark المجانية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: باقة Spark مجانية بحدود استخدام يومية وشهرية، بينما تتطلب باقة Blaze ربط بطاقة دفع عند تجاوز الحدود — راجع التسعير الرسمي.",
    freePlanFeaturesAr: [
      "قاعدة بيانات Firestore والمصادقة السريعة",
      "استضافة تطبيقات ويب ثابتة",
      "تكامل قوي مع Flutterflow وتطبيقات الجوال",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم تخزين ومعالجة النصوص العربية",
    officialUrl: "https://firebase.google.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح باقة Spark المجانية في Firebase",
    isFeatured: false,
    isDemoData: true,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 12,
  },

  // =========================================================================
  // المجموعة الثالثة: الذكاء الاصطناعي والتصميم والإنتاج
  // =========================================================================
  {
    id: "tool-13",
    slug: "chatgpt",
    name: "ChatGPT",
    categorySlug: "ai-design-production",
    categoryNameAr: "الذكاء الاصطناعي والتصميم والإنتاج",
    quickTags: ["الكتابة", "صناعة المحتوى", "بناء المواقع والتطبيقات"],
    shortDescriptionAr:
      "مساعد ذكاء اصطناعي شامل للكتابة والتلخيص والعصف الذهني والمساعدة البرمجية وصناعة المحتوى.",
    detailedOverviewAr:
      "يعد ChatGPT أداة يومية متعددة الاستخدامات للطلاب وصناع المحتوى والمطورين لإنتاج الأفكار وصياغة النصوص وحل المشكلات.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: يتاح مجاناً مع حدود استخدام للنماذج المتقدمة والملفات والصور ثم ينتقل تلقائياً لنموذج أخف — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "دعم ممتاز لصياغة وفهم اللغة العربية",
      "مساعدة في الكتابة والتخطيط والبرمجة",
      "إمكانية تجربة تحليل الملفات ضمن الحدود المجانية",
    ],
    arabicSupportAr: "يدعم العربية بالكامل",
    officialUrl: "https://chatgpt.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح استخدام البرومبتات في ChatGPT",
    isFeatured: true,
    isDemoData: true,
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
      "مساعد جوجل الذكي للمحادثة والبحث والتلخيص والكتابة والربط مع خدمات جوجل الإنتاجية.",
    detailedOverviewAr:
      "يتميز Gemini بفهم قوي للغة العربية وقدرات بحث وتلخيص متقدمة تساعد الطلاب وصناع المحتوى في إنجاز المهام اليومية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: يوفر استخداماً مجانياً يومياً عبر حساب جوجل بينما تتطلب المزايا الأعلى والربط الموسع اشتراكاً مدفوعاً — تحقق من الصفحة الرسمية.",
    freePlanFeaturesAr: [
      "دعم قوي وطبيعي للغة العربية",
      "تلخيص المستندات والأفكار البحثية",
      "توافر سهل عبر الويب وتطبيقات الهاتف",
    ],
    arabicSupportAr: "يدعم العربية بالكامل",
    officialUrl: "https://gemini.google.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح استغلال Gemini مجاناً",
    isFeatured: false,
    isDemoData: true,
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
      "أداة لإنشاء العروض التقديمية والمستندات والصفحات التعريفية بالذكاء الاصطناعي خلال دقائق.",
    detailedOverviewAr:
      "تحول Gamma أفكارك أو مسوداتك النصية إلى شرائح عرض مرتبة وقابلة للتعديل والتصدير بسهولة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تمنح رصيد توليد مبدئي محدود عند التسجيل بالباقة المجانية مع ظهور شعار المنصة عند التصدير — تحقق من شروط الباقة الحالية.",
    freePlanFeaturesAr: [
      "إنشاء عروض تقديمية باللغة العربية تلقائياً",
      "قوالب نظيفة وسهلة التعديل",
      "تصدير ومشاركة مباشرة عبر رابط أو ملف",
    ],
    arabicSupportAr: "يدعم العربية في إنشاء المحتوى والعروض",
    officialUrl: "https://gamma.app/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح تصميم عرض تقديمي احترافي",
    isFeatured: true,
    isDemoData: true,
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
      "أداة تصميم واجهات المستخدم والنماذج الأولية والمنشورات بشكل تشاركي عبر المتصفح.",
    detailedOverviewAr:
      "تعد Figma المعيار العملي لتصميم واجهات المواقع والتطبيقات والهويات البصرية، وتعمل بسلاسة على الويب وسطح المكتب.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: باقة Starter المجانية تتيح العمل الشخصي بحدود على عدد الملفات والصفحات في الفرق المشتركة — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "تصميم واجهات المواقع والتطبيقات بدقة عالية",
      "مسودات شخصية غير محدودة تقريباً في Starter",
      "مكتبة إضافات ومجتمع غني بالقوالب المجانية",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم الكتابة العربية واتجاه RTL",
    officialUrl: "https://www.figma.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح أساسيات Figma بالعربي",
    isFeatured: true,
    isDemoData: true,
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
      "محرر صور وتصاميم احترافي يعمل مجاناً في المتصفح ويدعم ملفات PSD والطبقات دون تثبيت.",
    detailedOverviewAr:
      "يوفر Photopea بديلاً خفيفاً ومجانياً لتعديل الصور وتصميم أغلفة الكتب والمصغرات مباشرة من المتصفح حتى على الأجهزة الضعيفة.",
    freePlanType: "مجاني بالكامل",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: الاستخدام الأساسي مجاني بالكامل داخل المتصفح ومدعوم بإعلانات جانبية، مع خيار مدفوع اختياري لإزالة الإعلانات — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "يعمل دون تسجيل دخول أو تثبيت برامج",
      "يدعم صيغ PSD وSVG وPNG وPDF",
      "دعم جيد للخطوط العربية وملفات التصميم الجاهزة",
    ],
    arabicSupportAr: "يدعم العربية بالكامل في الواجهة والنصوص",
    officialUrl: "https://www.photopea.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح تعديل ملفات PSD مجاناً",
    isFeatured: false,
    isDemoData: true,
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
      "أداة ذكاء اصطناعي لاستخراج أهم اللحظات من الفيديوهات الطويلة وتحويلها إلى مقاطع قصيرة.",
    detailedOverviewAr:
      "تساعد 2short.ai صناع المحتوى على إعادة تدوير فيديوهات يوتيوب إلى مقاطع Shorts وReels مع تتبع المتحدث.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتوفر باقة مجانية بدقائق تحليل شهرية محدودة جداً لاختبار الأداة — يُنصح بمراجعة القيود الحالية على الموقع الرسمي.",
    freePlanFeaturesAr: [
      "تحليل تلقائي لأفضل مقاطع الفيديو",
      "تأطير عمودي مناسب للمنصات القصيرة",
      "إضافة ترجمة نصية للمقاطع المدعومة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم محدود للترجمة العربية حسب اللغة",
    officialUrl: "https://2short.ai/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح تحويل فيديو طويل إلى Reels",
    isFeatured: false,
    isDemoData: true,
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
      "منصة رائدة لتوليد التعليق الصوتي الواقعي بالذكاء الاصطناعي بعدة لغات من بينها العربية.",
    detailedOverviewAr:
      "تتيح ElevenLabs تحويل النصوص إلى تعليق صوتي احترافي للفيديوهات والكتب الصوتية والمشاريع التعليمية.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: الباقة المجانية تتيح رصيداً شهرياً محدوداً للأحرف مع قيود على الاستخدام التجاري واشتراط الإشارة للمصدر — راجع الشروط الرسمية.",
    freePlanFeaturesAr: [
      "جودة صوت طبيعية وتنويع في النبرات",
      "دعم للغة العربية الفصحى وبعض اللهجات",
      "تصدير ملفات صوتية جاهزة للمونتاج",
    ],
    arabicSupportAr: "يدعم العربية في توليد الصوت بوضوح عالٍ",
    officialUrl: "https://elevenlabs.io/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح ضبط الصوت العربي في ElevenLabs",
    isFeatured: true,
    isDemoData: true,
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
      "المجتمع والمنصة المفتوحة لاستكشاف وتشغيل نماذج الذكاء الاصطناعي وتجارب Spaces مجاناً.",
    detailedOverviewAr:
      "يوفر Hugging Face آلاف النماذج المفتوحة والتطبيقات التفاعلية في توليد الصور والنصوص والصوت ومشاريع المطورين.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: استكشاف النماذج وتشغيل مساحات Spaces الأساسية مجاني، بينما تخضع موارد GPU المتقدمة لحدود أو تسعير — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "الوصول لآلاف النماذج المفتوحة المصدر",
      "تجربة أدوات ذكاء اصطناعي مجانية داخل Spaces",
      "مورد غني للمطورين والباحثين والطلاب",
    ],
    arabicSupportAr: "واجهة إنجليزية وتستضيف العديد من النماذج الداعمة للعربية",
    officialUrl: "https://huggingface.co/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح استخدام Hugging Face Spaces",
    isFeatured: false,
    isDemoData: true,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 20,
  },

  // =========================================================================
  // المجموعة الرابعة: التسويق والأتمتة وأدوات المشاريع
  // =========================================================================
  {
    id: "tool-21",
    slug: "tally",
    name: "Tally",
    categorySlug: "marketing-automation",
    categoryNameAr: "التسويق والأتمتة وأدوات المشاريع",
    quickTags: ["الأتمتة", "صناعة المحتوى"],
    shortDescriptionAr:
      "أداة بسيطة وقوية لإنشاء نماذج التسجيل والاستبيانات وطلبات الخدمات بمرونة عالية.",
    detailedOverviewAr:
      "تشبه Tally تجربة الكتابة في المستندات، وتسمح ببناء نماذج احترافية وربطها بجداول البيانات أو أدوات الأتمتة بسهولة.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تقدم باقة مجانية سخية لمعظم ميزات بناء النماذج والردود الأساسية، مع بعض القيود على تخصيص النطاق وإزالة الشعار — تحقق من الموقع الرسمي.",
    freePlanFeaturesAr: [
      "إنشاء نماذج واستبيانات سريعة بدون كود",
      "دعم جيد للنصوص العربية وتضمينها في المواقع",
      "تكامل ميسّر مع Make وGoogle Sheets",
    ],
    arabicSupportAr: "يدعم العربية في النماذج والأسئلة والردود",
    officialUrl: "https://tally.so/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح إنشاء نموذج طلب خدمة عبر Tally",
    isFeatured: false,
    isDemoData: true,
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
      "منصة للتسويق عبر البريد الإلكتروني وبناء القوائم البريدية وأتمتة رسائل المتابعين والعملاء.",
    detailedOverviewAr:
      "تساعد Brevo أصحاب المشاريع وصناع المحتوى على جمع المشتركين وإرسال النشرات البريدية ومتابعة التفاعل.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتوفر خطة مجانية محدودة بعدد الإرسالات اليومية وتخزين جهات الاتصال مع إبقاء شعار المنصة — راجع حدود الإرسال الرسمية.",
    freePlanFeaturesAr: [
      "محرر قوالب بريدية سهل الاستخدام",
      "إنشاء نماذج اشتراك بريدية للمواقع",
      "تقارير أساسية لفتح الرسائل والنقرات",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم إرسال رسائل عربية RTL",
    officialUrl: "https://www.brevo.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح بناء قائمة بريدية مجانية",
    isFeatured: false,
    isDemoData: true,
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
      "منصة أتمتة بصرية لربط التطبيقات والنماذج والذكاء الاصطناعي معاً دون كتابة كود برمجي.",
    detailedOverviewAr:
      "تتيح Make.com بناء مسارات عمل تلقائية بين أدوات مثل Tally وGoogle Sheets وChatGPT وBrevo لتوفير الوقت.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: تتيح الباقة المجانية عدداً محدوداً من السيناريوهات النشطة والعمليات الشهرية — راجع الحصة الحالية في الموقع الرسمي.",
    freePlanFeaturesAr: [
      "مخطط بصري واضح لربط الخطوات والخدمات",
      "مئات التكاملات الجاهزة مع تطبيقات الويب",
      "مثالية لأتمتة مهام المشاريع الصغيرة",
    ],
    arabicSupportAr: "واجهة إنجليزية مع دعم معالجة ونقل النصوص العربية",
    officialUrl: "https://www.make.com/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لفيديو شرح ربط نموذج بجدول بيانات تلقائياً",
    isFeatured: true,
    isDemoData: true,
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
      "أداة ذكية وسريعة لإزالة خلفية الصور تلقائياً بنقرة واحدة لصناعة المحتوى والتصاميم.",
    detailedOverviewAr:
      "تساعد remove.bg صناع المحتوى والمتاجر والمصممين في تفريغ صور المنتجات والأشخاص خلال ثوانٍ.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: التحميل بدقة المعاينة القياسية متاح مجاناً، بينما تتطلب الصور عالية الدقة (HD) رصيداً مدفوعاً — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "تفريغ فوري ودقيق لخلفية الصور",
      "إمكانية تبديل الخلفية بألوان أو صور جاهزة",
      "مفيدة لصور المنتجات المصغرة والعروض",
    ],
    arabicSupportAr: "واجهة إنجليزية وبسيطة جداً في الاستخدام",
    officialUrl: "https://www.remove.bg/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح تجهيز صور المنتجات مجاناً",
    isFeatured: false,
    isDemoData: true,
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
      "بيئة بصرية لبناء تطبيقات الجوال والويب المعتمدة على Flutter مع تكامل مباشر مع Firebase وSupabase.",
    detailedOverviewAr:
      "تسمح FlutterFlow بتصميم شاشات تطبيقات أندرويد وiOS والويب بالسحب والإفلات مع إمكانية إضافة منطق برمجي مخصص.",
    freePlanType: "خطة مجانية دائمة",
    requiresCard: "لا تحتاج بطاقة بنكية",
    freePlanLimitsAr:
      "بيانات تجريبية للتصميم: الباقة المجانية مناسبة للتعلم وبناء التطبيقات ومعاينتها، بينما تتطلب ميزات تصدير الكود والنشر للمتاجر ترقية مدفوعة — راجع الموقع الرسمي.",
    freePlanFeaturesAr: [
      "بناء واجهات تطبيقات الهواتف بصرياً",
      "ربط مباشر مع Firebase وSupabase",
      "مناسبة لتصميم النماذج الأولية للتطبيقات",
    ],
    arabicSupportAr: "واجهة إنجليزية وتدعم بناء تطبيقات عربية RTL",
    officialUrl: "https://www.flutterflow.io/",
    tutorialVideoUrl: null,
    tutorialVideoNoteAr: "مساحة اختيارية لشرح واجهة FlutterFlow للمبتدئين",
    isFeatured: false,
    isDemoData: true,
    lastVerifiedAt: "2026-12-01",
    sortOrder: 25,
  },
];
