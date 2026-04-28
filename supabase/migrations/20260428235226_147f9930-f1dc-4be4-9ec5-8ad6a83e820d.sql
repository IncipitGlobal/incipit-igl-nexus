CREATE OR REPLACE FUNCTION public.log_article_audit(
  p_article_id uuid,
  p_action text,
  p_previous_status text DEFAULT NULL::text,
  p_new_status text DEFAULT NULL::text,
  p_effective_published_at timestamp with time zone DEFAULT NULL::timestamp with time zone,
  p_scheduled_at timestamp with time zone DEFAULT NULL::timestamp with time zone,
  p_notes text DEFAULT NULL::text,
  p_metadata jsonb DEFAULT '{}'::jsonb
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_id UUID;
  v_email TEXT;
  v_diff JSONB;
  v_changed JSONB;
  v_key TEXT;
  v_entry JSONB;
  v_diff_keys TEXT[];
  v_changed_keys TEXT[];
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Only admins can write audit entries';
  END IF;

  -- ---------- validate metadata.diff structure ----------
  IF p_metadata IS NOT NULL AND p_metadata ? 'diff' THEN
    v_diff := p_metadata -> 'diff';

    IF jsonb_typeof(v_diff) <> 'object' THEN
      RAISE EXCEPTION 'invalid metadata.diff: must be a JSON object, got %', jsonb_typeof(v_diff);
    END IF;

    FOR v_key, v_entry IN SELECT * FROM jsonb_each(v_diff) LOOP
      IF jsonb_typeof(v_entry) <> 'object' THEN
        RAISE EXCEPTION 'invalid metadata.diff: field "%" must be an object with before/after keys', v_key;
      END IF;
      IF NOT (v_entry ? 'before') OR NOT (v_entry ? 'after') THEN
        RAISE EXCEPTION 'invalid metadata.diff: field "%" is missing required before/after keys', v_key;
      END IF;
    END LOOP;

    -- If changed_fields is supplied, it must align with diff keys
    IF p_metadata ? 'changed_fields' THEN
      v_changed := p_metadata -> 'changed_fields';
      IF jsonb_typeof(v_changed) <> 'array' THEN
        RAISE EXCEPTION 'invalid metadata.changed_fields: must be a JSON array';
      END IF;

      SELECT array_agg(k ORDER BY k) INTO v_diff_keys
      FROM jsonb_object_keys(v_diff) AS k;

      SELECT array_agg(elem ORDER BY elem) INTO v_changed_keys
      FROM (
        SELECT jsonb_array_elements_text(v_changed) AS elem
      ) sub;

      IF v_diff_keys IS DISTINCT FROM v_changed_keys THEN
        RAISE EXCEPTION 'invalid metadata: changed_fields % does not match diff keys %',
          v_changed_keys, v_diff_keys;
      END IF;
    END IF;
  END IF;
  -- ---------- end validation ----------

  SELECT email INTO v_email FROM public.profiles WHERE id = auth.uid();

  INSERT INTO public.article_audit_log (
    article_id, actor_id, actor_email, action,
    previous_status, new_status, effective_published_at,
    scheduled_at, notes, metadata
  ) VALUES (
    p_article_id, auth.uid(), v_email, p_action,
    p_previous_status, p_new_status, p_effective_published_at,
    p_scheduled_at, p_notes, COALESCE(p_metadata, '{}'::jsonb)
  ) RETURNING id INTO v_id;

  RETURN v_id;
END;
$function$;