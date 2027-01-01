import { Mail } from "lucide-react";
import { ContactForm } from "@/components/marketing/contact-form";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const page = content.pages.contact;

export const metadata = pageMetadata(page);

export default function ContactPage() {
  return (
    <main id="main" className="section">
      <div className="container-site max-w-2xl">
        <p className="kicker">{page.eyebrow}</p>
        <h1 className="heading-lg mt-4">{page.heading}</h1>
        <p className="lead mt-4">{page.body}</p>

        <a
          href={`mailto:${page.email}`}
          className="group mt-8 flex items-center gap-4 bg-card p-5 ring-1 ring-foreground/10 transition-shadow hover:ring-primary/50"
        >
          <span className="flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary">
            <Mail className="size-5" />
          </span>
          <span>
            <span className="block font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">Email us</span>
            <span className="mt-0.5 block text-lg font-semibold tracking-tight group-hover:text-primary">{page.email}</span>
          </span>
        </a>

        <div className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight">Send us a message</h2>
          <p className="mt-2 text-sm text-muted-foreground">Prefer a form? Tell us what you need and we&apos;ll reply by email.</p>
          <div className="mt-5">
            <ContactForm />
          </div>
        </div>

      </div>
    </main>
  );
}
