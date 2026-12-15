import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { content } from "@/lib/content";

const page = content.pages.notFound;

export const metadata: Metadata = {
  title: page.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main" className="section relative isolate flex-1">
      <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-site max-w-2xl text-center">
        <p className="text-shimmer font-mono text-7xl font-semibold tracking-tighter">404</p>
        <h1 className="heading-lg mt-6">{page.heading}</h1>
        <p className="lead mt-4">{page.body}</p>
        <ButtonLink href={page.cta.href} className="mt-8">
          {page.cta.label}
        </ButtonLink>
      </div>
    </main>
  );
}
