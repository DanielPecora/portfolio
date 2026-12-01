import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Daniel Pecora, Full-Stack Developer";

// Colors mirror the theme tokens in globals.css (ImageResponse cannot read CSS).
const colors = { bg: "#100D17", fg: "#EFECF5", muted: "#AEA8BF", accent: "#F5B13D" };

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: colors.bg,
          color: colors.fg,
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: colors.accent,
            color: colors.bg,
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          {siteConfig.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -3 }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 40, color: colors.accent }}>
            Full-Stack Developer
          </div>
          <div style={{ fontSize: 28, color: colors.muted }}>
            {`${siteConfig.location.city}, ${siteConfig.location.countryName}`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
