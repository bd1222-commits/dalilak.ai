"use client";

import React, { useState } from "react";
import { Check, Copy, Eye, X } from "lucide-react";
import {
  getEditorialCardTheme,
  PromptIllustration,
} from "@/components/EditorialIllustrations";
import { PromptIcon } from "@/components/PromptIcon";
import { PromptItem } from "@/types/catalog";

interface PromptCardProps {
  prompt: PromptItem;
  variantIndex?: number;
}

export function PromptCard({ prompt, variantIndex }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const theme = getEditorialCardTheme(
    variantIndex ?? prompt.sortOrder ?? prompt.titleAr
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt.promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <article
        className={`flex h-full flex-col justify-between rounded-[28px] border-2 border-[#151515] p-5 shadow-[0_6px_0_#151515] transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 ${theme.surfaceClass}`}
      >
        <div>
          {/* الصف العلوي: الأيقونة وشارة الفئة والعنوان المبرز مع الرسم التوضيحي */}
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${theme.badgeClass}`}
                >
                  {prompt.categoryAr}
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <PromptIcon
                  iconName={prompt.iconName}
                  imageUrl={prompt.imageUrl}
                  title={prompt.titleAr}
                  size="md"
                />
                <h3 className="min-w-0">
                  <span
                    className={`font-foda inline-block max-w-full rounded-xl px-3 py-1 text-base leading-snug sm:text-lg ${theme.titleBgClass} ${theme.titleTextClass}`}
                  >
                    {prompt.titleAr}
                  </span>
                </h3>
              </div>
            </div>

            <div className="shrink-0">
              <PromptIllustration
                theme={theme}
                iconName={prompt.iconName}
                categoryName={prompt.categoryAr}
              />
            </div>
          </div>

          <p className={`mt-4 text-sm leading-relaxed ${theme.bodyTextClass}`}>
            {prompt.shortDescriptionAr}
          </p>

          {/* معاينة مقتطفة للبرومبت */}
          <div
            className={`mt-3.5 rounded-2xl border p-3.5 text-xs leading-relaxed ${theme.infoBoxClass}`}
          >
            <p className={`line-clamp-3 whitespace-pre-line ${theme.bodyTextClass}`}>
              {prompt.promptText}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-current/12 pt-4">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${theme.secondaryBtnClass}`}
          >
            <Eye className="h-4 w-4" />
            <span>عرض البرومبت</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${theme.primaryBtnClass}`}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>تم النسخ!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>نسخ البرومبت</span>
              </>
            )}
          </button>
        </div>
      </article>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={prompt.titleAr}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151515]/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <PromptIcon
                  iconName={prompt.iconName}
                  imageUrl={prompt.imageUrl}
                  title={prompt.titleAr}
                  size="md"
                />
                <div>
                  <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3 py-0.5 text-[11px] text-[#790D43]">
                    {prompt.categoryAr}
                  </span>
                  <h3 className="font-foda mt-1.5 text-xl text-[#151515]">
                    {prompt.titleAr}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="إغلاق النافذة"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#151515] hover:bg-[#790D43] hover:text-[#FFFFFF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-[#790D43]/15 bg-[#F8F9FC] p-4 text-sm leading-loose whitespace-pre-line text-[#151515]">
              {prompt.promptText}
            </div>

            {prompt.usageTipsAr && (
              <p className="mt-3 rounded-xl bg-[#F2B99F]/25 px-4 py-2.5 text-xs text-[#790D43]">
                نصيحة الاستخدام: {prompt.usageTipsAr}
              </p>
            )}

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[44px] rounded-xl border border-[#790D43]/20 px-5 py-2.5 text-sm text-[#151515] hover:bg-[#F8F9FC]"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>تم النسخ للحافظة!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>نسخ البرومبت بالكامل</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
