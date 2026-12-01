import React from "react";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  BookOpen,
  Cpu,
  Eye,
  TerminalSquare,
} from "lucide-react";
import { getAdminOverviewData } from "@/services/admin";

export default async function AdminHomePage() {
  const data = await getAdminOverviewData();

  const summaryCards = [
    {
      label: "عدد زيارات الموقع",
      value:
        data.visitorStats.totalVisits !== null
          ? data.visitorStats.totalVisits.toLocaleString("ar-EG")
          : "غير مربوط",
      sub: data.visitorStats.gaConnected
        ? `GA4 مفعّل (${data.visitorStats.gaMeasurementId})`
        : "إحصائيات قاعدة البيانات الفعلية",
      icon: Eye,
    },
    {
      label: "الأدوات المنشورة",
      value: `${data.publishedToolsCount} / ${data.toolsCount}`,
      sub: "أدوات الذكاء الاصطناعي",
      icon: Cpu,
    },
    {
      label: "البرومبتات المنشورة",
      value: `${data.publishedPromptsCount} / ${data.promptsCount}`,
      sub: "مكتبة البرومبتات الجاهزة",
      icon: TerminalSquare,
    },
    {
      label: "الكتب المنشورة",
      value: `${data.publishedEbooksCount} / ${data.ebooksCount}`,
      sub: "الموارد التعليمية الرقمية",
      icon: BookOpen,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            نظرة عامة على دليلك AI
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            ملخص مباشر لمحتوى الموقع وإحصائيات الزوار المسجّلة فعلياً.
          </p>
        </div>

        <Link
          href="/admin/homepage"
          className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#790D43] px-4 py-2 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
        >
          إدارة الواجهة الرئيسية
        </Link>
      </div>

      {/* بطاقات الإحصائيات المختصرة */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#790D43]/12 bg-[#FFFFFF] p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#151515]/70">{card.label}</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F2B99F]/35 text-[#790D43]">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="font-foda mt-3 text-2xl text-[#151515]">
                {card.value}
              </p>
              <p className="mt-1 text-[11px] text-[#790D43]/80">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* قسم إحصائيات الزوار (أرقام حقيقية فقط) */}
      <section className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 shadow-2xs">
        <div className="flex flex-col justify-between gap-2 border-b border-[#790D43]/10 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-5 w-5 text-[#790D43]" />
            <h2 className="font-foda text-lg text-[#151515]">
              إحصائيات الزوار
            </h2>
          </div>
          <span className="text-xs text-[#151515]/70">
            {data.visitorStats.gaConnected
              ? `Google Analytics 4 متصل (${data.visitorStats.gaMeasurementId})`
              : "يمكنك ربط Google Analytics 4 من صفحة الإعدادات"}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#F8F9FC] p-4">
            <span className="text-xs text-[#151515]/70">إجمالي الزيارات</span>
            <p className="font-foda mt-2 text-2xl text-[#151515]">
              {data.visitorStats.totalVisits !== null
                ? data.visitorStats.totalVisits.toLocaleString("ar-EG")
                : "لا توجد بيانات بعد"}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FC] p-4">
            <span className="text-xs text-[#151515]/70">
              الزيارات خلال آخر 7 أيام
            </span>
            <p className="font-foda mt-2 text-2xl text-[#151515]">
              {data.visitorStats.last7Days !== null
                ? data.visitorStats.last7Days.toLocaleString("ar-EG")
                : "لا توجد بيانات بعد"}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F8F9FC] p-4">
            <span className="text-xs text-[#151515]/70">
              الزيارات خلال آخر 30 يوماً
            </span>
            <p className="font-foda mt-2 text-2xl text-[#151515]">
              {data.visitorStats.last30Days !== null
                ? data.visitorStats.last30Days.toLocaleString("ar-EG")
                : "لا توجد بيانات بعد"}
            </p>
          </div>
        </div>
      </section>

      {/* ملخص بسيط لأحدث النشاطات */}
      <section className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 shadow-2xs">
        <div className="mb-4 flex items-center gap-2.5">
          <Activity className="h-5 w-5 text-[#790D43]" />
          <h2 className="font-foda text-lg text-[#151515]">أحدث النشاطات</h2>
        </div>

        {data.recentLogs.length === 0 ? (
          <p className="rounded-2xl bg-[#F8F9FC] p-4 text-xs text-[#151515]/70">
            لم يتم تسجيل نشاطات إدارية بعد. ستظهر هنا عمليات الإضافة والتعديل
            والنشر فور تنفيذها.
          </p>
        ) : (
          <ul className="divide-y divide-[#790D43]/10">
            {data.recentLogs.map((log) => (
              <li
                key={log.id}
                className="flex flex-col justify-between gap-1 py-3 text-xs sm:flex-row sm:items-center"
              >
                <div>
                  <span className="rounded-full bg-[#F2B99F]/35 px-2.5 py-0.5 text-[#790D43]">
                    {log.action}
                  </span>
                  <span className="mr-2 text-[#151515]">{log.entityTitle}</span>
                </div>
                <span className="text-[#151515]/60">
                  {new Date(log.createdAt).toLocaleString("ar-SA")}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
