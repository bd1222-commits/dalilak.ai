import type { Metadata } from "next";
import React from "react";
import { ArrowLeft, Send } from "lucide-react";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description:
    "تواصل مع فريق دليلك AI عبر تليجرام لاقتراح أدوات جديدة أو إرسال ملاحظاتك.",
};

const TELEGRAM_CONTACT_URL = "https://t.me/a_35bd";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 sm:p-10">
        <span className="inline-block rounded-full bg-[#F2B99F]/40 px-3.5 py-1 text-xs text-[#790D43]">
          تواصل معنا
        </span>
        <h1 className="font-foda mt-3 text-3xl text-[#151515]">
          هل لديك اقتراح أداة أو ملاحظة؟
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#151515]/80 sm:text-base">
          يسعدنا تواصلك المباشر معنا عبر تليجرام لاقتراح أدوات جديدة أو الإبلاغ
          عن أي تحديث في خطط الأدوات أو إرسال استفساراتك.
        </p>

        <div className="mt-8 rounded-2xl border border-[#790D43]/12 bg-[#F8F9FC] p-6">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#790D43] text-[#FFFFFF]">
                <Send className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-foda text-lg text-[#151515]">
                  التواصل المباشر عبر تليجرام
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#151515]/75">
                  اضغط على الزر لفتح المحادثة مباشرة عبر حسابنا الرسمي على
                  تليجرام.
                </p>
              </div>
            </div>

            <a
              href={TELEGRAM_CONTACT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933] sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>تواصل عبر تليجرام</span>
              <ArrowLeft className="h-4 w-4" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
