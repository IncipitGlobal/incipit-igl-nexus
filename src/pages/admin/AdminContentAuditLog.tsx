import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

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

export default function AdminContentAuditLog() {
  const { data, isLoading } = useQuery({
    queryKey: ["article-audit-log"],
    queryFn: async () => {
      const { data: rows, error } = await (supabase as any)
        .from("article_audit_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200);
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

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <Helmet>
        <title>Content Audit Log | Admin</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div>
        <h1 className="text-3xl font-bold">Content Audit Log</h1>
        <p className="text-muted-foreground">
          Every schedule, publish, unpublish, and revert action recorded for traceability.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent activity (last 200)</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
          ) : !data?.rows.length ? (
            <p className="text-muted-foreground text-sm">No audit entries yet.</p>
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
                    <th className="py-2 pr-4">Effective publish</th>
                    <th className="py-2 pr-4">Scheduled for</th>
                  </tr>
                </thead>
                <tbody>
                  {data.rows.map((r) => {
                    const art = data.articles[r.article_id];
                    return (
                      <tr key={r.id} className="border-b last:border-b-0 align-top">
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
                        <td className="py-3 pr-4 text-muted-foreground">
                          {r.previous_status ?? "—"} → {r.new_status ?? "—"}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">
                          {r.effective_published_at
                            ? format(new Date(r.effective_published_at), "yyyy-MM-dd HH:mm")
                            : "—"}
                        </td>
                        <td className="py-3 pr-4 text-muted-foreground whitespace-nowrap">
                          {r.scheduled_at
                            ? format(new Date(r.scheduled_at), "yyyy-MM-dd HH:mm")
                            : "—"}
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
    </div>
  );
}
