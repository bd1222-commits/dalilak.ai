"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { EbookCard } from "@/components/EbookCard";
import { EbookItem } from "@/types/catalog";

interface EbooksCatalogClientProps {
  ebooks: EbookItem[];
}

export function EbooksCatalogClient({ ebooks }: EbooksCatalogClientProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ebooks;
    return ebooks.filter(
      (book) =>
        book.titleAr.toLowerCase().includes(q) ||
        book.shortDescriptionAr.toLowerCase().includes(q) ||
        book.categoryAr.toLowerCase().includes(q)
    );
  }, [ebooks, query]);

  return (
    <div className="space-y-8">
      {/* شريط بحث بسيط ومباشر فقط */}
      <div className="mx-auto max-w-2xl">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-[#790D43]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن كتاب..."
            aria-label="ابحث عن كتاب"
            className="h-13 w-full rounded-2xl border border-[#790D43]/20 bg-[#FFFFFF] pr-12 pl-12 text-sm text-[#151515] shadow-xs placeholder:text-[#151515]/50 focus:border-[#790D43] focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="مسح البحث"
              className="absolute top-1/2 left-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-[#790D43] hover:bg-[#F2B99F]/30"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-10 text-center">
          <h3 className="font-foda text-xl text-[#151515]">
            لم يتم العثور على كتب مطابقة
          </h3>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
          >
            عرض جميع الكتب
          </button>
        </div>
      ) : (
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((ebook, index) => (
            <EbookCard key={ebook.id} ebook={ebook} variantIndex={index} />
          ))}
        </div>
      )}
    </div>
  );
}
