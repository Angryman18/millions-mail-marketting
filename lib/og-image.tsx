import "server-only";
import { ImageResponse } from "next/og";
import { content } from "@/lib/content";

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
          "radial-gradient(circle at 88% 8%, #d6e3ff 0%, rgba(214,227,255,0) 55%), #f9f9ff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 52,
            height: 52,
            background: "#00327d",
            borderRadius: 12,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            paddingBottom: 12,
            gap: 4,
          }}
        >
          <div style={{ width: 6, height: 12, background: "white" }} />
          <div style={{ width: 6, height: 20, background: "white" }} />
          <div style={{ width: 6, height: 26, background: "white" }} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "#111c2d", letterSpacing: -1 }}>
          {site.name}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#111c2d",
            letterSpacing: -3,
            lineHeight: 1.04,
            maxWidth: 920,
          }}
        >
          {site.ogImage.headline}
        </div>
        <div style={{ fontSize: 28, color: "#434653", maxWidth: 820, lineHeight: 1.4 }}>
          {site.ogImage.subline}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 10, height: 10, borderRadius: 999, background: "#0f6b4a" }} />
        <div style={{ fontSize: 22, color: "#00327d", fontWeight: 600 }}>{site.ogImage.footer}</div>
      </div>
    </div>,
    { ...ogSize },
  );
}
