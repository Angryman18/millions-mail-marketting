import "server-only";
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { content } from "@/lib/content";

const logoDataUri = `data:image/png;base64,${readFileSync(join(process.cwd(), "app/icon.png")).toString("base64")}`;

export const ogSize = { width: 1200, height: 630 };

/** Shared renderer for the Open Graph and Twitter card images. */
export function renderOgImage() {
  const { site } = content;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background:
          "radial-gradient(circle at 88% 8%, #ccfbf1 0%, rgba(204,251,241,0) 55%), #ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={logoDataUri} width={52} height={52} alt="" />
        <div style={{ fontSize: 30, fontWeight: 700, color: "#0a0a0a", letterSpacing: -1 }}>
          {site.name}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#0a0a0a",
            letterSpacing: -3,
            lineHeight: 1.04,
            maxWidth: 920,
          }}
        >
          {site.ogImage.headline}
        </div>
        <div style={{ fontSize: 28, color: "#525252", maxWidth: 820, lineHeight: 1.4 }}>
          {site.ogImage.subline}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 10, height: 10, borderRadius: 0, background: "#14b8a6" }} />
        <div style={{ fontSize: 22, color: "#0f766e", fontWeight: 600 }}>{site.ogImage.footer}</div>
      </div>
    </div>,
    { ...ogSize },
  );
}
