import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "h-10 w-10" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="14" fill="#790D43" />
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="11"
        stroke="#F2B99F"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      {/* بوصلة الدليل + نجمة الذكاء الاصطناعي */}
      <path
        d="M24 10L27.2 20.8L38 24L27.2 27.2L24 38L20.8 27.2L10 24L20.8 20.8L24 10Z"
        fill="#F2B99F"
      />
      <circle cx="24" cy="24" r="3.5" fill="#790D43" />
    </svg>
  );
}
