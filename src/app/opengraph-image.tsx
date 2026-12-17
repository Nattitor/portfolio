// impeccable-disable design-system-font-size -- 1200x630 OpenGraph ImageResponse canvas
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { portfolioData } from "@/constants/portfolioData";

export const alt = "Freddy Guerra — Web Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const newsreaderSemiBold = await readFile(
  join(process.cwd(), "src/assets/fonts/Newsreader-SemiBold.ttf")
);
const ibmPlexSansRegular = await readFile(
  join(process.cwd(), "src/assets/fonts/IBMPlexSans-Regular.ttf")
);
const ibmPlexMonoMedium = await readFile(
  join(process.cwd(), "src/assets/fonts/IBMPlexMono-Medium.ttf")
);

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#131525",
          color: "#ffffff",
          fontFamily: "IBM Plex Sans",
        }}
      >
        <div style={{ display: "flex", width: "100%", height: "8px", backgroundColor: "#3865a1" }} />
        <div style={{ display: "flex", width: "100%", height: "2px", backgroundColor: "#c8a45e" }} />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "58px 84px 66px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #2a304d",
              paddingBottom: "22px",
              fontFamily: "IBM Plex Mono",
              fontSize: "22px",
              fontWeight: 500,
              color: "#a5b0c6",
            }}
          >
            <span style={{ color: "#c8a45e" }}>@{portfolioData.profile.handle}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <span>Merlo, Buenos Aires · UTC−3 · α Lyrae</span>
              <svg width="46" height="44" viewBox="38 36 122 116" style={{ display: "block" }}>
                <path
                  d="M62 50 L92 66 M62 50 L52 84 M52 84 L92 66 M92 66 L146 92 L134 140 L104 118 Z"
                  stroke="#556085"
                  strokeWidth="2.5"
                  fill="none"
                />
                <path
                  d="M62 39v5.5M62 55.5V61M51 50h5.5M67.5 50H73"
                  stroke="#c8a45e"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  fill="none"
                />
                <circle cx="62" cy="50" r="3.4" fill="#c8a45e" />
                <circle cx="50.2" cy="82.2" r="2.2" fill="#7aa0cf" />
                <circle cx="54.2" cy="86.2" r="2.2" fill="#c8a45e" />
                <circle cx="92" cy="66" r="2.7" fill="#7aa0cf" />
                <circle cx="146" cy="92" r="2.5" fill="#7aa0cf" />
                <circle cx="134" cy="140" r="3.0" fill="#7aa0cf" />
                <circle cx="104" cy="118" r="2.4" fill="#7aa0cf" />
              </svg>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Newsreader",
                fontSize: "92px",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.02,
                color: "#ffffff",
              }}
            >
              {portfolioData.profile.name}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "IBM Plex Sans",
                fontSize: "32px",
                fontWeight: 400,
                lineHeight: 1.4,
                color: "#d6dce8",
                maxWidth: "900px",
              }}
            >
              Web Developer · React, Next.js, TypeScript &amp; Supabase
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #2a304d",
              paddingTop: "22px",
              fontFamily: "IBM Plex Mono",
              fontSize: "22px",
              fontWeight: 500,
              color: "#c8a45e",
            }}
          >
            <span>nattitor-portfolio.vercel.app</span>
            <span style={{ color: "#a5b0c6" }}>Available for remote work</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Newsreader",
          data: newsreaderSemiBold,
          style: "normal",
          weight: 600,
        },
        {
          name: "IBM Plex Sans",
          data: ibmPlexSansRegular,
          style: "normal",
          weight: 400,
        },
        {
          name: "IBM Plex Mono",
          data: ibmPlexMonoMedium,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
