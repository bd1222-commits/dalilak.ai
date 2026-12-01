import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "دليلك AI – DALILAK AI",
    short_name: "دليلك AI",
    description:
      "منصة عربية لاكتشاف أدوات الذكاء الاصطناعي وأدوات الفايب كودينغ والموارد الرقمية.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#F8F9FC",
    theme_color: "#790D43",
    dir: "rtl",
    lang: "ar",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-192.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
