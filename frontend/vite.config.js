import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

/**
 * Injects absolute canonical/social URLs and generates sitemap.xml when VITE_SITE_URL is set.
 */
function seoPlugin(siteUrl) {
  const cleanUrl = siteUrl ? siteUrl.replace(/\/+$/, "") : "";

  return {
    name: "portfolio-seo",
    transformIndexHtml(html) {
      if (!cleanUrl) return html;

      return html
        .replace('<link rel="canonical" href="/" />', `<link rel="canonical" href="${cleanUrl}/" />`)
        .replace(
          '<meta property="og:type" content="website" />',
          `<meta property="og:type" content="website" />\n    <meta property="og:url" content="${cleanUrl}/" />`
        )
        .replaceAll('content="/images/profile.jpeg"', `content="${cleanUrl}/images/profile.jpeg"`)
        .replace(
          '"image": "/images/profile.jpeg",',
          `"url": "${cleanUrl}/",\n        "image": "${cleanUrl}/images/profile.jpeg",`
        );
    },
    closeBundle() {
      if (!cleanUrl) return;

      const distDir = path.resolve(__dirname, "dist");
      if (!fs.existsSync(distDir)) return;

      const today = new Date().toISOString().split("T")[0];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${cleanUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap, "utf8");

      const robotsPath = path.join(distDir, "robots.txt");
      const baseRobots = fs.existsSync(robotsPath)
        ? fs.readFileSync(robotsPath, "utf8").trimEnd()
        : "User-agent: *\nAllow: /\nDisallow: /admin";

      if (!baseRobots.includes("Sitemap:")) {
        fs.writeFileSync(robotsPath, `${baseRobots}\nSitemap: ${cleanUrl}/sitemap.xml\n`, "utf8");
      }
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL || "";

  return {
    plugins: [react(), seoPlugin(siteUrl)],
    server: { proxy: { "/api": "http://localhost:5000" } }
  };
});
