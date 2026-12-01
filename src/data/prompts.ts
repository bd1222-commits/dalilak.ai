import { PromptItem } from "@/types/catalog";

export const PROMPTS_DATA: PromptItem[] = [
  {
    id: "prompt-01",
    slug: "landing-page-vibe-coding-ar",
    titleAr: "تصميم صفحة هبوط عربية احترافية بالفايب كودينغ",
    shortDescriptionAr:
      "برومبت منظم لبناء واجهة صفحة هبوط عربية متوافقة مع الجوال واتجاه RTL.",
    recommendedTool: "Lovable / Bolt.new / v0",
    recommendedToolSlug: "lovable",
    categoryAr: "بناء المواقع والتطبيقات",
    iconName: "layout",
    promptText: `أنت مصمم ومطور واجهات ويب محترف.
أريد بناء صفحة هبوط عربية بالكامل (dir="rtl") لمشروع [اكتب اسم وفكرة مشروعك هنا].
المتطلبات:
1. تصميم متجاوب يعطي الأولوية لتجربة الهاتف المحمول.
2. شريط تنقل علوي بسيط يحتوي على الشعار و3 روابط أساسية وزر إجراء واضح.
3. قسم رئيسي (Hero) بعنوان قوي، وصف من سطرين، وزر بدء الاستخدام.
4. قسم للمزايا في 3 بطاقات منظمة بمسافات بيضاء مريحة.
5. قسم للأسئلة الشائعة وتذييل واضح.
التزم بهوية لونية موحدة بدون ازدحام بصري، واكتب النصوص بلغة عربية سليمة ومباشرة.`,
    usageTipsAr:
      "استبدل النص بين الأقواس بفكرة مشروعك، ثم اطلب من الأداة تعديل الألوان أو الأقسام خطوة بخطوة.",
    isDemoData: false,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "prompt-02",
    slug: "short-video-script-hook",
    titleAr: "كتابة سكريبت فيديو قصير بخطاف قوي (Hook)",
    shortDescriptionAr:
      "يساعدك على صياغة مقدمة جذابة ومحتوى سريع لفيديوهات Reels وShorts.",
    recommendedTool: "ChatGPT / Gemini",
    recommendedToolSlug: "chatgpt",
    categoryAr: "صناعة المحتوى",
    iconName: "video",
    promptText: `تصرف ككاتب محتوى متخصص في الفيديوهات القصيرة للجمهور العربي.
اكتب لي سكريبت فيديو مدته 45 ثانية حول موضوع: [اكتب الموضوع هنا].
قسّم السكريبت إلى:
- الجملة الافتتاحية (Hook) في أول 3 ثوانٍ لإيقاف التمرير.
- صلب الفكرة في 3 نقاط سريعة وبأسلوب عملي غير ممل.
- جملة ختامية تدفع المشاهد للتفاعل أو الحفظ.
اجعل اللغة عربية بيضاء قريبة من الشباب، واضحة، وخالية من الحشو.`,
    usageTipsAr:
      "يمكنك بعد توليد النص استخدامه لإنتاج تعليق صوتي أو تسجيل الفيديو مباشرة.",
    isDemoData: false,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "prompt-03",
    slug: "prompt-presentation-outline",
    titleAr: "هيكلة عرض تقديمي متكامل لخطة مشروع",
    shortDescriptionAr:
      "تحويل فكرة مشروع ناشئ إلى شرائح واضحة وجاهزة للتصميم.",
    recommendedTool: "Gamma / Gemini",
    recommendedToolSlug: "gamma",
    categoryAr: "الكتابة والتقديم",
    iconName: "presentation",
    promptText: `أحتاج إلى خطة عرض تقديمي احترافي مكون من 8 شرائح باللغة العربية لمشروع [اسم المشروع وهدفه].
لكل شريحة، قدّم:
1. عنوان الشريحة.
2. الفكرة الأساسية في جملة واحدة.
3. 3 نقاط مختصرة للعرض.
4. اقتراح عنصر بصري مناسب (مخطط، بطاقة مقارنة، مثال رقمي).
رتّب الشرائح من المشكلة ثم الحل ثم الجمهور المستهدف ثم خطة التنفيذ.`,
    usageTipsAr:
      "انسخ المخرجات إلى أداة العروض التقديمية لتوليد الشرائح وتنسيقها بسرعة.",
    isDemoData: false,
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "prompt-04",
    slug: "supabase-schema-planner",
    titleAr: "تصميم جداول قاعدة بيانات مشروع ويب",
    shortDescriptionAr:
      "توليد بنية جداول PostgreSQL نظيفة مع العلاقات والفهارس الأولية.",
    recommendedTool: "Cursor / Google AI Studio",
    recommendedToolSlug: "cursor",
    categoryAr: "بناء المواقع والتطبيقات",
    iconName: "database",
    promptText: `أنت مهندس قواعد بيانات PostgreSQL.
أريد تصميم مخطط قاعدة بيانات لمشروع [وصف المشروع].
المطلوب:
1. اقتراح الجداول الأساسية والحقول المناسبة بأنواع بيانات دقيقة.
2. ربط الجداول بمفاتيح خارجية (Foreign Keys) واضحة.
3. إضافة فهارس (Indexes) لأكثر الحقول استخداماً في البحث والتصفية.
4. كتابة كود SQL منظم وقابل للتنفيذ مباشرة مع تفعيل قواعد حماية الصفوف.`,
    usageTipsAr:
      "راجع الصلاحيات وسياسات الأمان دائماً قبل نشر قاعدة البيانات للجمهور.",
    isDemoData: false,
    isFeatured: false,
    sortOrder: 4,
  },
  {
    id: "prompt-05",
    slug: "arabic-newsletter-automation",
    titleAr: "صياغة سلسلة رسائل ترحيبية للقائمة البريدية",
    shortDescriptionAr:
      "إعداد 3 رسائل بريدية منظمة للمشتركين الجدد بأسلوب ودود واحترافي.",
    recommendedTool: "ChatGPT / Brevo",
    recommendedToolSlug: "brevo",
    categoryAr: "التسويق والأتمتة",
    iconName: "mail",
    promptText: `اكتب سلسلة من 3 رسائل بريد إلكتروني باللغة العربية للترحيب بالمشتركين الجدد في منصة [اسم المنصة].
- الرسالة الأولى (فورية): ترحيب دافئ وتوضيح ما سيستفيد منه المشترك.
- الرسالة الثانية (بعد يومين): مشاركة مورد عملي أو أداة مفيدة.
- الرسالة الثالثة (بعد 5 أيام): دعوة لطيفة لاستكشاف قسم مهم في المنصة.
اقترح لكل رسالة: 3 عناوين (Subject Lines) قصيرة وجذابة دون مبالغة دعائية.`,
    usageTipsAr:
      "يمكن أتمتة إرسال هذه السلسلة تلقائياً عبر أدوات التسويق البريدي.",
    isDemoData: false,
    isFeatured: false,
    sortOrder: 5,
  },
];
