import type { Metadata } from "next";
import React from "react";
import { AdSlot } from "@/components/AdSlot";
import { EbooksCatalogClient } from "@/components/EbooksCatalogClient";
import { getAllEbooks } from "@/services/catalog";

export const metadata: Metadata = {
  title: "الكتب الإلكترونية والموارد الرقمية",
  description:
    "مكتبة الكتب الإلكترونية والأدلة التطبيقية العربية لتعلم الفايب كودينغ واستخدام أدوات الذكاء الاصطناعي المجانية.",
};

export default async function EbooksPage() {
  const ebooks = await getAllEbooks();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <header className="mb-8 space-y-2">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          القسم الثاني • الموارد التعليمية
        </span>
        <h1 className="font-foda text-3xl text-[#151515] sm:text-4xl">
          الكتب الإلكترونية والأدلة التطبيقية
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-[#151515]/80 sm:text-base">
          كتب ومذكرات رقمية مركّزة تساعدك على الانتقال من استكشاف الأدوات إلى
          بناء مشاريع حقيقية. (الأغلفة والملخصات المعروضة نماذج تجريبية للتصميم).
        </p>
      </header>

      <EbooksCatalogClient ebooks={ebooks} />

      <div className="mt-12">
        <AdSlot slotName="ebooks-bottom-banner" variant="banner" />
      </div>
    </div>
  );
}
