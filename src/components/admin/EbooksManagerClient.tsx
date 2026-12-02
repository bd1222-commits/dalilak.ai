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
  deleteEbookAction,
  saveEbookAction,
  toggleEbookPublishAction,
} from "@/app/admin/actions";
import { MediaUploadInput } from "@/components/admin/MediaUploadInput";
import { EbookItem } from "@/types/catalog";

interface EbooksManagerClientProps {
  initialEbooks: EbookItem[];
}

interface EbookFormState {
  id: string;
  titleAr: string;
  shortDescriptionAr: string;
  categoryAr: string;
  downloadUrl: string;
  pagesLabelAr: string;
  coverTheme: EbookItem["coverTheme"];
  coverImageUrl: string;
  isPublished: boolean;
  isFeatured: boolean;
}

const emptyEbookForm = (): EbookFormState => ({
  id: "",
  titleAr: "",
  shortDescriptionAr: "",
  categoryAr: "بناء المواقع والتطبيقات",
  downloadUrl: "",
  pagesLabelAr: "كتاب رقمي",
  coverTheme: "burgundy",
  coverImageUrl: "",
  isPublished: true,
  isFeatured: false,
});

export function EbooksManagerClient({
  initialEbooks,
}: EbooksManagerClientProps) {
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<EbookFormState>(emptyEbookForm);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return initialEbooks;
    return initialEbooks.filter(
      (b) =>
        b.titleAr.toLowerCase().includes(q) ||
        b.categoryAr.toLowerCase().includes(q)
    );
  }, [initialEbooks, query]);

  const openEdit = (b: EbookItem) => {
    setForm({
      id: b.id,
      titleAr: b.titleAr,
      shortDescriptionAr: b.shortDescriptionAr,
      categoryAr: b.categoryAr,
      downloadUrl: b.downloadUrl,
      pagesLabelAr: b.pagesLabelAr,
      coverTheme: b.coverTheme,
      coverImageUrl: b.coverImageUrl ?? "",
      isPublished: b.isPublished ?? true,
      isFeatured: b.isFeatured,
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
      fd.append("download_url", form.downloadUrl);
      fd.append("pages_label_ar", form.pagesLabelAr);
      fd.append("cover_theme", form.coverTheme);
      fd.append("cover_image_url", form.coverImageUrl);
      fd.append("is_published", String(form.isPublished));
      fd.append("is_featured", String(form.isFeatured));

      const res = await saveEbookAction(fd);
      setFeedback(res);
      if (res.ok) setModalOpen(false);
    } catch (err) {
      setFeedback({
        ok: false,
        message:
          err instanceof Error
            ? `تعذر حفظ الكتاب: ${err.message}`
            : "حدث خطأ غير متوقع أثناء حفظ الكتاب.",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePublish = async (b: EbookItem) => {
    setBusy(true);
    const res = await toggleEbookPublishAction(
      b.id,
      !(b.isPublished ?? true),
      b.titleAr
    );
    setBusy(false);
    setFeedback(res);
  };

  const handleDelete = async (b: EbookItem) => {
    if (!window.confirm(`هل أنت متأكد من حذف كتاب «${b.titleAr}»؟`)) return;
    setBusy(true);
    const res = await deleteEbookAction(b.id, b.titleAr);
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            إدارة الكتب الإلكترونية
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            إجمالي الكتب المحفوظة: {initialEbooks.length}.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setForm(emptyEbookForm());
            setModalOpen(true);
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-5 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933]"
        >
          <Plus className="h-4 w-4" />
          <span>إضافة كتاب جديد</span>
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
          placeholder="ابحث في الكتب..."
          className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#FFFFFF] pr-10 pl-4 text-sm focus:border-[#790D43] focus:outline-none"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((b) => {
          const published = b.isPublished ?? true;
          return (
            <div
              key={b.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#790D43]/12 bg-[#FFFFFF] p-4 shadow-2xs sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-foda text-base text-[#151515]">
                    {b.titleAr}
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
                  {b.isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#790D43] px-2.5 py-0.5 text-[10px] text-[#FFFFFF]">
                      <Home className="h-3 w-3" />
                      <span>في الرئيسية</span>
                    </span>
                  )}
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-[#151515]/75">
                  {b.shortDescriptionAr}
                </p>
                <p className="mt-1 text-[11px] text-[#790D43]/80">
                  {b.categoryAr} • {b.pagesLabelAr}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleTogglePublish(b)}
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
                  onClick={() => openEdit(b)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#790D43] px-3.5 py-1.5 text-xs text-[#FFFFFF]"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>تعديل</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete(b)}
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
                {form.id ? "تعديل الكتاب" : "إضافة كتاب جديد"}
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
                  اسم الكتاب *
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
                  rows={3}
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
                    التصنيف *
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
                    تسمية الصفحات / الوصف المختصر
                  </label>
                  <input
                    type="text"
                    value={form.pagesLabelAr}
                    onChange={(e) =>
                      setForm({ ...form, pagesLabelAr: e.target.value })
                    }
                    placeholder="مثال: 42 صفحة • PDF"
                    className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  رابط تحميل الكتاب (PDF أو رابط مباشر — يُفعّل زر «تحميل الكتاب» عند إضافته)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={form.downloadUrl}
                  onChange={(e) =>
                    setForm({ ...form, downloadUrl: e.target.value })
                  }
                  placeholder="https://... (اتركه فارغاً إذا لم يتوفر بعد)"
                  className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <MediaUploadInput
                label="غلاف الكتاب (رفع صورة أو رابط — اختياري)"
                name="cover_image_url"
                folder="ebooks"
                value={form.coverImageUrl}
                onChange={(url) => setForm({ ...form, coverImageUrl: url })}
              />

              <div>
                <label className="mb-1.5 block text-xs text-[#151515]">
                  لون الغلاف الافتراضي (في حال عدم رفع صورة)
                </label>
                <select
                  value={form.coverTheme}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      coverTheme: e.target.value as EbookItem["coverTheme"],
                    })
                  }
                  className="h-11 w-full rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-sm focus:border-[#790D43] focus:outline-none"
                >
                  <option value="burgundy">عنابي (#790D43)</option>
                  <option value="peach">بشرة ناعم (#F2B99F)</option>
                  <option value="ink">أسود أنيق (#151515)</option>
                  <option value="split">متدرج عنابي وأسود</option>
                </select>
              </div>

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
                  <span>نشر الكتاب</span>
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
                  {busy ? "جاري الحفظ..." : "حفظ الكتاب"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
