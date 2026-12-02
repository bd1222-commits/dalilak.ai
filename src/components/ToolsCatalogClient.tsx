"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ToolCard } from "@/components/ToolCard";
import { ToolCategory, ToolItem } from "@/types/catalog";

interface ToolsCatalogClientProps {
  tools: ToolItem[];
  categories: ToolCategory[];
  initialQuery?: string;
  initialCategory?: string;
  initialTag?: string;
}

export function ToolsCatalogClient({
  tools,
  categories,
  initialQuery = "",
  initialCategory = "all",
  initialTag = "all",
}: ToolsCatalogClientProps) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedTag, setSelectedTag] = useState(initialTag);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return tools
      .filter((tool) => {
        const matchesQuery =
          !q ||
          tool.name.toLowerCase().includes(q) ||
          tool.shortDescriptionAr.toLowerCase().includes(q) ||
          tool.categoryNameAr.toLowerCase().includes(q) ||
          tool.quickTags.some((tag) => tag.toLowerCase().includes(q));

        const matchesCategory =
          selectedCategory === "all" || tool.categorySlug === selectedCategory;

        const matchesTag =
          selectedTag === "all" ||
          tool.quickTags.includes(selectedTag as ToolItem["quickTags"][number]);

        return matchesQuery && matchesCategory && matchesTag;
      })
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [tools, searchQuery, selectedCategory, selectedTag]);

  const showGrouped =
    selectedCategory === "all" &&
    selectedTag === "all" &&
    searchQuery.trim() === "";

  const clearAll = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedTag("all");
  };

  return (
    <div className="space-y-8">
      {/* شريط بحث بسيط ومباشر فقط */}
      <div className="mx-auto max-w-2xl">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-[#790D43]" />
          <input
            id="tools-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن أداة..."
            aria-label="ابحث عن أداة"
            className="h-13 w-full rounded-2xl border border-[#790D43]/20 bg-[#FFFFFF] pr-12 pl-12 text-sm text-[#151515] shadow-xs placeholder:text-[#151515]/50 focus:border-[#790D43] focus:outline-none sm:text-base"
          />
          {(searchQuery || selectedCategory !== "all" || selectedTag !== "all") && (
            <button
              type="button"
              onClick={clearAll}
              aria-label="مسح البحث"
              className="absolute top-1/2 left-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl text-[#790D43] hover:bg-[#F2B99F]/30"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* عرض الأدوات */}
      {filteredTools.length === 0 ? (
        <div className="rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-10 text-center">
          <h3 className="font-foda text-xl text-[#151515]">
            لم يتم العثور على أدوات مطابقة
          </h3>
          <p className="mt-2 text-sm text-[#151515]/70">
            جرّب البحث باسم أداة أخرى أو عرض جميع الأدوات.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
          >
            عرض جميع الأدوات
          </button>
        </div>
      ) : showGrouped ? (
        <div className="space-y-12">
          {categories.map((category, idx) => {
            const groupTools = filteredTools.filter(
              (t) => t.categorySlug === category.slug
            );
            if (groupTools.length === 0) return null;

            return (
              <section key={category.slug} id={category.slug} className="space-y-5">
                <div className="border-b border-[#790D43]/12 pb-3">
                  <span className="text-xs text-[#790D43]">
                    المجموعة {idx + 1}
                  </span>
                  <h2 className="font-foda mt-1 text-2xl text-[#151515]">
                    {category.nameAr}
                  </h2>
                  <p className="mt-1 text-sm text-[#151515]/75">
                    {category.descriptionAr}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                  {groupTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}
    </div>
  );
}
