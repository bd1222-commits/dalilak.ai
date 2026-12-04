import React from "react";
import { BookOpen, Download } from "lucide-react";
import { getEditorialCardTheme } from "@/components/EditorialIllustrations";
import { EbookItem } from "@/types/catalog";

interface EbookCardProps {
  ebook: EbookItem;
  variantIndex?: number;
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

function RealisticBookCover({
  ebook,
  isDarkCard,
}: {
  ebook: EbookItem;
  isDarkCard: boolean;
}) {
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
      {/* غلاف كتاب ثلاثي الأبعاد مع كعب جانبي وحفاظ كامل على المقاس */}
      <div
        className={`relative aspect-[3/4] w-full overflow-hidden rounded-l-2xl rounded-r-md border-2 transition-transform duration-300 group-hover:-translate-y-1 ${
          isDarkCard
            ? "border-[#FFFFFF]/25 shadow-[0_12px_24px_rgba(0,0,0,0.35)]"
            : "border-[#151515] shadow-[0_12px_24px_rgba(21,21,21,0.16)]"
        }`}
      >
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
            className={`relative flex h-full w-full flex-col justify-between p-5 pr-7 ${style.bg} ${style.text}`}
          >
            <div
              className={`pointer-events-none absolute -top-10 -left-10 h-32 w-32 rounded-full opacity-20 ${style.accent}`}
            />
            <div
              className={`pointer-events-none absolute -bottom-12 -left-6 h-28 w-28 rounded-full opacity-15 ${style.accent}`}
            />

            <div
              className={`relative z-10 flex h-full flex-col justify-between rounded-xl border p-3.5 ${style.border}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] ${style.badge}`}
                >
                  {ebook.categoryAr}
                </span>
                <BookOpen className="h-4 w-4 opacity-80" />
              </div>

              <div className="my-auto py-3">
                <div className={`mb-2.5 h-1 w-10 rounded-full ${style.accent}`} />
                <h4 className="font-foda text-lg leading-snug text-current">
                  {ebook.titleAr}
                </h4>
              </div>

              <div className="flex items-center justify-between border-t border-current/15 pt-2.5 text-[10px] opacity-85">
                <span>دليلك AI</span>
                <span>{ebook.pagesLabelAr || "كتاب إلكتروني"}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function EbookCard({ ebook, variantIndex }: EbookCardProps) {
  const hasValidDownload = isValidDownloadUrl(ebook.downloadUrl);
  const theme = getEditorialCardTheme(
    variantIndex ?? ebook.sortOrder ?? ebook.titleAr
  );

  return (
    <article
      className={`group flex h-full flex-col justify-between rounded-[28px] border-2 border-[#151515] p-4 shadow-[0_6px_0_#151515] transition-transform duration-200 hover:-translate-y-0.5 sm:p-5 ${theme.surfaceClass}`}
    >
      <div>
        <RealisticBookCover ebook={ebook} isDarkCard={theme.isDark} />

        <div className="mt-3.5 text-center sm:text-right">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] ${theme.badgeClass}`}
            >
              {ebook.categoryAr}
            </span>
          </div>

          <h3 className="mt-2">
            <span
              className={`font-foda inline-block max-w-full rounded-xl px-3 py-1 text-base leading-snug sm:text-lg ${theme.titleBgClass} ${theme.titleTextClass}`}
            >
              {ebook.titleAr}
            </span>
          </h3>

          {ebook.shortDescriptionAr && (
            <p
              className={`mt-2 line-clamp-2 text-sm leading-relaxed ${theme.bodyTextClass}`}
            >
              {ebook.shortDescriptionAr}
            </p>
          )}
        </div>
      </div>

      {/* زر أساسي وحيد: تحميل الكتاب */}
      <div className="mt-3.5 border-t border-current/12 pt-3">
        {hasValidDownload ? (
          <a
            href={ebook.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${theme.primaryBtnClass}`}
          >
            <Download className="h-4 w-4" />
            <span>تحميل الكتاب</span>
          </a>
        ) : (
          <span
            aria-disabled="true"
            className={`inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center rounded-full border px-4 py-2 text-xs ${theme.infoBoxClass}`}
          >
            رابط التحميل غير متاح حالياً
          </span>
        )}
      </div>
    </article>
  );
}
