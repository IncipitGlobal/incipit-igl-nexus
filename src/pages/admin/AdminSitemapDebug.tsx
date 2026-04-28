import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CheckCircle2, XCircle, RefreshCw, ExternalLink, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { useMultiRoleAuth } from "@/contexts/MultiRoleAuthContext";
import { supabase } from "@/integrations/supabase/client";

const PROJECT_ID = import.meta.env.VITE_SUPABASE_PROJECT_ID as string;
const FUNCTIONS_BASE = `https://${PROJECT_ID}.supabase.co/functions/v1`;

type ProbeResult = {
  status: number;
  statusText: string;
  ok: boolean;
  durationMs: number;
  headers: Record<string, string>;
  body: string;
  bodyTruncated: boolean;
  xmlValid?: boolean;
  xmlError?: string;
  urlCount?: number;
  fetchedAt: string;
};

const HEADERS_OF_INTEREST = [
  "content-type",
  "cache-control",
  "etag",
  "last-modified",
  "expires",
  "vary",
  "retry-after",
  "x-robots-tag",
];

function validateXml(text: string): { valid: boolean; error?: string; urlCount: number } {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, "application/xml");
    const errNode = doc.querySelector("parsererror");
    if (errNode) {
      return { valid: false, error: errNode.textContent ?? "Parse error", urlCount: 0 };
    }
    const urls = doc.getElementsByTagName("url");
    return { valid: true, urlCount: urls.length };
  } catch (e) {
    return { valid: false, error: e instanceof Error ? e.message : String(e), urlCount: 0 };
  }
}

async function probeViaAdminProxy(
  target: "sitemap" | "robots",
  conditional?: { if_none_match?: string; if_modified_since?: string },
): Promise<ProbeResult> {
  const start = performance.now();
  const { data, error } = await supabase.functions.invoke("sitemap-debug", {
    body: { target, conditional },
  });
  const durationMs = Math.round(performance.now() - start);

  if (error) {
    // FunctionsHttpError exposes the response status (e.g. 403 for non-admins)
    const ctx: any = (error as any).context;
    const status = ctx?.status ?? 500;
    const statusText = ctx?.statusText ?? error.message;
    let body = error.message;
    try {
      if (ctx && typeof ctx.text === "function") body = await ctx.text();
    } catch {
      /* ignore */
    }
    return {
      status,
      statusText,
      ok: false,
      durationMs,
      headers: {},
      body,
      bodyTruncated: false,
      fetchedAt: new Date().toISOString(),
    };
  }

  const text = data?.body ?? "";
  const headers = (data?.headers ?? {}) as Record<string, string>;
  const isXml = (headers["content-type"] || "").includes("xml");
  let xmlValid: boolean | undefined;
  let xmlError: string | undefined;
  let urlCount: number | undefined = data?.urlCount;
  if (isXml) {
    const v = validateXml(text);
    xmlValid = v.valid;
    xmlError = v.error;
    urlCount = v.urlCount;
  }

  return {
    status: data?.status ?? 0,
    statusText: data?.statusText ?? "",
    ok: !!data?.ok,
    durationMs,
    headers,
    body: text,
    bodyTruncated: !!data?.bodyTruncated,
    xmlValid,
    xmlError,
    urlCount,
    fetchedAt: data?.fetchedAt ?? new Date().toISOString(),
  };
}

function StatusBadge({ ok, status }: { ok: boolean; status: number }) {
  return (
    <Badge
      variant="outline"
      className={
        ok
          ? "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30"
          : "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30"
      }
    >
      {ok ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <XCircle className="h-3 w-3 mr-1" />}
      {status}
    </Badge>
  );
}

