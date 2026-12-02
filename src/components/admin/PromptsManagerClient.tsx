"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Home,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  deletePromptAction,
  savePromptAction,
  togglePromptPublishAction,
} from "@/app/admin/actions";
import { MediaUploadInput } from "@/components/admin/MediaUploadInput";
import { PROMPT_ICON_OPTIONS, PromptIcon } from "@/components/PromptIcon";
import { PromptItem } from "@/types/catalog";

interface PromptsManagerClientProps {
  initialPrompts: PromptItem[];
}

interface PromptFormState {
  id: string;
  titleAr: string;
  shortDescriptionAr: string;
  categoryAr: string;
  recommendedTool: string;
  promptText: string;
  usageTipsAr: string;
  iconName: string;
  imageUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
}

const emptyPromptForm = (): PromptFormState => ({
  id: "",
  titleAr: "",
  shortDescriptionAr: "",
  categoryAr: "بناء المواقع والتطبيقات",
  recommendedTool: "ChatGPT",
  promptText: "",
  usageTipsAr: "",
  iconName: "sparkles",
  imageUrl: "",
  isPublished: true,
  isFeatured: false,
});

export function PromptsManagerClient({
  initialPrompts,
}: PromptsManagerClientProps) {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<PromptFormState>(emptyPromptForm);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return initialPrompts;
    return initialPrompts.filter(
      (p) =>
        p.titleAr.toLowerCase().includes(q) ||
        p.recommendedTool.toLowerCase().includes(q) ||
        p.categoryAr.toLowerCase().includes(q)
    );
  }, [initialPrompts, query]);

  const openEdit = (p: PromptItem) => {
    setForm({
      id: p.id,
      titleAr: p.titleAr,
      shortDescriptionAr: p.shortDescriptionAr,
      categoryAr: p.categoryAr,
      recommendedTool: p.recommendedTool,
      promptText: p.promptText,
      usageTipsAr: p.usageTipsAr,
      iconName: p.iconName ?? "sparkles",
      imageUrl: p.imageUrl ?? "",
      isPublished: p.isPublished ?? true,
      isFeatured: p.isFeatured,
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
      fd.append("title_ar", form.titleAr);
      fd.append("short_description_ar", form.shortDescriptionAr);
      fd.append("category_ar", form.categoryAr);
      fd.append("recommended_tool", form.recommendedTool);
      fd.append("prompt_text", form.promptText);
      fd.append("usage_tips_ar", form.usageTipsAr);
      fd.append("icon_name", form.iconName);
      fd.append("image_url", form.imageUrl);
      fd.append("is_published", String(form.isPublished));
      fd.append("is_featured", String(form.isFeatured));

      const res = await savePromptAction(fd);
      setFeedback(res);
      if (res.ok) setModalOpen(false);
    } catch (err) {
      setFeedback({
        ok: false,
        message:
          err instanceof Error
            ? `تعذر حفظ البرومبت: ${err.message}`
            : "حدث خطأ غير متوقع أثناء حفظ البرومبت.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePublish = async (p: PromptItem) => {
    setBusy(true);
    const res = await togglePromptPublishAction(
      p.id,
      !(p.isPublished ?? true),
      p.titleAr
    );
    setBusy(false);
    setFeedback(res);
  };

  const handleDelete = async (p: PromptItem) => {
    if (!window.confirm(`هل أنت متأكد من حذف برومبت «${p.titleAr}»؟`)) return;
    setBusy(true);
    const res = await deletePromptAction(p.id, p.titleAr);
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            إدارة البرومبتات الجاهزة
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            إجمالي البرومبتات: {initialPrompts.length}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(emptyPromptForm());
            setModalOpen(true);
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة برومبت جديد</span>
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

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#790D43]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في البرومبتات..."
          className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] pr-10 pl-4 text-sm focus:border-[#790D43] focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((p) => {
          const published = p.isPublished ?? true;
          return (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#790D43]/12 bg-[#FFFFFF] p-4 shadow-2xs sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <PromptIcon
                  iconName={p.iconName}
                  imageUrl={p.imageUrl}
                  title={p.titleAr}
                  size="md"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-foda text-base text-[#151515]">
                      {p.titleAr}
                    </h2>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] ${
                        published
                          ? "bg-[#F2B99F]/40 text-[#790D43]"
                          : "bg-[#151515]/10 text-[#151515]/70"
                      }`}
                    >
                      {published ? "منشور" : "مخفي"}
                    </span>
                    {p.isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#790D43] px-2.5 py-0.5 text-[10px] text-[#FFFFFF]">
                        <Home className="h-3 w-3" />
                        <span>في الرئيسية</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-1 text-xs text-[#151515]/75">
                    {p.shortDescriptionAr}
                  </p>
                  <p className="mt-1 text-[11px] text-[#790D43]/80">
                    {p.categoryAr}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleTogglePublish(p)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3 py-1.5 text-xs text-[#151515]"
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
                  onClick={() => openEdit(p)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#790D43] px-3.5 py-1.5 text-xs text-[#FFFFFF]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete(p)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#790D43]/25 px-3 py-1.5 text-xs text-[#790D43]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>حذف</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#151515]/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#790D43]/15 bg-[#FFFFFF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#790D43]/10 pb-4">
              <h2 className="font-foda text-xl text-[#151515]">
                {form.id ? "تعديل البرومبت" : "إضافة برومبت جديد"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F9FC]"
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
              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  عنوان البرومبت *
                </label>
                <input
                  type="text"
                  required
                  value={form.titleAr}
                  onChange={(e) =>
                    setForm({ ...form, titleAr: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  وصف مختصر *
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    تصنيف البرومبت *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.categoryAr}
                    onChange={(e) =>
                      setForm({ ...form, categoryAr: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-[#151515]">
                    أداة الذكاء الاصطناعي المناسبة *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.recommendedTool}
                    onChange={(e) =>
                      setForm({ ...form, recommendedTool: e.target.value })
                    }
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  محتوى البرومبت كاملاً *
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.promptText}
                  onChange={(e) =>
                    setForm({ ...form, promptText: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] p-3 text-sm leading-relaxed focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  نصيحة استخدام (اختياري)
                </label>
                <input
                  type="text"
                  value={form.usageTipsAr}
                  onChange={(e) =>
                    setForm({ ...form, usageTipsAr: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-[#151515]">
                  أيقونة البرومبت
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {PROMPT_ICON_OPTIONS.map((opt) => {
                    const selected = form.iconName === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setForm({ ...form, iconName: opt.key })}
                        className={`flex flex-col items-center gap-1.5 rounded-xl border p-2.5 text-[11px] transition-colors ${
                          selected
                            ? "border-[#790D43] bg-[#F2B99F]/35 text-[#790D43]"
                            : "border-[#790D43]/15 bg-[#F8F9FC] text-[#151515]/80 hover:border-[#790D43]/40"
                        }`}
                      >
                        <PromptIcon
                          iconName={opt.key}
                          title={opt.label}
                          size="sm"
                        />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <MediaUploadInput
                label="أو ارفع صورة مخصصة لأيقونة البرومبت (اختياري)"
                name="image_url"
                folder="prompts"
                value={form.imageUrl}
                onChange={(url) => setForm({ ...form, imageUrl: url })}
              />

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={form.isPublished}
                    onChange={(e) =>
                      setForm({ ...form, isPublished: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#790D43]"
                  />
                  <span>نشر البرومبت</span>
                </label>

                <label className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#790D43]"
                  />
                  <span>عرض في الصفحة الرئيسية (بحد أقصى 3)</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#790D43]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] rounded-xl border border-[#790D43]/20 px-5 text-xs"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="min-h-[44px] rounded-xl bg-[#790D43] px-6 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
                >
                  {busy ? "جاري الحفظ..." : "حفظ البرومبت"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
