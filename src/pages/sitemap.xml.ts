import type { APIRoute } from 'astro';
import { paths, basePath } from '../data/editorial';
export const GET: APIRoute = ({ site }) => {
  const urls = ['', ...paths].map(
    (path) => `<url><loc>${new URL(basePath + path, site).href}</loc></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
