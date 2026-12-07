import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { SITE_CONFIG } from "@/constants/config";

export const alt = `${SITE_CONFIG.author} | Product Analyst`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori renders inline styles only, so the palette is repeated here as literals (globals.css :root). The mark is the
// generated icon.svg (npm run icons), so the card carries the same machine as the header and the tab.
export default async function OpenGraphImage() {
  const mark = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#ffffff",
          color: "#22203a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori draws plain img only */}
          <img src={`data:image/svg+xml;base64,${mark}`} width={96} height={96} alt="" />
          <div style={{ fontSize: 30, color: "#b23a26" }}>Product Analyst, frontend-focused full stack engineer</div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, marginTop: 28, maxWidth: 980 }}>
          I turn fuzzy requests into specs engineers can ship, and I still build the frontend.
        </div>
        <div style={{ display: "flex", marginTop: 40, fontSize: 30, color: "#5e5873" }}>
          {SITE_CONFIG.author}, HR Tech and FinTech, Jakarta
        </div>
      </div>
    ),
    size,
  );
}
