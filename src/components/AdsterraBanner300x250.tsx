"use client";

import React, { useEffect, useRef } from "react";

const BANNER_KEY = "e9300738e9aec5d6c69a27883140575c";
const BANNER_SRC = "https://bauval.org/22/e9300738e9aec5d6c69a27883140575c";

export function AdsterraBanner300x250() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = "";

    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.text = `
      atOptions = {
        'key' : '${BANNER_KEY}',
        'format' : 'iframe',
        'height' : 250,
        'width' : 300,
        'params' : {}
      };
    `;

    const invokeScript = document.createElement("script");
    invokeScript.type = "text/javascript";
    invokeScript.async = true;
    invokeScript.setAttribute("data-cfasync", "false");
    invokeScript.src = BANNER_SRC;

    container.appendChild(configScript);
    container.appendChild(invokeScript);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <aside
      aria-label="إعلان"
      className="mx-auto flex flex-col items-center rounded-2xl border border-[#790D43]/10 bg-[#FFFFFF] p-4 shadow-2xs"
    >
      <span className="mb-2 text-[11px] text-[#151515]/55">إعلان</span>
      <div
        ref={containerRef}
        className="mx-auto flex min-h-[250px] w-[300px] items-center justify-center overflow-hidden rounded-xl bg-[#F8F9FC]"
      />
    </aside>
  );
}
