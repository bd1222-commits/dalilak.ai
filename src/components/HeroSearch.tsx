"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/tools?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/tools");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-2.5 rounded-2xl border border-[#790D43]/20 bg-[#FFFFFF] p-2 shadow-sm sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute top-1/2 right-4 h-5 w-5 -translate-y-1/2 text-[#790D43]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث عن أداة أو خدمة..."
          aria-label="ابحث عن أداة أو خدمة"
          className="h-12 w-full rounded-xl bg-transparent pr-12 pl-4 text-sm text-[#151515] placeholder:text-[#151515]/55 focus:outline-none sm:text-base"
        />
      </div>

      <button
        type="submit"
        className="inline-flex h-12 min-w-[120px] items-center justify-center gap-2 rounded-xl bg-[#790D43] px-6 text-sm text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
      >
        <Search className="h-4 w-4" />
        <span>بحث</span>
      </button>
    </form>
  );
}
