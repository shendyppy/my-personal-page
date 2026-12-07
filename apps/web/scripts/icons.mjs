// Regenerate the favicon, the SVG icon and the apple icon from the footer's LogoMark, as the browser paints it.
// The mark's colours are CSS (palette tokens mixed in oklab), so the page is rendered in Chrome and every shape is
// written out with its computed fill and stroke: the icons always match the site.
//
// Usage: npm run dev (or start), then: npm run icons [-- http://localhost:3000]
// Writes src/app/icon.svg, src/app/apple-icon.png and src/app/favicon.ico.

import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const APP = fileURLToPath(new URL("../src/app/", import.meta.url));
const base = process.argv[2] ?? "http://localhost:3000";
const STROKE = 1.4; // in the mark's 64-unit viewBox: about 0.7 px at 32 px, still a line at 180 px

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(base, { waitUntil: "networkidle" });

const svg = await page.evaluate((stroke) => {
  const source = document.querySelector("[data-logo-mark] svg");
  const copy = source.cloneNode(true);
  // Computed colours come back as oklab(); paint each on a pixel and read it back as hex, which every renderer reads.
  const pixel = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const hex = (color) => {
    if (color === "none") return color;
    pixel.clearRect(0, 0, 1, 1);
    pixel.fillStyle = color;
    pixel.fillRect(0, 0, 1, 1);
    return `#${[...pixel.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
  };
  const from = [source, ...source.querySelectorAll("*")];
  const to = [copy, ...copy.querySelectorAll("*")];
  from.forEach((node, i) => {
    const style = getComputedStyle(node);
    const out = to[i];
    if (node.tagName === "path") {
      out.setAttribute("fill", hex(style.fill));
      out.setAttribute("stroke", hex(style.stroke));
      if (style.stroke !== "none") {
        out.setAttribute("stroke-width", String(stroke));
        out.setAttribute("stroke-linecap", "round");
        out.setAttribute("stroke-linejoin", "round");
      }
    }
    out.removeAttribute("class");
    out.removeAttribute("style");
    out.removeAttribute("data-lit");
    out.removeAttribute("data-shade");
    out.removeAttribute("data-tone");
    out.removeAttribute("aria-hidden");
  });
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  // Empty shade paths carry nothing.
  copy.querySelectorAll('path:not([d]), path[d=""]').forEach((p) => p.remove());
  return copy.outerHTML;
}, STROKE);
await writeFile(join(APP, "icon.svg"), svg);

const shot = async (size, inner, background) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<body style="margin:0;display:grid;place-items:center;width:${size}px;height:${size}px;background:${background}">` +
      `<div style="width:${inner}px;height:${inner}px">${svg.replace("<svg", '<svg width="100%" height="100%"')}</div></body>`,
  );
  return page.screenshot({ omitBackground: background === "transparent" });
};

// iOS rounds the corners itself and wants an opaque square.
await writeFile(join(APP, "apple-icon.png"), await shot(180, 150, "#ffffff"));

// An .ico may hold a PNG as is: a 6-byte header, one 16-byte entry, then the image.
const png = await shot(32, 32, "transparent");
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); // type: icon
head.writeUInt16LE(1, 4); // one image
head.writeUInt8(32, 6); // width
head.writeUInt8(32, 7); // height
head.writeUInt16LE(1, 10); // colour planes
head.writeUInt16LE(32, 12); // bits per pixel
head.writeUInt32LE(png.length, 14);
head.writeUInt32LE(22, 18); // offset of the image
await writeFile(join(APP, "favicon.ico"), Buffer.concat([head, png]));

await browser.close();
console.log("wrote icon.svg, apple-icon.png, favicon.ico");
