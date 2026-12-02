"use client";

import React, { useState } from "react";
import { Check, Copy, Eye, X } from "lucide-react";
import { PromptIcon } from "@/components/PromptIcon";
import { PromptItem } from "@/types/catalog";

interface PromptCardProps {
  prompt: PromptItem;
}

export function PromptCard({ prompt }: PromptCardProps) {
  const [copied, setCopied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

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
      <article className="dalilak-card flex h-full min-w-0 flex-col justify-between overflow-hidden break-words p-2.5 sm:p-5">
        <div className="min-w-0">
          {/* غلاف مرئي متناسق مع بطاقات الأدوات يضم أيقونة البرومبت بدون نصوص إضافية فوقها */}
          <div className="relative flex min-h-[9rem] w-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#790D43] via-[#790D43] to-[#4A0627] p-2.5 text-[#FFFFFF] sm:h-40 sm:p-4">
            <div className="pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[#F2B99F] opacity-20" />
            <div className="pointer-events-none absolute -right-8 -bottom-10 h-24 w-24 rounded-full bg-[#F2B99F] opacity-15" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-1.5">
              <span className="max-w-full truncate rounded-full bg-[#F2B99F] px-2 py-0.5 text-[10px] text-[#151515] sm:px-2.5 sm:py-1">
                {prompt.categoryAr}
              </span>
              <span className="text-[10px] text-[#F2B99F]">دليلك AI</span>
            </div>

            <div className="relative z-10 mt-2 flex flex-col items-start gap-2 sm:mt-0 sm:flex-row sm:items-center sm:gap-3.5">
              <PromptIcon
                iconName={prompt.iconName}
                imageUrl={prompt.imageUrl}
                title={prompt.titleAr}
                size="lg"
              />
              <h3 className="font-foda line-clamp-2 text-xs leading-snug text-[#FFFFFF] sm:text-lg">
                {prompt.titleAr}
              </h3>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#151515]/85 sm:mt-4 sm:text-sm">
            {prompt.shortDescriptionAr}
          </p>

          {/* معاينة مقتطفة للبرومبت */}
          <div className="mt-3 rounded-2xl border border-[#790D43]/10 bg-[#F8F9FC] p-2 text-[11px] leading-relaxed text-[#151515]/75 sm:mt-3.5 sm:p-3.5 sm:text-xs">
            <p className="line-clamp-3 whitespace-pre-line">
              {prompt.promptText}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 pt-2 sm:mt-5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#790D43]/25 bg-[#FFFFFF] px-2 py-2 text-[11px] text-[#790D43] transition-colors hover:bg-[#F2B99F]/25 sm:min-h-[44px] sm:gap-2 sm:px-4 sm:text-xs"
          >
            <Eye className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>عرض البرومبت</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#790D43] px-2 py-2 text-[11px] text-[#FFFFFF] transition-colors hover:bg-[#5E0933] sm:min-h-[44px] sm:gap-2 sm:px-4 sm:text-xs"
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
