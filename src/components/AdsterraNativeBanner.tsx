"use client";

import React, { useEffect } from "react";

const NATIVE_CONTAINER_ID = "container-1ea733d0b6003f0151390f17023b05a1";
const NATIVE_SCRIPT_ID = "adsterra-native-1ea733d0b6003f0151390f17023b05a1";
const NATIVE_SCRIPT_SRC =
  "https://bauval.org/21/1ea733d0b6003f0151390f17023b05a1";

export function AdsterraNativeBanner() {
  useEffect(() => {
    const alreadyExists =
      document.getElementById(NATIVE_SCRIPT_ID) ||
      document.querySelector(`script[src="${NATIVE_SCRIPT_SRC}"]`);

    if (alreadyExists) {
      return;
    }

    const script = document.createElement("script");
    script.id = NATIVE_SCRIPT_ID;
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = NATIVE_SCRIPT_SRC;

    document.body.appendChild(script);
  }, []);

  return (
    <aside
      aria-label="محتوى مقترح وإعلان"
      className="mx-auto w-full max-w-7xl rounded-2xl border border-[#790D43]/10 bg-[#FFFFFF] p-4 shadow-2xs sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[11px] text-[#151515]/55">
          محتوى مقترح / إعلان
        </span>
      </div>
      <div id={NATIVE_CONTAINER_ID} className="min-h-[100px] w-full" />
    </aside>
  );
}
