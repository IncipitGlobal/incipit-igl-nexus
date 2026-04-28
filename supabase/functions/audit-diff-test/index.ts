// Admin-only diagnostic: inserts a sample article_audit_log entry for each of
// schedule / publish / unpublish actions, then reads them back via JSON-path
// queries on metadata.diff to verify field-level diffs round-trip correctly.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type ActionCase = {
  action: "scheduled" | "published" | "unpublished";
  previous_status: string | null;
  new_status: string | null;
  scheduled_at?: string | null;
  effective_published_at?: string | null;
  diff: Record<string, { before: unknown; after: unknown }>;
};

const j = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return j({ error: "method not allowed" }, 405);

  const authHeader = req.headers.get("Authorization") ?? "";
  if (!authHeader.startsWith("Bearer ")) return j({ error: "missing bearer token" }, 401);

  const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
  const ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;
  const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

  // Identify caller from their JWT
  const userClient = createClient(SUPABASE_URL, ANON_KEY, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data: userData, error: userErr } = await userClient.auth.getUser();
  if (userErr || !userData.user) return j({ error: "unauthenticated" }, 401);

  const admin = createClient(SUPABASE_URL, SERVICE_KEY);

  // Authorize: must be admin
  const { data: isAdmin, error: roleErr } = await admin.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });
  if (roleErr) return j({ error: "role check failed", detail: roleErr.message }, 500);
  if (!isAdmin) return j({ error: "forbidden — admin only" }, 403);

  // Pick (or create) a sandbox article to attach test audit rows to
  const { data: existing } = await admin
    .from("content_articles")
    .select("id")
    .ilike("title", "[audit-diff-test sandbox]%")
    .limit(1)
    .maybeSingle();

  let articleId: string;
  if (existing?.id) {
    articleId = existing.id;
  } else {
    const { data: created, error: createErr } = await admin
      .from("content_articles")
      .insert({
        title: "[audit-diff-test sandbox]",
        status: "draft",
        author_id: userData.user.id,
        author_name: "Audit Diff Test",
      })
      .select("id")
      .single();
    if (createErr || !created) return j({ error: "failed to create sandbox article", detail: createErr?.message }, 500);
    articleId = created.id;
  }

  const runId = crypto.randomUUID();
  const cases: ActionCase[] = [
    {
      action: "scheduled",
      previous_status: "draft",
      new_status: "scheduled",
      scheduled_at: new Date(Date.now() + 86400_000).toISOString(),
      diff: {
        status: { before: "draft", after: "scheduled" },
        scheduled_at: { before: null, after: new Date(Date.now() + 86400_000).toISOString() },
      },
    },
    {
      action: "published",
      previous_status: "scheduled",
      new_status: "published",
      effective_published_at: new Date().toISOString(),
      diff: {
        status: { before: "scheduled", after: "published" },
        published_at: { before: null, after: new Date().toISOString() },
        slug: { before: null, after: "test-post" },
        tags: { before: [], after: ["alpha", "beta"] },
      },
    },
    {
      action: "unpublished",
      previous_status: "published",
      new_status: "draft",
      diff: {
        status: { before: "published", after: "draft" },
        published_at: { before: new Date().toISOString(), after: null },
      },
    },
  ];

  const insertedIds: Record<string, string> = {};
  for (const c of cases) {
    const { data: row, error: insErr } = await admin
      .from("article_audit_log")
      .insert({
        article_id: articleId,
        actor_id: userData.user.id,
        actor_email: userData.user.email,
        action: c.action,
        previous_status: c.previous_status,
        new_status: c.new_status,
        scheduled_at: c.scheduled_at ?? null,
        effective_published_at: c.effective_published_at ?? null,
        notes: `audit-diff-test run ${runId}`,
        metadata: {
          test_run_id: runId,
          changed_fields: Object.keys(c.diff),
          diff: c.diff,
        },
      })
      .select("id")
      .single();
    if (insErr || !row) return j({ error: `insert failed for ${c.action}`, detail: insErr?.message }, 500);
    insertedIds[c.action] = row.id;
  }

  // Read back: select all rows for this run and verify diff round-trips
  const { data: rows, error: readErr } = await admin
    .from("article_audit_log")
    .select("id, action, metadata")
    .eq("article_id", articleId)
    .filter("metadata->>test_run_id", "eq", runId);
  if (readErr) return j({ error: "readback failed", detail: readErr.message }, 500);

  const verifications = (rows ?? []).map((r: any) => {
    const meta = r.metadata ?? {};
    const diff = meta.diff ?? {};
    const expected = cases.find((c) => c.action === r.action)?.diff ?? {};
    const expectedFields = Object.keys(expected).sort();
    const actualFields = Object.keys(diff).sort();
    const fieldsMatch =
      JSON.stringify(expectedFields) === JSON.stringify(actualFields);
    const valuesMatch = expectedFields.every(
      (f) => JSON.stringify(diff[f]) === JSON.stringify(expected[f]),
    );
    return {
      id: r.id,
      action: r.action,
      changed_fields_jsonpath_match: Array.isArray(meta.changed_fields)
        ? JSON.stringify((meta.changed_fields as string[]).slice().sort()) ===
          JSON.stringify(expectedFields)
        : false,
      diff_fields_match: fieldsMatch,
      diff_values_match: valuesMatch,
      ok: fieldsMatch && valuesMatch,
    };
  });

  const allOk = verifications.length === cases.length && verifications.every((v) => v.ok);

  return j({
    ok: allOk,
    test_run_id: runId,
    article_id: articleId,
    inserted: insertedIds,
    verifications,
    note:
      "Sample audit rows inserted and read back via JSON-path filter on metadata->>test_run_id. Rows are kept for inspection in /admin/content-audit-log.",
  });
});
