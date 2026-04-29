import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Bug,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Copy,
  Download,
  Eye,
  FileJson,
  Filter,
  PlayCircle,
  Search,
  ShieldCheck,
  X as XIcon,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";
import { Link, useSearchParams } from "react-router-dom";
import { toast } from "sonner";

type AuditRow = {
  id: string;
  article_id: string | null;
  ip_asset_id: string | null;
  entity_type: "article" | "ip_asset";
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  previous_status: string | null;
  new_status: string | null;
  effective_published_at: string | null;
  scheduled_at: string | null;
  notes: string | null;
  created_at: string;
  metadata: Record<string, unknown> | null;
};

type ArticleStub = { id: string; title: string; slug: string | null };
type IpStub = { id: string; title: string; registration_number: string | null };
type DiffMap = Record<string, { before: unknown; after: unknown }>;

type TestVerification = {
  id: string;
  action: string;
  changed_fields_jsonpath_match: boolean;
  diff_fields_match: boolean;
  diff_values_match: boolean;
  ok: boolean;
  diff?: DiffMap;
};
type ValidationProbe = { label: string; rejected: boolean; error: string | null };
type TestRunResult = {
  ok: boolean;
  test_run_id: string;
  article_id: string;
  inserted: Record<string, string>;
  verifications: TestVerification[];
  validation_probes: ValidationProbe[];
  note?: string;
};

const actionColor: Record<string, string> = {
  published: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30",
  scheduled: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  rescheduled: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  unpublished: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
  reverted_to_draft: "bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30",
  auto_published: "bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30",
};

