import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { content } from "@/lib/content";

export function Footer() {
  const { footer, site } = content;
  return (
    <footer className="border-t bg-background">
      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
        <div>
          <Logo name={site.name} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{footer.blurb}</p>
          <p className="mt-6 inline-flex items-center gap-2 font-mono text-[0.625rem] tracking-widest text-muted-foreground uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-slow bg-primary" />
              <span className="relative inline-flex size-2 bg-primary" />
            </span>
            {footer.status}
          </p>
          <div className="mt-6">
            <a
              href="https://www.codehype.ai/product/millions-mail?utm_source=codehype_badge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- externally hosted SVG badge */}
              <img
                src="https://www.codehype.ai/badges/millions-mail.svg?variant=find-us&v=20"
                alt="Featured on CodeHype"
                width={180}
                height={65}
                loading="lazy"
                decoding="async"
                className="h-auto max-h-[65px] w-full max-w-[180px]"
              />
            </a>
          </div>
        </div>
        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="font-mono text-[0.625rem] font-semibold tracking-widest text-muted-foreground uppercase">{column.title}</p>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t">
        <p className="container-site py-6 text-xs text-muted-foreground">
          {footer.copyright.replace("{year}", String(new Date().getFullYear()))} Mailchimp, beehiiv, Kit, MailerLite, Sendy and Amazon SES
          are trademarks of their respective owners.
        </p>
      </div>
    </footer>
  );
}
