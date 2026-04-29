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

  // ---- Parse body to detect mode ----
  let body: any = {};
  try {
    const text = await req.text();
    body = text ? JSON.parse(text) : {};
  } catch {
    return j({ error: "invalid JSON body" }, 400);
  }

  // ---- "validate" mode: pass-through validation of an admin-provided payload ----
  // Sends the supplied metadata to log_article_audit and returns whether the
  // server-side validator accepted or rejected it (with the exact DB error).
  // Always rolls back by deleting any successful insert so this is non-destructive.
  if (body?.mode === "validate") {
    const metadata = body?.metadata;
    if (metadata === undefined || metadata === null) {
      return j({ ok: false, error: "metadata is required" }, 400);
    }

    // Find or create sandbox article (reused below) — keep this in one place.
    const { data: sb } = await admin
      .from("content_articles")
      .select("id")
      .ilike("title", "[audit-diff-test sandbox]%")
      .limit(1)
      .maybeSingle();
    let sandboxArticleId = sb?.id as string | undefined;
    if (!sandboxArticleId) {
      const { data: created, error: cErr } = await admin
        .from("content_articles")
        .insert({
          title: "[audit-diff-test sandbox]",
          status: "draft",
          author_id: userData.user.id,
          author_name: "Audit Diff Test",
        })
        .select("id")
        .single();
      if (cErr || !created) {
        return j({ ok: false, error: "failed to create sandbox article", detail: cErr?.message }, 500);
      }
      sandboxArticleId = created.id;
    }

    const userRpcClient = createClient(SUPABASE_URL, ANON_KEY, {
      global: { headers: { Authorization: authHeader } },
    });

    const { data: rpcData, error: rpcErr } = await userRpcClient.rpc("log_article_audit", {
      p_article_id: sandboxArticleId,
      p_action: "scheduled",
      p_previous_status: "draft",
      p_new_status: "scheduled",
      p_notes: "validate-sample-payload (auto-cleanup)",
      p_metadata: metadata,
    });

    // Cleanup: if it actually inserted, remove the row immediately.
    if (!rpcErr && rpcData) {
      await admin.from("article_audit_log").delete().eq("id", rpcData);
    }

    return j({
      mode: "validate",
      accepted: !rpcErr,
      error: rpcErr?.message ?? null,
      inserted_audit_id: !rpcErr ? rpcData : null,
      cleaned_up: !rpcErr,
    });
  }

  // ---- Default mode: full round-trip test ----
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
      diff,
    };
  });

  // Server-side validation probe: call the validating RPC with a malformed
  // diff and assert it raises. This proves the DB layer rejects bad payloads.
  const malformedCases = [
    {
      label: "diff is not an object",
      payload: { diff: "not-an-object", changed_fields: [] },
    },
    {
      label: "diff entry missing 'after'",
      payload: {
        diff: { status: { before: "draft" } },
        changed_fields: ["status"],
      },
    },
    {
      label: "changed_fields mismatches diff keys",
      payload: {
        diff: { status: { before: "a", after: "b" } },
        changed_fields: ["status", "title"],
      },
    },
  ];

  const userAdminClient = createClient(SUPABASE_URL, ANON_KEY, {
    global: { headers: { Authorization: authHeader } },
  });

  const validation_probes: Array<{
    label: string;
    rejected: boolean;
    error: string | null;
  }> = [];
  for (const mc of malformedCases) {
    const { error: rpcErr } = await userAdminClient.rpc("log_article_audit", {
      p_article_id: articleId,
      p_action: "scheduled",
      p_previous_status: "draft",
      p_new_status: "scheduled",
      p_notes: `validation probe ${runId}`,
      p_metadata: { test_run_id: runId, ...mc.payload },
    });
    validation_probes.push({
      label: mc.label,
      rejected: !!rpcErr,
      error: rpcErr?.message ?? null,
    });
  }

  const allOk =
    verifications.length === cases.length &&
    verifications.every((v) => v.ok) &&
    validation_probes.every((p) => p.rejected);

  return j({
    ok: allOk,
    test_run_id: runId,
    article_id: articleId,
    inserted: insertedIds,
    verifications,
    validation_probes,
    note:
      "Sample audit rows inserted and read back via JSON-path filter on metadata->>test_run_id. Validation probes call the log_article_audit RPC with malformed diff payloads and expect the server to reject them with a clear error.",
  });
});
