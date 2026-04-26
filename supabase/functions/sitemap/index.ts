import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE_URL =
  Deno.env.get("PUBLIC_SITE_URL") || "https://incipit-igl-nexus.lovable.app";

const STATIC_ROUTES = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/blog", priority: "0.9", changefreq: "daily" },
  { path: "/features", priority: "0.7", changefreq: "weekly" },
  { path: "/pricing", priority: "0.7", changefreq: "weekly" },
  { path: "/about-us", priority: "0.6", changefreq: "monthly" },
  { path: "/contact", priority: "0.6", changefreq: "monthly" },
  { path: "/services", priority: "0.7", changefreq: "weekly" },
  { path: "/use-cases", priority: "0.6", changefreq: "monthly" },
  { path: "/security", priority: "0.5", changefreq: "monthly" },
  { path: "/privacy-policy", priority: "0.4", changefreq: "yearly" },
  { path: "/terms-conditions", priority: "0.4", changefreq: "yearly" },
];

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const isRobots = url.pathname.endsWith("/robots.txt") ||
    url.searchParams.get("type") === "robots";

  if (isRobots) {
    const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /dashboard
Disallow: /auth
Disallow: /profile
Disallow: /wallet

Sitemap: ${SITE_URL}/sitemap.xml
`;
    return new Response(body, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { data: articles, error } = await supabase
      .from("content_articles")
      .select("slug, id, updated_at, published_at, featured_image_url, title")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(5000);

    if (error) throw error;

    const now = new Date().toISOString();
    const staticEntries = STATIC_ROUTES.map(
      (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    ).join("\n");

    const articleEntries = (articles || [])
      .map((a: any) => {
        const slug = a.slug || a.id;
        const lastmod = a.updated_at || a.published_at || now;
        const imageBlock =
          a.featured_image_url && a.featured_image_url.startsWith("http")
            ? `    <image:image>
      <image:loc>${escapeXml(a.featured_image_url)}</image:loc>
      <image:title>${escapeXml(a.title || "")}</image:title>
    </image:image>
`
            : "";
        return `  <url>
    <loc>${SITE_URL}/blog/${escapeXml(slug)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
${imageBlock}  </url>`;
      })
      .join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${staticEntries}
${articleEntries}
</urlset>`;

    return new Response(xml, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=1800",
      },
    });
  } catch (err) {
    console.error("Sitemap error:", err);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/xml; charset=utf-8",
        },
      }
    );
  }
});
