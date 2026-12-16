// impeccable-disable design-system-font-size -- 1200x630 OpenGraph ImageResponse canvas
import { ImageResponse } from "next/og";
import { portfolioData } from "@/constants/portfolioData";

export const alt = "Freddy Guerra — Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f6f7f8",
          color: "#14161a",
          padding: "72px 84px",
          borderTop: "10px solid #b33f24",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #d5d9e0",
            paddingBottom: "24px",
            fontFamily: "sans-serif",
            fontSize: "24px",
            color: "#555b66",
          }}
        >
          <span>@{portfolioData.profile.handle}</span>
          <span>Merlo, Buenos Aires · UTC−3</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
            }}
          >
            {portfolioData.profile.name}
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "34px",
              lineHeight: 1.4,
              color: "#3b4048",
              maxWidth: "880px",
            }}
          >
            Web Developer · React, Next.js, TypeScript & Supabase
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #d5d9e0",
            paddingTop: "24px",
            fontFamily: "sans-serif",
            fontSize: "22px",
            color: "#b33f24",
          }}
        >
          <span>nattitor-portfolio.vercel.app</span>
          <span style={{ color: "#555b66" }}>Available for remote work</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
