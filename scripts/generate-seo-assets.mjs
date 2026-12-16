// One-off asset generator for Phase 10 (SEO): rasterizes brand-colored SVGs
// into the PNG favicons and OG image that social platforms/browsers expect
// (most don't accept SVG for these). Re-run with `node scripts/generate-seo-assets.mjs`
// if the brand colors or logo mark ever change.
//
// TODO: the OG image uses a generic sans-serif fallback, not the site's real
// Anton/Playfair Display webfonts (server-side raster rendering doesn't load
// Google Fonts). Regenerate with the real typefaces once that's worth the
// extra tooling, or replace with a designed image once real photography
// exists.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import path from "node:path";

const publicDir = path.join(import.meta.dirname, "..", "public");

const MOSS = "#3A4632";
const BONE = "#F1ECE1";

const LEAF_PATH =
  "M12 3C7 3 3 7 3 13c0 4 3 7 7 7 6 0 11-5 11-14 0-1-.2-2-.5-3-3 1-6 2-8.5 4.5C10 9.5 9 12 9 15";

mkdirSync(publicDir, { recursive: true });

function faviconSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${MOSS}" stroke-width="2">
    <path d="${LEAF_PATH}" />
  </svg>`;
}

async function makeFavicon(size, filename) {
  await sharp(Buffer.from(faviconSvg(size)))
    .resize(size, size)
    .png()
    .toFile(path.join(publicDir, filename));
  console.log(`wrote public/${filename}`);
}

async function makeOgImage() {
  const w = 1200;
  const h = 630;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="${MOSS}" />
    <g transform="translate(${w - 60}, ${h / 2}) scale(22)" opacity="0.08">
      <path d="${LEAF_PATH}" transform="translate(-12,-12)" fill="none" stroke="${BONE}" stroke-width="0.5" />
    </g>
    <g transform="translate(90, 200)">
      <path d="${LEAF_PATH}" transform="scale(3.2)" fill="none" stroke="${BONE}" stroke-width="1.3" />
    </g>
    <text x="90" y="330" font-family="Arial, sans-serif" font-weight="800" font-size="72" letter-spacing="-1" fill="${BONE}">ECO SCOUR</text>
    <text x="90" y="405" font-family="Arial, sans-serif" font-weight="800" font-size="72" letter-spacing="-1" fill="${BONE}">CLEANING</text>
    <text x="90" y="460" font-family="Arial, sans-serif" font-style="italic" font-size="30" fill="${BONE}" opacity="0.85">Chemical-free cleaning in Calgary</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .png()
    .toFile(path.join(publicDir, "og-image.png"));
  console.log("wrote public/og-image.png");
}

await makeFavicon(32, "favicon-32x32.png");
await makeFavicon(180, "apple-touch-icon.png");
await makeOgImage();
