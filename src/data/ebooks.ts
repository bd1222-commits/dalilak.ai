import { EbookItem } from "@/types/catalog";

export const EBOOKS_DATA: EbookItem[] = [
  {
    id: "ebook-01",
    slug: "vibe-coding-arabic-guide",
    titleAr: "مدخل عملي إلى الفايب كودينغ وبناء أول موقع",
    shortDescriptionAr:
      "دليل مبسط يشرح كيف تحوّل فكرتك إلى واجهة وموقع ويب منظم باستخدام أدوات التطوير بالذكاء الاصطناعي — نموذج كتاب تجريبي للتصميم.",
    categoryAr: "بناء المواقع والتطبيقات",
    coverTheme: "burgundy",
    pagesLabelAr: "محتوى تجريبي • 42 صفحة",
    downloadUrl: "#ebook-preview-1",
    isDemoData: true,
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "ebook-02",
    slug: "smart-content-creation-toolkit",
    titleAr: "خريطة أدوات صناعة المحتوى بالذكاء الاصطناعي",
    shortDescriptionAr:
      "كيف تختار الأدوات المجانية المناسبة للكتابة، المونتاج القصير، والتصميم دون اشتراكات مكلفة — نموذج كتاب تجريبي للتصميم.",
    categoryAr: "صناعة المحتوى",
    coverTheme: "peach",
    pagesLabelAr: "محتوى تجريبي • 36 صفحة",
    downloadUrl: "#ebook-preview-2",
    isDemoData: true,
    isFeatured: true,
    sortOrder: 2,
  },
  {
    id: "ebook-03",
    slug: "free-hosting-database-handbook",
    titleAr: "نشر المشاريع وقواعد البيانات بالخطط المجانية",
    shortDescriptionAr:
      "فهم الفروق بين منصات الاستضافة وقواعد البيانات السحابية وكيفية إطلاق مشروعك الأول مجاناً — نموذج كتاب تجريبي للتصميم.",
    categoryAr: "الاستضافة وقواعد البيانات",
    coverTheme: "ink",
    pagesLabelAr: "محتوى تجريبي • 48 صفحة",
    downloadUrl: "#ebook-preview-3",
    isDemoData: true,
    isFeatured: true,
    sortOrder: 3,
  },
  {
    id: "ebook-04",
    slug: "automation-for-solo-creators",
    titleAr: "أتمتة المهام اليومية للمستقلين وأصحاب المشاريع",
    shortDescriptionAr:
      "أمثلة تطبيقية لربط النماذج والرسائل وجداول البيانات باستخدام أدوات الأتمتة — نموذج كتاب تجريبي للتصميم.",
    categoryAr: "التسويق والأتمتة",
    coverTheme: "split",
    pagesLabelAr: "محتوى تجريبي • 30 صفحة",
    downloadUrl: "#ebook-preview-4",
    isDemoData: true,
    isFeatured: false,
    sortOrder: 4,
  },
];
