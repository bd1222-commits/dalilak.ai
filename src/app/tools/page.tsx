import type { Metadata } from "next";
import React from "react";
import { AdSlot } from "@/components/AdSlot";
import { ToolsCatalogClient } from "@/components/ToolsCatalogClient";
import { getAllTools, getToolCategories } from "@/services/catalog";

export const metadata: Metadata = {
  title: "أدوات الذكاء الاصطناعي والفايب كودينغ (25 أداة)",
  description:
    "استكشف 25 أداة في الفايب كودينغ، الاستضافة وقواعد البيانات، التصميم، والأتمتة مع توضيح قيود الخطط المجانية ودعم اللغة العربية.",
};

interface ToolsPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    tag?: string;
  }>;
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const params = await searchParams;
  const [tools, categories] = await Promise.all([
    getAllTools(),
    getToolCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 space-y-2">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          القسم الأول • 25 أداة مصنّفة
        </span>
        <h1 className="font-foda text-3xl text-[#151515] sm:text-4xl">
          دليل أدوات الذكاء الاصطناعي وبناء المشاريع
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#151515]/80 sm:text-base">
          ابحث وصفِّ الأدوات حسب المجموعة أو نوع الخطة المجانية مع وضوح كامل حول
          الحاجة لبطاقة بنكية ودعم اللغة العربية.
        </p>
      </header>

      <ToolsCatalogClient
        tools={tools}
        categories={categories}
        initialQuery={params.q ?? ""}
        initialCategory={params.category ?? "all"}
        initialTag={params.tag ?? "all"}
      />

      <div className="mt-12">
        <AdSlot slotName="tools-bottom-banner" variant="banner" />
      </div>
    </div>
  );
}
