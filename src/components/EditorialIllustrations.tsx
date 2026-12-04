import React from "react";

export interface EditorialCardTheme {
  id: "white" | "peach" | "dark" | "burgundy";
  surfaceClass: string;
  titleBgClass: string;
  titleTextClass: string;
  bodyTextClass: string;
  mutedTextClass: string;
  badgeClass: string;
  infoBoxClass: string;
  ctaCircleClass: string;
  ctaTextClass: string;
  secondaryBtnClass: string;
  primaryBtnClass: string;
  stroke: string;
  fillCard: string;
  accent: string;
  highlight: string;
  isDark: boolean;
}

const EDITORIAL_THEMES: EditorialCardTheme[] = [
  {
    id: "white",
    surfaceClass: "bg-[#FFFFFF] text-[#151515]",
    titleBgClass: "bg-[#F2B99F]",
    titleTextClass: "text-[#151515]",
    bodyTextClass: "text-[#151515]/85",
    mutedTextClass: "text-[#151515]/65",
    badgeClass: "border-[#151515]/15 bg-[#F8F9FC] text-[#790D43]",
    infoBoxClass: "border-[#151515]/12 bg-[#F8F9FC] text-[#151515]",
    ctaCircleClass: "bg-[#151515] text-[#F2B99F]",
    ctaTextClass: "text-[#151515]",
    secondaryBtnClass:
      "border-[#151515]/20 bg-[#F8F9FC] text-[#151515] hover:border-[#790D43] hover:text-[#790D43]",
    primaryBtnClass:
      "bg-[#790D43] text-[#FFFFFF] hover:bg-[#5E0933]",
    stroke: "#151515",
    fillCard: "#F8F9FC",
    accent: "#790D43",
    highlight: "#F2B99F",
    isDark: false,
  },
  {
    id: "peach",
    surfaceClass: "bg-[#F2B99F] text-[#151515]",
    titleBgClass: "bg-[#FFFFFF]",
    titleTextClass: "text-[#151515]",
    bodyTextClass: "text-[#151515]/90",
    mutedTextClass: "text-[#151515]/75",
    badgeClass: "border-[#151515]/15 bg-[#FFFFFF]/85 text-[#790D43]",
    infoBoxClass: "border-[#151515]/15 bg-[#FFFFFF]/85 text-[#151515]",
    ctaCircleClass: "bg-[#151515] text-[#FFFFFF]",
    ctaTextClass: "text-[#151515]",
    secondaryBtnClass:
      "border-[#151515]/25 bg-[#FFFFFF] text-[#151515] hover:bg-[#F8F9FC]",
    primaryBtnClass:
      "bg-[#151515] text-[#FFFFFF] hover:bg-[#790D43]",
    stroke: "#151515",
    fillCard: "#FFFFFF",
    accent: "#790D43",
    highlight: "#FFFFFF",
    isDark: false,
  },
  {
    id: "dark",
    surfaceClass: "bg-[#151515] text-[#FFFFFF]",
    titleBgClass: "bg-[#FFFFFF]",
    titleTextClass: "text-[#151515]",
    bodyTextClass: "text-[#F8F9FC]/85",
    mutedTextClass: "text-[#F2B99F]",
    badgeClass: "border-[#FFFFFF]/20 bg-[#FFFFFF]/10 text-[#F2B99F]",
    infoBoxClass: "border-[#FFFFFF]/15 bg-[#FFFFFF]/8 text-[#FFFFFF]",
    ctaCircleClass: "bg-[#F2B99F] text-[#151515]",
    ctaTextClass: "text-[#FFFFFF]",
    secondaryBtnClass:
      "border-[#FFFFFF]/25 bg-[#FFFFFF]/10 text-[#FFFFFF] hover:bg-[#FFFFFF]/20",
    primaryBtnClass:
      "bg-[#F2B99F] text-[#151515] hover:bg-[#FFFFFF]",
    stroke: "#FFFFFF",
    fillCard: "#232323",
    accent: "#F2B99F",
    highlight: "#790D43",
    isDark: true,
  },
  {
    id: "burgundy",
    surfaceClass: "bg-[#790D43] text-[#FFFFFF]",
    titleBgClass: "bg-[#F2B99F]",
    titleTextClass: "text-[#151515]",
    bodyTextClass: "text-[#FFFFFF]/90",
    mutedTextClass: "text-[#F2B99F]",
    badgeClass: "border-[#FFFFFF]/25 bg-[#FFFFFF]/12 text-[#FFFFFF]",
    infoBoxClass: "border-[#FFFFFF]/20 bg-[#FFFFFF]/10 text-[#FFFFFF]",
    ctaCircleClass: "bg-[#FFFFFF] text-[#790D43]",
    ctaTextClass: "text-[#FFFFFF]",
    secondaryBtnClass:
      "border-[#FFFFFF]/30 bg-[#FFFFFF]/12 text-[#FFFFFF] hover:bg-[#FFFFFF]/22",
    primaryBtnClass:
      "bg-[#FFFFFF] text-[#790D43] hover:bg-[#F2B99F] hover:text-[#151515]",
    stroke: "#FFFFFF",
    fillCard: "#5E0933",
    accent: "#F2B99F",
    highlight: "#FFFFFF",
    isDark: true,
  },
];

