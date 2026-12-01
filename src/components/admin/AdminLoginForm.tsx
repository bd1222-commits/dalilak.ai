"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, LogIn } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

interface AdminLoginFormProps {
  supabaseConfigured: boolean;
}

export function AdminLoginForm({ supabaseConfigured }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!supabaseConfigured) {
      setErrorMsg(
        "يرجى إعداد متغيرات Supabase في ملف .env.local أولاً لتفعيل تسجيل الدخول."
      );
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setErrorMsg("تعذر تهيئة عميل Supabase.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        setErrorMsg("بيانات الدخول غير صحيحة أو الحساب غير مفعل.");
        setLoading(false);
        return;
      }

      // التحقق من وجود المستخدم في جدول المدراء قبل التوجيه
      const { data: adminRow, error: adminErr } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .eq("is_active", true)
        .maybeSingle();

      if (adminErr) {
        await supabase.auth.signOut();
        setErrorMsg(
          `خطأ في التحقق من صلاحيات قاعدة البيانات (${adminErr.code || adminErr.message}). تأكد من تشغيل schema.sql المحدّث.`
        );
        setLoading(false);
        return;
      }

      if (!adminRow) {
        await supabase.auth.signOut();
        setErrorMsg(
          "هذا الحساب مسجل في Supabase Auth لكنه غير مصرح له بصلاحيات المدير في جدول admin_users."
        );
        setLoading(false);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setErrorMsg("حدث خطأ أثناء الاتصال بخدمة المصادقة.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      {errorMsg && (
        <div
          role="alert"
          className="rounded-2xl border border-[#790D43]/25 bg-[#F2B99F]/30 px-4 py-3 text-xs leading-relaxed text-[#790D43]"
        >
          {errorMsg}
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 block text-xs text-[#151515]"
        >
          البريد الإلكتروني للمدير
        </label>
        <input
          id="admin-email"
          type="email"
          required
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@example.com"
          className="h-12 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-4 text-sm text-[#151515] focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-xs text-[#151515]"
        >
          كلمة المرور
        </label>
        <div className="relative">
          <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#790D43]/60" />
          <input
            id="admin-password"
            type="password"
            required
            dir="ltr"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="h-12 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] pr-4 pl-10 text-sm text-[#151515] focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-3 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933] disabled:opacity-60"
      >
        <LogIn className="h-4 w-4" />
        <span>{loading ? "جاري التحقق..." : "تسجيل الدخول للوحة التحكم"}</span>
      </button>
    </form>
  );
}
