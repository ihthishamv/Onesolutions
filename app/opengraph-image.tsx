import { ImageResponse } from "next/og";
import { logoMarkSvg } from "@/components/logo/LogoMark";

export const alt = "One Solutions – Microsoft technology consulting in Dubai, UAE";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const src = `data:image/svg+xml;base64,${Buffer.from(logoMarkSvg()).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 20%, #134e5e 0%, #0B1F3A 55%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={120} height={120} alt="" />
          <div style={{ display: "flex", fontSize: 52, fontWeight: 700 }}>
            One&nbsp;<span style={{ color: "#14B8A6", fontWeight: 500 }}>Solutions</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 950 }}>One partner for your entire business transformation.</div>
          <div style={{ marginTop: 24, fontSize: 28, color: "#A9B8CC" }}>Microsoft technology consulting · Dubai, UAE</div>
        </div>
      </div>
    ),
    size,
  );
}
