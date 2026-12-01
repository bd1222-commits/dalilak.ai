import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  DEFAULT_PWA_SETTINGS,
  DEFAULT_SITE_SETTINGS,
  mapToolRow,
} from "@/services/catalog";
import {
  AdminActivityLog,
  EbookItem,
  PromptItem,
  PwaInstallSettings,
  SiteSettings,
  ToolCategory,
  ToolCategorySlug,
  ToolItem,
  VisitorStatsSummary,
} from "@/types/catalog";

export async function getAdminOverviewData(): Promise<{
  toolsCount: number;
  publishedToolsCount: number;
  promptsCount: number;
  publishedPromptsCount: number;
  ebooksCount: number;
  publishedEbooksCount: number;
  visitorStats: VisitorStatsSummary;
  recentLogs: AdminActivityLog[];
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      toolsCount: 0,
      publishedToolsCount: 0,
      promptsCount: 0,
      publishedPromptsCount: 0,
      ebooksCount: 0,
      publishedEbooksCount: 0,
      visitorStats: {
        supabaseConnected: false,
        gaConnected: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
        gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || null,
        totalVisits: null,
        last7Days: null,
        last30Days: null,
      },
      recentLogs: [],
    };
  }

  const now = new Date();
  const d7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const d30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();

  const [
    toolsAll,
    toolsPub,
    promptsAll,
    promptsPub,
    ebooksAll,
    ebooksPub,
    visitsTotal,
    visits7,
    visits30,
    settingsRes,
    logsRes,
  ] = await Promise.all([
    supabase.from("tools").select("id", { count: "exact", head: true }),
    supabase
      .from("tools")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),
    supabase.from("prompts").select("id", { count: "exact", head: true }),
    supabase
      .from("prompts")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),
    supabase.from("ebooks").select("id", { count: "exact", head: true }),
    supabase
      .from("ebooks")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),
    supabase.from("visitor_events").select("id", { count: "exact", head: true }),
    supabase
      .from("visitor_events")
      .select("id", { count: "exact", head: true })
      .gte("created_at", d7),
    supabase
      .from("visitor_events")
      .select("id", { count: "exact", head: true })
      .gte("created_at", d30),
    supabase
      .from("site_settings")
      .select("ga_measurement_id")
      .eq("id", 1)
      .maybeSingle(),
    supabase
      .from("admin_activity_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const gaId =
    settingsRes.data?.ga_measurement_id ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    null;

  return {
    toolsCount: toolsAll.count ?? 0,
    publishedToolsCount: toolsPub.count ?? 0,
    promptsCount: promptsAll.count ?? 0,
    publishedPromptsCount: promptsPub.count ?? 0,
    ebooksCount: ebooksAll.count ?? 0,
    publishedEbooksCount: ebooksPub.count ?? 0,
    visitorStats: {
      supabaseConnected: true,
      gaConnected: Boolean(gaId),
      gaMeasurementId: gaId,
      totalVisits: visitsTotal.error ? null : (visitsTotal.count ?? 0),
      last7Days: visits7.error ? null : (visits7.count ?? 0),
      last30Days: visits30.error ? null : (visits30.count ?? 0),
    },
    recentLogs: (logsRes.data ?? []).map((row) => ({
      id: row.id,
      adminEmail: row.admin_email,
      action: row.action,
      entityType: row.entity_type,
      entityTitle: row.entity_title,
      createdAt: row.created_at,
    })),
  };
}

export async function getAdminTools(): Promise<{
  tools: ToolItem[];
  categories: ToolCategory[];
}> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { tools: [], categories: [] };

  const [toolsRes, catsRes] = await Promise.all([
    supabase.from("tools").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("tool_categories")
      .select("slug, name_ar, description_ar, sort_order")
      .order("sort_order", { ascending: true }),
  ]);

  return {
    tools: (toolsRes.data ?? []).map(mapToolRow),
    categories: (catsRes.data ?? []).map((c) => ({
      slug: c.slug as ToolCategorySlug,
      nameAr: c.name_ar,
      descriptionAr: c.description_ar ?? "",
      sortOrder: c.sort_order ?? 0,
    })),
  };
}

export async function getAdminPrompts(): Promise<PromptItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("prompts")
    .select("*")
    .order("sort_order", { ascending: true });

  return (data ?? []).map((row) => ({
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
    isDemoData: row.is_demo_data ?? false,
    isFeatured: row.is_featured ?? false,
    homeOrder: row.home_order ?? 0,
    sortOrder: row.sort_order ?? 0,
    isPublished: row.is_published ?? true,
  }));
}

export async function getAdminEbooks(): Promise<EbookItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("ebooks")
    .select("*")
    .order("sort_order", { ascending: true });

  return (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    titleAr: row.title_ar,
    shortDescriptionAr: row.short_description_ar,
    categoryAr: row.category_ar,
    coverTheme: row.cover_theme ?? "burgundy",
    coverImageUrl: row.cover_image_url ?? null,
    pagesLabelAr: row.pages_label_ar ?? "",
    downloadUrl: row.download_url,
    isDemoData: row.is_demo_data ?? false,
    isFeatured: row.is_featured ?? false,
    homeOrder: row.home_order ?? 0,
    sortOrder: row.sort_order ?? 0,
    isPublished: row.is_published ?? true,
  }));
}

export async function getAdminSiteSettings(): Promise<SiteSettings> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEFAULT_SITE_SETTINGS;

  const { data } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (!data) return DEFAULT_SITE_SETTINGS;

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
    gaMeasurementId: data.ga_measurement_id ?? "",
  };
}

export async function getAdminPwaSettings(): Promise<PwaInstallSettings> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return DEFAULT_PWA_SETTINGS;

  const { data } = await supabase
    .from("pwa_install_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (!data) return DEFAULT_PWA_SETTINGS;

  return {
    isEnabled: Boolean(data.is_enabled),
    titleAr: data.title_ar || DEFAULT_PWA_SETTINGS.titleAr,
    descriptionAr: data.description_ar || DEFAULT_PWA_SETTINGS.descriptionAr,
    installButtonTextAr:
      data.install_button_text_ar || DEFAULT_PWA_SETTINGS.installButtonTextAr,
    dismissButtonTextAr:
      data.dismiss_button_text_ar || DEFAULT_PWA_SETTINGS.dismissButtonTextAr,
    delaySeconds: data.delay_seconds ?? DEFAULT_PWA_SETTINGS.delaySeconds,
    maxImpressions:
      data.max_impressions ?? DEFAULT_PWA_SETTINGS.maxImpressions,
    iosInstructionsAr:
      data.ios_instructions_ar || DEFAULT_PWA_SETTINGS.iosInstructionsAr,
  };
}