function ResultPanel({ label, result, url }: { label: string; result: ProbeResult; url: string }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            {label}
            <StatusBadge ok={result.ok} status={result.status} />
            <span className="text-xs text-muted-foreground font-normal">
              {result.statusText} · {result.durationMs}ms
            </span>
          </CardTitle>
          <Button asChild size="sm" variant="ghost">
            <a href={url} target="_blank" rel="noreferrer">
              <ExternalLink className="h-3.5 w-3.5 mr-1" /> Open
            </a>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {result.xmlValid !== undefined && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted-foreground">XML validity:</span>
            {result.xmlValid ? (
              <Badge className="bg-green-500/15 text-green-700 dark:text-green-400 border border-green-500/30">
                <CheckCircle2 className="h-3 w-3 mr-1" /> valid
              </Badge>
            ) : (
              <Badge className="bg-red-500/15 text-red-700 dark:text-red-400 border border-red-500/30">
                <XCircle className="h-3 w-3 mr-1" /> invalid
              </Badge>
            )}
            {typeof result.urlCount === "number" && (
              <span className="text-muted-foreground">· {result.urlCount} &lt;url&gt; entries</span>
            )}
            {result.xmlError && (
              <code className="text-xs text-red-600 dark:text-red-400 break-all">
                {result.xmlError}
              </code>
            )}
          </div>
        )}

        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">
            Cache & response headers
          </h4>
          <div className="border rounded-md divide-y text-xs font-mono">
            {HEADERS_OF_INTEREST.map((h) => (
              <div key={h} className="flex px-3 py-1.5">
                <span className="w-36 text-muted-foreground shrink-0">{h}</span>
                <span className="break-all">{result.headers[h] ?? "—"}</span>
              </div>
            ))}
          </div>
        </div>

        <Tabs defaultValue="body">
          <TabsList>
            <TabsTrigger value="body">Body</TabsTrigger>
            <TabsTrigger value="all-headers">All headers</TabsTrigger>
          </TabsList>
          <TabsContent value="body">
            <pre className="bg-muted/50 border rounded-md p-3 text-xs overflow-auto max-h-80 whitespace-pre-wrap">
              {result.body || "(empty)"}
            </pre>
            {result.bodyTruncated && (
              <p className="text-xs text-muted-foreground mt-1">
                Body truncated to 4000 chars for preview.
              </p>
            )}
          </TabsContent>
          <TabsContent value="all-headers">
            <div className="border rounded-md divide-y text-xs font-mono max-h-80 overflow-auto">
              {Object.entries(result.headers).map(([k, v]) => (
                <div key={k} className="flex px-3 py-1.5">
                  <span className="w-48 text-muted-foreground shrink-0">{k}</span>
                  <span className="break-all">{v}</span>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <p className="text-xs text-muted-foreground">
          Fetched at {new Date(result.fetchedAt).toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}

function ForbiddenView({ reason }: { reason: string }) {
  // Surface a real HTTP-style 403 signal for crawlers/automation, in addition to the visual block.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.setAttribute("http-equiv", "Status");
    meta.setAttribute("content", "403 Forbidden");
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);
  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <Helmet>
        <title>403 Forbidden — Sitemap Debug</title>
        <meta name="robots" content="noindex,nofollow" />
        <meta httpEquiv="Status" content="403 Forbidden" />
      </Helmet>
      <Card className="border-destructive/40">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <ShieldAlert className="h-5 w-5" /> 403 — Forbidden
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <p>You do not have permission to access the sitemap & robots debug page.</p>
          <p className="text-muted-foreground">{reason}</p>
          <div className="pt-2">
            <Button asChild variant="outline" size="sm">
              <Link to="/">Return home</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminSitemapDebug() {
  const { user, loading: authLoading, hasRole } = useMultiRoleAuth();

  const sitemapUrl = `${FUNCTIONS_BASE}/sitemap`;
  const robotsUrl = `${window.location.origin}/robots.txt`;

  const [sitemap, setSitemap] = useState<ProbeResult | null>(null);
  const [robots, setRobots] = useState<ProbeResult | null>(null);
  const [conditional, setConditional] = useState<ProbeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (authLoading) {
    return (
      <div className="container mx-auto px-4 py-8 space-y-3">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (!user) {
    return <ForbiddenView reason="You must be signed in as an administrator to view this page." />;
  }

  if (!hasRole("admin")) {
    return (
      <ForbiddenView reason="This debug tool is restricted to administrators only." />
    );
  }

  const runAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const sm = await probeViaAdminProxy("sitemap");
      setSitemap(sm);
      if (sm.status === 403) {
        setError("Server returned 403 — admin authorization required.");
        setConditional(null);
        setRobots(null);
        return;
      }

      // Conditional GET to verify ETag/304 caching behaviour
      const etag = sm.headers["etag"];
      const lastMod = sm.headers["last-modified"];
      if (etag || lastMod) {
        const cond = await probeViaAdminProxy("sitemap", {
          if_none_match: etag,
          if_modified_since: lastMod,
        });
        setConditional(cond);
      } else {
        setConditional(null);
      }

      const r = await probeViaAdminProxy("robots");
      setRobots(r);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <Helmet>
        <title>Sitemap & Robots Debug | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Sitemap & Robots Debug</h1>
          <p className="text-muted-foreground">
            Run the sitemap edge function and <code>/robots.txt</code> from the browser, inspect
            status, XML validity, and caching headers (ETag, Last-Modified, Cache-Control).
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/content-audit-log">← Audit log</Link>
          </Button>
          <Button onClick={runAll} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Running…" : sitemap ? "Re-run probes" : "Run probes"}
          </Button>
        </div>
      </div>

      {error && (
        <Card className="border-destructive">
          <CardContent className="pt-6 text-destructive text-sm">{error}</CardContent>
        </Card>
      )}

      {loading && !sitemap && (
        <div className="space-y-3">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-32 w-full" />
        </div>
      )}

      {sitemap && (
        <ResultPanel label="GET /functions/v1/sitemap" result={sitemap} url={sitemapUrl} />
      )}

      {conditional && (
        <ResultPanel
          label="Conditional GET (If-None-Match / If-Modified-Since) — expect 304"
          result={conditional}
          url={sitemapUrl}
        />
      )}

      {robots && <ResultPanel label="GET /robots.txt" result={robots} url={robotsUrl} />}

      {!sitemap && !loading && (
        <Card>
          <CardContent className="pt-6 text-sm text-muted-foreground">
            Click <strong>Run probes</strong> to fetch the sitemap and robots responses from your
            browser. Probes run with <code>cache: "no-store"</code> so each invocation hits the
            edge function fresh; a second conditional probe replays the returned ETag and
            Last-Modified to verify the function honours caching with a 304.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
