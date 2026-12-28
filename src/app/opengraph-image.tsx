import { ImageResponse } from "next/og";

import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.name} — Full-Stack Developer`;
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
          background: "#0a0c0a",
          color: "#f1f3ec",
          padding: "64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background:
              "radial-gradient(circle at 85% 15%, rgba(123,241,168,0.18), transparent 45%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: "#f1f3ec",
                color: "#0a0c0a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              AJ
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 22, fontWeight: 600 }}>{siteConfig.name}</div>
              <div style={{ fontSize: 15, color: "#a4aa9d", letterSpacing: 2 }}>
                FULL-STACK DEVELOPER
              </div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: "1px solid rgba(123,241,168,0.35)",
              background: "rgba(123,241,168,0.10)",
              color: "#7bf1a8",
              borderRadius: 999,
              padding: "10px 18px",
              fontSize: 15,
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: 999, background: "#7bf1a8" }} />
            Available for remote work
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -3,
            }}
          >
            I build fast, secure web apps.
          </div>
          <div
            style={{
              marginTop: 22,
              fontSize: 25,
              lineHeight: 1.4,
              color: "#a4aa9d",
            }}
          >
            Next.js frontends, Express APIs and MongoDB backends — with auth,
            dashboards and payments that work in production.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #272c25",
            paddingTop: 26,
            fontSize: 18,
            color: "#a4aa9d",
          }}
        >
          <div style={{ display: "flex", gap: 22 }}>
            <span>Next.js</span>
            <span>TypeScript</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>Better Auth</span>
          </div>
          <div style={{ display: "flex", color: "#7bf1a8" }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
