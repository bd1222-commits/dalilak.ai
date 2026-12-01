export type FreePlanType =
  | "مجاني بالكامل"
  | "خطة مجانية دائمة"
  | "تجربة مجانية مؤقتة";

export type CardRequirementType =
  | "لا تحتاج بطاقة بنكية"
  | "قد تطلب بطاقة للتحقق"
  | "تحتاج بطاقة بنكية";

export type QuickTag =
  | "صناعة المحتوى"
  | "بناء المواقع والتطبيقات"
  | "التصميم"
  | "الكتابة"
  | "الصوت والفيديو"
  | "الأتمتة";

export type ToolCategorySlug =
  | "vibe-coding"
  | "hosting-databases"
  | "ai-design-production"
  | "marketing-automation";

export interface ToolCategory {
  slug: ToolCategorySlug;
  nameAr: string;
  descriptionAr: string;
  sortOrder: number;
}

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: ToolCategorySlug;
  categoryNameAr: string;
  quickTags: QuickTag[];
  logoUrl?: string | null;
  shortDescriptionAr: string;
  detailedOverviewAr: string;
  freePlanType: FreePlanType;
  requiresCard: CardRequirementType;
  freePlanLimitsAr: string;
  freePlanFeaturesAr: string[];
  arabicSupportAr: string;
  officialUrl: string;
  affiliateUrl?: string | null;
  tutorialVideoUrl?: string | null;
  tutorialVideoNoteAr?: string | null;
  isFeatured: boolean;
  homeOrder?: number;
  isSponsored?: boolean;
  isDemoData: boolean;
  lastVerifiedAt: string;
  sortOrder: number;
  isPublished?: boolean;
}

export interface EbookItem {
  id: string;
  slug: string;
  titleAr: string;
  shortDescriptionAr: string;
  categoryAr: string;
  coverTheme: "burgundy" | "peach" | "ink" | "split";
  coverImageUrl?: string | null;
  pagesLabelAr: string;
  downloadUrl: string;
  isDemoData: boolean;
  isFeatured: boolean;
  homeOrder?: number;
  sortOrder: number;
  isPublished?: boolean;
}

export interface PromptItem {
  id: string;
  slug: string;
  titleAr: string;
  shortDescriptionAr: string;
  recommendedTool: string;
  recommendedToolSlug?: string;
  categoryAr: string;
  promptText: string;
  usageTipsAr: string;
  iconName?: string | null;
  imageUrl?: string | null;
  isDemoData: boolean;
  isFeatured: boolean;
  homeOrder?: number;
  sortOrder: number;
  isPublished?: boolean;
}

export interface SiteSettings {
  siteNameAr: string;
  siteNameEn: string;
  siteLogoUrl: string | null;
  siteDescriptionAr: string;
  heroTitleAr: string;
  heroDescriptionAr: string;
  contactEmail: string;
  contactUrl: string;
  twitterUrl: string;
  telegramUrl: string;
  gaMeasurementId: string;
}

export interface PwaInstallSettings {
  isEnabled: boolean;
  titleAr: string;
  descriptionAr: string;
  installButtonTextAr: string;
  dismissButtonTextAr: string;
  delaySeconds: number;
  maxImpressions: number;
  iosInstructionsAr: string;
}

export interface AdminActivityLog {
  id: string;
  adminEmail: string;
  action: string;
  entityType: string;
  entityTitle: string;
  createdAt: string;
}

export interface VisitorStatsSummary {
  supabaseConnected: boolean;
  gaConnected: boolean;
  gaMeasurementId: string | null;
  totalVisits: number | null;
  last7Days: number | null;
  last30Days: number | null;
}
