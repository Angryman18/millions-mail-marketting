import Link from "next/link";
import { MobileNav } from "@/components/marketing/mobile-nav";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { content } from "@/lib/content";

export function Navbar() {
  const { nav, site } = content;

  return (
    <header className="sticky top-0 z-50 h-[var(--header-height)] border-b border-outline-variant/70 bg-[color-mix(in_srgb,var(--surface)_82%,transparent)] backdrop-blur-lg">
      <div className="container-site flex h-full items-center justify-between gap-4">
        <Logo name={site.name} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="label-md rounded-md px-3 py-2 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href={nav.cta.href} size="sm">
              {nav.cta.label}
            </Button>
          </span>
          <MobileNav
            links={nav.links}
            cta={nav.cta}
            openLabel={nav.openLabel}
            closeLabel={nav.closeLabel}
          />
        </div>
      </div>
    </header>
  );
}
