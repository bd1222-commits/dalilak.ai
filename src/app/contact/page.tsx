import type { Metadata } from "next";
import React from "react";
import { Mail, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: "قنوات التواصل مع فريق دليلك AI لاقتراح أدوات أو تحديث بيانات الخطط.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 sm:p-10">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          تواصل معنا
        </span>
        <h1 className="font-foda mt-3 text-3xl text-[#151515]">
          هل لديك اقتراح أداة أو تحديث لخطة مجانية؟
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#151515]/80 sm:text-base">
          يسعدنا استقبال ملاحظاتكم حول دقة قيود الخطط المجانية أو اقتراحاتكم
          للأدوات والكتب والبرومبتات.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#790D43]/12 bg-[#F8F9FC] p-5">
            <Mail className="h-5 w-5 text-[#790D43]" />
            <h2 className="font-foda mt-3 text-lg text-[#151515]">
              البريد الإلكتروني
            </h2>
            <p className="mt-1 text-sm text-[#790D43]" dir="ltr">
              contact@dalilak.ai
            </p>
          </div>

          <div className="rounded-2xl border border-[#790D43]/12 bg-[#F8F9FC] p-5">
            <MessageSquare className="h-5 w-5 text-[#790D43]" />
            <h2 className="font-foda mt-3 text-lg text-[#151515]">
              تحديث بيانات الأدوات
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#151515]/75">
              يمكنك مراسلتنا لاقتراح أدوات جديدة أو الإبلاغ عن أي تحديث في خطط
              الأدوات المجانية.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
