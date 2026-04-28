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
  Filter,
  PlayCircle,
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
  article_id: string;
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
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, fieldFilter, freqSort, exportMode]);

  // ---- Modal state (row id persisted in URL) ----
  const selectedRowId = searchParams.get("row");
  const setSelectedRowId = (id: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("row", id);
    else next.delete("row");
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
      const ids = Array.from(new Set(typedRows.map((r) => r.article_id)));
      const articles: Record<string, ArticleStub> = {};
      if (ids.length) {
        const { data: arts } = await supabase
          .from("content_articles")
          .select("id, title, slug")
          .in("id", ids);
        ((arts ?? []) as unknown as ArticleStub[]).forEach((a) => (articles[a.id] = a));
      }
      return { rows: typedRows, articles };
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
    if (fieldFilter.size === 0) return data.rows;
    return data.rows.filter((r) => {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const fields = new Set(
        (Array.isArray(m.changed_fields) ? (m.changed_fields as string[]) : []),
      );
      for (const sel of fieldFilter) if (!fields.has(sel)) return false;
      return true;
    });
  }, [data, fieldFilter]);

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
        const art = data!.articles[r.article_id];
        const diff = (((r.metadata || {}) as any).diff || {}) as DiffMap;
        for (const f of targetFields) {
          if (!(f in diff)) continue;
          lines.push(
            [
              r.created_at,
              r.action,
              r.article_id,
              art?.title ?? "",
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
      const art = data!.articles[r.article_id];
      const meta = (r.metadata || {}) as Record<string, unknown>;
      const changed = Array.isArray(meta.changed_fields)
        ? (meta.changed_fields as string[]).join(" | ")
        : "";
      const diffJson = meta.diff ? JSON.stringify(meta.diff) : "";
      lines.push(
        [
          r.created_at,
          r.action,
          r.article_id,
          art?.title ?? "",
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
              <div className="text-xs text-muted-foreground pb-2">
                {filteredRows.length}
                {fieldFilter.size > 0 && ` of ${data?.rows.length ?? 0}`} entries ·{" "}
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
              {fieldFilter.size > 0
                ? "No entries match the active field filter."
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
                    const art = data!.articles[r.article_id];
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
                          {art ? (
                            art.slug ? (
                              <Link to={`/blog/${art.slug}`} className="hover:underline" target="_blank">
                                {art.title}
                              </Link>
                            ) : (
                              <span>{art.title}</span>
                            )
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

      <DiffModal
        row={data?.rows.find((r) => r.id === selectedRowId) ?? null}
        article={
          selectedRowId
            ? data?.articles[
                data?.rows.find((r) => r.id === selectedRowId)?.article_id ?? ""
              ]
            : undefined
        }
        onClose={() => setSelectedRowId(null)}
      />
    </div>
  );
}

function DiffModal({
  row,
  article,
  onClose,
}: {
  row: AuditRow | null;
  article?: ArticleStub;
  onClose: () => void;
}) {
  const meta = (row?.metadata || {}) as Record<string, unknown>;
  const diff = (meta.diff || {}) as DiffMap;
  const fields = Object.keys(diff);
  const fullJson = JSON.stringify(meta, null, 2);
  const diffJson = JSON.stringify(diff, null, 2);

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

        {fields.length === 0 ? (
          <p className="text-sm text-muted-foreground">No field-level changes recorded.</p>
        ) : (
          <div className="space-y-3">
            {fields.map((f) => (
              <div key={f} className="border rounded-md p-3 bg-muted/20">
                <div className="font-mono text-xs font-semibold mb-2">{f}</div>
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
              </div>
            ))}
          </div>
        )}

        {row?.effective_published_at && (
          <p className="text-xs text-muted-foreground">
            Effective publish: {format(new Date(row.effective_published_at), "yyyy-MM-dd HH:mm")}
            {row.scheduled_at &&
              ` · Scheduled for: ${format(new Date(row.scheduled_at), "yyyy-MM-dd HH:mm")}`}
          </p>
        )}

        <DialogFooter className="gap-2 sm:gap-2">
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
