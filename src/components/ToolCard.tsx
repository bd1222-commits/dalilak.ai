import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarCheck,
  CreditCard,
  Languages,
  ShieldCheck,
} from "lucide-react";
import { ToolLogo } from "@/components/ToolLogo";
import { FreePlanType, ToolCategorySlug, ToolItem } from "@/types/catalog";

interface ToolCardProps {
  tool: ToolItem;
}

function getPlanBadgeStyle(planType: FreePlanType): string {
  switch (planType) {
    case "مجاني بالكامل":
      return "bg-[#FFFFFF] text-[#790D43]";
    case "خطة مجانية دائمة":
      return "bg-[#F2B99F] text-[#151515]";
    case "تجربة مجانية مؤقتة":
      return "bg-[#151515] text-[#F2B99F]";
  }
}

function getCoverTheme(categorySlug: ToolCategorySlug) {
  switch (categorySlug) {
    case "vibe-coding":
      return {
        bg: "bg-gradient-to-br from-[#790D43] via-[#790D43] to-[#4A0627]",
        accent: "bg-[#F2B99F]",
        text: "text-[#FFFFFF]",
        subText: "text-[#F2B99F]",
      };
    case "hosting-databases":
      return {
        bg: "bg-gradient-to-br from-[#151515] via-[#24131D] to-[#790D43]",
        accent: "bg-[#F2B99F]",
        text: "text-[#FFFFFF]",
        subText: "text-[#F2B99F]",
      };
    case "ai-design-production":
      return {
        bg: "bg-gradient-to-br from-[#F2B99F] via-[#F6C8B3] to-[#F2B99F]",
        accent: "bg-[#790D43]",
        text: "text-[#151515]",
        subText: "text-[#790D43]",
      };
    case "marketing-automation":
      return {
        bg: "bg-gradient-to-br from-[#790D43] via-[#911653] to-[#F2B99F]",
        accent: "bg-[#FFFFFF]",
        text: "text-[#FFFFFF]",
        subText: "text-[#FFFFFF]/90",
      };
  }
}

export function ToolCard({ tool }: ToolCardProps) {
  const theme = getCoverTheme(tool.categorySlug);

  return (
    <article className="dalilak-card flex h-full flex-col justify-between p-4 sm:p-5">
      <div>
        {/* صورة / غلاف مرئي للأداة على غرار أغلفة الكتب */}
        <div
          className={`relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-2xl p-4 ${theme.bg} ${theme.text}`}
        >
          <div
            className={`pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full opacity-20 ${theme.accent}`}
          />
          <div
            className={`pointer-events-none absolute -right-8 -bottom-10 h-28 w-28 rounded-full opacity-15 ${theme.accent}`}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] ${getPlanBadgeStyle(
                tool.freePlanType
              )}`}
            >
              {tool.freePlanType}
            </span>
            <span className={`text-[10px] ${theme.subText}`}>دليلك AI</span>
          </div>

          <div className="relative z-10 flex items-center gap-3.5">
            <ToolLogo
              slug={tool.slug}
              name={tool.name}
              logoUrl={tool.logoUrl}
              size="lg"
            />
            <div className="min-w-0">
              <h3 className="font-foda truncate text-xl text-current">
                {tool.name}
              </h3>
              <p className={`mt-0.5 line-clamp-1 text-[11px] ${theme.subText}`}>
                {tool.categoryNameAr}
              </p>
            </div>
          </div>
        </div>

        {/* الوصف المختصر */}
        <p className="mt-4 text-sm leading-relaxed text-[#151515]/85">
          {tool.shortDescriptionAr}
        </p>

        {/* تفاصيل الخطة المجانية والبطاقة واللغة العربية */}
        <div className="mt-4 space-y-2.5 rounded-2xl border border-[#790D43]/10 bg-[#F8F9FC] p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[#151515]/75">
              <CreditCard className="h-3.5 w-3.5 text-[#790D43]" />
              البطاقة البنكية:
            </span>
            <span className="text-[#151515]">{tool.requiresCard}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[#151515]/75">
              <Languages className="h-3.5 w-3.5 text-[#790D43]" />
              اللغة العربية:
            </span>
            <span className="text-left text-[#151515]">
              {tool.arabicSupportAr}
            </span>
          </div>

          <div className="border-t border-[#790D43]/10 pt-2.5">
            <div className="mb-1 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[#790D43]">
                <ShieldCheck className="h-3.5 w-3.5" />
                حدود ومزايا الخطة المجانية:
              </span>
              {tool.isDemoData && (
                <span className="rounded-md bg-[#F2B99F]/40 px-1.5 py-0.5 text-[10px] text-[#790D43]">
                  بيانات تجريبية
                </span>
              )}
            </div>
            <p className="leading-relaxed text-[#151515]/80">
              {tool.freePlanLimitsAr}
            </p>
          </div>
        </div>
      </div>

      {/* التذييل: تاريخ آخر تحقق + زر اكتشف الأداة */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#790D43]/10 pt-4">
        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#151515]/65">
          <CalendarCheck className="h-3.5 w-3.5 text-[#790D43]" />
          <span>آخر تحقق: {tool.lastVerifiedAt}</span>
        </div>

        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#790D43] px-4 py-2 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
        >
          <span>اكتشف الأداة</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
