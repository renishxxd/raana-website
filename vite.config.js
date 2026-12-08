import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';

function seoDomainPlugin() {
  return {
    name: 'raana-seo-domain',
    closeBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/+$/, '');
      if (!siteUrl) return;

      const distDir = path.resolve('dist');
      const sitemapPath = path.join(distDir, 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        const xml = fs.readFileSync(sitemapPath, 'utf8');
        fs.writeFileSync(sitemapPath, xml.replace(/<loc>(\/[^<]*)<\/loc>/g, `<loc>${siteUrl}$1</loc>`));
      }

      const robotsPath = path.join(distDir, 'robots.txt');
      if (fs.existsSync(robotsPath)) {
        const txt = fs.readFileSync(robotsPath, 'utf8');
        fs.writeFileSync(robotsPath, txt.replace(/Sitemap:\s*\/sitemap\.xml/i, `Sitemap: ${siteUrl}/sitemap.xml`));
      }

      const htmlPath = path.join(distDir, 'index.html');
      if (fs.existsSync(htmlPath)) {
        let html = fs.readFileSync(htmlPath, 'utf8');
        html = html.replace('<link rel="canonical" href="/">', `<link rel="canonical" href="${siteUrl}/">`);
        html = html.replace('<meta property="og:url" content="/">', `<meta property="og:url" content="${siteUrl}/">`);
        html = html.replace(
          'content="/images/hero/raana-hero-editorial.jpg"',
          `content="${siteUrl}/images/hero/raana-hero-editorial.jpg"`,
        );
        fs.writeFileSync(htmlPath, html);
      }
    },
  };
}

export default {
  plugins: [react(), seoDomainPlugin()],
};
