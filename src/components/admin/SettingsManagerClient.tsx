"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Save } from "lucide-react";
import { saveSiteSettingsAction } from "@/app/admin/actions";
import { MediaUploadInput } from "@/components/admin/MediaUploadInput";
import { SiteSettings } from "@/types/catalog";

interface SettingsManagerClientProps {
  initialSettings: SiteSettings;
}

export function SettingsManagerClient({
  initialSettings,
}: SettingsManagerClientProps) {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);

    const fd = new FormData();
    fd.append("site_name_ar", form.siteNameAr);
    fd.append("site_name_en", form.siteNameEn);
    fd.append("site_logo_url", form.siteLogoUrl ?? "");
    fd.append("site_description_ar", form.siteDescriptionAr);
    fd.append("hero_title_ar", form.heroTitleAr);
    fd.append("hero_description_ar", form.heroDescriptionAr);
    fd.append("contact_email", form.contactEmail);
    fd.append("contact_url", form.contactUrl);
    fd.append("twitter_url", form.twitterUrl);
    fd.append("telegram_url", form.telegramUrl);
    fd.append("ga_measurement_id", form.gaMeasurementId);

    const res = await saveSiteSettingsAction(fd);
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            الإعدادات العامة للموقع
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            إدارة بيانات الهوية الأساسية وروابط التواصل وربط Google Analytics 4.
          </p>
        </div>

        <Link
          href="/admin/pwa"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#790D43]/25 bg-[#FFFFFF] px-4 py-2 text-xs text-[#790D43] hover:bg-[#F2B99F]/25"
        >
          <span>إعدادات رسالة تثبيت PWA</span>
          <ArrowLeft className="h-3.5 w-3.5" />
        </Link>
      </div>

      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 text-xs ${
            feedback.ok
              ? "border-[#790D43]/20 bg-[#FFFFFF] text-[#790D43]"
              : "border-[#790D43]/30 bg-[#F2B99F]/35 text-[#790D43]"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback.message}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-[#151515]">
              اسم الموقع بالعربية *
            </label>
            <input
              type="text"
              required
              value={form.siteNameAr}
              onChange={(e) => setForm({ ...form, siteNameAr: e.target.value })}
              className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#151515]">
              الاسم بالإنجليزية
            </label>
            <input
              type="text"
              dir="ltr"
              value={form.siteNameEn}
              onChange={(e) => setForm({ ...form, siteNameEn: e.target.value })}
              className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>

        <MediaUploadInput
          label="شعار الموقع (اختياري — يُعرض الشعار الافتراضي عند تركه فارغاً)"
          name="site_logo_url"
          folder="brand"
          value={form.siteLogoUrl ?? ""}
          onChange={(url) => setForm({ ...form, siteLogoUrl: url || null })}
        />

        <div>
          <label className="mb-1.5 block text-xs text-[#151515]">
            وصف المنصة في التذييل *
          </label>
          <textarea
            required
            rows={2}
            value={form.siteDescriptionAr}
            onChange={(e) =>
              setForm({ ...form, siteDescriptionAr: e.target.value })
            }
            className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div className="border-t border-[#790D43]/10 pt-4">
          <h2 className="font-foda mb-3 text-base text-[#151515]">
            نصوص القسم الرئيسي بالواجهة (Hero)
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                العنوان الرئيسي *
              </label>
              <input
                type="text"
                required
                value={form.heroTitleAr}
                onChange={(e) =>
                  setForm({ ...form, heroTitleAr: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                الوصف الترحيبي *
              </label>
              <textarea
                required
                rows={2}
                value={form.heroDescriptionAr}
                onChange={(e) =>
                  setForm({ ...form, heroDescriptionAr: e.target.value })
                }
                className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[#790D43]/10 pt-4">
          <h2 className="font-foda mb-3 text-base text-[#151515]">
            روابط التواصل وقياس الزوار (GA4)
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                البريد الإلكتروني للتواصل
              </label>
              <input
                type="email"
                dir="ltr"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm({ ...form, contactEmail: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                معرف Google Analytics 4 (اختياري)
              </label>
              <input
                type="text"
                dir="ltr"
                placeholder="G-XXXXXXXXXX"
                value={form.gaMeasurementId}
                onChange={(e) =>
                  setForm({ ...form, gaMeasurementId: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                رابط حساب X / تويتر (اختياري)
              </label>
              <input
                type="url"
                dir="ltr"
                value={form.twitterUrl}
                onChange={(e) =>
                  setForm({ ...form, twitterUrl: e.target.value })
                }
                placeholder="https://x.com/..."
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                رابط قناة تيليجرام (اختياري)
              </label>
              <input
                type="url"
                dir="ltr"
                value={form.telegramUrl}
                onChange={(e) =>
                  setForm({ ...form, telegramUrl: e.target.value })
                }
                placeholder="https://t.me/..."
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{busy ? "جاري الحفظ..." : "حفظ الإعدادات العامة"}</span>
        </button>
      </form>
    </div>
  );
}
