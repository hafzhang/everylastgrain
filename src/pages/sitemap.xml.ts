import type { APIRoute } from "astro";

// Only pages that actually exist are listed. Future January pages get added
// here when they go live — never pre-declare URLs that 404.
const STATIC_PATHS = [
  "/",
  "/about/",
  "/how-to-play/",
  "/where-to-play/",
  "/steam/",
  "/finds/",
  "/mobile/",
  "/unblocked/",
];

export const GET: APIRoute = ({ site }) => {
  const base = (
    site?.toString() || "https://everylastgrain.guide/"
  ).replace(/\/$/, "");
  const lastmod = "2026-12-06";
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_PATHS.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
