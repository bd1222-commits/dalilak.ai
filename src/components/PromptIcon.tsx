import React from "react";
import {
  Bot,
  Code2,
  Database,
  FileText,
  Layout,
  Mail,
  Megaphone,
  Presentation,
  Sparkles,
  Video,
} from "lucide-react";

export const PROMPT_ICON_OPTIONS = [
  { key: "layout", label: "تصميم ومواقع" },
  { key: "video", label: "فيديو ومحتوى" },
  { key: "presentation", label: "عروض تقديمية" },
  { key: "database", label: "قواعد بيانات" },
  { key: "mail", label: "بريد وتسويق" },
  { key: "code", label: "برمجة وتطوير" },
  { key: "file", label: "كتابة ومقالات" },
  { key: "megaphone", label: "تسويق وإعلانات" },
  { key: "bot", label: "مساعد ذكي" },
  { key: "sparkles", label: "إبداع وأفكار" },
] as const;

export type PromptIconKey = (typeof PROMPT_ICON_OPTIONS)[number]["key"];

interface PromptIconProps {
  iconName?: string | null;
  imageUrl?: string | null;
  title: string;
  size?: "sm" | "md" | "lg";
}

const wrapperSizes = {
  sm: "h-10 w-10 rounded-xl",
  md: "h-12 w-12 rounded-2xl",
  lg: "h-16 w-16 rounded-2xl",
};

const svgSizes = {
  sm: "h-5 w-5",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

function inferIconKey(title: string): PromptIconKey {
  if (title.includes("صفحة") || title.includes("موقع")) return "layout";
  if (title.includes("فيديو")) return "video";
  if (title.includes("عرض")) return "presentation";
  if (title.includes("قاعدة بيانات") || title.includes("Supabase")) return "database";
  if (title.includes("بريد") || title.includes("رسائل")) return "mail";
  return "sparkles";
}

export function PromptIcon({
  iconName,
  imageUrl,
  title,
  size = "lg",
}: PromptIconProps) {
  const wrapperClass = `${wrapperSizes[size]} flex shrink-0 items-center justify-center overflow-hidden border border-[#790D43]/12 bg-[#FFFFFF] text-[#790D43] shadow-xs`;
  const iconClass = svgSizes[size];

  if (imageUrl) {
    return (
      <div className={wrapperClass} aria-label={title}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const key = (iconName || inferIconKey(title)) as PromptIconKey;

  const renderGlyph = () => {
    switch (key) {
      case "layout":
        return <Layout className={iconClass} />;
      case "video":
        return <Video className={iconClass} />;
      case "presentation":
        return <Presentation className={iconClass} />;
      case "database":
        return <Database className={iconClass} />;
      case "mail":
        return <Mail className={iconClass} />;
      case "code":
        return <Code2 className={iconClass} />;
      case "file":
        return <FileText className={iconClass} />;
      case "megaphone":
        return <Megaphone className={iconClass} />;
      case "bot":
        return <Bot className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  return (
    <div className={wrapperClass} aria-hidden="true">
      {renderGlyph()}
    </div>
  );
}
