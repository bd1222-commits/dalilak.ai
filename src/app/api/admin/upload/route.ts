import { NextRequest, NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = new Set(["png", "jpg", "jpeg", "webp", "svg"]);

export async function POST(request: NextRequest) {
  try {
    const { configured, admin } = await getAdminUser();
    if (!configured) {
      return NextResponse.json(
        { ok: false, message: "خدمة التخزين غير مهيأة على الخادم." },
        { status: 500 }
      );
    }

    if (!admin) {
      return NextResponse.json(
        { ok: false, message: "غير مصرح لك برفع الملفات. يرجى تسجيل الدخول كمدير." },
        { status: 401 }
      );
    }

    const supabase = await createSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { ok: false, message: "تعذر الاتصال بخدمة التخزين." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "uploads");
    const folder = rawFolder.replace(/[^a-z0-9_-]/gi, "") || "uploads";

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { ok: false, message: "يرجى اختيار ملف صورة صالح." },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { ok: false, message: "حجم الصورة يتجاوز الحد المسموح (5 ميجابايت)." },
        { status: 400 }
      );
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "png";
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        {
          ok: false,
          message: "صيغة الصورة غير مدعومة (المسموح: PNG, JPG, WEBP, SVG).",
        },
        { status: 400 }
      );
    }

    const filePath = `${folder}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;

    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const contentType =
      file.type || (ext === "svg" ? "image/svg+xml" : `image/${ext === "jpg" ? "jpeg" : ext}`);

    const { error } = await supabase.storage
      .from("dalilak-media")
      .upload(filePath, fileBuffer, {
        contentType,
        upsert: false,
      });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: `فشل رفع الصورة إلى Supabase Storage (${error.message}). تأكد من سياسات التخزين للحاوية dalilak-media.`,
        },
        { status: 400 }
      );
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from("dalilak-media").getPublicUrl(filePath);

    return NextResponse.json({
      ok: true,
      url: publicUrl,
      message: "تم رفع الصورة بنجاح.",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        message:
          err instanceof Error
            ? `حدث خطأ أثناء الرفع: ${err.message}`
            : "حدث خطأ غير متوقع أثناء رفع الصورة.",
      },
      { status: 500 }
    );
  }
}
