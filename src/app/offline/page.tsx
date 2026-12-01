import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { RefreshCw, WifiOff } from "lucide-react";

export const metadata: Metadata = {
  title: "أنت غير متصل بالإنترنت",
  description: "صفحة العمل دون اتصال في منصة دليلك AI – DALILAK AI.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-2xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-8 text-center shadow-xs sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F2B99F]/40 text-[#790D43]">
          <WifiOff className="h-8 w-8" />
        </div>

        <h1 className="font-foda mt-6 text-2xl text-[#151515] sm:text-3xl">
          انقطع الاتصال بالإنترنت حالياً
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#151515]/80">
          لا تقلق، يمكنك الاستمرار في تصفح الصفحات المحفوظة مؤقتاً في جهازك،
          وسيقوم تطبيق <strong>دليلك AI</strong> بتحديث المحتوى تلقائياً فور
          عودة الاتصال.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
          >
            <RefreshCw className="h-4 w-4" />
            <span>العودة للرئيسية</span>
          </Link>

          <Link
            href="/tools"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#790D43]/25 bg-[#F8F9FC] px-4 py-2.5 text-xs text-[#790D43] hover:bg-[#F2B99F]/30"
          >
            أدوات الذكاء الاصطناعي
          </Link>

          <Link
            href="/prompts"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#790D43]/25 bg-[#F8F9FC] px-4 py-2.5 text-xs text-[#790D43] hover:bg-[#F2B99F]/30"
          >
            البرومبتات الجاهزة
          </Link>

          <Link
            href="/ebooks"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#790D43]/25 bg-[#F8F9FC] px-4 py-2.5 text-xs text-[#790D43] hover:bg-[#F2B99F]/30"
          >
            الكتب الإلكترونية
          </Link>
        </div>
      </div>
    </div>
  );
}
