"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deleteToolAction,
  saveToolAction,
  toggleToolPublishAction,
} from "@/app/admin/actions";
import { ToolLogo } from "@/components/ToolLogo";
import { MediaUploadInput } from "@/components/admin/MediaUploadInput";
import { ToolCategory, ToolItem } from "@/types/catalog";

interface ToolsManagerClientProps {
  initialTools: ToolItem[];
  categories: ToolCategory[];
}

interface ToolFormState {
  id: string;
  name: string;
  slug: string;
  categorySlug: string;
  logoUrl: string;
  shortDescriptionAr: string;
  detailedOverviewAr: string;
  officialUrl: string;
  freePlanType: ToolItem["freePlanType"];
  requiresCard: ToolItem["requiresCard"];
  freePlanLimitsAr: string;
  freePlanFeaturesAr: string;
  arabicSupportAr: string;
  tutorialVideoUrl: string;
  lastVerifiedAt: string;
  isPublished: boolean;
}

const emptyToolForm = (categories: ToolCategory[]): ToolFormState => ({
  id: "",
  name: "",
  slug: "",
  categorySlug: categories[0]?.slug ?? "vibe-coding",
  logoUrl: "",
  shortDescriptionAr: "",
  detailedOverviewAr: "",
  officialUrl: "",
  freePlanType: "خطة مجانية دائمة",
  requiresCard: "لا تحتاج بطاقة بنكية",
  freePlanLimitsAr: "",
  freePlanFeaturesAr: "",
  arabicSupportAr: "يدعم العربية في المحتوى والنتائج",
  tutorialVideoUrl: "",
  lastVerifiedAt: new Date().toISOString().slice(0, 10),
  isPublished: true,
});

