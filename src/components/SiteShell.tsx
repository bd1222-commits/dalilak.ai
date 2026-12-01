"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PwaRegistrar } from "@/components/PwaRegistrar";
import { PwaInstallSettings, SiteSettings } from "@/types/catalog";

interface SiteShellProps {
  children: React.ReactNode;
  siteSettings: SiteSettings;
  pwaSettings: PwaInstallSettings;
}

export function SiteShell({
  children,
  siteSettings,
  pwaSettings,
}: SiteShellProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    if (isAdminRoute) return;

    let visitorId = "";
    try {
      visitorId = localStorage.getItem("dalilak_vid") || "";
      if (!visitorId) {
        visitorId = crypto.randomUUID();
        localStorage.setItem("dalilak_vid", visitorId);
      }
    } catch {
      // تجاهل في حال تقييد التخزين
    }

    fetch("/api/track-visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pagePath: pathname, visitorId }),
    }).catch(() => {});
  }, [pathname, isAdminRoute]);

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <PwaRegistrar settings={pwaSettings} />
      <div className="flex min-h-screen flex-col">
        <Navbar siteSettings={siteSettings} />
        <main className="flex-1">{children}</main>
        <Footer siteSettings={siteSettings} />
      </div>
    </>
  );
}
