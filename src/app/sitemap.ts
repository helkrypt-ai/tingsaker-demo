import { MetadataRoute } from "next";
import { hytter } from "@/data/hytter";
import { blogPosts } from "@/data/posts";

const BASE_URL = "https://tingsaker-demo.vercel.app";
const locales = ["no", "en"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/hytter",
    "/camping",
    "/fasiliteter",
    "/attraksjoner",
    "/faq",
    "/blogg",
    "/kontakt",
  ];

  const staticEntries = locales.flatMap((locale) =>
    staticPages.map((path) => ({
      url: `${BASE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    }))
  );

  const cabinEntries = locales.flatMap((locale) =>
    hytter.map((hytte) => ({
      url: `${BASE_URL}/${locale}/hytter/${hytte.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }))
  );

  const blogEntries = locales.flatMap((locale) =>
    blogPosts.map((post) => ({
      url: `${BASE_URL}/${locale}/blogg/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }))
  );

  return [...staticEntries, ...cabinEntries, ...blogEntries];
}