export function ToolsManagerClient({
  initialTools,
  categories,
}: ToolsManagerClientProps) {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<ToolFormState>(() =>
    emptyToolForm(categories)
  );
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return initialTools;
    return initialTools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.categoryNameAr.toLowerCase().includes(q) ||
        t.shortDescriptionAr.toLowerCase().includes(q)
    );
  }, [initialTools, query]);

  const openCreate = () => {
    setForm(emptyToolForm(categories));
    setModalOpen(true);
  };

  const openEdit = (tool: ToolItem) => {
    setForm({
      id: tool.id,
      name: tool.name,
      slug: tool.slug,
      categorySlug: tool.categorySlug,
      logoUrl: tool.logoUrl ?? "",
      shortDescriptionAr: tool.shortDescriptionAr,
      detailedOverviewAr: tool.detailedOverviewAr,
      officialUrl: tool.officialUrl,
      freePlanType: tool.freePlanType,
      requiresCard: tool.requiresCard,
      freePlanLimitsAr: tool.freePlanLimitsAr,
      freePlanFeaturesAr: tool.freePlanFeaturesAr.join("\n"),
      arabicSupportAr: tool.arabicSupportAr,
      tutorialVideoUrl: tool.tutorialVideoUrl ?? "",
      lastVerifiedAt: tool.lastVerifiedAt,
      isPublished: tool.isPublished ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);

    try {
      const fd = new FormData();
      fd.append("id", form.id);
      fd.append("name", form.name);
      fd.append("slug", form.slug);
      fd.append("category_slug", form.categorySlug);
      fd.append("logo_url", form.logoUrl);
      fd.append("short_description_ar", form.shortDescriptionAr);
      fd.append("detailed_overview_ar", form.detailedOverviewAr);
      fd.append("official_url", form.officialUrl);
      fd.append("free_plan_type", form.freePlanType);
      fd.append("requires_card", form.requiresCard);
      fd.append("free_plan_limits_ar", form.freePlanLimitsAr);
      fd.append("free_plan_features_ar", form.freePlanFeaturesAr);
      fd.append("arabic_support_ar", form.arabicSupportAr);
      fd.append("tutorial_video_url", form.tutorialVideoUrl);
      fd.append("last_verified_at", form.lastVerifiedAt);
      fd.append("is_published", String(form.isPublished));

      const res = await saveToolAction(fd);
      setFeedback(res);
      if (res.ok) {
        setModalOpen(false);
      }
    } catch (err) {
      setFeedback({
        ok: false,
        message:
          err instanceof Error
            ? `تعذر حفظ الأداة: ${err.message}`
            : "حدث خطأ غير متوقع أثناء حفظ الأداة.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePublish = async (tool: ToolItem) => {
    setBusy(true);
    const res = await toggleToolPublishAction(
      tool.id,
      !(tool.isPublished ?? true),
      tool.name
    );
    setBusy(false);
    setFeedback(res);
  };

  const handleDelete = async (tool: ToolItem) => {
    if (!window.confirm(`هل أنت متأكد من حذف أداة «${tool.name}»؟`)) return;
    setBusy(true);
    const res = await deleteToolAction(tool.id, tool.name);
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            إدارة أدوات الذكاء الاصطناعي
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            إجمالي الأدوات المحفوظة: {initialTools.length} أداة.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة أداة جديدة</span>
        </button>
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

      {/* شريط البحث */}
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#790D43]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في الأدوات..."
          className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] pr-10 pl-4 text-sm text-[#151515] focus:border-[#790D43] focus:outline-none"
        />
      </div>

      {/* قائمة الأدوات */}
      <div className="space-y-3">
        {filteredTools.map((tool) => {
          const published = tool.isPublished ?? true;
          return (
            <div
              key={tool.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#790D43]/12 bg-[#FFFFFF] p-4 shadow-2xs sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5">
                <ToolLogo
                  slug={tool.slug}
                  name={tool.name}
                  logoUrl={tool.logoUrl}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-foda text-base text-[#151515]">
                      {tool.name}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                        published
                          ? "bg-[#F2B99F]/40 text-[#790D43]"
                          : "bg-[#151515]/10 text-[#151515]/70"
                      }`}
                    >
                      {published ? "منشورة" : "مخفية"}
                    </span>
                    <span className="rounded-full bg-[#F8F9FC] px-2.5 py-0.5 text-[10px] text-[#151515]/75">
                      {tool.freePlanType}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#151515]/75">
                    {tool.shortDescriptionAr}
                  </p>
                  <p className="mt-1 text-[11px] text-[#790D43]/80">
                    {tool.categoryNameAr} • آخر تحقق: {tool.lastVerifiedAt}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleTogglePublish(tool)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3 py-1.5 text-xs text-[#151515] hover:border-[#790D43] hover:text-[#790D43]"
                >
                  {published ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" />
                      <span>إخفاء</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" />
                      <span>نشر</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(tool)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#790D43] px-3.5 py-1.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete(tool)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#790D43]/25 px-3 py-1.5 text-xs text-[#790D43] hover:bg-[#F2B99F]/35"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* نافذة إضافة / تعديل أداة */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151515]/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#790D43]/10 pb-4">
              <h2 className="font-foda text-xl text-[#151515]">
                {form.id ? `تعديل أداة: ${form.name}` : "إضافة أداة جديدة"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F9FC] text-[#151515]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              {feedback && !feedback.ok && (
                <div className="rounded-xl border border-[#790D43]/30 bg-[#F2B99F]/35 px-4 py-2.5 text-xs text-[#790D43]">
                  {feedback.message}
                </div>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    اسم الأداة *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    التصنيف *
                  </label>
                  <select
                    value={form.categorySlug}
                    onChange={(e) =>
                      setForm({ ...form, categorySlug: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.nameAr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <MediaUploadInput
                label="شعار الأداة (رفع صورة أو رابط — اختياري، يتوفر شعار افتراضي ذكي)"
                name="logo_url"
                folder="logos"
                value={form.logoUrl}
                onChange={(url) => setForm({ ...form, logoUrl: url })}
              />

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  الوصف المختصر للأداة *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.shortDescriptionAr}
                  onChange={(e) =>
                    setForm({ ...form, shortDescriptionAr: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  الوصف التفصيلي
                </label>
                <textarea
                  rows={2}
                  value={form.detailedOverviewAr}
                  onChange={(e) =>
                    setForm({ ...form, detailedOverviewAr: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    رابط الموقع الرسمي *
                  </label>
                  <input
                    type="url"
                    required
                    dir="ltr"
                    value={form.officialUrl}
                    onChange={(e) =>
                      setForm({ ...form, officialUrl: e.target.value })
                    }
                    placeholder="https://example.com"
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    رابط فيديو شرح اختياري
                  </label>
                  <input
                    type="url"
                    dir="ltr"
                    value={form.tutorialVideoUrl}
                    onChange={(e) =>
                      setForm({ ...form, tutorialVideoUrl: e.target.value })
                    }
                    placeholder="https://youtube.com/..."
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    نوع الخطة المجانية *
                  </label>
                  <select
                    value={form.freePlanType}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        freePlanType: e.target.value as ToolItem["freePlanType"],
                      })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3 text-xs focus:border-[#790D43] focus:outline-none"
                  >
                    <option value="مجاني بالكامل">مجاني بالكامل</option>
                    <option value="خطة مجانية دائمة">خطة مجانية دائمة</option>
                    <option value="تجربة مجانية مؤقتة">تجربة مجانية مؤقتة</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    البطاقة البنكية *
                  </label>
                  <select
                    value={form.requiresCard}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        requiresCard: e.target.value as ToolItem["requiresCard"],
                      })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3 text-xs focus:border-[#790D43] focus:outline-none"
                  >
                    <option value="لا تحتاج بطاقة بنكية">
                      لا تحتاج بطاقة بنكية
                    </option>
                    <option value="قد تطلب بطاقة للتحقق">
                      قد تطلب بطاقة للتحقق
                    </option>
                    <option value="تحتاج بطاقة بنكية">تحتاج بطاقة بنكية</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    تاريخ آخر تحقق *
                  </label>
                  <input
                    type="date"
                    required
                    value={form.lastVerifiedAt}
                    onChange={(e) =>
                      setForm({ ...form, lastVerifiedAt: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3 text-xs focus:border-[#790D43] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  دعم اللغة العربية *
                </label>
                <input
                  type="text"
                  required
                  value={form.arabicSupportAr}
                  onChange={(e) =>
                    setForm({ ...form, arabicSupportAr: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  حدود الخطة المجانية *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.freePlanLimitsAr}
                  onChange={(e) =>
                    setForm({ ...form, freePlanLimitsAr: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  أبرز المزايا (ميزة في كل سطر)
                </label>
                <textarea
                  rows={3}
                  value={form.freePlanFeaturesAr}
                  onChange={(e) =>
                    setForm({ ...form, freePlanFeaturesAr: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#151515]">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#790D43]"
                />
                <span>نشر الأداة على الموقع العام</span>
              </label>

              <div className="flex justify-end gap-2 border-t border-[#790D43]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] rounded-xl border border-[#790D43]/20 px-5 text-xs text-[#151515]"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="min-h-[44px] rounded-xl bg-[#790D43] px-6 text-xs text-[#FFFFFF] hover:bg-[#5E0933] disabled:opacity-60"
                >
                  {busy ? "جاري الحفظ..." : "حفظ الأداة"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
