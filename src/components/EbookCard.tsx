import React from "react";
import { BookOpen, Download } from "lucide-react";
import { EbookItem } from "@/types/catalog";

interface EbookCardProps {
  ebook: EbookItem;
}

function isValidDownloadUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith("#")) return false;
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  );
}

function RealisticBookCover({ ebook }: { ebook: EbookItem }) {
  const themeStyles: Record<
    EbookItem["coverTheme"],
    {
      bg: string;
      spine: string;
      accent: string;
      text: string;
      badge: string;
      border: string;
    }
  > = {
    burgundy: {
      bg: "bg-gradient-to-br from-[#790D43] via-[#680938] to-[#3B041F]",
      spine: "from-[#4A0627] via-[#8F1552] to-[#3B041F]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badge: "bg-[#FFFFFF]/15 text-[#F2B99F]",
      border: "border-[#F2B99F]/30",
    },
    peach: {
      bg: "bg-gradient-to-br from-[#F2B99F] via-[#EBB095] to-[#DF9A7C]",
      spine: "from-[#C88265] via-[#F5CBB8] to-[#B77256]",
      accent: "bg-[#790D43]",
      text: "text-[#151515]",
      badge: "bg-[#790D43] text-[#FFFFFF]",
      border: "border-[#790D43]/25",
    },
    ink: {
      bg: "bg-gradient-to-br from-[#151515] via-[#21151B] to-[#3D0A24]",
      spine: "from-[#0D0D0D] via-[#3A1728] to-[#151515]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badge: "bg-[#790D43] text-[#FFFFFF]",
      border: "border-[#F2B99F]/25",
    },
    split: {
      bg: "bg-gradient-to-br from-[#790D43] via-[#54092E] to-[#151515]",
      spine: "from-[#3D0621] via-[#790D43] to-[#151515]",
      accent: "bg-[#F2B99F]",
      text: "text-[#FFFFFF]",
      badge: "bg-[#F2B99F] text-[#151515]",
      border: "border-[#F2B99F]/30",
    },
  };

  const style = themeStyles[ebook.coverTheme] ?? themeStyles.burgundy;

  return (
    <div className="mx-auto w-full max-w-[240px]">
      {/* غلاف كتاب ثلاثي الأبعاد مع كعب جانبي وحواف صفحات */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-l-2xl rounded-r-md shadow-[0_14px_28px_rgba(21,21,21,0.16)] transition-transform duration-300 group-hover:-translate-y-1">
        {/* كعب الكتاب على اليمين (RTL) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 right-0 bottom-0 z-20 w-4 bg-gradient-to-l ${style.spine} shadow-[inset_-2px_0_4px_rgba(0,0,0,0.28)]`}
        />

        {ebook.coverImageUrl ? (
          <div className="relative h-full w-full bg-[#F8F9FC] pr-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ebook.coverImageUrl}
              alt={ebook.titleAr}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            className={`relative flex h-full w-full flex-col justify-between p-2.5 pr-5 sm:p-5 sm:pr-7 ${style.bg} ${style.text}`}
          >
            {/* زخرفة هندسية ناعمة لغلاف الكتاب */}
            <div
              className={`pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full opacity-20 ${style.accent}`}
            />
            <div
              className={`pointer-events-none absolute -bottom-12 -left-6 h-28 w-28 rounded-full opacity-15 ${style.accent}`}
            />

            {/* إطار داخلي يحاكي طباعة الأغلفة الاحترافية */}
            <div
              className={`relative z-10 flex h-full flex-col justify-between rounded-xl border p-2 sm:p-3.5 ${style.border}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span
                  className={`max-w-full truncate rounded-full px-2 py-0.5 text-[9px] sm:px-2.5 sm:text-[10px] ${style.badge}`}
                >
                  {ebook.categoryAr}
                </span>
                <BookOpen className="hidden h-4 w-4 opacity-80 sm:block" />
              </div>

              <div className="my-auto py-1.5 sm:py-3">
                <div className={`mb-1.5 h-1 w-8 rounded-full sm:mb-2.5 sm:w-10 ${style.accent}`} />
                <h4 className="font-foda line-clamp-3 text-xs leading-snug text-current sm:text-lg">
                  {ebook.titleAr}
                </h4>
              </div>

              <div className="flex items-center justify-between border-t border-current/15 pt-1.5 text-[9px] opacity-85 sm:pt-2.5 sm:text-[10px]">
                <span>دليلك AI</span>
                <span className="truncate">{ebook.pagesLabelAr || "كتاب إلكتروني"}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function EbookCard({ ebook }: EbookCardProps) {
  const hasValidDownload = isValidDownloadUrl(ebook.downloadUrl);

  return (
    <article className="dalilak-card group flex h-full min-w-0 flex-col justify-between overflow-hidden break-words p-2.5 sm:p-5">
      <div className="min-w-0">
        <RealisticBookCover ebook={ebook} />

        <div className="mt-3 text-center sm:mt-5 sm:text-right">
          <span className="inline-block max-w-full truncate rounded-full bg-[#F2B99F]/35 px-2.5 py-0.5 text-[10px] text-[#790D43] sm:px-3 sm:py-1 sm:text-[11px]">
            {ebook.categoryAr}
          </span>

          <h3 className="font-foda mt-2 text-xs text-[#151515] sm:mt-3 sm:text-lg">
            {ebook.titleAr}
          </h3>

          {ebook.shortDescriptionAr && (
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#151515]/80 sm:mt-2 sm:text-sm">
              {ebook.shortDescriptionAr}
            </p>
          )}
        </div>
      </div>

      {/* زر أساسي وحيد: تحميل الكتاب */}
      <div className="mt-3 pt-1 sm:mt-5 sm:pt-2">
        {hasValidDownload ? (
          <a
            href={ebook.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#790D43] px-2.5 py-2 text-[11px] text-[#FFFFFF] transition-colors hover:bg-[#5E0933] sm:min-h-[44px] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Download className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>تحميل الكتاب</span>
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex min-h-[40px] w-full cursor-not-allowed items-center justify-center rounded-xl border border-[#790D43]/15 bg-[#F8F9FC] px-2 py-2 text-center text-[10px] text-[#151515]/55 sm:min-h-[44px] sm:px-4 sm:text-xs"
          >
            رابط التحميل غير متاح حالياً
          </span>
        )}
      </div>
    </article>
  );
}
