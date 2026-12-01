"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Cpu,
  ExternalLink,
  Home,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  Settings,
  Smartphone,
  TerminalSquare,
  X,
} from "lucide-react";
import { logoutAdminAction } from "@/app/admin/actions";
import { BrandMark } from "@/components/BrandMark";

interface AdminShellProps {
  adminEmail: string;
  children: React.ReactNode;
}

const sidebarLinks = [
  { href: "/admin", label: "الرئيسية", icon: LayoutDashboard, exact: true },
  { href: "/admin/tools", label: "الأدوات", icon: Cpu },
  { href: "/admin/prompts", label: "البرومبتات", icon: TerminalSquare },
  { href: "/admin/ebooks", label: "الكتب الإلكترونية", icon: BookOpen },
  {
    href: "/admin/homepage",
    label: "إدارة الواجهة الرئيسية",
    icon: LayoutTemplate,
  },
  {
    href: "/admin/pwa",
    label: "رسالة تثبيت التطبيق",
    icon: Smartphone,
  },
  { href: "/admin/settings", label: "الإعدادات", icon: Settings },
];

export function AdminShell({ adminEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav aria-label="قائمة لوحة التحكم" className="space-y-1.5">
      {sidebarLinks.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
              active
                ? "bg-[#790D43] text-[#FFFFFF] shadow-xs"
                : "text-[#151515]/85 hover:bg-[#F2B99F]/25 hover:text-[#790D43]"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC] text-[#151515]">
      <div className="flex min-h-screen">
        {/* القائمة الجانبية - سطح المكتب */}
        <aside className="hidden w-72 shrink-0 flex-col justify-between border-l border-[#790D43]/12 bg-[#FFFFFF] p-5 lg:flex">
          <div>
            <Link href="/admin" className="flex items-center gap-3 px-1 pb-6">
              <BrandMark className="h-10 w-10" />
              <div>
                <span className="font-foda block text-lg text-[#151515]">
                  دليلك <span className="text-[#790D43]">AI</span>
                </span>
                <span className="text-[11px] text-[#790D43]/80">
                  لوحة التحكم الإدارية
                </span>
              </div>
            </Link>

            {renderNavLinks()}
          </div>

          <div className="space-y-3 border-t border-[#790D43]/10 pt-4">
            <div className="rounded-xl bg-[#F8F9FC] px-3 py-2.5 text-xs">
              <span className="block text-[10px] text-[#151515]/60">
                المدير المسجّل
              </span>
              <span className="mt-0.5 block truncate text-[#151515]" dir="ltr">
                {adminEmail}
              </span>
            </div>

            <form action={logoutAdminAction}>
              <button
                type="submit"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] px-4 py-2 text-xs text-[#790D43] transition-colors hover:bg-[#790D43] hover:text-[#FFFFFF]"
              >
                <LogOut className="h-4 w-4" />
                <span>تسجيل الخروج</span>
              </button>
            </form>
          </div>
        </aside>

        {/* المحتوى الرئيسي */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#790D43]/10 bg-[#FFFFFF]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="فتح قائمة لوحة التحكم"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#790D43]/15 bg-[#F8F9FC] text-[#790D43] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <span className="font-foda text-base text-[#151515] sm:text-lg">
                إدارة منصة دليلك AI
              </span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 py-2 text-xs text-[#790D43] transition-colors hover:bg-[#790D43] hover:text-[#FFFFFF]"
            >
              <Home className="h-3.5 w-3.5" />
              <span>معاينة الموقع</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>

      {/* القائمة الجانبية للهواتف */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#151515]/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col justify-between bg-[#FFFFFF] p-5 shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-9 w-9" />
                  <span className="font-foda text-base text-[#151515]">
                    دليلك AI
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#151515]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderNavLinks(() => setDrawerOpen(false))}
            </div>

            <div className="border-t border-[#790D43]/10 pt-4">
              <form action={logoutAdminAction}>
                <button
                  type="submit"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] px-4 py-2 text-xs text-[#790D43]"
                >
                  <LogOut className="h-4 w-4" />
                  <span>تسجيل الخروج</span>
                </button>
              </form>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
