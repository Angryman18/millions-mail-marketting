import { ImageResponse } from "next/og";

/** Brand mark rendered at any square size (favicon, apple-touch-icon). */
export function renderIcon(px: number, radius: number) {
  const bar = Math.round(px * 0.15);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        background: "#00327d",
        borderRadius: radius,
        paddingBottom: Math.round(px * 0.2),
        gap: Math.round(px * 0.06),
      }}
    >
      <div style={{ width: bar, height: Math.round(px * 0.3), background: "white" }} />
      <div style={{ width: bar, height: Math.round(px * 0.44), background: "white" }} />
      <div style={{ width: bar, height: Math.round(px * 0.56), background: "white" }} />
    </div>,
    { width: px, height: px },
  );
}
