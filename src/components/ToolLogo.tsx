import React from "react";

interface ToolLogoProps {
  slug: string;
  name: string;
  logoUrl?: string | null;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-10 w-10 rounded-xl",
  md: "h-12 w-12 rounded-2xl",
  lg: "h-16 w-16 rounded-2xl",
};

const iconClasses = {
  sm: "h-6 w-6",
  md: "h-7 w-7",
  lg: "h-9 w-9",
};

/**
 * شعارات متجهة (SVG) نظيفة وعالية الوضوح لجميع الأدوات الـ 25
 * مع دعم عرض الشعار المرفوع من لوحة التحكم عند توفره.
 */
export function ToolLogo({
  slug,
  name,
  logoUrl,
  size = "md",
}: ToolLogoProps) {
  const wrapperClass = `${sizeClasses[size]} flex shrink-0 items-center justify-center overflow-hidden border border-[#790D43]/12 bg-[#FFFFFF] shadow-xs`;
  const svgClass = iconClasses[size];

  if (logoUrl) {
    return (
      <div className={wrapperClass} aria-label={`شعار ${name}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={`شعار ${name}`}
          className="h-full w-full object-contain p-1.5"
        />
      </div>
    );
  }

  const renderMark = () => {
    switch (slug) {
      case "google-ai-studio":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path
              d="M16 4C17.6 10.6 21.4 14.4 28 16C21.4 17.6 17.6 21.4 16 28C14.4 21.4 10.6 17.6 4 16C10.6 14.4 14.4 10.6 16 4Z"
              fill="#4285F4"
            />
            <circle cx="24" cy="8" r="2.5" fill="#790D43" />
          </svg>
        );
      case "lovable":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <defs>
              <linearGradient id="lovGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#790D43" />
                <stop offset="100%" stopColor="#F2B99F" />
              </linearGradient>
            </defs>
            <path
              d="M16 27C16 27 5 19.8 5 11.8C5 8.1 7.9 5.5 11.3 5.5C13.5 5.5 15.1 6.7 16 8.3C16.9 6.7 18.5 5.5 20.7 5.5C24.1 5.5 27 8.1 27 11.8C27 19.8 16 27 16 27Z"
              fill="url(#lovGrad)"
            />
          </svg>
        );
      case "bolt-new":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="7" fill="#151515" />
            <path
              d="M17.5 7L9.5 17.5H15.5L14.5 25L22.5 14.5H16.5L17.5 7Z"
              fill="#F2B99F"
            />
          </svg>
        );
      case "v0":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="3" y="3" width="26" height="26" rx="7" fill="#151515" />
            <text
              x="16"
              y="21"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="800"
              fontFamily="monospace"
            >
              v0
            </text>
          </svg>
        );
      case "cursor":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path d="M16 4L27 10.5V21.5L16 28L5 21.5V10.5L16 4Z" fill="#151515" />
            <path d="M16 4L27 10.5L16 17L5 10.5L16 4Z" fill="#F2B99F" />
            <path d="M16 17L27 10.5V21.5L16 28V17Z" fill="#790D43" />
          </svg>
        );
      case "github-copilot":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="4" y="8" width="24" height="17" rx="8" fill="#151515" />
            <rect x="8" y="13" width="6" height="6" rx="2.5" fill="#F8F9FC" />
            <rect x="18" y="13" width="6" height="6" rx="2.5" fill="#F8F9FC" />
            <circle cx="11" cy="16" r="1.4" fill="#790D43" />
            <circle cx="21" cy="16" r="1.4" fill="#790D43" />
          </svg>
        );
      case "github":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M16 3C8.82 3 3 8.82 3 16C3 21.75 6.72 26.62 11.89 28.34C12.54 28.46 12.78 28.06 12.78 27.72C12.78 27.41 12.77 26.6 12.77 25.52C9.15 26.3 8.39 23.78 8.39 23.78C7.8 22.28 6.95 21.88 6.95 21.88C5.77 21.08 7.04 21.09 7.04 21.09C8.34 21.18 9.03 22.43 9.03 22.43C10.19 24.41 12.07 23.84 12.82 23.51C12.94 22.67 13.27 22.1 13.64 21.78C10.75 21.45 7.72 20.34 7.72 15.35C7.72 13.93 8.23 12.77 9.06 11.86C8.93 11.53 8.48 10.21 9.19 8.41C9.19 8.41 10.28 8.06 12.76 9.74C13.8 9.45 14.91 9.31 16.01 9.3C17.11 9.31 18.22 9.45 19.26 9.74C21.74 8.06 22.83 8.41 22.83 8.41C23.54 10.21 23.09 11.53 22.96 11.86C23.79 12.77 24.3 13.93 24.3 15.35C24.3 20.35 21.26 21.45 18.37 21.77C18.83 22.17 19.24 22.96 19.24 24.17C19.24 25.91 19.22 27.31 19.22 27.72C19.22 28.06 19.46 28.47 20.12 28.34C25.28 26.61 29 21.74 29 16C29 8.82 23.18 3 16 3Z"
              fill="#151515"
            />
          </svg>
        );
      case "cloudflare-pages":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path
              d="M22.5 23H8.2C5.9 23 4 21.2 4 19C4 17 5.5 15.3 7.5 15C8.3 11.6 11.4 9 15 9C18.9 9 22.1 11.9 22.6 15.6C25.6 15.8 28 18.2 28 21.1C28 22.2 27.1 23 26 23H22.5Z"
              fill="#790D43"
            />
            <path d="M14 14L20 18L14 22V14Z" fill="#F2B99F" />
          </svg>
        );
      case "vercel":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path d="M16 5L28 26H4L16 5Z" fill="#151515" />
          </svg>
        );
      case "netlify":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path d="M16 4L28 16L16 28L4 16L16 4Z" fill="#00AD9F" />
            <path d="M12 16H20M16 12V20" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        );
      case "supabase":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path
              d="M17.6 27.5C16.9 28.4 15.5 27.9 15.5 26.8V17.8H24.6C26 17.8 26.8 19.4 25.9 20.5L17.6 27.5Z"
              fill="#3ECF8E"
            />
            <path
              d="M14.4 4.5C15.1 3.6 16.5 4.1 16.5 5.2V14.2H7.4C6 14.2 5.2 12.6 6.1 11.5L14.4 4.5Z"
              fill="#249361"
            />
          </svg>
        );
      case "firebase":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path d="M7 24L11 6L16.5 16L7 24Z" fill="#790D43" />
            <path d="M16.5 16L22 9L25 24L16 28L7 24L16.5 16Z" fill="#F2B99F" />
          </svg>
        );
      case "chatgpt":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <circle cx="16" cy="16" r="12" fill="#10A37F" />
            <path
              d="M16 9V23M9.9 12.5L22.1 19.5M22.1 12.5L9.9 19.5"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="3" fill="#10A37F" stroke="#FFFFFF" strokeWidth="1.8" />
          </svg>
        );
      case "gemini":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <defs>
              <linearGradient id="gemGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="100%" stopColor="#790D43" />
              </linearGradient>
            </defs>
            <path
              d="M16 3C16.8 11 21 15.2 29 16C21 16.8 16.8 21 16 29C15.2 21 11 16.8 3 16C11 15.2 15.2 11 16 3Z"
              fill="url(#gemGrad)"
            />
          </svg>
        );
      case "gamma":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="7" fill="#790D43" />
            <path
              d="M11 12H21M11 16H18M11 20H15"
              stroke="#F2B99F"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        );
      case "figma":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="9" y="4" width="7" height="8" rx="4" fill="#F24E1E" />
            <rect x="16" y="4" width="7" height="8" rx="4" fill="#FF7262" />
            <rect x="9" y="12" width="7" height="8" rx="4" fill="#A259FF" />
            <circle cx="19.5" cy="16" r="3.8" fill="#1ABCFE" />
            <path d="M9 24C9 21.8 10.8 20 13 20H16V24C16 26.2 14.2 28 12 28C10.3 28 9 26.2 9 24Z" fill="#0ACF83" />
          </svg>
        );
      case "photopea":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="7" fill="#18A497" />
            <text
              x="16"
              y="21"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              Pea
            </text>
          </svg>
        );
      case "2short-ai":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="5" y="4" width="22" height="24" rx="6" fill="#790D43" />
            <path d="M13 11L21 16L13 21V11Z" fill="#F2B99F" />
          </svg>
        );
      case "elevenlabs":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="9" y="7" width="4.5" height="18" rx="2" fill="#151515" />
            <rect x="18.5" y="7" width="4.5" height="18" rx="2" fill="#151515" />
          </svg>
        );
      case "hugging-face":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <circle cx="16" cy="16" r="12" fill="#F2B99F" />
            <circle cx="12" cy="14" r="1.6" fill="#151515" />
            <circle cx="20" cy="14" r="1.6" fill="#151515" />
            <path
              d="M11 19.5C12.5 21.8 19.5 21.8 21 19.5"
              stroke="#790D43"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        );
      case "tally":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="7" fill="#151515" />
            <path d="M10 11H22M16 11V22" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );
      case "brevo":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <circle cx="16" cy="16" r="12" fill="#0B996E" />
            <text
              x="16"
              y="21"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              B
            </text>
          </svg>
        );
      case "make-com":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="5" y="7" width="5" height="18" rx="2" fill="#790D43" />
            <rect x="13.5" y="5" width="5" height="22" rx="2" fill="#9D2A62" />
            <rect x="22" y="9" width="5" height="16" rx="2" fill="#F2B99F" />
          </svg>
        );
      case "remove-bg":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <rect x="4" y="4" width="24" height="24" rx="6" fill="#F8F9FC" stroke="#790D43" strokeWidth="1.5" />
            <rect x="8" y="8" width="8" height="8" fill="#F2B99F" />
            <rect x="16" y="16" width="8" height="8" fill="#790D43" />
          </svg>
        );
      case "flutterflow":
        return (
          <svg viewBox="0 0 32 32" className={svgClass} aria-hidden="true">
            <path d="M18 4L8 14L11.5 17.5L25 4H18Z" fill="#790D43" />
            <path d="M18 15L12.5 20.5L18 26H25L19.5 20.5L25 15H18Z" fill="#F2B99F" />
          </svg>
        );
      default:
        return (
          <span className="font-foda text-lg text-[#790D43]" aria-hidden="true">
            {name.slice(0, 2).toUpperCase()}
          </span>
        );
    }
  };

  return (
    <div className={wrapperClass} aria-label={`شعار ${name}`}>
      {renderMark()}
    </div>
  );
}
