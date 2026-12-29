import { ImageResponse } from "next/og"
import { content } from "@/content"

export const alt = "Punit Medar — Software Engineer and AI/ML developer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
          backgroundColor: "#0A0907",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -260,
            right: -140,
            width: 760,
            height: 760,
            borderRadius: 9999,
            backgroundImage: "radial-gradient(circle, rgba(245,176,20,0.42) 0%, rgba(245,176,20,0) 68%)",
          }}
        />

        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 8, color: "#FFDF20" }}>
            01 / PORTFOLIO
          </div>
          <div style={{ display: "flex", width: 120, height: 2, backgroundColor: "#F5B014" }} />
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 8, color: "rgba(255,255,255,0.55)" }}>
            2026
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
            <div style={{ display: "flex", fontSize: 138, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
              {content.name.first}
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 138,
                fontWeight: 800,
                letterSpacing: -6,
                lineHeight: 1,
                color: "#F5B014",
              }}
            >
              {content.name.last}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 38,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            Software Engineer · AI/ML · Full-Stack
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 22,
            fontSize: 24,
            color: "rgba(255,255,255,0.55)",
            fontFamily: "monospace",
          }}
        >
          <div style={{ display: "flex" }}>MCA at PES University</div>
          <div style={{ display: "flex", color: "#F5B014" }}>·</div>
          <div style={{ display: "flex" }}>Bengaluru, India</div>
          <div style={{ display: "flex", color: "#F5B014" }}>·</div>
          <div style={{ display: "flex" }}>{content.email}</div>
        </div>
      </div>
    ),
    size,
  )
}
