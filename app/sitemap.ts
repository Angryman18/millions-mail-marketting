import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/content/guides";
import { home } from "@/content/home";
import { content, siteUrl } from "@/lib/content";

/** `lastModified` is only set where we track a real date: search engines ignore it once it proves unreliable. */
export default function sitemap(): MetadataRoute.Sitemap {
  const { contact, privacy, terms, refunds } = content.pages;
  return [
    { url: `${siteUrl}/`, lastModified: home.updated },
    ...guides.map((guide) => ({ url: `${siteUrl}${guidePath(guide)}`, lastModified: guide.updated })),
    ...[contact, privacy, terms, refunds].map((page) => ({ url: `${siteUrl}${page.path}` })),
  ];
}
