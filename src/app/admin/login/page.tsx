import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { ShieldCheck } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { BrandMark } from "@/components/BrandMark";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "تسجيل دخول المدير",
  robots: { index: false, follow: false },
};

interface AdminLoginPageProps {
  searchParams: Promise<{ reason?: string }>;
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const { reason } = await searchParams;
  const supabaseConfigured = isSupabaseConfigured();

  return (
    <div className="dalilak-hero-surface flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-7 shadow-sm sm:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11" />
            <div>
              <h1 className="font-foda text-xl text-[#151515]">
                دليلك <span className="text-[#790D43]">AI</span>
              </h1>
              <p className="text-xs text-[#790D43]">بوابة الإدارة المحمية</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#F2B99F]/35 px-3 py-1 text-[11px] text-[#790D43]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Supabase Auth</span>
          </span>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-[#151515]/75">
          تسجيل الدخول مخصص للمدير المصرح له فقط. يتم التحقق من الصلاحيات عبر
          الخادم وسياسات RLS في قاعدة البيانات.
        </p>

        {reason === "forbidden" && (
          <div className="mt-4 rounded-2xl border border-[#790D43]/25 bg-[#F2B99F]/30 p-3.5 text-xs text-[#790D43]">
            تم رفض الوصول: الحساب الحالي لا يملك صلاحية المدير في جدول{" "}
            <code dir="ltr">admin_users</code>.
          </div>
        )}

        {!supabaseConfigured && (
          <div className="mt-4 space-y-2 rounded-2xl border border-[#790D43]/20 bg-[#F8F9FC] p-4 text-xs leading-relaxed text-[#151515]/80">
            <p className="font-foda text-sm text-[#790D43]">
              إعداد الاتصال بـ Supabase
            </p>
            <p>
              أضف <code dir="ltr">NEXT_PUBLIC_SUPABASE_URL</code> و
              <code dir="ltr">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> في{" "}
              <code dir="ltr">.env.local</code>، ثم نفّذ{" "}
              <code dir="ltr">supabase/schema.sql</code> و
              <code dir="ltr">supabase/seed.sql</code> وأضف حساب المدير في{" "}
              <code dir="ltr">admin_users</code>.
            </p>
          </div>
        )}

        <AdminLoginForm supabaseConfigured={supabaseConfigured} />

        <div className="mt-6 border-t border-[#790D43]/10 pt-4 text-center">
          <Link
            href="/"
            className="text-xs text-[#790D43] hover:underline"
          >
            العودة إلى واجهة الموقع الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
