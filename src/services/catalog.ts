import { EBOOKS_DATA } from "@/data/ebooks";
import { PROMPTS_DATA } from "@/data/prompts";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/data/tools";
import { getSupabaseClient } from "@/lib/supabase/client";
import {
  EbookItem,
  PromptItem,
  PwaInstallSettings,
  QuickTag,
  SiteSettings,
  ToolCategory,
  ToolCategorySlug,
  ToolItem,
} from "@/types/catalog";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteNameAr: "دليلك AI",
  siteNameEn: "DALILAK AI",
  siteLogoUrl: null,
  siteDescriptionAr:
    "منصة عربية متخصصة في اكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والكتب والبرومبتات الجاهزة، مع توضيح المزايا والقيود الحقيقية للخطط المجانية بعيداً عن الوعود المضللة.",
  heroTitleAr: "اكتشف أفضل أدوات الذكاء الاصطناعي في مكان واحد",
  heroDescriptionAr:
    "دليلك لاكتشاف الأدوات التي تساعدك على صناعة المحتوى، وبناء المواقع والتطبيقات، وتطوير أفكارك وتحويلها إلى مشاريع حقيقية.",
  contactEmail: "contact@dalilak.ai",
  contactUrl: "/contact",
  twitterUrl: "",
  telegramUrl: "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
};

export const DEFAULT_PWA_SETTINGS: PwaInstallSettings = {
  isEnabled: true,
  titleAr: "دليلك AI على جهازك",
  descriptionAr:
    "ثبّت دليلك AI للوصول السريع إلى أدواتك وبرومبتاتك وكتبك المفضلة.",
  installButtonTextAr: "تثبيت التطبيق",
  dismissButtonTextAr: "لاحقاً",
  delaySeconds: 12,
  maxImpressions: 3,
  iosInstructionsAr:
    "اضغط على زر المشاركة في Safari، ثم اختر إضافة إلى الشاشة الرئيسية.",
};

interface SupabaseToolRow {
  id: string;
  slug: string;
  name: string;
  category_slug: ToolCategorySlug;
  quick_tags: QuickTag[];
  logo_url?: string | null;
  short_description_ar: string;
  detailed_overview_ar: string;
  free_plan_type: ToolItem["freePlanType"];
  requires_card: ToolItem["requiresCard"];
  free_plan_limits_ar: string;
  free_plan_features_ar: string[];
  arabic_support_ar: string;
  official_url: string;
  affiliate_url: string | null;
  tutorial_video_url: string | null;
  tutorial_video_note_ar: string | null;
  is_featured: boolean;
  home_order?: number;
  is_sponsored: boolean;
  is_demo_data: boolean;
  last_verified_at: string;
  sort_order: number;
  is_published?: boolean;
}

const categoryNameLookup: Record<ToolCategorySlug, string> = {
  "vibe-coding": "الفايب كودينغ وبناء المواقع والتطبيقات",
  "hosting-databases": "الاستضافة وقواعد البيانات",
  "ai-design-production": "الذكاء الاصطناعي والتصميم والإنتاج",
  "marketing-automation": "التسويق والأتمتة وأدوات المشاريع",
};

export function mapToolRow(row: SupabaseToolRow): ToolItem {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    categorySlug: row.category_slug,
    categoryNameAr: categoryNameLookup[row.category_slug] ?? row.category_slug,
    quickTags: row.quick_tags ?? [],
    logoUrl: row.logo_url ?? null,
    shortDescriptionAr: row.short_description_ar,
    detailedOverviewAr: row.detailed_overview_ar,
    freePlanType: row.free_plan_type,
    requiresCard: row.requires_card,
    freePlanLimitsAr: row.free_plan_limits_ar,
    freePlanFeaturesAr: row.free_plan_features_ar ?? [],
    arabicSupportAr: row.arabic_support_ar,
    officialUrl: row.official_url,
    affiliateUrl: row.affiliate_url,
    tutorialVideoUrl: row.tutorial_video_url,
    tutorialVideoNoteAr: row.tutorial_video_note_ar,
    isFeatured: row.is_featured,
    homeOrder: row.home_order ?? 0,
    isSponsored: row.is_sponsored,
    isDemoData: row.is_demo_data,
    lastVerifiedAt: row.last_verified_at,
    sortOrder: row.sort_order,
    isPublished: row.is_published ?? true,
  };
}

export async function getToolCategories(): Promise<ToolCategory[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return TOOL_CATEGORIES;

  try {
    const { data, error } = await supabase
      .from("tool_categories")
      .select("slug, name_ar, description_ar, sort_order")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) return TOOL_CATEGORIES;

    return data.map((c) => ({
      slug: c.slug as ToolCategorySlug,
      nameAr: c.name_ar,
      descriptionAr: c.description_ar ?? "",
      sortOrder: c.sort_order ?? 0,
    }));
  } catch {
    return TOOL_CATEGORIES;
  }
}

export async function getAllTools(): Promise<ToolItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return TOOLS_DATA;
  }

  try {
    const { data, error } = await supabase
      .from("tools")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return TOOLS_DATA;
    }

    return (data as SupabaseToolRow[]).map(mapToolRow);
  } catch {
    return TOOLS_DATA;
  }
}

