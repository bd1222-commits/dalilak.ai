"use client";

import React, { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { saveHomepageSelectionAction } from "@/app/admin/actions";
import { EbookItem, PromptItem, ToolItem } from "@/types/catalog";

interface HomepageManagerClientProps {
  tools: ToolItem[];
  ebooks: EbookItem[];
  prompts: PromptItem[];
}

export function HomepageManagerClient({
  tools,
  ebooks,
  prompts,
}: HomepageManagerClientProps) {
  const [selectedToolIds, setSelectedToolIds] = useState<string[]>(() =>
    tools
      .filter((t) => t.isFeatured)
      .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99))
      .slice(0, 3)
      .map((t) => t.id)
  );
  const [selectedEbookIds, setSelectedEbookIds] = useState<string[]>(() =>
    ebooks
      .filter((b) => b.isFeatured)
      .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99))
      .slice(0, 3)
      .map((b) => b.id)
  );
  const [selectedPromptIds, setSelectedPromptIds] = useState<string[]>(() =>
    prompts
      .filter((p) => p.isFeatured)
      .sort((a, b) => (a.homeOrder || 99) - (b.homeOrder || 99))
      .slice(0, 3)
      .map((p) => p.id)
  );

  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const toggleItem = (
    id: string,
    current: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    sectionLabel: string
  ) => {
    setFeedback(null);
    if (current.includes(id)) {
      setter(current.filter((item) => item !== id));
      return;
    }
    if (current.length >= 3) {
      setFeedback({
        ok: false,
        message: `الحد الأقصى لقسم «${sectionLabel}» في الصفحة الرئيسية هو 3 عناصر فقط.`,
      });
      return;
    }
    setter([...current, id]);
  };

  const handleSave = async () => {
    setBusy(true);
    setFeedback(null);
    const res = await saveHomepageSelectionAction({
      toolIds: selectedToolIds,
      ebookIds: selectedEbookIds,
      promptIds: selectedPromptIds,
    });
    setBusy(false);
    setFeedback(res);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-foda text-2xl text-[#151515] sm:text-3xl">
            إدارة الواجهة الرئيسية
          </h1>
          <p className="mt-1 text-sm text-[#151515]/75">
            اختر حتى 3 عناصر لكل قسم لتظهر مباشرة في الصفحة الرئيسية للموقع.
          </p>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleSave}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-6 py-2.5 text-xs text-[#FFFFFF] hover:bg-[#5E0933] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>{busy ? "جاري الحفظ..." : "حفظ التغييرات"}</span>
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

      {/* 1. الأدوات الثلاث */}
      <section className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-foda text-lg text-[#151515]">
            1. أدوات الذكاء الاصطناعي في الرئيسية
          </h2>
          <span className="rounded-full bg-[#F2B99F]/40 px-3 py-1 text-xs text-[#790D43]">
            {selectedToolIds.length} / 3 مختار
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => {
            const active = selectedToolIds.includes(t.id);
            const order = selectedToolIds.indexOf(t.id) + 1;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() =>
                  toggleItem(
                    t.id,
                    selectedToolIds,
                    setSelectedToolIds,
                    "أدوات الذكاء الاصطناعي"
                  )
                }
                className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-right text-xs transition-colors ${
                  active
                    ? "border-[#790D43] bg-[#790D43] text-[#FFFFFF]"
                    : "border-[#790D43]/15 bg-[#F8F9FC] text-[#151515] hover:border-[#790D43]/40"
                }`}
              >
                <span className="truncate">{t.name}</span>
                {active && (
                  <span className="rounded-full bg-[#F2B99F] px-2 py-0.5 text-[10px] text-[#151515]">
                    #{order}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. الكتب الثلاثة */}
      <section className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-foda text-lg text-[#151515]">
            2. الكتب الإلكترونية في الرئيسية
          </h2>
          <span className="rounded-full bg-[#F2B99F]/40 px-3 py-1 text-xs text-[#790D43]">
            {selectedEbookIds.length} / 3 مختار
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ebooks.map((b) => {
            const active = selectedEbookIds.includes(b.id);
            const order = selectedEbookIds.indexOf(b.id) + 1;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() =>
                  toggleItem(
                    b.id,
                    selectedEbookIds,
                    setSelectedEbookIds,
                    "الكتب الإلكترونية"
                  )
                }
                className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-right text-xs transition-colors ${
                  active
                    ? "border-[#790D43] bg-[#790D43] text-[#FFFFFF]"
                    : "border-[#790D43]/15 bg-[#F8F9FC] text-[#151515] hover:border-[#790D43]/40"
                }`}
              >
                <span className="truncate">{b.titleAr}</span>
                {active && (
                  <span className="rounded-full bg-[#F2B99F] px-2 py-0.5 text-[10px] text-[#151515]">
                    #{order}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. البرومبتات الثلاثة */}
      <section className="rounded-3xl border border-[#790D43]/12 bg-[#FFFFFF] p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-foda text-lg text-[#151515]">
            3. البرومبتات الجاهزة في الرئيسية
          </h2>
          <span className="rounded-full bg-[#F2B99F]/40 px-3 py-1 text-xs text-[#790D43]">
            {selectedPromptIds.length} / 3 مختار
          </span>
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {prompts.map((p) => {
            const active = selectedPromptIds.includes(p.id);
            const order = selectedPromptIds.indexOf(p.id) + 1;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() =>
                  toggleItem(
                    p.id,
                    selectedPromptIds,
                    setSelectedPromptIds,
                    "البرومبتات الجاهزة"
                  )
                }
                className={`flex min-h-[48px] items-center justify-between rounded-xl border px-3.5 py-2.5 text-right text-xs transition-colors ${
                  active
                    ? "border-[#790D43] bg-[#790D43] text-[#FFFFFF]"
                    : "border-[#790D43]/15 bg-[#F8F9FC] text-[#151515] hover:border-[#790D43]/40"
                }`}
              >
                <span className="truncate">{p.titleAr}</span>
                {active && (
                  <span className="rounded-full bg-[#F2B99F] px-2 py-0.5 text-[10px] text-[#151515]">
                    #{order}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
