import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, Download, Bug, Filter, X as XIcon } from "lucide-react";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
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

export default function AdminContentAuditLog() {
  const [from, setFrom] = useState<string>(daysAgoStr(30));
  const [to, setTo] = useState<string>(todayStr());
  const [fieldFilter, setFieldFilter] = useState<Set<string>>(new Set());
  const [freqSort, setFreqSort] = useState<"count_desc" | "count_asc" | "name">("count_desc");

  const { data, isLoading } = useQuery({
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

  const handleExportCsv = () => {
    const rowsForExport = (data?.rows ?? []).filter((r) => {
      if (fieldFilter.size === 0) return true;
      const m = (r.metadata || {}) as Record<string, unknown>;
      const fields = new Set(
        (Array.isArray(m.changed_fields) ? (m.changed_fields as string[]) : []),
      );
      for (const sel of fieldFilter) if (!fields.has(sel)) return false;
      return true;
    });
    if (!rowsForExport.length) {
      toast.warning("No entries to export for this date range / field filter.");
      return;
    }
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
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `content-audit-log_${from}_to_${to}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${rowsForExport.length} entries.`);
  };

  const totalChanged = useMemo(
    () =>
      data?.rows.reduce((acc, r) => {
        const m = (r.metadata || {}) as Record<string, unknown>;
        return acc + (Array.isArray(m.changed_fields) ? (m.changed_fields as unknown[]).length : 0);
      }, 0) ?? 0,
    [data],
  );

  // Frequency table for the "Changed fields" summary
  const fieldFrequency = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of data?.rows ?? []) {
      const m = (r.metadata || {}) as Record<string, unknown>;
      const fields = Array.isArray(m.changed_fields) ? (m.changed_fields as string[]) : [];
      for (const f of fields) counts.set(f, (counts.get(f) ?? 0) + 1);
    }
    const entries = Array.from(counts.entries()).map(([field, count]) => ({ field, count }));
    if (freqSort === "count_desc") entries.sort((a, b) => b.count - a.count || a.field.localeCompare(b.field));
    else if (freqSort === "count_asc") entries.sort((a, b) => a.count - b.count || a.field.localeCompare(b.field));
    else entries.sort((a, b) => a.field.localeCompare(b.field));
    return entries;
  }, [data, freqSort]);

  const maxFreq = fieldFrequency[0]?.count ?? 0;

  // Apply the active field filter (intersection: row must include EVERY selected field)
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
        <Button asChild variant="outline" size="sm">
          <Link to="/admin/sitemap-debug">
            <Bug className="h-4 w-4 mr-2" /> Sitemap debug
          </Link>
        </Button>
      </div>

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
            <Button onClick={handleExportCsv} size="sm" disabled={isLoading}>
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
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
                    <th className="py-2 pr-4 w-8"></th>
                    <th className="py-2 pr-4">When</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2 pr-4">Article</th>
                    <th className="py-2 pr-4">Actor</th>
                    <th className="py-2 pr-4">Status change</th>
                    <th className="py-2 pr-4">Changed fields</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.map((r) => {
                    const art = data!.articles[r.article_id];
                    const meta = (r.metadata || {}) as Record<string, unknown>;
                    const diff = (meta.diff || {}) as Record<
                      string,
                      { before: unknown; after: unknown }
                    >;
                    const changedFields = Object.keys(diff);
                    return (
                      <DiffRow
                        key={r.id}
                        row={r}
                        article={art}
                        changedFields={changedFields}
                        diff={diff}
                      />
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DiffRow({
  row,
  article,
  changedFields,
  diff,
}: {
  row: AuditRow;
  article?: ArticleStub;
  changedFields: string[];
  diff: Record<string, { before: unknown; after: unknown }>;
}) {
  const [open, setOpen] = useState(false);
  const hasDiff = changedFields.length > 0;
  return (
    <>
      <tr className="border-b last:border-b-0 align-top hover:bg-muted/30">
        <td className="py-3 pr-2">
          {hasDiff && (
            <Collapsible open={open} onOpenChange={setOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </Button>
              </CollapsibleTrigger>
            </Collapsible>
          )}
        </td>
        <td className="py-3 pr-4 whitespace-nowrap">
          {format(new Date(row.created_at), "yyyy-MM-dd HH:mm")}
        </td>
        <td className="py-3 pr-4">
          <Badge variant="outline" className={actionColor[row.action] ?? ""}>
            {row.action.replace(/_/g, " ")}
          </Badge>
        </td>
        <td className="py-3 pr-4 max-w-xs">
          {article ? (
            article.slug ? (
              <Link to={`/blog/${article.slug}`} className="hover:underline" target="_blank">
                {article.title}
              </Link>
            ) : (
              <span>{article.title}</span>
            )
          ) : (
            <span className="text-muted-foreground">[deleted]</span>
          )}
        </td>
        <td className="py-3 pr-4 text-muted-foreground">
          {row.actor_email || (row.actor_id ? row.actor_id.slice(0, 8) : "system")}
        </td>
        <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">
          {row.previous_status ?? "—"} → {row.new_status ?? "—"}
        </td>
        <td className="py-3 pr-4">
          {hasDiff ? (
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
      </tr>
      {open && hasDiff && (
        <tr className="border-b bg-muted/20">
          <td colSpan={7} className="px-4 py-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {changedFields.map((f) => (
                <div key={f} className="border rounded-md p-3 bg-background">
                  <div className="font-mono font-semibold mb-2">{f}</div>
                  <div className="space-y-1.5">
                    <div className="flex gap-2">
                      <Badge
                        variant="outline"
                        className="bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/30 shrink-0"
                      >
                        before
                      </Badge>
                      <code className="break-all text-muted-foreground">
                        {formatDiffValue(diff[f].before)}
                      </code>
                    </div>
                    <div className="flex gap-2">
                      <Badge
                        variant="outline"
                        className="bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30 shrink-0"
                      >
                        after
                      </Badge>
                      <code className="break-all">{formatDiffValue(diff[f].after)}</code>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {row.effective_published_at && (
              <div className="text-xs text-muted-foreground mt-3">
                Effective publish: {format(new Date(row.effective_published_at), "yyyy-MM-dd HH:mm")}
                {row.scheduled_at &&
                  ` · Scheduled for: ${format(new Date(row.scheduled_at), "yyyy-MM-dd HH:mm")}`}
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}
