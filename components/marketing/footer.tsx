import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { content } from "@/lib/content";

export function Footer() {
  const { footer, site } = content;

  return (
    <footer className="mt-auto border-t border-outline-variant bg-surface-container-low">
      <div className="container-site py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,minmax(0,0.7fr))]">
          <div className="max-w-sm">
            <Logo name={site.name} />
            <p className="body-md mt-4">{footer.blurb}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="label-md text-on-surface">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-on-surface-variant transition-colors hover:text-on-surface"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-outline-variant">
        <div className="container-site flex flex-col gap-2 py-5 text-sm text-on-surface-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
          <p>{footer.status}</p>
        </div>
      </div>
    </footer>
  );
}
