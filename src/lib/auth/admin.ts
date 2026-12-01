import { redirect } from "next/navigation";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export interface AdminUserContext {
  userId: string;
  email: string;
  displayName: string | null;
}

/**
 * يتحقق من هوية المستخدم وصلاحية المدير من جهة الخادم فقط.
 * لا يعتمد على التخزين المحلي أو المتصفح.
 */
export async function getAdminUser(): Promise<{
  configured: boolean;
  userEmail: string | null;
  admin: AdminUserContext | null;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, userEmail: null, admin: null };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { configured: false, userEmail: null, admin: null };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { configured: true, userEmail: null, admin: null };
  }

  const { data: adminRow, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id, email, display_name, is_active")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (adminError || !adminRow) {
    return {
      configured: true,
      userEmail: user.email ?? null,
      admin: null,
    };
  }

  return {
    configured: true,
    userEmail: user.email ?? adminRow.email,
    admin: {
      userId: adminRow.user_id,
      email: adminRow.email,
      displayName: adminRow.display_name,
    },
  };
}

/**
 * يحمي صفحات لوحة التحكم ويعيد توجيه غير المصرح لهم إلى /admin/login.
 */
export async function requireAdmin(): Promise<AdminUserContext> {
  const { configured, userEmail, admin } = await getAdminUser();

  if (!configured) {
    redirect("/admin/login?reason=not_configured");
  }

  if (!admin) {
    if (userEmail) {
      redirect("/admin/login?reason=forbidden");
    }
    redirect("/admin/login");
  }

  return admin;
}
