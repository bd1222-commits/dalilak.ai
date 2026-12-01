"use client";

import React, { useState } from "react";
import { BookOpen, ExternalLink, X } from "lucide-react";
import { EbookItem } from "@/types/catalog";

interface EbookCardProps {
  ebook: EbookItem;
}

function BookCoverIllustration({ ebook }: { ebook: EbookItem }) {
  if (ebook.coverImageUrl) {
    return (
      <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-[#790D43]/12 bg-[#F8F9FC]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ebook.coverImageUrl}
          alt={ebook.titleAr}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const themeStyles: Record<
    EbookItem["coverTheme"],
    { bg: string; accent: string; text: string; badgeBg: string }
  > = {
    burgundy: {
      bg: "bg-[#790D43]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badgeBg: "bg-[#FFFFFF]/15 text-[#F2B99F]",
    },
    peach: {
      bg: "bg-[#F2B99F]",
      accent: "bg-[#790D43]",
      text: "text-[#151515]",
      badgeBg: "bg-[#790D43] text-[#FFFFFF]",
    },
    ink: {
      bg: "bg-[#151515]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badgeBg: "bg-[#790D43] text-[#FFFFFF]",
    },
    split: {
      bg: "bg-gradient-to-br from-[#790D43] via-[#790D43] to-[#151515]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badgeBg: "bg-[#F2B99F] text-[#151515]",
    },
  };

  const style = themeStyles[ebook.coverTheme];

  return (
    <div
      className={`relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-2xl p-5 ${style.bg} ${style.text}`}
    >
      {/* لمسة هندسية نظيفة تحاكي غلاف كتاب رقمي احترافي */}
      <div
        className={`pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full opacity-20 ${style.accent}`}
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 text-[10px] ${style.badgeBg}`}>
          {ebook.categoryAr}
        </span>
        <span className="text-[10px] opacity-80">دليلك AI</span>
      </div>

      <div className="relative z-10">
        <div className={`mb-2 h-1 w-10 rounded-full ${style.accent}`} />
        <h4 className="font-foda text-lg leading-snug text-current">
          {ebook.titleAr}
        </h4>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] opacity-85">
        <span>{ebook.pagesLabelAr}</span>
        <BookOpen className="h-4 w-4" />
      </div>
    </div>
  );
}

export function EbookCard({ ebook }: EbookCardProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <>
      <article className="dalilak-card flex h-full flex-col justify-between p-4 sm:p-5">
        <div>
          <BookCoverIllustration ebook={ebook} />

          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#F2B99F]/35 px-3 py-1 text-[11px] text-[#790D43]">
              {ebook.categoryAr}
            </span>
            {ebook.isDemoData && (
              <span className="text-[11px] text-[#151515]/55">
                نموذج تجريبي
              </span>
            )}
          </div>

          <h3 className="font-foda mt-3 text-lg text-[#151515]">
            {ebook.titleAr}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#151515]/80">
            {ebook.shortDescriptionAr}
          </p>
        </div>

        <div className="mt-5 pt-3">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#790D43] px-4 py-2.5 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
          >
            <BookOpen className="h-4 w-4" />
            <span>عرض الكتاب والحصول عليه</span>
          </button>
        </div>
      </article>

      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة كتاب ${ebook.titleAr}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151515]/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3 py-1 text-xs text-[#790D43]">
                  {ebook.categoryAr}
                </span>
                <h3 className="font-foda mt-2 text-xl text-[#151515]">
                  {ebook.titleAr}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="إغلاق المعاينة"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#151515] hover:bg-[#790D43] hover:text-[#FFFFFF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#151515]/85">
              {ebook.shortDescriptionAr}
            </p>

            <div className="mt-4 rounded-2xl border border-[#790D43]/12 bg-[#F8F9FC] p-4 text-xs leading-relaxed text-[#151515]/80">
              <strong className="block text-[#790D43]">
                تنويه حول ملف الكتاب:
              </strong>
              هذا الغلاف والملخص يمثلان محتوى تجريبياً لعرض تصميم قسم الكتب
              الإلكترونية. سيتم ربط رابط التحميل المباشر (PDF / ePub) من قاعدة
              بيانات Supabase عند رفع الكتب الفعلية.
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="min-h-[44px] rounded-xl border border-[#790D43]/20 px-5 py-2.5 text-sm text-[#151515] hover:bg-[#F8F9FC]"
              >
                إغلاق
              </button>
              <a
                href={ebook.downloadUrl}
                onClick={(e) => {
                  if (ebook.downloadUrl.startsWith("#")) {
                    e.preventDefault();
                    setPreviewOpen(false);
                  }
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
              >
                <span>جاهز للربط عند النشر</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
