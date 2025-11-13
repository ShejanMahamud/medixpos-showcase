import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://medixpos.johuniq.tech";
  const currentDate = new Date().toISOString();

  return [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 1.0,
      alternates: {
        languages: {
          bn: baseUrl,
          en: `${baseUrl}/en`,
        },
      },
    },
    // GitHub releases page for downloads
    {
      url: "https://github.com/Johuniq/medixpos/releases/latest",
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.95,
    },
    // TODO: Uncomment these pages as they are created
    // {
    //   url: `${baseUrl}/features`,
    //   lastModified: currentDate,
    //   changeFrequency: "monthly" as const,
    //   priority: 0.9,
    // },
    // {
    //   url: `${baseUrl}/pricing`,
    //   lastModified: currentDate,
    //   changeFrequency: "monthly" as const,
    //   priority: 0.9,
    // },
    // {
    //   url: `${baseUrl}/download`,
    //   lastModified: currentDate,
    //   changeFrequency: "weekly" as const,
    //   priority: 0.95,
    // },
    // {
    //   url: `${baseUrl}/support`,
    //   lastModified: currentDate,
    //   changeFrequency: "monthly" as const,
    //   priority: 0.7,
    // },
    // {
    //   url: `${baseUrl}/contact`,
    //   lastModified: currentDate,
    //   changeFrequency: "yearly" as const,
    //   priority: 0.7,
    // },
    // {
    //   url: `${baseUrl}/about`,
    //   lastModified: currentDate,
    //   changeFrequency: "yearly" as const,
    //   priority: 0.6,
    // },
  ];
}
