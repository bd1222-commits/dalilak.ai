import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { AdsterraPopunder } from "@/components/AdsterraPopunder";
import { SiteShell } from "@/components/SiteShell";
import {
  getPwaInstallSettings,
  getSiteSettings,
} from "@/services/catalog";
import "./globals.css";

const fodaFont = localFont({
  src: "../../public/fonts/Foda-Free-Font.ttf",
  variable: "--font-foda",
  display: "swap",
});

const liftaFont = localFont({
  src: "../../public/fonts/Lifta-Black.otf",
  variable: "--font-lifta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://dalilak.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "دليلك AI – DALILAK AI | منصة اكتشاف أدوات الذكاء الاصطناعي",
    template: "%s | دليلك AI – DALILAK AI",
  },
  description:
    "منصة عربية متخصصة لاكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والكتب الإلكترونية والبرومبتات الجاهزة مع توضيح قيود الخطط المجانية.",
  keywords: [
    "دليلك AI",
    "DALILAK AI",
    "أدوات الذكاء الاصطناعي",
    "فايب كودينغ",
    "Vibe Coding",
    "بناء المواقع بالذكاء الاصطناعي",
    "برومبتات جاهزة",
    "كتب إلكترونية",
  ],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: siteUrl,
    siteName: "دليلك AI – DALILAK AI",
    title: "دليلك AI | اكتشف أفضل أدوات الذكاء الاصطناعي في مكان واحد",
    description:
      "دليلك العربي لاكتشاف أدوات الذكاء الاصطناعي والفايب كودينغ وبناء المشاريع مع بيان واضح للخطط المجانية.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "دليلك AI",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon-192.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#790D43",
  width: "device-width",
  initialScale: 1,
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [siteSettings, pwaSettings] = await Promise.all([
    getSiteSettings(),
    getPwaInstallSettings(),
  ]);

  const gaId = siteSettings.gaMeasurementId?.trim();
  const isValidGaId = gaId && /^G-[A-Z0-9]+$/i.test(gaId);

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${fodaFont.variable} ${liftaFont.variable}`}
    >
      <body className="min-h-screen bg-[#F8F9FC] text-[#151515] antialiased">
        {isValidGaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="dalilak-ga4" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        <AdsterraPopunder />

        <SiteShell siteSettings={siteSettings} pwaSettings={pwaSettings}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
