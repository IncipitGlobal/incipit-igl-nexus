
-- Generalize the audit log to also support IP assets
ALTER TABLE public.article_audit_log
  ALTER COLUMN article_id DROP NOT NULL;

ALTER TABLE public.article_audit_log
  ADD COLUMN IF NOT EXISTS entity_type text NOT NULL DEFAULT 'article',
  ADD COLUMN IF NOT EXISTS ip_asset_id uuid;

-- One of article_id / ip_asset_id must be present, matching entity_type
ALTER TABLE public.article_audit_log
  DROP CONSTRAINT IF EXISTS audit_entity_consistency;

ALTER TABLE public.article_audit_log
  ADD CONSTRAINT audit_entity_consistency CHECK (
    (entity_type = 'article' AND article_id IS NOT NULL AND ip_asset_id IS NULL)
    OR (entity_type = 'ip_asset' AND ip_asset_id IS NOT NULL AND article_id IS NULL)
  );

CREATE INDEX IF NOT EXISTS idx_audit_ip_asset ON public.article_audit_log(ip_asset_id);
CREATE INDEX IF NOT EXISTS idx_audit_entity_type_created ON public.article_audit_log(entity_type, created_at DESC);

-- New RPC for IP audit entries (any authenticated user can log on their own IP)
CREATE OR REPLACE FUNCTION public.log_ip_audit(
  p_ip_asset_id uuid,
  p_action text,
  p_previous_status text DEFAULT NULL,
  p_new_status text DEFAULT NULL,
  p_notes text DEFAULT NULL,
  p_metadata jsonb DEFAULT '{}'::jsonb
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id uuid;
  v_email text;
  v_owner uuid;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'authentication required';
  END IF;

  SELECT owner_id INTO v_owner FROM public.ip_assets WHERE id = p_ip_asset_id;
  IF v_owner IS NULL THEN
    RAISE EXCEPTION 'ip asset not found';
  END IF;

  IF v_owner <> auth.uid() AND NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'not authorized to log on this IP';
  END IF;

  SELECT email INTO v_email FROM public.profiles WHERE id = auth.uid();

  INSERT INTO public.article_audit_log (
    entity_type, ip_asset_id, article_id,
    actor_id, actor_email, action,
    previous_status, new_status, notes, metadata
  ) VALUES (
    'ip_asset', p_ip_asset_id, NULL,
    auth.uid(), v_email, p_action,
    p_previous_status, p_new_status, p_notes, COALESCE(p_metadata, '{}'::jsonb)
  ) RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

-- Allow IP owners and admins to view audit entries for their IPs
DROP POLICY IF EXISTS "IP owners can view their IP audit entries" ON public.article_audit_log;
CREATE POLICY "IP owners can view their IP audit entries"
ON public.article_audit_log
FOR SELECT
TO authenticated
USING (
  entity_type = 'ip_asset'
  AND ip_asset_id IS NOT NULL
  AND EXISTS (
    SELECT 1 FROM public.ip_assets a
    WHERE a.id = article_audit_log.ip_asset_id
      AND a.owner_id = auth.uid()
  )
);
