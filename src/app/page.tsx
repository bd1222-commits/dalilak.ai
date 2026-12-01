import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { EbookCard } from "@/components/EbookCard";
import { HeroSearch } from "@/components/HeroSearch";
import { PromptCard } from "@/components/PromptCard";
import { ToolCard } from "@/components/ToolCard";
import { QUICK_CATEGORIES } from "@/data/tools";
import {
  getAllTools,
  getFeaturedEbooks,
  getFeaturedPrompts,
  getFeaturedTools,
  getSiteSettings,
} from "@/services/catalog";

export default async function HomePage() {
  const [allTools, featuredTools, featuredEbooks, featuredPrompts, siteSettings] =
    await Promise.all([
      getAllTools(),
      getFeaturedTools(),
      getFeaturedEbooks(),
      getFeaturedPrompts(),
      getSiteSettings(),
    ]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dalilak.ai";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteSettings.siteNameAr} – ${siteSettings.siteNameEn}`,
    url: siteUrl,
    inLanguage: "ar",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/tools?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* القسم الترحيبي والبحث Hero Section */}
      <section className="dalilak-hero-surface border-b border-[#790D43]/10 px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#790D43]/20 bg-[#FFFFFF] px-4 py-1.5 text-xs text-[#790D43] shadow-2xs">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {siteSettings.siteNameAr} – {siteSettings.siteNameEn} • دليل عربي
              منظم للأدوات والموارد
            </span>
          </div>

          <h1 className="font-foda mx-auto mt-5 max-w-3xl text-3xl leading-snug text-[#151515] sm:text-5xl sm:leading-tight">
            {siteSettings.heroTitleAr}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#151515]/80 sm:text-base sm:leading-loose">
            {siteSettings.heroDescriptionAr}
          </p>

          <HeroSearch />

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-[#151515]/70">تصنيفات سريعة:</span>
            {QUICK_CATEGORIES.map((tag) => (
              <Link
                key={tag}
                href={`/tools?tag=${encodeURIComponent(tag)}`}
                className="inline-flex min-h-[38px] items-center rounded-full border border-[#790D43]/15 bg-[#FFFFFF] px-4 py-1.5 text-xs text-[#151515] transition-colors hover:border-[#790D43] hover:bg-[#790D43] hover:text-[#FFFFFF]"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 1. قسم أدوات الذكاء الاصطناعي (3 بطاقات فقط) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs text-[#790D43]">
              مختارات من الدليل ({allTools.length} أداة)
            </span>
            <h2 className="font-foda mt-1 text-2xl text-[#151515] sm:text-3xl">
              أدوات الذكاء الاصطناعي
            </h2>
          </div>

          <Link
            href="/tools"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredTools.slice(0, 3).map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      </section>

      {/* 2. قسم الكتب الإلكترونية (3 بطاقات فقط) */}
      <section className="border-t border-[#790D43]/10 bg-[#FFFFFF]/65 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs text-[#790D43]">
                موارد تعليمية رقمية
              </span>
              <h2 className="font-foda mt-1 text-2xl text-[#151515] sm:text-3xl">
                الكتب الإلكترونية
              </h2>
            </div>

            <Link
              href="/ebooks"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredEbooks.slice(0, 3).map((ebook) => (
              <EbookCard key={ebook.id} ebook={ebook} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. قسم البرومبتات الجاهزة (3 بطاقات فقط) */}
      <section className="border-t border-[#790D43]/10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs text-[#790D43]">
                جاهزة للنسخ والاستخدام
              </span>
              <h2 className="font-foda mt-1 text-2xl text-[#151515] sm:text-3xl">
                البرومبتات الجاهزة
              </h2>
            </div>

            <Link
              href="/prompts"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
            >
              <span>عرض الكل</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {featuredPrompts.slice(0, 3).map((prompt) => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        </div>
      </section>

      {/* موضع إعلاني هادئ ومتجاوب */}
      <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <AdSlot slotName="home-bottom-banner" variant="banner" />
      </div>
    </>
  );
}
