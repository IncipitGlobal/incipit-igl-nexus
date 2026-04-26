import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, if-none-match, if-modified-since",
  "Access-Control-Expose-Headers": "etag, last-modified",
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

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isValidSlug(slug: unknown): slug is string {
  return (
    typeof slug === "string" &&
    slug.length > 0 &&
    slug.length <= 200 &&
    SLUG_RE.test(slug)
  );
}

function isValidHttpsUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.hostname.length > 0;
  } catch {
    return false;
  }
}

async function sha1Hex(input: string): Promise<string> {
  const buf = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest("SHA-1", buf);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function conditionalNotModified(
  req: Request,
  etag: string,
  lastModified: Date
): boolean {
  const ifNoneMatch = req.headers.get("if-none-match");
  if (ifNoneMatch && ifNoneMatch === etag) return true;
  const ifModifiedSince = req.headers.get("if-modified-since");
  if (ifModifiedSince) {
    const since = new Date(ifModifiedSince).getTime();
    if (!isNaN(since) && since >= Math.floor(lastModified.getTime() / 1000) * 1000) {
      return true;
    }
  }
  return false;
}

async function buildRobots(): Promise<{ body: string; lastModified: Date }> {
  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /dashboard
Disallow: /auth
Disallow: /profile
Disallow: /wallet

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return { body, lastModified: new Date() };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const url = new URL(req.url);
  const isRobots =
    url.pathname.endsWith("/robots.txt") ||
    url.searchParams.get("type") === "robots";

  // ---------- robots.txt ----------
  if (isRobots) {
    const { body, lastModified } = await buildRobots();
    const etag = `W/"${await sha1Hex(body)}"`;
    const cacheHeaders = {
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
      ETag: etag,
      "Last-Modified": lastModified.toUTCString(),
      Vary: "Accept-Encoding",
    };
    if (conditionalNotModified(req, etag, lastModified)) {
      return new Response(null, { status: 304, headers: { ...corsHeaders, ...cacheHeaders } });
    }
    return new Response(body, {
      headers: {
        ...corsHeaders,
        ...cacheHeaders,
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  // ---------- sitemap.xml ----------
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

    if (error) {
      // Never serve a 200 with empty urlset on failure — fail loud, let crawlers retry.
      console.error("sitemap query failed:", error);
      return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><error>sitemap temporarily unavailable</error>`,
        {
          status: 503,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/xml; charset=utf-8",
            "Retry-After": "60",
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // Validate static routes
    const staticEntries = STATIC_ROUTES
      .map((r) => ({ loc: `${SITE_URL}${r.path}`, ...r }))
      .filter((r) => isValidHttpsUrl(r.loc));

    // Validate + sanitize article entries
    const articleEntries = (articles ?? [])
      .map((a: any) => {
        const slug = isValidSlug(a.slug) ? a.slug : null;
        if (!slug) return null;
        const loc = `${SITE_URL}/blog/${slug}`;
        if (!isValidHttpsUrl(loc)) return null;
        const lastmodRaw = a.updated_at || a.published_at;
        const lastmodDate = lastmodRaw ? new Date(lastmodRaw) : null;
        const lastmod =
          lastmodDate && !isNaN(lastmodDate.getTime())
            ? lastmodDate.toISOString()
            : null;
        const image =
          typeof a.featured_image_url === "string" &&
          isValidHttpsUrl(a.featured_image_url)
            ? a.featured_image_url
            : null;
        const title = typeof a.title === "string" ? a.title.slice(0, 300) : "";
        return { loc, lastmod, image, title };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    // Compute Last-Modified from freshest article entry
    const newestTs = articleEntries.reduce<number>((max, u) => {
      const t = u.lastmod ? new Date(u.lastmod).getTime() : 0;
      return t > max ? t : max;
    }, 0);
    const lastModifiedDate = newestTs > 0 ? new Date(newestTs) : new Date();

    const nowIso = new Date().toISOString();
    const staticXml = staticEntries
      .map(
        (r) =>
          `  <url>\n` +
          `    <loc>${escapeXml(r.loc)}</loc>\n` +
          `    <lastmod>${nowIso}</lastmod>\n` +
          `    <changefreq>${r.changefreq}</changefreq>\n` +
          `    <priority>${r.priority}</priority>\n` +
          `  </url>`
      )
      .join("\n");

    const articleXml = articleEntries
      .map((a) => {
        const lastmodTag = a.lastmod
          ? `    <lastmod>${escapeXml(a.lastmod)}</lastmod>\n`
          : "";
        const imageBlock = a.image
          ? `    <image:image>\n` +
            `      <image:loc>${escapeXml(a.image)}</image:loc>\n` +
            `      <image:title>${escapeXml(a.title)}</image:title>\n` +
            `    </image:image>\n`
          : "";
        return (
          `  <url>\n` +
          `    <loc>${escapeXml(a.loc)}</loc>\n` +
          lastmodTag +
          `    <changefreq>weekly</changefreq>\n` +
          `    <priority>0.8</priority>\n` +
          imageBlock +
          `  </url>`
        );
      })
      .join("\n");

    const xml =
      `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n` +
      `        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n` +
      `        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n` +
      `        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"\n` +
      `        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">\n` +
      staticXml +
      (staticXml && articleXml ? "\n" : "") +
      articleXml +
      `\n</urlset>`;

    const etag = `W/"${await sha1Hex(xml)}"`;
    const cacheHeaders = {
      "Cache-Control": "public, max-age=300, s-maxage=900, stale-while-revalidate=86400",
      ETag: etag,
      "Last-Modified": lastModifiedDate.toUTCString(),
      Vary: "Accept-Encoding",
    };

    if (conditionalNotModified(req, etag, lastModifiedDate)) {
      return new Response(null, {
        status: 304,
        headers: { ...corsHeaders, ...cacheHeaders },
      });
    }

    return new Response(xml, {
      status: 200,
      headers: {
        ...corsHeaders,
        ...cacheHeaders,
        "Content-Type": "application/xml; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    console.error("Sitemap error:", err);
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?><error>internal error</error>`,
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/xml; charset=utf-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }
});
