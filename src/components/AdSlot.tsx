import React from "react";

interface AdSlotProps {
  slotName: string;
  variant?: "banner" | "inline";
}

/**
 * مساحة إعلانية نظيفة ومصممة لتضمين شبكة Adsterra مستقبلاً
 * دون نوافذ منبثقة مزعجة ودون الإضرار بتجربة التصفح.
 */
export function AdSlot({ slotName, variant = "banner" }: AdSlotProps) {
  return (
    <aside
      aria-label="مساحة إعلانية"
      data-ad-network="adsterra"
      data-ad-slot={slotName}
      className={`mx-auto w-full rounded-2xl border border-dashed border-[#790D43]/25 bg-[#FFFFFF]/80 px-4 text-center ${
        variant === "banner" ? "max-w-5xl py-5" : "py-4"
      }`}
    >
      <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3">
        <span className="rounded-full bg-[#F2B99F]/35 px-3 py-0.5 text-[11px] text-[#790D43]">
          مساحة إعلانية هادئة (Adsterra Ready)
        </span>
        <p className="text-xs text-[#151515]/65">
          موضع مخصص لإعلان متجاوب غير منبثق يحافظ على سرعة الموقع وتجربة الهاتف.
        </p>
      </div>
    </aside>
  );
}
