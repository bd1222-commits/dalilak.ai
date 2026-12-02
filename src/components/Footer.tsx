import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { SiteSettings } from "@/types/catalog";

interface FooterProps {
  siteSettings?: SiteSettings;
}

export function Footer({ siteSettings }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[#790D43]/12 bg-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* الهوية والوصف */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              {siteSettings?.siteLogoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={siteSettings.siteLogoUrl}
                  alt={siteSettings.siteNameAr}
                  className="h-11 w-11 rounded-xl object-contain"
                />
              ) : (
                <BrandMark className="h-11 w-11" />
              )}
              <div className="flex flex-col leading-tight">
                <span className="font-foda text-xl text-[#151515]">
                  {siteSettings?.siteNameAr ?? (
                    <>
                      دليلك <span className="text-[#790D43]">AI</span>
                    </>
                  )}
                </span>
                <span className="text-xs tracking-wider text-[#790D43]/80">
                  {siteSettings?.siteNameEn ?? "DALILAK AI"}
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#151515]/80">
              {siteSettings?.siteDescriptionAr ??
                "منصة عربية متخصصة في اكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والكتب والبرومبتات الجاهزة، مع توضيح المزايا والقيود الحقيقية للخطط المجانية بعيداً عن الوعود المضللة."}
            </p>
          </div>

          {/* روابط الأقسام الرئيسية */}
          <div className="md:col-span-4">
            <h3 className="font-foda text-base text-[#151515]">
              الأقسام الرئيسية
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/tools"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  أدوات الذكاء الاصطناعي
                </Link>
              </li>
              <li>
                <Link
                  href="/ebooks"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  الكتب الإلكترونية
                </Link>
              </li>
              <li>
                <Link
                  href="/prompts"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  البرومبتات الجاهزة
                </Link>
              </li>
            </ul>
          </div>

          {/* روابط المعلومات والخصوصية */}
          <div className="md:col-span-3">
            <h3 className="font-foda text-base text-[#151515]">عن المنصة</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                >
                  تواصل معنا
                </Link>
              </li>
              {siteSettings?.telegramUrl && (
                <li>
                  <a
                    href={siteSettings.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                  >
                    قناة التليجرام
                  </a>
                </li>
              )}
              {siteSettings?.twitterUrl && (
                <li>
                  <a
                    href={siteSettings.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#151515]/80 transition-colors hover:text-[#790D43]"
                  >
                    حساب X (تويتر)
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* شريط الحقوق */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#790D43]/10 pt-6 text-xs text-[#151515]/70 sm:flex-row">
          <p>© {new Date().getFullYear()} دليلك AI – DALILAK AI. جميع الحقوق محفوظة.</p>
          <Link
            href="/admin/login"
            className="transition-colors hover:text-[#790D43]"
          >
            موجّه لصنّاع المحتوى والطلاب والمطورين العرب
          </Link>
        </div>
      </div>
    </footer>
  );
}
