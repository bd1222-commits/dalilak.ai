"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { PromptCard } from "@/components/PromptCard";
import { PromptItem } from "@/types/catalog";

interface PromptsCatalogClientProps {
  prompts: PromptItem[];
}

export function PromptsCatalogClient({ prompts }: PromptsCatalogClientProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return prompts;
    return prompts.filter(
      (p) =>
        p.titleAr.toLowerCase().includes(q) ||
        p.shortDescriptionAr.toLowerCase().includes(q) ||
        p.recommendedTool.toLowerCase().includes(q) ||
        p.categoryAr.toLowerCase().includes(q)
    );
  }, [prompts, query]);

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
            placeholder="ابحث عن برومبت أو أداة مناسبة..."
            aria-label="ابحث عن برومبت"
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
            لم يتم العثور على برومبتات مطابقة
          </h3>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
          >
            عرض جميع البرومبتات
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((prompt, index) => (
            <PromptCard key={prompt.id} prompt={prompt} variantIndex={index} />
          ))}
        </div>
      )}
    </div>
  );
}