function formatDiffValue(v: unknown): string {
  if (v === null || v === undefined) return "—";
  if (typeof v === "string") return v.length > 80 ? v.slice(0, 77) + "…" : v;
  if (Array.isArray(v)) return `[${v.join(", ")}]`;
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

function csvEscape(v: unknown): string {
  if (v === null || v === undefined) return "";
  const s = typeof v === "string" ? v : JSON.stringify(v);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const todayStr = () => format(new Date(), "yyyy-MM-dd");
const daysAgoStr = (d: number) =>
  format(new Date(Date.now() - d * 86400 * 1000), "yyyy-MM-dd");

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

async function copyToClipboard(text: string, label = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(label);
  } catch {
    toast.error("Clipboard not available");
  }
}

export default function AdminContentAuditLog() {
  const [searchParams, setSearchParams] = useSearchParams();

  // ---- URL-driven state (shareable / refresh-safe) ----
  const initialFrom = searchParams.get("from");
  const initialTo = searchParams.get("to");
  const initialFields = searchParams.get("fields");
  const initialSort = searchParams.get("sort");
  const initialExport = searchParams.get("export");
  const initialQuery = searchParams.get("q") ?? "";

  const [from, setFrom] = useState<string>(
    initialFrom && ISO_DATE_RE.test(initialFrom) ? initialFrom : daysAgoStr(30),
  );
  const [to, setTo] = useState<string>(
    initialTo && ISO_DATE_RE.test(initialTo) ? initialTo : todayStr(),
  );
  const [fieldFilter, setFieldFilter] = useState<Set<string>>(
    () => new Set(initialFields ? initialFields.split(",").filter(Boolean) : []),
  );
  const [freqSort, setFreqSort] = useState<"count_desc" | "count_asc" | "name">(
    initialSort === "count_asc" || initialSort === "name" ? initialSort : "count_desc",
  );
  const [exportMode, setExportMode] = useState<"full" | "selected">(
    initialExport === "selected" ? "selected" : "full",
  );
  const [query, setQuery] = useState<string>(initialQuery);

  // Sync state -> URL
  useEffect(() => {
    const next = new URLSearchParams(searchParams);
    next.set("from", from);
    next.set("to", to);
    if (fieldFilter.size) next.set("fields", Array.from(fieldFilter).join(","));
    else next.delete("fields");
    if (freqSort !== "count_desc") next.set("sort", freqSort);
    else next.delete("sort");
    if (exportMode !== "full") next.set("export", exportMode);
    else next.delete("export");
    if (query.trim()) next.set("q", query.trim());
    else next.delete("q");
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, fieldFilter, freqSort, exportMode, query]);

  // ---- Modal state (row id persisted in URL) ----
  const selectedRowId = searchParams.get("row");
  const setSelectedRowId = (id: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("row", id);
    else {
      next.delete("row");
      next.delete("sub"); // clear sub-section selection when modal closes
    }
    setSearchParams(next, { replace: true });
  };

  // Sub-section state for modal (Raw diff JSON / Full metadata JSON)
  const subSection = (searchParams.get("sub") ?? "") as "" | "diff" | "meta";
  const setSubSection = (s: "" | "diff" | "meta") => {
    const next = new URLSearchParams(searchParams);
    if (s) next.set("sub", s);
    else next.delete("sub");
    setSearchParams(next, { replace: true });
  };

  // ---- Diff test runner ----
  const [running, setRunning] = useState(false);
  const [testResult, setTestResult] = useState<TestRunResult | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["article-audit-log", from, to],
    queryFn: async () => {
      const fromIso = new Date(`${from}T00:00:00.000Z`).toISOString();
      const toIso = new Date(`${to}T23:59:59.999Z`).toISOString();

      const { data: rows, error } = await (supabase as any)
        .from("article_audit_log")
        .select("*")
        .gte("created_at", fromIso)
        .lte("created_at", toIso)
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;

      const typedRows = (rows ?? []) as unknown as AuditRow[];

      const articleIds = Array.from(
        new Set(typedRows.filter((r) => r.article_id).map((r) => r.article_id as string)),
      );
      const ipIds = Array.from(
        new Set(typedRows.filter((r) => r.ip_asset_id).map((r) => r.ip_asset_id as string)),
      );

      const articles: Record<string, ArticleStub> = {};
      const ips: Record<string, IpStub> = {};

      if (articleIds.length) {
        const { data: arts } = await supabase
          .from("content_articles")
          .select("id, title, slug")
          .in("id", articleIds);
        ((arts ?? []) as unknown as ArticleStub[]).forEach((a) => (articles[a.id] = a));
      }

      if (ipIds.length) {
        const { data: ipRows } = await (supabase as any)
          .from("ip_assets")
          .select("id, title, registration_number")
          .in("id", ipIds);
        ((ipRows ?? []) as unknown as IpStub[]).forEach((i) => (ips[i.id] = i));
      }

      return { rows: typedRows, articles, ips };
    },
  });

  const totalChanged = useMemo(
    () =>
      data?.rows.reduce((acc, r) => {
        const m = (r.metadata || {}) as Record<string, unknown>;
        return acc + (Array.isArray(m.changed_fields) ? (m.changed_fields as unknown[]).length : 0);
      }, 0) ?? 0,
    [data],
  );

  const fieldFrequency = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of data?.rows ?? []) {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const fields = Array.isArray(m.changed_fields) ? (m.changed_fields as string[]) : [];
      for (const f of fields) counts.set(f, (counts.get(f) ?? 0) + 1);
    }
    const entries = Array.from(counts.entries()).map(([field, count]) => ({ field, count }));
    if (freqSort === "count_desc")
      entries.sort((a, b) => b.count - a.count || a.field.localeCompare(b.field));
    else if (freqSort === "count_asc")
      entries.sort((a, b) => a.count - b.count || a.field.localeCompare(b.field));
    else entries.sort((a, b) => a.field.localeCompare(b.field));
    return entries;
  }, [data, freqSort]);

  const maxFreq = fieldFrequency[0]?.count ?? 0;

  const filteredRows = useMemo(() => {
    if (!data?.rows) return [];
    const q = query.trim().toLowerCase();
    return data.rows.filter((r) => {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const cf = Array.isArray(m.changed_fields) ? (m.changed_fields as string[]) : [];
      const diffKeys = m.diff && typeof m.diff === "object" ? Object.keys(m.diff as object) : [];
      const allKeys = new Set([...cf, ...diffKeys]);

      if (fieldFilter.size > 0) {
        for (const sel of fieldFilter) if (!allKeys.has(sel)) return false;
      }
      if (q) {
        const hit = Array.from(allKeys).some((k) => k.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [data, fieldFilter, query]);

  const toggleField = (f: string) =>
    setFieldFilter((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });
  const clearFilter = () => setFieldFilter(new Set());

  // ---- CSV export ----
  const buildCsv = (mode: "full" | "selected"): { lines: string[]; count: number } => {
    const rowsForExport = filteredRows;
    if (!rowsForExport.length) return { lines: [], count: 0 };

    if (mode === "selected") {
      // One row per (audit row × selected changed field) with before/after columns.
      const targetFields =
        fieldFilter.size > 0
          ? Array.from(fieldFilter)
          : Array.from(new Set(rowsForExport.flatMap((r) => {
              const d = ((r.metadata || {}) as any).diff || {};
              return Object.keys(d);
            })));
      const header = [
        "created_at",
        "action",
        "article_id",
        "article_title",
        "article_slug",
        "actor_email",
        "field",
        "before",
        "after",
      ];
      const lines: string[] = [header.join(",")];
      let count = 0;
      for (const r of rowsForExport) {
        const art = r.article_id ? data!.articles[r.article_id] : undefined;
        const ip = r.ip_asset_id ? data!.ips[r.ip_asset_id] : undefined;
        const diff = (((r.metadata || {}) as any).diff || {}) as DiffMap;
        for (const f of targetFields) {
          if (!(f in diff)) continue;
          lines.push(
            [
              r.created_at,
              r.action,
              r.article_id ?? r.ip_asset_id ?? "",
              art?.title ?? ip?.title ?? "",
              art?.slug ?? "",
              r.actor_email ?? "",
              f,
              diff[f].before,
              diff[f].after,
            ]
              .map(csvEscape)
              .join(","),
          );
          count++;
        }
      }
      return { lines, count };
    }

    // Full export
    const header = [
      "created_at",
      "action",
      "article_id",
      "article_title",
      "article_slug",
      "actor_email",
      "actor_id",
      "previous_status",
      "new_status",
      "effective_published_at",
      "scheduled_at",
      "changed_fields",
      "diff_json",
      "notes",
    ];
    const lines: string[] = [header.join(",")];
    for (const r of rowsForExport) {
      const art = r.article_id ? data!.articles[r.article_id] : undefined;
      const ip = r.ip_asset_id ? data!.ips[r.ip_asset_id] : undefined;
      const meta = (r.metadata || {}) as Record<string, unknown>;
      const changed = Array.isArray(meta.changed_fields)
        ? (meta.changed_fields as string[]).join(" | ")
        : "";
      const diffJson = meta.diff ? JSON.stringify(meta.diff) : "";
      lines.push(
        [
          r.created_at,
          r.action,
          r.article_id ?? r.ip_asset_id ?? "",
          art?.title ?? ip?.title ?? "",
          art?.slug ?? "",
          r.actor_email ?? "",
          r.actor_id ?? "",
          r.previous_status ?? "",
          r.new_status ?? "",
          r.effective_published_at ?? "",
          r.scheduled_at ?? "",
          changed,
          diffJson,
          r.notes ?? "",
        ]
          .map(csvEscape)
          .join(","),
      );
    }
    return { lines, count: rowsForExport.length };
  };

  const handleExportCsv = (mode: "full" | "selected") => {
    setExportMode(mode);
    const { lines, count } = buildCsv(mode);
    if (!count) {
      toast.warning("No entries to export for this date range / field filter.");
      return;
    }
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const suffix = mode === "selected" ? "_selected-fields" : "";
    a.download = `content-audit-log_${from}_to_${to}${suffix}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(
      mode === "selected"
        ? `Exported ${count} field-level rows.`
        : `Exported ${count} entries.`,
    );
  };

  // ---- Diff test runner ----
  const runDiffTest = async () => {
    setRunning(true);
    setTestResult(null);
    try {
      const { data: res, error } = await supabase.functions.invoke("audit-diff-test", {
        body: {},
      });
      if (error) throw error;
      setTestResult(res as TestRunResult);
      if (res?.ok) {
        toast.success("Audit diff test passed — schedule/publish/unpublish round-trip OK.");
      } else {
        toast.error("Audit diff test reported failures — see results panel.");
      }
      await refetch();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Test failed");
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <Helmet>
        <title>Content Audit Log | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Content Audit Log</h1>
          <p className="text-muted-foreground">
            Field-level diffs for every schedule, publish, and unpublish action.
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={runDiffTest} variant="outline" size="sm" disabled={running}>
            <PlayCircle className={`h-4 w-4 mr-2 ${running ? "animate-pulse" : ""}`} />
            {running ? "Running…" : "Run diff round-trip test"}
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to="/admin/sitemap-debug">
              <Bug className="h-4 w-4 mr-2" /> Sitemap debug
            </Link>
          </Button>
        </div>
      </div>

      {testResult && <TestResultPanel result={testResult} onClose={() => setTestResult(null)} />}

      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4" /> Changed fields summary
              <span className="text-xs font-normal text-muted-foreground">
                {fieldFrequency.length} distinct field{fieldFrequency.length === 1 ? "" : "s"}
              </span>
            </CardTitle>
            <div className="flex items-center gap-2">
              {fieldFilter.size > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilter}>
                  <XIcon className="h-3.5 w-3.5 mr-1" /> Clear filter ({fieldFilter.size})
                </Button>
              )}
              <Select value={freqSort} onValueChange={(v) => setFreqSort(v as typeof freqSort)}>
                <SelectTrigger className="h-8 w-[170px] text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="count_desc">Most frequent first</SelectItem>
                  <SelectItem value="count_asc">Least frequent first</SelectItem>
                  <SelectItem value="name">Field name (A–Z)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Skeleton className="h-20 w-full" />
          ) : fieldFrequency.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No field-level changes recorded in this range.
            </p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {fieldFrequency.map(({ field, count }) => {
                const active = fieldFilter.has(field);
                const pct = maxFreq > 0 ? Math.max(6, Math.round((count / maxFreq) * 100)) : 0;
                return (
                  <li key={field}>
                    <button
                      type="button"
                      onClick={() => toggleField(field)}
                      aria-pressed={active}
                      className={`w-full text-left rounded-md border px-3 py-2 transition-colors ${
                        active
                          ? "border-primary bg-primary/10"
                          : "border-border hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-semibold">{field}</span>
                        <span className="text-muted-foreground">{count}</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full ${active ? "bg-primary" : "bg-primary/50"}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
          {fieldFilter.size > 0 && (
            <p className="text-xs text-muted-foreground mt-3">
              Showing rows that changed{" "}
              <strong className="text-foreground">all</strong> of:{" "}
              {Array.from(fieldFilter).map((f) => (
                <Badge key={f} variant="secondary" className="ml-1 text-xs">
                  {f}
                </Badge>
              ))}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-end gap-4 justify-between">
            <div className="flex flex-wrap items-end gap-3">
              <div className="space-y-1">
                <Label htmlFor="from" className="text-xs">From</Label>
                <Input
                  id="from"
                  type="date"
                  value={from}
                  max={to}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-[160px]"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="to" className="text-xs">To</Label>
                <Input
                  id="to"
                  type="date"
                  value={to}
                  min={from}
                  max={todayStr()}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-[160px]"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="search" className="text-xs">Search changed fields</Label>
                <div className="relative">
                  <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                  <Input
                    id="search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g. status, tags, slug…"
                    className="w-[220px] pl-7"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="Clear search"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="text-xs text-muted-foreground pb-2">
                {filteredRows.length}
                {(fieldFilter.size > 0 || query.trim()) && ` of ${data?.rows.length ?? 0}`} entries ·{" "}
                {totalChanged} field changes total
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" disabled={isLoading}>
                  <Download className="h-4 w-4 mr-2" />
                  Export CSV
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72">
                <DropdownMenuItem onSelect={() => handleExportCsv("full")}>
                  <Download className="h-4 w-4 mr-2" />
                  <div className="flex flex-col">
                    <span>Full audit rows</span>
                    <span className="text-xs text-muted-foreground">
                      One row per audit entry · full diff JSON
                    </span>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => handleExportCsv("selected")}>
                  <Download className="h-4 w-4 mr-2" />
                  <div className="flex flex-col">
                    <span>Selected fields only</span>
                    <span className="text-xs text-muted-foreground">
                      One row per (entry × field) · before/after columns
                      {fieldFilter.size > 0 ? ` · ${fieldFilter.size} field(s)` : " · all fields"}
                    </span>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : !filteredRows.length ? (
            <p className="text-muted-foreground text-sm">
              {fieldFilter.size > 0 || query.trim()
                ? "No entries match the active filter / search."
                : "No audit entries in this range."}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left text-muted-foreground border-b">
                  <tr>
                    <th className="py-2 pr-4">When</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2 pr-4">Article</th>
                    <th className="py-2 pr-4">Actor</th>
                    <th className="py-2 pr-4">Status change</th>
                    <th className="py-2 pr-4">Changed fields</th>
                    <th className="py-2 pr-4 w-16 text-right">Diff</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => {
                    const art = r.article_id ? data!.articles[r.article_id] : undefined;
                    const ip = r.ip_asset_id ? data!.ips[r.ip_asset_id] : undefined;
                    const meta = (r.metadata || {}) as Record<string, unknown>;
                    const diff = (meta.diff || {}) as DiffMap;
                    const changedFields = Object.keys(diff);
                    return (
                      <tr key={r.id} className="border-b last:border-b-0 align-top hover:bg-muted/30">
                        <td className="py-3 pr-4 whitespace-nowrap">
                          {format(new Date(r.created_at), "yyyy-MM-dd HH:mm")}
                        </td>
                        <td className="py-3 pr-4">
                          <Badge variant="outline" className={actionColor[r.action] ?? ""}>
                            {r.action.replace(/_/g, " ")}
                          </Badge>
                        </td>
                        <td className="py-3 pr-4 max-w-xs">
                          {r.entity_type === "ip_asset" ? (
                            ip ? (
                              <Link
                                to={`/dashboard/ip-profile/${ip.id}`}
                                className="hover:underline inline-flex items-center gap-1.5"
                              >
                                <Badge variant="outline" className="text-[10px] px-1 py-0">IP</Badge>
                                {ip.title}
                                {ip.registration_number && (
                                  <span className="text-xs text-muted-foreground font-mono">
                                    · {ip.registration_number}
                                  </span>
                                )}
                              </Link>
                            ) : (
                              <span className="text-muted-foreground">[IP deleted]</span>
                            )
                          ) : art ? (
                            <span className="inline-flex items-center gap-1.5">
                              <Badge variant="outline" className="text-[10px] px-1 py-0">Article</Badge>
                              {art.slug ? (
                                <Link to={`/blog/${art.slug}`} className="hover:underline" target="_blank">
                                  {art.title}
                                </Link>
                              ) : (
                                <span>{art.title}</span>
                              )}
                              <Link
                                to={`/admin/content-magazine?article=${art.id}`}
                                className="text-xs text-muted-foreground hover:underline"
                              >
                                edit
                              </Link>
                            </span>
                          ) : (
                            <span className="text-muted-foreground">[deleted]</span>
                          )}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground">
                          {r.actor_email || (r.actor_id ? r.actor_id.slice(0, 8) : "system")}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">
                          {r.previous_status ?? "—"} → {r.new_status ?? "—"}
                        </td>
                        <td className="py-3 pr-4">
                          {changedFields.length ? (
                            <div className="flex flex-wrap gap-1">
                              {changedFields.map((f) => (
                                <Badge key={f} variant="secondary" className="text-xs">
                                  {f}
                                </Badge>
                              ))}
                            </div>
                          ) : (
                            <span className="text-muted-foreground text-xs">no field changes</span>
                          )}
                        </td>
                        <td className="py-3 pr-2 text-right">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7"
                            onClick={() => setSelectedRowId(r.id)}
                            aria-label="View diff"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <ValidatePayloadCard />

      <DiffModal
        row={data?.rows.find((r) => r.id === selectedRowId) ?? null}
        article={(() => {
          const sel = data?.rows.find((r) => r.id === selectedRowId);
          if (!sel) return undefined;
          if (sel.entity_type === "ip_asset" && sel.ip_asset_id) {
            const ip = data?.ips[sel.ip_asset_id];
            return ip ? { id: ip.id, title: ip.title, slug: null } : undefined;
          }
          return sel.article_id ? data?.articles[sel.article_id] : undefined;
        })()}
        subSection={subSection}
        setSubSection={setSubSection}
        onClose={() => setSelectedRowId(null)}
      />
    </div>
  );
}

/* ----------------------------- JSON Highlighter ----------------------------- */
// Lightweight JSON syntax highlighter with line wrapping. Avoids pulling in a
// heavy dependency just to read audit diffs. Tokenizes strings/numbers/keys/
// booleans/null and wraps each in a span with a semantic-token class.
function highlightJson(json: string): { __html: string } {
  const escaped = json
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  const html = escaped.replace(
    /("(\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "text-foreground";
      if (/^"/.test(match)) {
        cls = /:$/.test(match)
          ? "text-blue-600 dark:text-blue-400"
          : "text-emerald-700 dark:text-emerald-400";
      } else if (/true|false/.test(match)) {
        cls = "text-amber-600 dark:text-amber-400";
      } else if (/null/.test(match)) {
        cls = "text-muted-foreground italic";
      } else {
        cls = "text-purple-600 dark:text-purple-400";
      }
      return `<span class="${cls}">${match}</span>`;
    },
  );
  return { __html: html };
}

function HighlightedJson({ json }: { json: string }) {
  return (
    <pre className="text-xs font-mono bg-muted/40 border rounded-md p-3 overflow-x-auto whitespace-pre-wrap break-words leading-relaxed max-h-72">
      <code dangerouslySetInnerHTML={highlightJson(json)} />
    </pre>
  );
}

/* ----------------------------- Collapsible section ----------------------------- */

function CollapsibleSection({
  title,
  defaultOpen = true,
  badge,
  children,
  controlledOpen,
  onToggle,
}: {
  title: string;
  defaultOpen?: boolean;
  badge?: React.ReactNode;
  children: React.ReactNode;
  controlledOpen?: boolean;
  onToggle?: (open: boolean) => void;
}) {
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = isControlled ? !!controlledOpen : internalOpen;
  const toggle = () => {
    const next = !open;
    if (isControlled) onToggle?.(next);
    else setInternalOpen(next);
  };
  return (
    <div className="border rounded-md bg-muted/20">
      <button
        type="button"
        onClick={toggle}
        className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-muted/40 rounded-t-md"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 font-mono text-xs font-semibold">
          {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          {title}
        </span>
        {badge}
      </button>
      {open && <div className="px-3 pb-3">{children}</div>}
    </div>
  );
}

/* ----------------------------- Diff Modal ----------------------------- */

function downloadBlob(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function DiffModal({
  row,
  article,
  subSection,
  setSubSection,
  onClose,
}: {
  row: AuditRow | null;
  article?: ArticleStub;
  subSection: "" | "diff" | "meta";
  setSubSection: (s: "" | "diff" | "meta") => void;
  onClose: () => void;
}) {
  const meta = (row?.metadata || {}) as Record<string, unknown>;
  const diff = (meta.diff || {}) as DiffMap;
  const fields = Object.keys(diff);
  const fullJson = JSON.stringify(meta, null, 2);
  const diffJson = JSON.stringify(diff, null, 2);

  const [allOpen, setAllOpen] = useState(true);
  const [sectionKey, setSectionKey] = useState(0);
  const expandAll = () => {
    setAllOpen(true);
    setSectionKey((k) => k + 1);
  };
  const collapseAll = () => {
    setAllOpen(false);
    setSectionKey((k) => k + 1);
  };

  // Compact 2-line summary
  const summaryLines = fields.slice(0, 2).map((f) => ({
    field: f,
    before: formatDiffValue(diff[f].before),
    after: formatDiffValue(diff[f].after),
  }));
  const remaining = Math.max(0, fields.length - summaryLines.length);

  const slugSafe = (article?.slug || article?.title || row?.id || "audit")
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  const exportRowJson = () => {
    if (!row) return;
    const payload = {
      audit_id: row.id,
      article_id: row.article_id,
      article_title: article?.title ?? null,
      article_slug: article?.slug ?? null,
      action: row.action,
      created_at: row.created_at,
      actor_email: row.actor_email,
      previous_status: row.previous_status,
      new_status: row.new_status,
      effective_published_at: row.effective_published_at,
      scheduled_at: row.scheduled_at,
      changed_fields: fields,
      diff,
    };
    downloadBlob(
      `audit-diff_${slugSafe}_${row.id.slice(0, 8)}.json`,
      JSON.stringify(payload, null, 2),
      "application/json",
    );
    toast.success("Diff JSON downloaded");
  };

  const exportRowCsv = () => {
    if (!row) return;
    const header = ["field", "before", "after"];
    const lines = [header.join(",")];
    for (const f of fields) {
      lines.push([f, diff[f].before, diff[f].after].map(csvEscape).join(","));
    }
    downloadBlob(
      `audit-diff_${slugSafe}_${row.id.slice(0, 8)}.csv`,
      lines.join("\n"),
      "text/csv",
    );
    toast.success("Diff CSV downloaded");
  };

  return (
    <Dialog open={!!row} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {row && (
              <Badge variant="outline" className={actionColor[row.action] ?? ""}>
                {row.action.replace(/_/g, " ")}
              </Badge>
            )}
            <span className="truncate">{article?.title ?? "Audit entry"}</span>
          </DialogTitle>
          <DialogDescription>
            {row && format(new Date(row.created_at), "PPpp")} ·{" "}
            {row?.actor_email ?? "system"} ·{" "}
            {row?.previous_status ?? "—"} → {row?.new_status ?? "—"}
          </DialogDescription>
        </DialogHeader>

        {/* Compact top summary: first 2 lines inline */}
        {summaryLines.length > 0 && (
          <div className="rounded-md border bg-muted/30 px-3 py-2 text-xs space-y-1">
            <div className="text-[10px] uppercase tracking-wide text-muted-foreground font-semibold">
              Summary
            </div>
            {summaryLines.map((s) => (
              <div key={s.field} className="font-mono break-words">
                <span className="font-semibold text-foreground">{s.field}</span>:{" "}
                <span className="text-red-700 dark:text-red-400 line-through">{s.before}</span>{" "}
                <span className="text-muted-foreground">→</span>{" "}
                <span className="text-green-700 dark:text-green-400">{s.after}</span>
              </div>
            ))}
            {remaining > 0 && (
              <div className="text-[11px] text-muted-foreground">
                +{remaining} more field{remaining === 1 ? "" : "s"} below
              </div>
            )}
          </div>
        )}

        {fields.length === 0 ? (
          <p className="text-sm text-muted-foreground">No field-level changes recorded.</p>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {fields.length} changed field{fields.length === 1 ? "" : "s"}
              </span>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={expandAll} className="h-7 text-xs">
                  Expand all
                </Button>
                <Button variant="ghost" size="sm" onClick={collapseAll} className="h-7 text-xs">
                  Collapse all
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {fields.map((f) => (
                <CollapsibleSection
                  key={`${f}-${sectionKey}`}
                  title={f}
                  defaultOpen={allOpen}
                  badge={
                    <Badge variant="outline" className="text-[10px] font-mono">
                      {typeof diff[f].after === typeof diff[f].before
                        ? typeof diff[f].after
                        : "changed"}
                    </Badge>
                  }
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                    <div className="rounded border bg-red-500/5 p-2">
                      <div className="text-[10px] uppercase tracking-wide text-red-700 dark:text-red-400 mb-1 font-semibold">
                        Before
                      </div>
                      <code className="break-all whitespace-pre-wrap block text-muted-foreground">
                        {formatDiffValue(diff[f].before)}
                      </code>
                    </div>
                    <div className="rounded border bg-green-500/5 p-2">
                      <div className="text-[10px] uppercase tracking-wide text-green-700 dark:text-green-400 mb-1 font-semibold">
                        After
                      </div>
                      <code className="break-all whitespace-pre-wrap block">
                        {formatDiffValue(diff[f].after)}
                      </code>
                    </div>
                  </div>
                </CollapsibleSection>
              ))}
            </div>

            {/* URL-persistent sub-sections: Raw diff JSON / Full metadata JSON */}
            <CollapsibleSection
              title="Raw diff JSON"
              controlledOpen={subSection === "diff"}
              onToggle={(open) => setSubSection(open ? "diff" : subSection === "diff" ? "" : subSection)}
            >
              <HighlightedJson json={diffJson} />
            </CollapsibleSection>

            <CollapsibleSection
              title="Full metadata JSON"
              controlledOpen={subSection === "meta"}
              onToggle={(open) => setSubSection(open ? "meta" : subSection === "meta" ? "" : subSection)}
            >
              <HighlightedJson json={fullJson} />
            </CollapsibleSection>
          </>
        )}

        {row?.effective_published_at && (
          <p className="text-xs text-muted-foreground">
            Effective publish: {format(new Date(row.effective_published_at), "yyyy-MM-dd HH:mm")}
            {row.scheduled_at &&
              ` · Scheduled for: ${format(new Date(row.scheduled_at), "yyyy-MM-dd HH:mm")}`}
          </p>
        )}

        <DialogFooter className="gap-2 sm:gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={exportRowJson}
            disabled={fields.length === 0}
          >
            <Download className="h-4 w-4 mr-2" /> Download JSON
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={exportRowCsv}
            disabled={fields.length === 0}
          >
            <Download className="h-4 w-4 mr-2" /> Download CSV
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(diffJson, "Diff JSON copied")}
            disabled={fields.length === 0}
          >
            <Copy className="h-4 w-4 mr-2" /> Copy diff JSON
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(fullJson, "Metadata JSON copied")}
          >
            <ClipboardCheck className="h-4 w-4 mr-2" /> Copy full metadata
          </Button>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ----------------------------- Test Result Panel ----------------------------- */

function CheckLine({ label, ok }: { label: string; ok: boolean }) {
  return (
    <li className="flex items-center gap-1.5">
      {ok ? (
        <CheckCircle2 className="h-3 w-3 text-green-600" />
      ) : (
        <XCircle className="h-3 w-3 text-red-600" />
      )}
      <span className={ok ? "" : "text-red-700 dark:text-red-400"}>{label}</span>
    </li>
  );
}

function TestResultPanel({
  result,
  onClose,
}: {
  result: TestRunResult;
  onClose: () => void;
}) {
  return (
    <Card className={result.ok ? "border-green-500/40" : "border-red-500/40"}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <CardTitle className="text-base flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            Diff round-trip test
            <Badge
              variant="outline"
              className={
                result.ok
                  ? "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30"
                  : "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30"
              }
            >
              {result.ok ? (
                <>
                  <CheckCircle2 className="h-3 w-3 mr-1" /> all checks passed
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3 mr-1" /> failures detected
                </>
              )}
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] text-muted-foreground">
              run {result.test_run_id.slice(0, 8)}
            </span>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <XIcon className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">
            Action verifications
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {result.verifications.map((v) => (
              <div
                key={v.id}
                className={`border rounded-md p-3 ${
                  v.ok ? "bg-green-500/5 border-green-500/30" : "bg-red-500/5 border-red-500/30"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className={actionColor[v.action] ?? ""}>
                    {v.action}
                  </Badge>
                  {v.ok ? (
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-600" />
                  )}
                </div>
                <ul className="text-xs space-y-1 font-mono">
                  <CheckLine label="changed_fields match" ok={v.changed_fields_jsonpath_match} />
                  <CheckLine label="diff fields match" ok={v.diff_fields_match} />
                  <CheckLine label="diff values match" ok={v.diff_values_match} />
                </ul>
                {v.diff && (
                  <details className="mt-2">
                    <summary className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">
                      Returned diff
                    </summary>
                    <div className="mt-1">
                      <HighlightedJson json={JSON.stringify(v.diff, null, 2)} />
                    </div>
                  </details>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase text-muted-foreground mb-2">
            Server-side validation probes
            <span className="ml-2 font-normal normal-case text-[11px]">
              (malformed payloads must be rejected by <code>log_article_audit</code>)
            </span>
          </h4>
          <ul className="space-y-1.5">
            {result.validation_probes.map((p, i) => (
              <li
                key={i}
                className={`border rounded-md px-3 py-2 text-xs ${
                  p.rejected
                    ? "bg-green-500/5 border-green-500/30"
                    : "bg-red-500/5 border-red-500/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium">{p.label}</span>
                  {p.rejected ? (
                    <Badge variant="outline" className="bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30">
                      <CheckCircle2 className="h-3 w-3 mr-1" /> rejected
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30">
                      <XCircle className="h-3 w-3 mr-1" /> accepted (BUG)
                    </Badge>
                  )}
                </div>
                {p.error && (
                  <code className="block mt-1 text-[11px] text-muted-foreground break-words">
                    {p.error}
                  </code>
                )}
              </li>
            ))}
          </ul>
        </div>

        {result.note && (
          <p className="text-[11px] text-muted-foreground italic">{result.note}</p>
        )}
      </CardContent>
    </Card>
  );
}

/* ----------------------------- Validate Payload Card ----------------------------- */

const SAMPLE_PAYLOAD = JSON.stringify(
  {
    changed_fields: ["status", "tags"],
    diff: {
      status: { before: "draft", after: "published" },
      tags: { before: [], after: ["alpha", "beta"] },
    },
  },
  null,
  2,
);

function ValidatePayloadCard() {
  const [payload, setPayload] = useState(SAMPLE_PAYLOAD);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    accepted: boolean;
    error: string | null;
    inserted_audit_id: string | null;
    cleaned_up: boolean;
  } | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  const handleValidate = async () => {
    setParseError(null);
    setResult(null);
    let metadata: unknown;
    try {
      metadata = JSON.parse(payload);
    } catch (e) {
      setParseError(e instanceof Error ? e.message : "Invalid JSON");
      return;
    }
    setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("audit-diff-test", {
        body: { mode: "validate", metadata },
      });
      if (error) throw error;
      setResult(data as typeof result);
      if ((data as any)?.accepted) {
        toast.success("Payload accepted by server-side validator.");
      } else {
        toast.message("Payload rejected — see error below.", {
          description: (data as any)?.error ?? undefined,
        });
      }
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Validation failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base flex items-center gap-2">
          <FileJson className="h-4 w-4" />
          Validate sample payload
          <span className="text-xs font-normal text-muted-foreground">
            Pastes <code>metadata</code> into <code>log_article_audit</code> and shows the
            server-side validation result. Successful inserts are auto-cleaned.
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <textarea
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          spellCheck={false}
          className="w-full h-56 font-mono text-xs rounded-md border bg-background p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          placeholder='{"changed_fields": ["status"], "diff": {"status": {"before": "draft", "after": "published"}}}'
        />
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={handleValidate} disabled={submitting}>
            <ShieldCheck className={`h-4 w-4 mr-2 ${submitting ? "animate-pulse" : ""}`} />
            {submitting ? "Validating…" : "Validate payload"}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setPayload(SAMPLE_PAYLOAD);
              setResult(null);
              setParseError(null);
            }}
          >
            Reset to sample
          </Button>
        </div>

        {parseError && (
          <div className="border rounded-md p-3 text-xs bg-red-500/5 border-red-500/30">
            <div className="font-semibold text-red-700 dark:text-red-400 mb-1">
              JSON parse error
            </div>
            <code className="break-all">{parseError}</code>
          </div>
        )}

        {result && (
          <div
            className={`border rounded-md p-3 text-xs ${
              result.accepted
                ? "bg-green-500/5 border-green-500/30"
                : "bg-red-500/5 border-red-500/30"
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold">
                {result.accepted ? "Accepted by server" : "Rejected by server"}
              </span>
              <Badge
                variant="outline"
                className={
                  result.accepted
                    ? "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30"
                    : "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30"
                }
              >
                {result.accepted ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 mr-1" /> valid
                  </>
                ) : (
                  <>
                    <XCircle className="h-3 w-3 mr-1" /> invalid
                  </>
                )}
              </Badge>
            </div>
            {result.error && (
              <code className="block break-words text-muted-foreground">
                {result.error}
              </code>
            )}
            {result.accepted && result.cleaned_up && (
              <p className="text-muted-foreground italic">
                Inserted audit row was automatically deleted to keep the log clean.
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
