import type { Metadata } from "next";
import React from "react";
import { AdSlot } from "@/components/AdSlot";
import { PromptsCatalogClient } from "@/components/PromptsCatalogClient";
import { getAllPrompts } from "@/services/catalog";

export const metadata: Metadata = {
  title: "البرومبتات الجاهزة للاستخدام",
  description:
    "مجموعة من البرومبتات العربية الجاهزة للنسخ والاستخدام مع أدوات الذكاء الاصطناعي والفايب كودينغ.",
};

export default async function PromptsPage() {
  const prompts = await getAllPrompts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 space-y-2">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          القسم الثالث • أوامر جاهزة للنسخ
        </span>
        <h1 className="font-foda text-3xl text-[#151515] sm:text-4xl">
          البرومبتات الجاهزة
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#151515]/80 sm:text-base">
          برومبتات عملية مصممة للاستخدام المباشر في بناء المواقع، صناعة
          المحتوى، تصميم قواعد البيانات، والأتمتة.
        </p>
      </header>

      <PromptsCatalogClient prompts={prompts} />

      <div className="mt-12">
        <AdSlot slotName="prompts-bottom-banner" variant="banner" />
      </div>
    </div>
  );
}