export async function getFeaturedTools(): Promise<ToolItem[]> {
  const tools = await getAllTools();
  const featured = tools
    .filter((tool) => tool.isFeatured)
    .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99));
  return (featured.length > 0 ? featured : tools).slice(0, 3);
}

export async function getToolBySlug(slug: string): Promise<ToolItem | null> {
  const tools = await getAllTools();
  return tools.find((tool) => tool.slug === slug) ?? null;
}

export async function getAllEbooks(): Promise<EbookItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return EBOOKS_DATA;
  }

  try {
    const { data, error } = await supabase
      .from("ebooks")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return EBOOKS_DATA;
    }

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      titleAr: row.title_ar,
      shortDescriptionAr: row.short_description_ar,
      categoryAr: row.category_ar,
      coverTheme: row.cover_theme ?? "burgundy",
      coverImageUrl: row.cover_image_url ?? null,
      pagesLabelAr: row.pages_label_ar ?? "مورد رقمي",
      downloadUrl: row.download_url,
      isDemoData: row.is_demo_data ?? true,
      isFeatured: row.is_featured ?? false,
      homeOrder: row.home_order ?? 0,
      sortOrder: row.sort_order ?? 0,
      isPublished: row.is_published ?? true,
    }));
  } catch {
    return EBOOKS_DATA;
  }
}

export async function getFeaturedEbooks(): Promise<EbookItem[]> {
  const ebooks = await getAllEbooks();
  const featured = ebooks
    .filter((book) => book.isFeatured)
    .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99));
  return (featured.length > 0 ? featured : ebooks).slice(0, 3);
}

export async function getAllPrompts(): Promise<PromptItem[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return PROMPTS_DATA;
  }

  try {
    const { data, error } = await supabase
      .from("prompts")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return PROMPTS_DATA;
    }

    return data.map((row) => ({
      id: row.id,
      slug: row.slug,
      titleAr: row.title_ar,
      shortDescriptionAr: row.short_description_ar,
      recommendedTool: row.recommended_tool,
      recommendedToolSlug: row.recommended_tool_slug ?? undefined,
      categoryAr: row.category_ar,
      promptText: row.prompt_text,
      usageTipsAr: row.usage_tips_ar ?? "",
      iconName: row.icon_name ?? null,
      imageUrl: row.image_url ?? null,
      isDemoData: row.is_demo_data ?? true,
      isFeatured: row.is_featured ?? false,
      homeOrder: row.home_order ?? 0,
      sortOrder: row.sort_order ?? 0,
      isPublished: row.is_published ?? true,
    }));
  } catch {
    return PROMPTS_DATA;
  }
}

export async function getFeaturedPrompts(): Promise<PromptItem[]> {
  const prompts = await getAllPrompts();
  const featured = prompts
    .filter((prompt) => prompt.isFeatured)
    .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99));
  return (featured.length > 0 ? featured : prompts).slice(0, 3);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_SITE_SETTINGS;
    }

    return {
      siteNameAr: data.site_name_ar || DEFAULT_SITE_SETTINGS.siteNameAr,
      siteNameEn: data.site_name_en || DEFAULT_SITE_SETTINGS.siteNameEn,
      siteLogoUrl: data.site_logo_url ?? null,
      siteDescriptionAr:
        data.site_description_ar || DEFAULT_SITE_SETTINGS.siteDescriptionAr,
      heroTitleAr: data.hero_title_ar || DEFAULT_SITE_SETTINGS.heroTitleAr,
      heroDescriptionAr:
        data.hero_description_ar || DEFAULT_SITE_SETTINGS.heroDescriptionAr,
      contactEmail: data.contact_email || DEFAULT_SITE_SETTINGS.contactEmail,
      contactUrl: data.contact_url || DEFAULT_SITE_SETTINGS.contactUrl,
      twitterUrl: data.twitter_url ?? "",
      telegramUrl: data.telegram_url ?? "",
      gaMeasurementId:
        data.ga_measurement_id || DEFAULT_SITE_SETTINGS.gaMeasurementId,
    };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPwaInstallSettings(): Promise<PwaInstallSettings> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return DEFAULT_PWA_SETTINGS;
  }

  try {
    const { data, error } = await supabase
      .from("pwa_install_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return DEFAULT_PWA_SETTINGS;
    }

    return {
      isEnabled: Boolean(data.is_enabled),
      titleAr: data.title_ar || DEFAULT_PWA_SETTINGS.titleAr,
      descriptionAr: data.description_ar || DEFAULT_PWA_SETTINGS.descriptionAr,
      installButtonTextAr:
        data.install_button_text_ar || DEFAULT_PWA_SETTINGS.installButtonTextAr,
      dismissButtonTextAr:
        data.dismiss_button_text_ar || DEFAULT_PWA_SETTINGS.dismissButtonTextAr,
      delaySeconds:
        typeof data.delay_seconds === "number"
          ? data.delay_seconds
          : DEFAULT_PWA_SETTINGS.delaySeconds,
      maxImpressions:
        typeof data.max_impressions === "number"
          ? data.max_impressions
          : DEFAULT_PWA_SETTINGS.maxImpressions,
      iosInstructionsAr:
        data.ios_instructions_ar || DEFAULT_PWA_SETTINGS.iosInstructionsAr,
    };
  } catch {
    return DEFAULT_PWA_SETTINGS;
  }
}
