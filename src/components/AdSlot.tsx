import React from "react";

interface AdSlotProps {
  slotName: string;
  variant?: "banner" | "inline";
}

/**
 * حاوية إعلانية مخصصة لإدراج أكواد الإعلانات الفعلية لاحقاً دون إظهار أي نصوص تقنية للزوار.
 */
export function AdSlot({ slotName, variant = "banner" }: AdSlotProps) {
  void slotName;
  void variant;
  return null;
}
