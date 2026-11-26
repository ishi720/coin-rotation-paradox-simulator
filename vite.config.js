import { defineConfig, loadEnv } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

/**
 * Puts the site's public URL (SITE_URL) into index.html as %SITE_URL%,
 * and writes robots.txt and sitemap.xml that point at it.
 * @param {string} siteUrl e.g. https://coin-rotation.suisui.fun (no trailing slash)
 */
function site(siteUrl) {
  const today = new Date().toISOString().slice(0, 10);
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // '' = read every variable, not only VITE_*; real env vars win over .env
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.SITE_URL || '').replace(/\/+$/, '');
  if (!siteUrl) throw new Error('SITE_URL is not set (GitHub: repository variable; local: .env)');

  return {
    plugins: [svelte(), site(siteUrl)],
    // relative paths so the built files work from any folder (e.g. GitHub Pages)
    base: './',
  };
});
