import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MedixPOS - ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার বাংলাদেশ | #1 Pharmacy POS Software",
    short_name: "MedixPOS",
    description:
      "বাংলাদেশের #1 ফার্মেসি ম্যানেজমেন্ট সফটওয়্যার। স্টক ব্যবস্থাপনা, বিলিং, ইনভেন্টরি ট্র্যাকিং, মেয়াদ নিয়ন্ত্রণ। 1000+ ফার্মেসির বিশ্বস্ত সমাধান।",
    start_url: "/?utm_source=pwa",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4f46e5",
    orientation: "portrait-primary",
    scope: "/",
    lang: "bn",
    dir: "ltr",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
    categories: ["business", "productivity", "finance"],
    screenshots: [
      {
        src: "/showcase.png",
        sizes: "1902x978",
        type: "image/png",
        label: "MedixPOS Dashboard",
      },
    ],
  };
}
