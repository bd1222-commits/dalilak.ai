"use client";

import React, { useEffect, useState } from "react";
import { Download, Share, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { PwaInstallSettings } from "@/types/catalog";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaRegistrarProps {
  settings: PwaInstallSettings;
}

const IMPRESSIONS_KEY = "dalilak_pwa_impressions";
const DISMISSED_AT_KEY = "dalilak_pwa_dismissed_at";
const DISMISS_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

export function PwaRegistrar({ settings }: PwaRegistrarProps) {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const [delayElapsed, setDelayElapsed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isStandalone, setIsStandalone] = useState(true);
  const [canShowByQuota, setCanShowByQuota] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let activeRegistration: ServiceWorkerRegistration | null = null;

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          activeRegistration = registration;
        })
        .catch(() => {});
    }

    const handleOnline = () => {
      if (activeRegistration) {
        activeRegistration.update().catch(() => {});
      }
      if (navigator.serviceWorker?.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "SYNC_CONTENT" });
      }
    };

    // التحقق من عدم التثبيت المسبق
    const standaloneMode =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as unknown as { standalone?: boolean }).standalone);
    setIsStandalone(standaloneMode);

    // التحقق من جهاز iPhone / iPad Safari فقط
    const ua = navigator.userAgent || "";
    const iosDevice = /iphone|ipad|ipod/i.test(ua);
    const safariEngine =
      /safari/i.test(ua) && !/crios|fxios|edgios|opios/i.test(ua);
    setIsIosSafari(iosDevice && safariEngine);

    // التحقق من سجل الظهور والتأجيل
    try {
      const impressions = Number(localStorage.getItem(IMPRESSIONS_KEY) || "0");
      const dismissedAt = Number(
        localStorage.getItem(DISMISSED_AT_KEY) || "0"
      );
      const cooldownPassed =
        !dismissedAt || Date.now() - dismissedAt > DISMISS_COOLDOWN_MS;
      setCanShowByQuota(
        cooldownPassed && impressions < settings.maxImpressions
      );
    } catch {
      setCanShowByQuota(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setInstallPrompt(null);
      setIsStandalone(true);
      setVisible(false);
    };

    const markInteracted = () => {
      setHasInteracted(true);
    };

    const timer = window.setTimeout(
      () => setDelayElapsed(true),
      Math.max(0, settings.delaySeconds) * 1000
    );

    window.addEventListener("online", handleOnline);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("scroll", markInteracted, { once: true, passive: true });
    window.addEventListener("pointerdown", markInteracted, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("scroll", markInteracted);
      window.removeEventListener("pointerdown", markInteracted);
    };
  }, [settings.delaySeconds, settings.maxImpressions]);

  // إظهار البطاقة فقط عند توفر شروط التثبيت الفعلية أو iPhone Safari وبعد التأخير والتفاعل
  useEffect(() => {
    if (visible) return;
    if (!settings.isEnabled || isStandalone || !canShowByQuota) return;
    if (!delayElapsed || !hasInteracted) return;

    const supported = Boolean(installPrompt) || isIosSafari;
    if (!supported) return;

    try {
      const impressions = Number(localStorage.getItem(IMPRESSIONS_KEY) || "0");
      localStorage.setItem(IMPRESSIONS_KEY, String(impressions + 1));
    } catch {
      // تجاهل
    }
    setVisible(true);
  }, [
    visible,
    settings.isEnabled,
    isStandalone,
    canShowByQuota,
    delayElapsed,
    hasInteracted,
    installPrompt,
    isIosSafari,
  ]);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setInstallPrompt(null);
      setVisible(false);
    }
  };

  const handleDismiss = () => {
    setVisible(false);
    setCanShowByQuota(false);
    try {
      localStorage.setItem(DISMISSED_AT_KEY, String(Date.now()));
    } catch {
      // تجاهل
    }
  };

  if (!visible) {
    return null;
  }

  return (
    <aside
      aria-label={settings.titleAr}
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-md rounded-2xl border border-[#790D43]/18 bg-[#FFFFFF] p-4 shadow-lg sm:right-auto sm:left-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <BrandMark className="h-10 w-10 shrink-0" />
          <div className="min-w-0">
            <h3 className="font-foda text-sm text-[#151515]">
              {settings.titleAr}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#151515]/75">
              {settings.descriptionAr}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="إغلاق"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#151515]/55 hover:bg-[#F8F9FC] hover:text-[#151515]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* لأجهزة iPhone Safari فقط عند غياب beforeinstallprompt */}
      {!installPrompt && isIosSafari ? (
        <div className="mt-3 space-y-3">
          <div className="flex items-start gap-2 rounded-xl border border-[#F2B99F]/60 bg-[#F8F9FC] px-3 py-2.5 text-xs leading-relaxed text-[#151515]">
            <Share className="mt-0.5 h-4 w-4 shrink-0 text-[#790D43]" />
            <span>{settings.iosInstructionsAr}</span>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleDismiss}
              className="min-h-[38px] rounded-xl border border-[#790D43]/20 px-4 py-1.5 text-xs text-[#151515]/80 hover:bg-[#F8F9FC]"
            >
              {settings.dismissButtonTextAr}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#790D43] px-4 py-2 text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E0933]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{settings.installButtonTextAr}</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="min-h-[40px] rounded-xl border border-[#790D43]/20 px-4 py-2 text-xs text-[#151515]/80 transition-colors hover:bg-[#F8F9FC]"
          >
            {settings.dismissButtonTextAr}
          </button>
        </div>
      )}
    </aside>
  );
}
