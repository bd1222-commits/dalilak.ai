import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CreditCard,
  Languages,
  ShieldCheck,
} from "lucide-react";
import {
  getEditorialCardTheme,
  ToolIllustration,
} from "@/components/EditorialIllustrations";
import { ToolLogo } from "@/components/ToolLogo";
import { FreePlanType, ToolItem } from "@/types/catalog";

interface ToolCardProps {
  tool: ToolItem;
  variantIndex?: number;
}

function getPlanBadgeStyle(planType: FreePlanType, isDark: boolean): string {
  switch (planType) {
    case "مجاني بالكامل":
      return isDark
        ? "border-[#FFFFFF]/25 bg-[#FFFFFF] text-[#790D43]"
        : "border-[#790D43]/20 bg-[#FFFFFF] text-[#790D43]";
    case "خطة مجانية دائمة":
      return isDark
        ? "border-[#F2B99F]/40 bg-[#F2B99F] text-[#151515]"
        : "border-[#151515]/15 bg-[#F2B99F] text-[#151515]";
    case "تجربة مجانية مؤقتة":
      return isDark
        ? "border-[#FFFFFF]/25 bg-[#FFFFFF]/15 text-[#FFFFFF]"
        : "border-[#151515] bg-[#151515] text-[#F2B99F]";
  }
}

export function ToolCard({ tool, variantIndex }: ToolCardProps) {
  const theme = getEditorialCardTheme(variantIndex ?? tool.sortOrder ?? tool.slug);

  return (
    <Link
      href={`/tools/${tool.slug}`}
      aria-label={`عرض تفاصيل أداة ${tool.name}`}
      className="group block h-full rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#790D43] focus-visible:ring-offset-2"
    >
      <article
        className={`flex h-full cursor-pointer flex-col justify-between rounded-[28px] border-2 border-[#151515] p-5 shadow-[0_6px_0_#151515] transition-transform duration-200 group-hover:-translate-y-1 sm:p-6 ${theme.surfaceClass}`}
      >
        <div>
          {/* الصف العلوي: الشعار + شارة الفئة والعنوان المبرز مع الرسم التوضيحي */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${getPlanBadgeStyle(
                    tool.freePlanType,
                    theme.isDark
                  )}`}
                >
                  {tool.freePlanType}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${theme.badgeClass}`}
                >
                  {tool.categoryNameAr}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <ToolLogo
                  slug={tool.slug}
                  name={tool.name}
                  logoUrl={tool.logoUrl}
                  size="md"
                />
                <h3 className="min-w-0">
                  <span
                    className={`font-foda inline-block max-w-full rounded-xl px-3 py-1 text-lg leading-snug sm:text-xl ${theme.titleBgClass} ${theme.titleTextClass}`}
                  >
                    {tool.name}
                  </span>
                </h3>
              </div>
            </div>

            <div className="shrink-0">
              <ToolIllustration
                theme={theme}
                categorySlug={tool.categorySlug}
                slug={tool.slug}
              />
            </div>
          </div>

          {/* الوصف المختصر الواضح */}
          <p className={`mt-4 text-sm leading-relaxed ${theme.bodyTextClass}`}>
            {tool.shortDescriptionAr}
          </p>

          {/* تفاصيل الخطة المجانية والبطاقة واللغة العربية */}
          <div
            className={`mt-4 space-y-2.5 rounded-2xl border p-3.5 text-xs ${theme.infoBoxClass}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1.5 ${theme.mutedTextClass}`}>
                <CreditCard className="h-3.5 w-3.5 shrink-0" />
                البطاقة البنكية:
              </span>
              <span className="font-medium">{tool.requiresCard}</span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1.5 ${theme.mutedTextClass}`}>
                <Languages className="h-3.5 w-3.5 shrink-0" />
                اللغة العربية:
              </span>
              <span className="text-left font-medium">{tool.arabicSupportAr}</span>
            </div>

            <div className="border-t border-current/12 pt-2.5">
              <div className={`mb-1 flex items-center gap-1.5 font-medium ${theme.mutedTextClass}`}>
                <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                <span>حدود ومزايا الخطة المجانية:</span>
              </div>
              <p className={`leading-relaxed ${theme.bodyTextClass}`}>
                {tool.freePlanLimitsAr}
              </p>
            </div>
          </div>
        </div>

        {/* التذييل: تاريخ آخر تحقق */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-current/12 pt-3.5">
          <div className={`inline-flex items-center gap-1.5 text-[11px] ${theme.mutedTextClass}`}>
            <CalendarCheck className="h-3.5 w-3.5 shrink-0" />
            <span>آخر تحقق: {tool.lastVerifiedAt}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
