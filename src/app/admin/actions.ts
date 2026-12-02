"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminUser } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface ActionResult {
  ok: boolean;
  message: string;
}

async function ensureAdminSupabase() {
  const { configured, admin } = await getAdminUser();
  if (!configured) {
    throw new Error("قاعدة بيانات Supabase غير مربوطة في متغيرات البيئة.");
  }
  if (!admin) {
    throw new Error("غير مصرح لك بتنفيذ هذه العملية الإدارية.");
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    throw new Error("تعذر إنشاء اتصال آمن بقاعدة البيانات.");
  }
  return { supabase, admin };
}

function revalidatePublicSite() {
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/tools");
  revalidatePath("/prompts");
  revalidatePath("/ebooks");
  revalidatePath("/admin");
  revalidatePath("/admin/tools");
  revalidatePath("/admin/prompts");
  revalidatePath("/admin/ebooks");
  revalidatePath("/admin/homepage");
  revalidatePath("/admin/pwa");
  revalidatePath("/admin/settings");
}

function slugifySafe(input: string, fallbackPrefix: string): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const suffix = Math.random().toString(36).slice(2, 6);
  return cleaned ? `${cleaned}-${suffix}` : `${fallbackPrefix}-${Date.now()}-${suffix}`;
}

async function logAdminActivity(
  supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>,
  adminEmail: string,
  action: string,
  entityType: string,
  entityTitle: string
) {
  await supabase.from("admin_activity_logs").insert({
    admin_email: adminEmail,
    action,
    entity_type: entityType,
    entity_title: entityTitle,
  });
}

