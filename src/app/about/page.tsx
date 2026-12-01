import type { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "تعرّف على رسالة منصة دليلك AI في مساعدة الجمهور العربي على اكتشاف أدوات الذكاء الاصطناعي والخطط المجانية بشفافية.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 sm:p-10">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          عن المنصة
        </span>
        <h1 className="font-foda mt-3 text-3xl text-[#151515]">
          من نحن — دليلك AI (DALILAK AI)
        </h1>
        <div className="mt-6 space-y-4 text-sm leading-loose text-[#151515]/85 sm:text-base">
          <p>
            <strong>دليلك AI</strong> هي منصة عربية متخصصة تهدف إلى تبسيط
            الوصول إلى أدوات الذكاء الاصطناعي، وأدوات الفايب كودينغ، والكتب
            الإلكترونية، والبرومبتات الجاهزة للشباب وصناع المحتوى والطلاب
            والمهتمين ببناء المواقع والتطبيقات.
          </p>
          <p>
            نلتزم بالشفافية الكاملة تجاه الخطط المجانية؛ فنحن نميّز بوضوح بين
            الأدوات المجانية بالكامل، والأدوات ذات الخطة المجانية الدائمة،
            والتجارب المؤقتة، مع بيان الحاجة إلى البطاقة البنكية ومدى دعم اللغة
            العربية وتاريخ آخر تحقق من البيانات.
          </p>
        </div>
        <div className="mt-8">
          <Link
            href="/tools"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] hover:bg-[#5E0933]"
          >
            استكشف الأدوات الآن
          </Link>
        </div>
      </article>
    </div>
  );
}
