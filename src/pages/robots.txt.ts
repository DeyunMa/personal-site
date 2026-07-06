import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL("https://deyunma.com")).toString().replace(/\/$/, "");

  return new Response(`User-agent: *
Allow: /

Sitemap: ${origin}/sitemap-index.xml
`);
};

