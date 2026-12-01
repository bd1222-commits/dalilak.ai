"use client";

import React, { useState } from "react";
import { CheckCircle2, Download, Save, Smartphone } from "lucide-react";
import { savePwaSettingsAction } from "@/app/admin/actions";
import { BrandMark } from "@/components/BrandMark";
import { PwaInstallSettings } from "@/types/catalog";

interface PwaManagerClientProps {
  initialSettings: PwaInstallSettings;
}

export function PwaManagerClient({ initialSettings }: PwaManagerClientProps) {
  const [form, setForm] = useState<PwaInstallSettings>(initialSettings);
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
    fd.append("is_enabled", String(form.isEnabled));
    fd.append("title_ar", form.titleAr);
    fd.append("description_ar", form.descriptionAr);
    fd.append("install_button_text_ar", form.installButtonTextAr);
    fd.append("dismiss_button_text_ar", form.dismissButtonTextAr);
    fd.append("delay_seconds", String(form.delaySeconds));
    fd.append("max_impressions", String(form.maxImpressions));
    fd.append("ios_instructions_ar", form.iosInstructionsAr);

    const res = await savePwaSettingsAction(fd);
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
          إدارة رسالة تثبيت التطبيق (PWA)
        </h1>
        <p className="mt-1 text-sm text-[#151515]/75">
          تحكم كامل في محتوى وسلوك رسالة اقتراح تثبيت الموقع دون تعديل الأكواد.
        </p>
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6 lg:col-span-7"
        >
          <label className="flex items-center justify-between rounded-2xl border border-[#790D43]/15 bg-[#F8F9FC] p-4">
            <div>
              <span className="font-foda block text-sm text-[#151515]">
                تفعيل رسالة تثبيت التطبيق
              </span>
              <span className="text-xs text-[#151515]/70">
                تظهر فقط عندما يدعم المتصفح التثبيت أو لأجهزة iPhone Safari.
              </span>
            </div>
            <input
              type="checkbox"
              checked={form.isEnabled}
              onChange={(e) =>
                setForm({ ...form, isEnabled: e.target.checked })
              }
              className="h-5 w-5 accent-[#790D43]"
            />
          </label>

          <div>
            <label className="mb-1.5 block text-xs text-[#151515]">
              عنوان الرسالة *
            </label>
            <input
              type="text"
              required
              value={form.titleAr}
              onChange={(e) => setForm({ ...form, titleAr: e.target.value })}
              className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#151515]">
              وصف الرسالة *
            </label>
            <textarea
              required
              rows={2}
              value={form.descriptionAr}
              onChange={(e) =>
                setForm({ ...form, descriptionAr: e.target.value })
              }
              className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                نص زر التثبيت *
              </label>
              <input
                type="text"
                required
                value={form.installButtonTextAr}
                onChange={(e) =>
                  setForm({ ...form, installButtonTextAr: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                نص زر التأجيل *
              </label>
              <input
                type="text"
                required
                value={form.dismissButtonTextAr}
                onChange={(e) =>
                  setForm({ ...form, dismissButtonTextAr: e.target.value })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                فترة الانتظار قبل الظهور (بالثواني)
              </label>
              <input
                type="number"
                min={0}
                max={300}
                value={form.delaySeconds}
                onChange={(e) =>
                  setForm({ ...form, delaySeconds: Number(e.target.value) })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#151515]">
                الحد الأقصى لمرات الظهور للزائر
              </label>
              <input
                type="number"
                min={1}
                max={20}
                value={form.maxImpressions}
                onChange={(e) =>
                  setForm({ ...form, maxImpressions: Number(e.target.value) })
                }
                className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#151515]">
              تعليمات أجهزة iPhone Safari
            </label>
            <textarea
              rows={2}
              value={form.iosInstructionsAr}
              onChange={(e) =>
                setForm({ ...form, iosInstructionsAr: e.target.value })
              }
              className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-xs focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933] disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{busy ? "جاري الحفظ..." : "حفظ إعدادات رسالة PWA"}</span>
          </button>
        </form>

        {/* معاينة حية للرسالة */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6">
            <div className="mb-4 flex items-center gap-2 text-xs text-[#790D43]">
              <Smartphone className="h-4 w-4" />
              <span>معاينة البطاقة أسفل الشاشة</span>
            </div>

            <div className="rounded-2xl border border-[#790D43]/15 bg-[#FFFFFF] p-4 shadow-md">
              <div className="flex items-start gap-3">
                <BrandMark className="h-10 w-10 shrink-0" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-foda text-sm text-[#151515]">
                    {form.titleAr}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#151515]/75">
                    {form.descriptionAr}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#790D43] px-4 text-xs text-[#FFFFFF]">
                  <Download className="h-3.5 w-3.5" />
                  <span>{form.installButtonTextAr}</span>
                </span>
                <span className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-[#790D43]/20 px-4 text-xs text-[#151515]/80">
                  {form.dismissButtonTextAr}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F8F9FC] p-3.5 text-[11px] leading-relaxed text-[#151515]/75">
              <strong>ملاحظة iPhone:</strong> تظهر تعليمات Safari المختصرة
              تلقائياً فقط لزوار iPhone/iPad عندما لا يكون التطبيق مثبتاً.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
