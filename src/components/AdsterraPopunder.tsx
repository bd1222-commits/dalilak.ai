"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const POPUNDER_SCRIPT_ID = "adsterra-popunder-bc17a6c4e04ae03c0454196f1e58ce7e";
const POPUNDER_SCRIPT_SRC =
  "https://abscloud.org/1/bc17a6c4e04ae03c0454196f1e58ce7e";

export function AdsterraPopunder() {
  const pathname = usePathname();
  const isExcluded =
    pathname?.startsWith("/admin") || pathname?.startsWith("/login");

  useEffect(() => {
    if (isExcluded) {
      return;
    }

    const alreadyLoaded =
      document.getElementById(POPUNDER_SCRIPT_ID) ||
      document.head.querySelector(`script[src="${POPUNDER_SCRIPT_SRC}"]`) ||
      document.querySelector(`script[src="${POPUNDER_SCRIPT_SRC}"]`);

    if (alreadyLoaded) {
      return;
    }

    const script = document.createElement("script");
    script.id = POPUNDER_SCRIPT_ID;
    script.src = POPUNDER_SCRIPT_SRC;
    script.async = true;
    script.setAttribute("data-cfasync", "false");

    document.head.appendChild(script);
  }, [isExcluded]);

  return null;
}
