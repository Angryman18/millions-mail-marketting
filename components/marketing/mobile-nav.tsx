"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { IconClose, IconMenu } from "@/components/ui/icons";

type NavLink = { href: string; label: string };

export function MobileNav({
  links,
  cta,
  openLabel,
  closeLabel,
}: {
  links: NavLink[];
  cta: NavLink;
  openLabel: string;
  closeLabel: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-on-surface hover:bg-surface-container lg:hidden"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <IconClose className="h-5 w-5" />
        ) : (
          <IconMenu className="h-5 w-5" />
        )}
      </button>

      {open
        ? createPortal(
            <div
              id="mobile-nav"
              className="fixed inset-x-0 top-[var(--header-height)] bottom-0 z-[60] overflow-y-auto bg-surface lg:hidden"
            >
              <nav
                aria-label="Mobile"
                className="container-site flex flex-col gap-1 py-6"
              >
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    className="rounded-md px-3 py-3 text-[1.0625rem] font-medium text-on-surface hover:bg-surface-container"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href={cta.href}
                  onClick={close}
                  className="mt-4 inline-flex h-12 items-center justify-center rounded-md bg-primary text-[0.9375rem] font-medium text-on-primary"
                >
                  {cta.label}
                </Link>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
