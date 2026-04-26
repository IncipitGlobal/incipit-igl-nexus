-- Image metadata for OG/Twitter cards
ALTER TABLE public.content_articles
  ADD COLUMN IF NOT EXISTS image_width INTEGER,
  ADD COLUMN IF NOT EXISTS image_height INTEGER,
  ADD COLUMN IF NOT EXISTS image_mime_type TEXT;

-- Audit log table
CREATE TABLE IF NOT EXISTS public.article_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_id UUID NOT NULL REFERENCES public.content_articles(id) ON DELETE CASCADE,
  actor_id UUID,
  actor_email TEXT,
  action TEXT NOT NULL CHECK (action IN ('scheduled','published','unpublished','rescheduled','reverted_to_draft','auto_published')),
  previous_status TEXT,
  new_status TEXT,
  effective_published_at TIMESTAMPTZ,
  scheduled_at TIMESTAMPTZ,
  notes TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_article_audit_article_id ON public.article_audit_log(article_id);
CREATE INDEX IF NOT EXISTS idx_article_audit_created_at ON public.article_audit_log(created_at DESC);

ALTER TABLE public.article_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view audit log"
  ON public.article_audit_log
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert audit entries"
  ON public.article_audit_log
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

-- Helper RPC: callable by admins to log an action
CREATE OR REPLACE FUNCTION public.log_article_audit(
  p_article_id UUID,
  p_action TEXT,
  p_previous_status TEXT DEFAULT NULL,
  p_new_status TEXT DEFAULT NULL,
  p_effective_published_at TIMESTAMPTZ DEFAULT NULL,
  p_scheduled_at TIMESTAMPTZ DEFAULT NULL,
  p_notes TEXT DEFAULT NULL,
  p_metadata JSONB DEFAULT '{}'::jsonb
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_id UUID;
  v_email TEXT;
BEGIN
  IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Only admins can write audit entries';
  END IF;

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
$$;

-- Update publish_scheduled_articles to write audit rows for auto-publish events
CREATE OR REPLACE FUNCTION public.publish_scheduled_articles()
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_published_count INTEGER;
BEGIN
  WITH updated AS (
    UPDATE public.content_articles
    SET status = 'published',
        published_at = COALESCE(published_at, now()),
        updated_at = now()
    WHERE status = 'scheduled'
      AND scheduled_at IS NOT NULL
      AND scheduled_at <= now()
    RETURNING id, published_at, scheduled_at
  ),
  logged AS (
    INSERT INTO public.article_audit_log (
      article_id, actor_id, actor_email, action,
      previous_status, new_status, effective_published_at, scheduled_at, notes
    )
    SELECT id, NULL, 'system@cron', 'auto_published',
           'scheduled', 'published', published_at, scheduled_at,
           'Automatically published by cron'
    FROM updated
    RETURNING 1
  )
  SELECT count(*) INTO v_published_count FROM logged;

  RETURN COALESCE(v_published_count, 0);
END;
$$;