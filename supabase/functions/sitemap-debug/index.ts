// Admin-only proxy for the sitemap & robots debug page.
// Performs server-side admin authorization so non-admins receive a real
// HTTP 403 response even if the UI route is bypassed.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Expose-Headers": "etag, last-modified",
};

const j = (data: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", ...extra },
  });

type ProbeRequest = {
  target: "sitemap" | "robots";
  conditional?: { if_none_match?: string; if_modified_since?: string };
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return j({ error: "method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) {
    return j({ error: "Forbidden — authentication required" }, 403);
  }

  const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
  const ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
  const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  const userClient = createClient(SUPABASE_URL, ANON_KEY, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData.user) {
    return j({ error: "Forbidden — invalid session" }, 403);
  }

  const admin = createClient(SUPABASE_URL, SERVICE_KEY);
  const { data: isAdmin, error: roleErr } = await admin.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });
  if (roleErr) return j({ error: "role check failed", detail: roleErr.message }, 500);
  if (!isAdmin) return j({ error: "Forbidden — admin only" }, 403);

  let body: ProbeRequest;
  try {
    body = await req.json();
  } catch {
    return j({ error: "invalid JSON body" }, 400);
  }
  if (!body || (body.target !== "sitemap" && body.target !== "robots")) {
    return j({ error: "target must be 'sitemap' or 'robots'" }, 400);
  }

  const target =
    body.target === "robots"
      ? `${SUPABASE_URL}/functions/v1/sitemap?type=robots`
      : `${SUPABASE_URL}/functions/v1/sitemap`;

  const probeHeaders: Record<string, string> = {};
  if (body.conditional?.if_none_match) probeHeaders["If-None-Match"] = body.conditional.if_none_match;
  if (body.conditional?.if_modified_since)
    probeHeaders["If-Modified-Since"] = body.conditional.if_modified_since;

  const start = Date.now();
  let res: Response;
  try {
    res = await fetch(target, { headers: probeHeaders, redirect: "manual" });
  } catch (e) {
    return j({ error: "fetch failed", detail: e instanceof Error ? e.message : String(e) }, 502);
  }
  const text = await res.text();
  const durationMs = Date.now() - start;

  const headers: Record<string, string> = {};
  res.headers.forEach((v, k) => (headers[k.toLowerCase()] = v));

  // Light XML validity hint (full DOM parse runs on the client too)
  const isXml = (headers["content-type"] || "").includes("xml");
  let xmlValid: boolean | undefined;
  let urlCount: number | undefined;
  if (isXml) {
    xmlValid = /<\?xml[\s\S]*?\?>/.test(text) && /<urlset|<error|<sitemapindex/.test(text);
    urlCount = (text.match(/<url>/g) || []).length;
  }

  const truncated = text.length > 8000;

  return j({
    target: body.target,
    url: target,
    status: res.status,
    statusText: res.statusText,
    ok: res.ok,
    durationMs,
    headers,
    xmlValid,
    urlCount,
    body: truncated ? text.slice(0, 8000) : text,
    bodyTruncated: truncated,
    fetchedAt: new Date().toISOString(),
  });
});
