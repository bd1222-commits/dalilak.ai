"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";

interface MediaUploadInputProps {
  label: string;
  name: string;
  folder: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXT = new Set(["png", "jpg", "jpeg", "webp", "svg"]);

export function MediaUploadInput({
  label,
  name,
  folder,
  value,
  onChange,
  placeholder = "https://... أو ارفع صورة مباشرة",
}: MediaUploadInputProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputEl = e.target;
    const file = inputEl.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ALLOWED_EXT.has(ext)) {
      setUploadStatus({
        ok: false,
        message: "صيغة الصورة غير مدعومة (المسموح: PNG, JPG, WEBP, SVG).",
      });
      inputEl.value = "";
      return;
    }

    if (file.size > MAX_BYTES) {
      setUploadStatus({
        ok: false,
        message: "حجم الصورة يتجاوز الحد الأقصى (5 ميجابايت).",
      });
      inputEl.value = "";
      return;
    }

    setUploading(true);
    setUploadStatus(null);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);

      const response = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });

      const res = (await response.json()) as {
        ok?: boolean;
        url?: string;
        message?: string;
      };

      if (response.ok && res.ok && res.url) {
        onChange(res.url);
        setUploadStatus({
          ok: true,
          message: res.message || "تم رفع الصورة بنجاح.",
        });
      } else {
        setUploadStatus({
          ok: false,
          message: res.message || "فشل رفع الصورة، يرجى المحاولة مجدداً.",
        });
      }
    } catch {
      setUploadStatus({
        ok: false,
        message: "تعذر الاتصال بالخادم أثناء رفع الصورة.",
      });
    } finally {
      setUploading(false);
      inputEl.value = "";
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs text-[#151515]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        {value && (
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#790D43]/15 bg-[#F8F9FC]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="معاينة"
              className="h-full w-full object-contain p-1"
            />
          </div>
        )}
        <input
          type="text"
          name={name}
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-11 flex-1 rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-xs text-[#151515] focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
        />
        <label
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#790D43]/25 bg-[#FFFFFF] px-4 text-xs text-[#790D43] transition-colors ${
            uploading
              ? "cursor-wait opacity-60"
              : "cursor-pointer hover:bg-[#F2B99F]/25"
          }`}
        >
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? "جاري الرفع..." : "رفع صورة"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>
      {uploadStatus && (
        <p
          className={`mt-1.5 rounded-lg px-2.5 py-1 text-[11px] ${
            uploadStatus.ok
              ? "bg-[#F8F9FC] text-[#790D43]"
              : "bg-[#F2B99F]/35 text-[#790D43]"
          }`}
        >
          {uploadStatus.message}
        </p>
      )}
    </div>
  );
}
