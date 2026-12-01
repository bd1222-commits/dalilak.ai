import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية واستخدام البيانات والإعلانات في منصة دليلك AI.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 sm:p-10">
        <h1 className="font-foda text-3xl text-[#151515]">سياسة الخصوصية</h1>
        <div className="mt-6 space-y-4 text-sm leading-loose text-[#151515]/85">
          <p>
            تحترم منصة <strong>دليلك AI – DALILAK AI</strong> خصوصية الزوار،
            ولا تطلب تسجيل حساب لتصفح الأدوات أو نسخ البرومبتات.
          </p>
          <p>
            قد يعتمد الموقع على إعلانات غير متطفلة (مثل شبكة Adsterra) وروابط
            إحالة لبعض الأدوات لدعم استمرارية تشغيل المنصة وتحديث محتواها مجاناً
            للزوار.
          </p>
          <p>
            عند تفعيل إحصائيات الزوار مستقبلاً عبر Supabase، تُجمع مؤشرات زيارة
            عامة لتحسين جودة الدليل دون بيع أي بيانات شخصية لأطراف ثالثة.
          </p>
        </div>
      </article>
    </div>
  );
}
