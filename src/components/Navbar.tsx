"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SiteSettings } from "@/types/catalog";

const navItems = [
  { href: "/", label: "الرئيسية" },
  { href: "/tools", label: "أدوات الذكاء الاصطناعي" },
  { href: "/ebooks", label: "الكتب الإلكترونية" },
  { href: "/prompts", label: "البرومبتات الجاهزة" },
];

interface NavbarProps {
  siteSettings?: SiteSettings;
}

export function Navbar({ siteSettings }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/tools?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/tools");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#790D43]/10 bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* شعار واسم الموقع */}
        <Link
          href="/"
          className="flex items-center gap-3 focus:outline-none"
          onClick={() => setMobileMenuOpen(false)}
        >
          {siteSettings?.siteLogoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={siteSettings.siteLogoUrl}
              alt={siteSettings.siteNameAr}
              className="h-10 w-10 rounded-xl object-contain sm:h-11 sm:w-11"
            />
          ) : (
            <BrandMark className="h-10 w-10 sm:h-11 sm:w-11" />
          )}
          <div className="flex flex-col leading-tight">
            <span className="font-foda text-lg text-[#151515] sm:text-xl">
              {siteSettings?.siteNameAr ?? (
                <>
                  دليلك <span className="text-[#790D43]">AI</span>
                </>
              )}
            </span>
            <span className="text-[11px] tracking-wider text-[#790D43]/80">
              {siteSettings?.siteNameEn ?? "DALILAK AI"}
            </span>
          </div>
        </Link>

        {/* روابط التنقل - سطح المكتب */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-4 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-[#790D43] text-[#FFFFFF]"
                    : "text-[#151515] hover:bg-[#F2B99F]/25 hover:text-[#790D43]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* أيقونة البحث وزر القائمة للهاتف */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="فتح البحث عن أداة"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#790D43]/15 bg-[#F8F9FC] text-[#790D43] transition-colors hover:bg-[#790D43] hover:text-[#FFFFFF]"
          >
            {searchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#790D43]/15 bg-[#FFFFFF] text-[#151515] transition-colors hover:border-[#790D43] hover:text-[#790D43] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* شريط بحث سريع منسدل */}
      {searchOpen && (
        <div className="border-t border-[#790D43]/10 bg-[#F8F9FC] px-4 py-3 sm:px-6">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-3xl items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#790D43]/70" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن أداة أو خدمة..."
                autoFocus
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] pr-10 pl-4 text-sm text-[#151515] placeholder:text-[#151515]/50 focus:border-[#790D43] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 shrink-0 rounded-xl bg-[#790D43] px-5 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
            >
              بحث
            </button>
          </form>
        </div>
      )}

      {/* قائمة الهاتف المتجاوبة */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الهاتف"
          className="border-t border-[#790D43]/10 bg-[#FFFFFF] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-[#790D43] text-[#FFFFFF]"
                      : "bg-[#F8F9FC] text-[#151515] hover:bg-[#F2B99F]/30 hover:text-[#790D43]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