// ============================================================================
// تسجيل الخروج
// ============================================================================
export async function logoutAdminAction() {
  const supabase = await createSupabaseServerClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

// ============================================================================
// رفع ملف صورة/غلاف إلى Supabase Storage
// ============================================================================
export async function uploadMediaAction(
  formData: FormData
): Promise<{ ok: boolean; url?: string; message: string }> {
  try {
    const { supabase } = await ensureAdminSupabase();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "uploads");

    if (!(file instanceof File) || file.size === 0) {
      return { ok: false, message: "يرجى اختيار ملف صورة صالح." };
    }

    if (file.size > 5 * 1024 * 1024) {
      return { ok: false, message: "حجم الملف يتجاوز الحد المسموح (5 ميجابايت)." };
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "png";
    const allowedExt = ["png", "jpg", "jpeg", "webp", "svg"];
    if (!allowedExt.includes(ext)) {
      return {
        ok: false,
        message: "صيغة الصورة غير مدعومة (المسموح: PNG, JPG, WEBP, SVG).",
      };
    }

    const filePath = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const { error } = await supabase.storage
      .from("dalilak-media")
      .upload(filePath, fileBuffer, {
        contentType: file.type || "image/png",
        upsert: false,
      });

    if (error) {
      return { ok: false, message: `فشل رفع الصورة: ${error.message}` };
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("dalilak-media").getPublicUrl(filePath);

    return { ok: true, url: publicUrl, message: "تم رفع الصورة بنجاح." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "حدث خطأ أثناء رفع الملف.",
    };
  }
}

// ============================================================================
// إدارة الأدوات (إضافة / تعديل / حذف / تبديل النشر)
// ============================================================================
export async function saveToolAction(formData: FormData): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    const id = String(formData.get("id") || "").trim();
    const name = String(formData.get("name") || "").trim();
    const slugInput = String(formData.get("slug") || "").trim();
    const categorySlug = String(formData.get("category_slug") || "").trim();
    const shortDescriptionAr = String(
      formData.get("short_description_ar") || ""
    ).trim();
    const detailedOverviewAr = String(
      formData.get("detailed_overview_ar") || shortDescriptionAr
    ).trim();
    const officialUrl = String(formData.get("official_url") || "").trim();
    const freePlanType = String(formData.get("free_plan_type") || "").trim();
    const requiresCard = String(formData.get("requires_card") || "").trim();
    const freePlanLimitsAr = String(
      formData.get("free_plan_limits_ar") || ""
    ).trim();
    const arabicSupportAr = String(
      formData.get("arabic_support_ar") || ""
    ).trim();
    const logoUrl = String(formData.get("logo_url") || "").trim() || null;
    const tutorialVideoUrl =
      String(formData.get("tutorial_video_url") || "").trim() || null;
    const lastVerifiedAt =
      String(formData.get("last_verified_at") || "").trim() ||
      new Date().toISOString().slice(0, 10);
    const isPublished = formData.get("is_published") === "true";
    const featuresRaw = String(formData.get("free_plan_features_ar") || "");
    const featuresArr = featuresRaw
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    if (
      !name ||
      !categorySlug ||
      !shortDescriptionAr ||
      !officialUrl ||
      !freePlanType ||
      !requiresCard ||
      !freePlanLimitsAr ||
      !arabicSupportAr
    ) {
      return {
        ok: false,
        message: "يرجى تعبئة جميع الحقول الأساسية المطلوبة للأداة.",
      };
    }

    try {
      new URL(officialUrl);
    } catch {
      return { ok: false, message: "رابط الموقع الرسمي غير صالح." };
    }

    const payload = {
      name,
      slug: slugInput ? slugifySafe(slugInput, "tool") : slugifySafe(name, "tool"),
      category_slug: categorySlug,
      logo_url: logoUrl,
      short_description_ar: shortDescriptionAr,
      detailed_overview_ar: detailedOverviewAr,
      free_plan_type: freePlanType,
      requires_card: requiresCard,
      free_plan_limits_ar: freePlanLimitsAr,
      free_plan_features_ar: featuresArr,
      arabic_support_ar: arabicSupportAr,
      official_url: officialUrl,
      tutorial_video_url: tutorialVideoUrl,
      last_verified_at: lastVerifiedAt,
      is_published: isPublished,
      is_demo_data: false,
      updated_at: new Date().toISOString(),
    };

    if (id) {
      const { error } = await supabase.from("tools").update(payload).eq("id", id);
      if (error) {
        return { ok: false, message: `تعذر تحديث الأداة: ${error.message}` };
      }
      await logAdminActivity(supabase, admin.email, "تعديل أداة", "tools", name);
      revalidatePublicSite();
      return { ok: true, message: `تم تحديث بيانات أداة «${name}» بنجاح.` };
    } else {
      const { error } = await supabase.from("tools").insert({
        ...payload,
        sort_order: 100,
      });
      if (error) {
        return { ok: false, message: `تعذر إضافة الأداة: ${error.message}` };
      }
      await logAdminActivity(supabase, admin.email, "إضافة أداة", "tools", name);
      revalidatePublicSite();
      return { ok: true, message: `تمت إضافة أداة «${name}» بنجاح.` };
    }
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function toggleToolPublishAction(
  id: string,
  nextPublished: boolean,
  name: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase
      .from("tools")
      .update({ is_published: nextPublished, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      return { ok: false, message: `تعذر تغيير حالة النشر: ${error.message}` };
    }

    await logAdminActivity(
      supabase,
      admin.email,
      nextPublished ? "نشر أداة" : "إخفاء أداة",
      "tools",
      name
    );
    revalidatePublicSite();
    return {
      ok: true,
      message: nextPublished
        ? `تم نشر «${name}» على الموقع.`
        : `تم إخفاء «${name}» من الموقع.`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function deleteToolAction(
  id: string,
  name: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase.from("tools").delete().eq("id", id);
    if (error) {
      return { ok: false, message: `تعذر حذف الأداة: ${error.message}` };
    }
    await logAdminActivity(supabase, admin.email, "حذف أداة", "tools", name);
    revalidatePublicSite();
    return { ok: true, message: `تم حذف أداة «${name}».` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

// ============================================================================
// إدارة البرومبتات
// ============================================================================
export async function savePromptAction(formData: FormData): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    const id = String(formData.get("id") || "").trim();
    const titleAr = String(formData.get("title_ar") || "").trim();
    const shortDescriptionAr = String(
      formData.get("short_description_ar") || ""
    ).trim();
    const categoryAr = String(formData.get("category_ar") || "").trim();
    const recommendedTool =
      String(formData.get("recommended_tool") || "").trim() || "عام";
    const promptText = String(formData.get("prompt_text") || "").trim();
    const usageTipsAr = String(formData.get("usage_tips_ar") || "").trim();
    const iconName = String(formData.get("icon_name") || "sparkles").trim();
    const imageUrl = String(formData.get("image_url") || "").trim() || null;
    const isPublished = formData.get("is_published") === "true";
    const isFeatured = formData.get("is_featured") === "true";

    if (!titleAr || !shortDescriptionAr || !categoryAr || !promptText) {
      return {
        ok: false,
        message: "يرجى تعبئة العنوان والوصف والتصنيف ومحتوى البرومبت.",
      };
    }

    if (isFeatured) {
      const { data: currentFeatured } = await supabase
        .from("prompts")
        .select("id")
        .eq("is_featured", true);
      const othersCount = (currentFeatured ?? []).filter((r) => r.id !== id).length;
      if (othersCount >= 3) {
        return {
          ok: false,
          message:
            "الحد الأقصى للبرومبتات في الصفحة الرئيسية هو 3 عناصر فقط. ألغِ تحديد عنصر آخر أولاً.",
        };
      }
    }

    const basePayload = {
      title_ar: titleAr,
      short_description_ar: shortDescriptionAr,
      category_ar: categoryAr,
      recommended_tool: recommendedTool,
      prompt_text: promptText,
      usage_tips_ar: usageTipsAr,
      image_url: imageUrl,
      is_published: isPublished,
      is_featured: isFeatured,
      is_demo_data: false,
    };

    const payloadWithIcon = {
      ...basePayload,
      icon_name: iconName,
    };

    const isMissingIconCol = (msg?: string, code?: string) =>
      code === "PGRST204" ||
      code === "42703" ||
      Boolean(msg && msg.toLowerCase().includes("icon_name"));

    if (id) {
      let { error } = await supabase
        .from("prompts")
        .update(payloadWithIcon)
        .eq("id", id);

      if (error && isMissingIconCol(error.message, error.code)) {
        const retry = await supabase
          .from("prompts")
          .update(basePayload)
          .eq("id", id);
        error = retry.error;
      }

      if (error) {
        return { ok: false, message: `تعذر تحديث البرومبت: ${error.message}` };
      }
      await logAdminActivity(
        supabase,
        admin.email,
        "تعديل برومبت",
        "prompts",
        titleAr
      );
      revalidatePublicSite();
      return { ok: true, message: `تم تحديث برومبت «${titleAr}» بنجاح.` };
    } else {
      const insertBase = {
        ...basePayload,
        slug: slugifySafe(titleAr, "prompt"),
        sort_order: 50,
      };
      let { error } = await supabase
        .from("prompts")
        .insert({ ...insertBase, icon_name: iconName });

      if (error && isMissingIconCol(error.message, error.code)) {
        const retry = await supabase.from("prompts").insert(insertBase);
        error = retry.error;
      }

      if (error) {
        return { ok: false, message: `تعذر إضافة البرومبت: ${error.message}` };
      }
      await logAdminActivity(
        supabase,
        admin.email,
        "إضافة برومبت",
        "prompts",
        titleAr
      );
      revalidatePublicSite();
      return { ok: true, message: `تمت إضافة برومبت «${titleAr}» بنجاح.` };
    }
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function togglePromptPublishAction(
  id: string,
  nextPublished: boolean,
  title: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase
      .from("prompts")
      .update({ is_published: nextPublished })
      .eq("id", id);
    if (error) {
      return { ok: false, message: error.message };
    }
    await logAdminActivity(
      supabase,
      admin.email,
      nextPublished ? "نشر برومبت" : "إخفاء برومبت",
      "prompts",
      title
    );
    revalidatePublicSite();
    return {
      ok: true,
      message: nextPublished ? "تم نشر البرومبت." : "تم إخفاء البرومبت.",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function deletePromptAction(
  id: string,
  title: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase.from("prompts").delete().eq("id", id);
    if (error) {
      return { ok: false, message: error.message };
    }
    await logAdminActivity(
      supabase,
      admin.email,
      "حذف برومبت",
      "prompts",
      title
    );
    revalidatePublicSite();
    return { ok: true, message: `تم حذف برومبت «${title}».` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

// ============================================================================
// إدارة الكتب الإلكترونية
// ============================================================================
export async function saveEbookAction(formData: FormData): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    const id = String(formData.get("id") || "").trim();
    const titleAr = String(formData.get("title_ar") || "").trim();
    const shortDescriptionAr = String(
      formData.get("short_description_ar") || ""
    ).trim();
    const categoryAr = String(formData.get("category_ar") || "").trim();
    const downloadUrl = String(formData.get("download_url") || "").trim();
    const pagesLabelAr = String(formData.get("pages_label_ar") || "").trim();
    const coverTheme = String(formData.get("cover_theme") || "burgundy").trim();
    const coverImageUrl =
      String(formData.get("cover_image_url") || "").trim() || null;
    const isPublished = formData.get("is_published") === "true";
    const isFeatured = formData.get("is_featured") === "true";

    if (!titleAr || !shortDescriptionAr || !categoryAr) {
      return {
        ok: false,
        message: "يرجى تعبئة اسم الكتاب والوصف المختصر والتصنيف.",
      };
    }

    if (
      downloadUrl &&
      !downloadUrl.startsWith("https://") &&
      !downloadUrl.startsWith("http://") &&
      !downloadUrl.startsWith("/")
    ) {
      return {
        ok: false,
        message: "يرجى إدخال رابط تحميل صحيح يبدأ بـ https:// أو تركه فارغاً.",
      };
    }

    if (isFeatured) {
      const { data: currentFeatured } = await supabase
        .from("ebooks")
        .select("id")
        .eq("is_featured", true);
      const othersCount = (currentFeatured ?? []).filter((r) => r.id !== id).length;
      if (othersCount >= 3) {
        return {
          ok: false,
          message:
            "الحد الأقصى للكتب في الصفحة الرئيسية هو 3 كتب فقط. ألغِ تحديد كتاب آخر أولاً.",
        };
      }
    }

    const payload = {
      title_ar: titleAr,
      short_description_ar: shortDescriptionAr,
      category_ar: categoryAr,
      download_url: downloadUrl,
      pages_label_ar: pagesLabelAr || "كتاب رقمي",
      cover_theme: coverTheme,
      cover_image_url: coverImageUrl,
      is_published: isPublished,
      is_featured: isFeatured,
      is_demo_data: false,
    };

    if (id) {
      const { error } = await supabase.from("ebooks").update(payload).eq("id", id);
      if (error) {
        return { ok: false, message: `تعذر تحديث الكتاب: ${error.message}` };
      }
      await logAdminActivity(
        supabase,
        admin.email,
        "تعديل كتاب",
        "ebooks",
        titleAr
      );
      revalidatePublicSite();
      return { ok: true, message: `تم تحديث كتاب «${titleAr}» بنجاح.` };
    } else {
      const { error } = await supabase.from("ebooks").insert({
        ...payload,
        slug: slugifySafe(titleAr, "ebook"),
        sort_order: 50,
      });
      if (error) {
        return { ok: false, message: `تعذر إضافة الكتاب: ${error.message}` };
      }
      await logAdminActivity(
        supabase,
        admin.email,
        "إضافة كتاب",
        "ebooks",
        titleAr
      );
      revalidatePublicSite();
      return { ok: true, message: `تمت إضافة كتاب «${titleAr}» بنجاح.` };
    }
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function toggleEbookPublishAction(
  id: string,
  nextPublished: boolean,
  title: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase
      .from("ebooks")
      .update({ is_published: nextPublished })
      .eq("id", id);
    if (error) return { ok: false, message: error.message };

    await logAdminActivity(
      supabase,
      admin.email,
      nextPublished ? "نشر كتاب" : "إخفاء كتاب",
      "ebooks",
      title
    );
    revalidatePublicSite();
    return {
      ok: true,
      message: nextPublished ? "تم نشر الكتاب." : "تم إخفاء الكتاب.",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

export async function deleteEbookAction(
  id: string,
  title: string
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();
    const { error } = await supabase.from("ebooks").delete().eq("id", id);
    if (error) return { ok: false, message: error.message };

    await logAdminActivity(supabase, admin.email, "حذف كتاب", "ebooks", title);
    revalidatePublicSite();
    return { ok: true, message: `تم حذف كتاب «${title}».` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

// ============================================================================
// إدارة الواجهة الرئيسية (الحد الأقصى 3 عناصر في كل قسم)
// ============================================================================
export async function saveHomepageSelectionAction(payload: {
  toolIds: string[];
  ebookIds: string[];
  promptIds: string[];
}): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    if (
      payload.toolIds.length > 3 ||
      payload.ebookIds.length > 3 ||
      payload.promptIds.length > 3
    ) {
      return {
        ok: false,
        message: "لا يمكن اختيار أكثر من 3 عناصر في أي قسم بالصفحة الرئيسية.",
      };
    }

    // تصفير جميع الاختيارات الحالية ثم تعيين المختارات بترتيبها
    await Promise.all([
      supabase.from("tools").update({ is_featured: false, home_order: 0 }).neq("id", "00000000-0000-0000-0000-000000000000"),
      supabase.from("ebooks").update({ is_featured: false, home_order: 0 }).neq("id", "00000000-0000-0000-0000-000000000000"),
      supabase.from("prompts").update({ is_featured: false, home_order: 0 }).neq("id", "00000000-0000-0000-0000-000000000000"),
    ]);

    for (let i = 0; i < payload.toolIds.length; i++) {
      await supabase
        .from("tools")
        .update({ is_featured: true, home_order: i + 1 })
        .eq("id", payload.toolIds[i]);
    }
    for (let i = 0; i < payload.ebookIds.length; i++) {
      await supabase
        .from("ebooks")
        .update({ is_featured: true, home_order: i + 1 })
        .eq("id", payload.ebookIds[i]);
    }
    for (let i = 0; i < payload.promptIds.length; i++) {
      await supabase
        .from("prompts")
        .update({ is_featured: true, home_order: i + 1 })
        .eq("id", payload.promptIds[i]);
    }

    await logAdminActivity(
      supabase,
      admin.email,
      "تحديث عناصر الواجهة الرئيسية",
      "homepage",
      `${payload.toolIds.length} أدوات، ${payload.ebookIds.length} كتب، ${payload.promptIds.length} برومبتات`
    );

    revalidatePublicSite();
    return {
      ok: true,
      message: "تم حفظ عناصر الواجهة الرئيسية وتحديث الموقع العام بنجاح.",
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

// ============================================================================
// إدارة إعدادات رسالة تثبيت التطبيق PWA
// ============================================================================
export async function savePwaSettingsAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    const isEnabled = formData.get("is_enabled") === "true";
    const titleAr = String(formData.get("title_ar") || "").trim();
    const descriptionAr = String(formData.get("description_ar") || "").trim();
    const installButtonTextAr = String(
      formData.get("install_button_text_ar") || ""
    ).trim();
    const dismissButtonTextAr = String(
      formData.get("dismiss_button_text_ar") || ""
    ).trim();
    const iosInstructionsAr = String(
      formData.get("ios_instructions_ar") || ""
    ).trim();
    const delaySeconds = Number(formData.get("delay_seconds") ?? 12);
    const maxImpressions = Number(formData.get("max_impressions") ?? 3);

    if (
      !titleAr ||
      !descriptionAr ||
      !installButtonTextAr ||
      !dismissButtonTextAr
    ) {
      return {
        ok: false,
        message: "يرجى تعبئة عنوان الرسالة ووصفها ونصوص الأزرار.",
      };
    }

    if (
      Number.isNaN(delaySeconds) ||
      delaySeconds < 0 ||
      delaySeconds > 300 ||
      Number.isNaN(maxImpressions) ||
      maxImpressions < 1 ||
      maxImpressions > 20
    ) {
      return {
        ok: false,
        message:
          "يرجى إدخال قيم صالحة لفترة الانتظار (0-300 ثانية) وعدد مرات الظهور (1-20).",
      };
    }

    const { error } = await supabase.from("pwa_install_settings").upsert({
      id: 1,
      is_enabled: isEnabled,
      title_ar: titleAr,
      description_ar: descriptionAr,
      install_button_text_ar: installButtonTextAr,
      dismiss_button_text_ar: dismissButtonTextAr,
      delay_seconds: delaySeconds,
      max_impressions: maxImpressions,
      ios_instructions_ar:
        iosInstructionsAr ||
        "اضغط على زر المشاركة في Safari، ثم اختر إضافة إلى الشاشة الرئيسية.",
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return { ok: false, message: `تعذر حفظ إعدادات PWA: ${error.message}` };
    }

    await logAdminActivity(
      supabase,
      admin.email,
      "تحديث إعدادات رسالة PWA",
      "pwa",
      titleAr
    );
    revalidatePublicSite();
    return { ok: true, message: "تم حفظ إعدادات رسالة تثبيت التطبيق بنجاح." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}

// ============================================================================
// الإعدادات العامة للموقع
// ============================================================================
export async function saveSiteSettingsAction(
  formData: FormData
): Promise<ActionResult> {
  try {
    const { supabase, admin } = await ensureAdminSupabase();

    const siteNameAr = String(formData.get("site_name_ar") || "").trim();
    const siteNameEn = String(formData.get("site_name_en") || "").trim();
    const siteLogoUrl =
      String(formData.get("site_logo_url") || "").trim() || null;
    const siteDescriptionAr = String(
      formData.get("site_description_ar") || ""
    ).trim();
    const heroTitleAr = String(formData.get("hero_title_ar") || "").trim();
    const heroDescriptionAr = String(
      formData.get("hero_description_ar") || ""
    ).trim();
    const contactEmail = String(formData.get("contact_email") || "").trim();
    const contactUrl = String(formData.get("contact_url") || "/contact").trim();
    const twitterUrl = String(formData.get("twitter_url") || "").trim();
    const telegramUrl = String(formData.get("telegram_url") || "").trim();
    const gaMeasurementId = String(
      formData.get("ga_measurement_id") || ""
    ).trim();

    if (!siteNameAr || !siteDescriptionAr || !heroTitleAr || !heroDescriptionAr) {
      return {
        ok: false,
        message: "يرجى تعبئة اسم الموقع والوصف وعنوان ووصف الواجهة الرئيسية.",
      };
    }

    const { error } = await supabase.from("site_settings").upsert({
      id: 1,
      site_name_ar: siteNameAr,
      site_name_en: siteNameEn || "DALILAK AI",
      site_logo_url: siteLogoUrl,
      site_description_ar: siteDescriptionAr,
      hero_title_ar: heroTitleAr,
      hero_description_ar: heroDescriptionAr,
      contact_email: contactEmail,
      contact_url: contactUrl,
      twitter_url: twitterUrl,
      telegram_url: telegramUrl,
      ga_measurement_id: gaMeasurementId,
      updated_at: new Date().toISOString(),
    });

    if (error) {
      return {
        ok: false,
        message: `تعذر حفظ الإعدادات العامة: ${error.message}`,
      };
    }

    await logAdminActivity(
      supabase,
      admin.email,
      "تحديث الإعدادات العامة",
      "settings",
      siteNameAr
    );
    revalidatePublicSite();
    return { ok: true, message: "تم حفظ الإعدادات العامة بنجاح." };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "خطأ غير متوقع.",
    };
  }
}
