"use client";

import React, { useState } from "react";
import { Upload } from "lucide-react";
import { uploadMediaAction } from "@/app/admin/actions";

interface MediaUploadInputProps {
  label: string;
  name: string;
  folder: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export function MediaUploadInput({
  label,
  name,
  folder,
  value,
  onChange,
  placeholder = "https://... أو ارفع صورة مباشرة",
}: MediaUploadInputProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadMsg(null);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);

    const res = await uploadMediaAction(fd);
    setUploading(false);

    if (res.ok && res.url) {
      onChange(res.url);
      setUploadMsg("تم رفع الصورة بنجاح.");
    } else {
      setUploadMsg(res.message);
    }
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs text-[#151515]">{label}</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          name={name}
          dir="ltr"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-11 flex-1 rounded-xl border border-[#790D43]/20 bg-[#F8F9FC] px-3.5 text-xs text-[#151515] focus:border-[#790D43] focus:bg-[#FFFFFF] focus:outline-none"
        />
        <label className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#790D43]/25 bg-[#FFFFFF] px-4 text-xs text-[#790D43] transition-colors hover:bg-[#F2B99F]/25">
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
      {uploadMsg && (
        <p className="mt-1 text-[11px] text-[#790D43]">{uploadMsg}</p>
      )}
    </div>
  );
}
