import "server-only";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type Guide, guidePath, guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const guideParams = (kind: Guide["kind"]) =>
  guides.filter((guide) => guide.kind === kind).map(({ slug }) => ({ slug }));

export function getGuide(kind: Guide["kind"], slug: string): Guide {
  return guides.find((guide) => guide.kind === kind && guide.slug === slug) ?? notFound();
}

export function guideMetadata(guide: Guide): Metadata {
  return pageMetadata({ title: guide.title, description: guide.description, path: guidePath(guide) });
}