export function getEditorialCardTheme(seed: number | string): EditorialCardTheme {
  const numericSeed =
    typeof seed === "number"
      ? Math.max(0, seed - 1)
      : Array.from(seed).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return EDITORIAL_THEMES[numericSeed % EDITORIAL_THEMES.length];
}

interface IllustrationProps {
  theme: EditorialCardTheme;
  categorySlug?: string;
  slug?: string;
  iconName?: string | null;
  categoryName?: string;
}

export function ToolIllustration({
  theme,
  categorySlug = "",
  slug = "",
}: IllustrationProps) {
  const key = `${categorySlug} ${slug}`.toLowerCase();

  if (key.includes("coding") || key.includes("lovable") || key.includes("cursor") || key.includes("v0") || key.includes("bolt") || key.includes("replit")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <circle cx="30" cy="26" r="10" fill={theme.highlight} opacity="0.7" />
        <path d="M22 86 C35 66, 52 104, 68 88" fill="none" stroke={theme.stroke} strokeWidth="2" strokeDasharray="4 4" />
        <rect x="44" y="22" width="114" height="78" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <line x1="44" y1="42" x2="158" y2="42" stroke={theme.stroke} strokeWidth="2" />
        <circle cx="58" cy="32" r="3" fill={theme.accent} />
        <circle cx="68" cy="32" r="3" fill={theme.highlight} />
        <circle cx="78" cy="32" r="3" fill={theme.stroke} opacity="0.4" />
        <path d="M68 62 L58 70 L68 78" fill="none" stroke={theme.accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M98 62 L108 70 L98 78" fill="none" stroke={theme.accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="87" y1="59" x2="79" y2="81" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="118" y="59" width="24" height="7" rx="3.5" fill={theme.highlight} />
        <rect x="118" y="72" width="18" height="7" rx="3.5" fill={theme.stroke} opacity="0.25" />
        <polygon points="134,86 150,94 142,97 146,108 140,110 136,99 130,104" fill={theme.accent} stroke={theme.stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 52 L27 59 L34 62 L27 65 L24 72 L21 65 L14 62 L21 59 Z" fill={theme.accent} />
      </svg>
    );
  }

  if (key.includes("hosting") || key.includes("database") || key.includes("supabase") || key.includes("vercel") || key.includes("firebase") || key.includes("netlify")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <path d="M26 78 C52 38, 126 38, 154 78" fill="none" stroke={theme.stroke} strokeWidth="2" strokeDasharray="4 4" />
        <rect x="44" y="24" width="92" height="22" rx="9" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.3" />
        <rect x="44" y="54" width="92" height="22" rx="9" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2.3" />
        <rect x="44" y="84" width="92" height="22" rx="9" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.3" />
        <circle cx="60" cy="35" r="3.5" fill={theme.accent} />
        <circle cx="72" cy="35" r="3.5" fill={theme.highlight} />
        <circle cx="60" cy="65" r="3.5" fill={theme.accent} />
        <circle cx="60" cy="95" r="3.5" fill={theme.accent} />
        <line x1="88" y1="35" x2="120" y2="35" stroke={theme.stroke} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="88" y1="65" x2="120" y2="65" stroke={theme.stroke} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="88" y1="95" x2="120" y2="95" stroke={theme.stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M148 34 L151 40 L157 43 L151 46 L148 52 L145 46 L139 43 L145 40 Z" fill={theme.accent} />
      </svg>
    );
  }

  if (key.includes("marketing") || key.includes("automation") || key.includes("make") || key.includes("n8n") || key.includes("zapier")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <path d="M40 44 L90 44 L90 86 L138 86" fill="none" stroke={theme.stroke} strokeWidth="2.2" strokeDasharray="5 4" />
        <rect x="22" y="26" width="46" height="36" rx="10" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.3" />
        <circle cx="45" cy="44" r="9" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2" />
        <rect x="68" y="48" width="46" height="36" rx="10" fill={theme.accent} stroke={theme.stroke} strokeWidth="2.3" />
        <path d="M91 57 L93 64 L100 66 L93 68 L91 75 L89 68 L82 66 L89 64 Z" fill={theme.fillCard} />
        <rect x="114" y="68" width="46" height="36" rx="10" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.3" />
        <polyline points="126,87 134,94 148,79" fill="none" stroke={theme.accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="144" cy="34" r="10" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2" />
      </svg>
    );
  }

  if (key.includes("video") || key.includes("runway") || key.includes("kling") || key.includes("heygen") || key.includes("sora")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <circle cx="148" cy="30" r="14" fill={theme.highlight} opacity="0.65" />
        <rect x="26" y="24" width="112" height="72" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <circle cx="82" cy="56" r="19" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2.2" />
        <polygon points="77,48 93,56 77,64" fill={theme.accent} stroke={theme.stroke} strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="38" y="84" width="88" height="5" rx="2.5" fill={theme.stroke} opacity="0.2" />
        <rect x="38" y="84" width="48" height="5" rx="2.5" fill={theme.accent} />
        <circle cx="86" cy="86.5" r="4.5" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2" />
        <rect x="120" y="76" width="44" height="34" rx="8" fill={theme.accent} stroke={theme.stroke} strokeWidth="2.2" />
        <line x1="128" y1="86" x2="156" y2="86" stroke={theme.fillCard} strokeWidth="2" strokeLinecap="round" />
        <line x1="128" y1="95" x2="148" y2="95" stroke={theme.highlight} strokeWidth="2" strokeLinecap="round" />
        <path d="M22 104 L25 110 L31 113 L25 116 L22 122 L19 116 L13 113 L19 110 Z" fill={theme.stroke} />
      </svg>
    );
  }

  if (key.includes("image") || key.includes("design") || key.includes("midjourney") || key.includes("canva") || key.includes("figma") || key.includes("ideogram")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <rect x="34" y="30" width="98" height="74" rx="14" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2.2" />
        <rect x="50" y="20" width="100" height="76" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <circle cx="75" cy="44" r="10" fill={theme.accent} />
        <path d="M58 84 L82 58 L99 74 L115 54 L142 84 Z" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M24 38 L27 45 L34 48 L27 51 L24 58 L21 51 L14 48 L21 45 Z" fill={theme.accent} />
        <circle cx="152" cy="96" r="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.2" />
        <circle cx="152" cy="96" r="6" fill={theme.accent} />
      </svg>
    );
  }

  if (key.includes("writing") || key.includes("copy") || key.includes("notion") || key.includes("grammarly")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <circle cx="144" cy="92" r="16" fill={theme.highlight} opacity="0.7" />
        <rect x="38" y="20" width="90" height="92" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <rect x="52" y="34" width="42" height="8" rx="4" fill={theme.accent} />
        <line x1="52" y1="54" x2="114" y2="54" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <line x1="52" y1="68" x2="114" y2="68" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        <line x1="52" y1="82" x2="94" y2="82" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />
        <rect x="52" y="94" width="32" height="6" rx="3" fill={theme.highlight} />
        <path d="M114 48 L150 22 L158 32 L122 58 L110 60 Z" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M22 72 L25 78 L31 81 L25 84 L22 90 L19 84 L13 81 L19 78 Z" fill={theme.accent} />
      </svg>
    );
  }

  if (key.includes("audio") || key.includes("elevenlabs") || key.includes("suno") || key.includes("voice")) {
    return (
      <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
        <rect x="30" y="24" width="120" height="80" rx="16" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <rect x="48" y="56" width="8" height="20" rx="4" fill={theme.stroke} />
        <rect x="64" y="42" width="8" height="46" rx="4" fill={theme.accent} />
        <rect x="80" y="34" width="8" height="60" rx="4" fill={theme.highlight} stroke={theme.stroke} strokeWidth="1.8" />
        <rect x="96" y="46" width="8" height="38" rx="4" fill={theme.accent} />
        <rect x="112" y="52" width="8" height="26" rx="4" fill={theme.stroke} />
        <rect x="128" y="58" width="8" height="16" rx="4" fill={theme.highlight} />
        <circle cx="32" cy="24" r="9" fill={theme.accent} stroke={theme.stroke} strokeWidth="2" />
        <path d="M150 96 L153 102 L159 105 L153 108 L150 114 L147 108 L141 105 L147 102 Z" fill={theme.accent} />
      </svg>
    );
  }

  // Default / Search / Chatbots / Productivity Positivus-style orbital nodes + magnifier
  return (
    <svg viewBox="0 0 180 130" className="h-20 w-24 shrink-0 sm:h-28 sm:w-36" aria-hidden="true">
      <path d="M26 78 C52 38, 126 38, 154 78" fill="none" stroke={theme.stroke} strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="94" cy="58" r="28" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
      <circle cx="94" cy="58" r="17" fill={theme.highlight} opacity="0.8" />
      <line x1="74" y1="78" x2="54" y2="98" stroke={theme.stroke} strokeWidth="5" strokeLinecap="round" />
      <circle cx="34" cy="40" r="11" fill={theme.accent} stroke={theme.stroke} strokeWidth="2" />
      <circle cx="148" cy="46" r="12" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.2" />
      <path d="M148 39 L150 44 L155 46 L150 48 L148 53 L146 48 L141 46 L146 44 Z" fill={theme.accent} />
      <rect x="116" y="84" width="44" height="26" rx="10" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.2" />
      <circle cx="130" cy="97" r="3" fill={theme.accent} />
      <circle cx="139" cy="97" r="3" fill={theme.stroke} />
      <circle cx="148" cy="97" r="3" fill={theme.highlight} />
    </svg>
  );
}

