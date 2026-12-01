import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Languages,
  ShieldAlert,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { ToolCard } from "@/components/ToolCard";
import { ToolLogo } from "@/components/ToolLogo";
import { getAllTools, getToolBySlug } from "@/services/catalog";

interface ToolDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const tools = await getAllTools();
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({
  params,
}: ToolDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = await getToolBySlug(slug);
  if (!tool) {
    return { title: "الأداة غير موجودة" };
  }

  return {
    title: `${tool.name} — تفاصيل الخطة المجانية والمزايا`,
    description: `${tool.shortDescriptionAr} (${tool.freePlanType} • ${tool.requiresCard})`,
  };
}

export default async function ToolDetailPage({ params }: ToolDetailPageProps) {
  const { slug } = await params;
  const [tool, allTools] = await Promise.all([
    getToolBySlug(slug),
    getAllTools(),
  ]);

  if (!tool) {
    notFound();
  }

  const relatedTools = allTools
    .filter((t) => t.categorySlug === tool.categorySlug && t.slug !== tool.slug)
    .slice(0, 3);

  const outboundUrl = tool.affiliateUrl || tool.officialUrl;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: tool.categoryNameAr,
    description: tool.shortDescriptionAr,
    url: tool.officialUrl,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* مسار العودة */}
      <nav aria-label="مسار التنقل" className="mb-6">
        <Link
          href="/tools"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#790D43]/15 bg-[#FFFFFF] px-4 py-2 text-xs text-[#790D43] hover:bg-[#F2B99F]/25"
        >
          <ArrowRight className="h-4 w-4" />
          <span>العودة إلى دليل الأدوات</span>
        </Link>
      </nav>

      {/* بطاقة تفاصيل الأداة */}
      <article className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#790D43]/10 pb-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4 sm:items-center">
            <ToolLogo slug={tool.slug} name={tool.name} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#F2B99F]/40 px-3 py-1 text-xs text-[#790D43]">
                  {tool.categoryNameAr}
                </span>
                <span className="rounded-full bg-[#790D43] px-3 py-1 text-xs text-[#FFFFFF]">
                  {tool.freePlanType}
                </span>
              </div>
              <h1 className="font-foda mt-2 text-2xl text-[#151515] sm:text-4xl">
                {tool.name}
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <a
              href={outboundUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#790D43] px-6 py-3 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
            >
              <span>زيارة الموقع الرسمي للأداة</span>
              <ExternalLink className="h-4 w-4" />
            </a>
            {tool.affiliateUrl && (
              <span className="text-[11px] text-[#151515]/60">
                قد يحتوي الرابط على رابط إحالة يدعم استمرار المنصة مجاناً.
              </span>
            )}
          </div>
        </div>

        {/* الوصف والنظرة العامة */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h2 className="font-foda text-xl text-[#151515]">
                عن أداة {tool.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#151515]/85 sm:text-base">
                {tool.shortDescriptionAr}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#151515]/80">
                {tool.detailedOverviewAr}
              </p>
            </div>

            <div>
              <h3 className="font-foda text-lg text-[#151515]">
                أبرز المزايا المتاحة
              </h3>
              <ul className="mt-3 space-y-2.5">
                {tool.freePlanFeaturesAr.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[#151515]/85"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#790D43]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* بطاقة تدقيق الخطة المجانية */}
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#790D43]/15 bg-[#F8F9FC] p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-foda text-lg text-[#151515]">
                  بطاقة الخطة المجانية
                </h2>
                {tool.isDemoData && (
                  <span className="rounded-full bg-[#F2B99F]/50 px-2.5 py-0.5 text-[11px] text-[#790D43]">
                    بيانات تجريبية
                  </span>
                )}
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 border-b border-[#790D43]/10 pb-2.5">
                  <dt className="text-[#151515]/70">نوع الخطة:</dt>
                  <dd className="text-[#790D43]">{tool.freePlanType}</dd>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[#790D43]/10 pb-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[#151515]/70">
                    <CreditCard className="h-4 w-4 text-[#790D43]" />
                    البطاقة البنكية:
                  </dt>
                  <dd className="text-[#151515]">{tool.requiresCard}</dd>
                </div>

                <div className="flex items-center justify-between gap-2 border-b border-[#790D43]/10 pb-2.5">
                  <dt className="inline-flex items-center gap-1.5 text-[#151515]/70">
                    <Languages className="h-4 w-4 text-[#790D43]" />
                    دعم العربية:
                  </dt>
                  <dd className="text-left text-[#151515]">
                    {tool.arabicSupportAr}
                  </dd>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <dt className="inline-flex items-center gap-1.5 text-[#151515]/70">
                    <CalendarCheck className="h-4 w-4 text-[#790D43]" />
                    آخر تحقق:
                  </dt>
                  <dd className="text-[#151515]">{tool.lastVerifiedAt}</dd>
                </div>
              </dl>

              <div className="mt-4 rounded-xl border border-[#790D43]/12 bg-[#FFFFFF] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs text-[#790D43]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>حدود الاستخدام والقيود:</span>
                </div>
                <p className="text-xs leading-relaxed text-[#151515]/80">
                  {tool.freePlanLimitsAr}
                </p>
              </div>
            </div>

            <AdSlot slotName="tool-detail-inline" variant="inline" />
          </aside>
        </div>
      </article>

      {/* أدوات مشابهة */}
      {relatedTools.length > 0 && (
        <section className="mt-12">
          <h2 className="font-foda mb-5 text-2xl text-[#151515]">
            أدوات أخرى في نفس المجموعة
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
