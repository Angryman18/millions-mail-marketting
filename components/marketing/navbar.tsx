"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import type { SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Tracks which "/#section" link's section is currently in the middle of the viewport.
 * The navbar lives in the root layout and survives client-side navigation, so the observer
 * is rebuilt per pathname, otherwise it keeps watching the previous page's (removed) sections.
 */
function useActiveSection(hrefs: string[], pathname: string) {
  const [active, setActive] = useState<string | null>(null);
  const key = hrefs.join(",");

  useEffect(() => {
    const sections = ["hero", ...key.split(",").map((href) => href.replace("/#", ""))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id === "hero" ? null : `/#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [key, pathname]);

  return active;
}

/** True while a `.dark` section sits behind the header strip at the top of the viewport. Rebuilt per pathname. */
function useOverDarkSection(pathname: string) {
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("main .dark, footer .dark");
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)));
        setOverDark(visible.size > 0);
      },
      // Only the top ~64px band of the viewport counts.
      { rootMargin: "0px 0px -92% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      setOverDark(false);
    };
  }, [pathname]);

  return overDark;
}

/**
 * Same-page "/#section" links on the homepage: scroll there ourselves. Next's Link does nothing
 * when the URL already ends in that hash (click Pricing, scroll up, click Pricing again).
 * Runs a frame later so it starts after anything the click re-renders (the mobile menu closing),
 * which could otherwise cancel the smooth scroll.
 */
function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string, pathname: string) {
  if (pathname !== "/" || !href.startsWith("/#") || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  const id = href.slice(2);
  if (!document.getElementById(id)) return;
  event.preventDefault();
  if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
}

export function Navbar({ name, nav }: { name: string; nav: SiteContent["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();
  const active = useActiveSection(
    nav.links.map((link) => link.href),
    pathname,
  );
  const overDark = useOverDarkSection(pathname);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-(--header-height) border-b text-foreground transition-colors duration-300",
        overDark && !open && "dark",
        scrolled || open ? "border-border/60 bg-background/45 backdrop-blur-xl backdrop-saturate-150" : "border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-full items-center justify-between gap-6">
        <Logo name={name} />

        <nav aria-label="Primary" className="hidden md:block" onPointerLeave={() => setHovered(null)}>
          <ul className="flex items-center">
            {nav.links.map((link) => {
              const highlighted = (hovered ?? active) === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(event) => scrollToSection(event, link.href, pathname)}
                    onPointerEnter={() => setHovered(link.href)}
                    aria-current={active === link.href ? "true" : undefined}
                    className={cn(
                      "relative flex h-8 items-center gap-1.5 px-3.5 font-mono text-[0.68rem] font-semibold tracking-[0.14em] uppercase transition-colors",
                      highlighted ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {highlighted ? (
                      <motion.span
                        layoutId="nav-highlight"
                        className="absolute inset-0 -z-10 bg-muted"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    {active === link.href ? <span className="size-1 bg-primary" aria-hidden="true" /> : null}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={nav.cta.href} variant="outline" size="sm" className="hidden sm:inline-flex">
            {nav.cta.label}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.closeLabel : nav.openLabel}
            className="inline-flex size-10 items-center justify-center hover:bg-muted md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-primary"
      />

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            // Not height "auto": measuring it calls window.scrollTo, which cancels the smooth scroll a link starts.
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b bg-background md:hidden"
          >
            <ul className="container-site flex flex-col py-3">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={(event) => {
                      setOpen(false);
                      scrollToSection(event, link.href, pathname);
                    }}
                    className="block border-b border-border/60 py-3 text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <ButtonLink href={nav.cta.href} variant="outline" onClick={() => setOpen(false)} className="w-full">
                  {nav.cta.label}
                </ButtonLink>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
