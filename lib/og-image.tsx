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
  const { headline, highlight } = site.ogImage;
  const at = headline.indexOf(highlight);
  const [before, after] = at >= 0 ? [headline.slice(0, at), headline.slice(at + highlight.length)] : [headline, ""];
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
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={logoDataUri} width={76} height={76} alt="" />
        {/* Wordmark, as in the navbar: lowercase "millions" + a solid "MAIL" tag. */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#0a0a0a", letterSpacing: -2 }}>millions</div>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 5,
              color: "#ffffff",
              background: "#0a0a0a",
              padding: "6px 10px 6px 14px",
            }}
          >
            MAIL
          </div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontSize: 72,
            fontWeight: 700,
            color: "#0a0a0a",
            letterSpacing: -3,
            lineHeight: 1.1,
            maxWidth: 1000,
          }}
        >
          {/* Satori lays out flex children as boxes, so each word is its own box to keep natural wrapping. */}
          {before.split(" ").filter(Boolean).map((word, i) => (
            <span key={`b${i}`} style={{ marginRight: 18 }}>
              {word}
            </span>
          ))}
          {at >= 0
            ? highlight.split(" ").map((word, i) => (
                <span
                  key={`h${i}`}
                  style={{ background: "#ccfbf1", color: "#0f766e", padding: "0 8px", marginRight: 10, marginLeft: i ? -10 : -8 }}
                >
                  {word}
                </span>
              ))
            : null}
          {after.split(" ").filter(Boolean).map((word, i) => (
            <span key={`a${i}`} style={{ marginRight: 18, marginLeft: i === 0 && /^[.,!?]/.test(word) ? -18 : 0 }}>
              {word}
            </span>
          ))}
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