export function PromptIllustration({
  theme,
  iconName = "",
  categoryName = "",
}: IllustrationProps) {
  const key = `${iconName ?? ""} ${categoryName}`.toLowerCase();

  if (key.includes("code") || key.includes("terminal") || key.includes("braces") || key.includes("برمجة")) {
    return (
      <svg viewBox="0 0 180 125" className="h-20 w-24 shrink-0 sm:h-24 sm:w-32" aria-hidden="true">
        <rect x="34" y="20" width="114" height="80" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <line x1="34" y1="38" x2="148" y2="38" stroke={theme.stroke} strokeWidth="2" />
        <path d="M62 56 L50 66 L62 76" fill="none" stroke={theme.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M88 56 L100 66 L88 76" fill="none" stroke={theme.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="112" y="57" width="22" height="7" rx="3.5" fill={theme.highlight} />
        <rect x="112" y="70" width="16" height="7" rx="3.5" fill={theme.stroke} opacity="0.3" />
        <path d="M22 86 L25 92 L31 95 L25 98 L22 104 L19 98 L13 95 L19 92 Z" fill={theme.accent} />
      </svg>
    );
  }

  if (key.includes("palette") || key.includes("image") || key.includes("wand") || key.includes("تصميم") || key.includes("صور")) {
    return (
      <svg viewBox="0 0 180 125" className="h-20 w-24 shrink-0 sm:h-24 sm:w-32" aria-hidden="true">
        <rect x="42" y="22" width="96" height="74" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <circle cx="68" cy="44" r="9" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2" />
        <path d="M52 82 L76 58 L94 74 L112 52 L130 82 Z" fill={theme.accent} stroke={theme.stroke} strokeWidth="2" strokeLinejoin="round" />
        <path d="M126 16 L130 25 L139 29 L130 33 L126 42 L122 33 L113 29 L122 25 Z" fill={theme.highlight} stroke={theme.stroke} strokeWidth="1.6" />
        <circle cx="28" cy="68" r="10" fill={theme.accent} stroke={theme.stroke} strokeWidth="2" />
      </svg>
    );
  }

  if (key.includes("trending") || key.includes("briefcase") || key.includes("target") || key.includes("megaphone") || key.includes("تسويق") || key.includes("أعمال")) {
    return (
      <svg viewBox="0 0 180 125" className="h-20 w-24 shrink-0 sm:h-24 sm:w-32" aria-hidden="true">
        <rect x="34" y="24" width="110" height="78" rx="14" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
        <rect x="52" y="66" width="14" height="22" rx="4" fill={theme.highlight} stroke={theme.stroke} strokeWidth="1.8" />
        <rect x="74" y="54" width="14" height="34" rx="4" fill={theme.accent} stroke={theme.stroke} strokeWidth="1.8" />
        <rect x="96" y="40" width="14" height="48" rx="4" fill={theme.highlight} stroke={theme.stroke} strokeWidth="1.8" />
        <path d="M54 50 L78 36 L118 32" fill="none" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="122" cy="32" r="5" fill={theme.accent} />
        <circle cx="146" cy="92" r="12" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2" />
      </svg>
    );
  }

  // Default prompt editorial chat/sparkle sheet
  return (
    <svg viewBox="0 0 180 125" className="h-20 w-24 shrink-0 sm:h-24 sm:w-32" aria-hidden="true">
      <rect x="32" y="22" width="108" height="74" rx="16" fill={theme.fillCard} stroke={theme.stroke} strokeWidth="2.4" />
      <rect x="48" y="38" width="54" height="8" rx="4" fill={theme.highlight} />
      <line x1="48" y1="56" x2="122" y2="56" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="48" y1="70" x2="102" y2="70" stroke={theme.stroke} strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <circle cx="142" cy="34" r="14" fill={theme.accent} stroke={theme.stroke} strokeWidth="2.2" />
      <path d="M142 25 L144 32 L151 34 L144 36 L142 43 L140 36 L133 34 L140 32 Z" fill={theme.fillCard} />
      <circle cx="28" cy="88" r="9" fill={theme.highlight} stroke={theme.stroke} strokeWidth="2" />
    </svg>
  );
}
