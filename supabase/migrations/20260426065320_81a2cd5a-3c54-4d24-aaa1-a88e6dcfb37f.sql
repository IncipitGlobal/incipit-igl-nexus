-- 1. Add 'scheduled' status to content_status enum
ALTER TYPE public.content_status ADD VALUE IF NOT EXISTS 'scheduled';

-- 2. Add scheduled_at column to content_articles
ALTER TABLE public.content_articles
  ADD COLUMN IF NOT EXISTS scheduled_at TIMESTAMP WITH TIME ZONE;

CREATE INDEX IF NOT EXISTS idx_content_articles_scheduled_at
  ON public.content_articles(scheduled_at)
  WHERE scheduled_at IS NOT NULL;

-- 3. Atomic view counter RPC
CREATE OR REPLACE FUNCTION public.increment_article_view(p_article_id UUID)
RETURNS INTEGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_new_count INTEGER;
BEGIN
  UPDATE public.content_articles
  SET view_count = COALESCE(view_count, 0) + 1
  WHERE id = p_article_id
    AND status = 'published'
  RETURNING view_count INTO v_new_count;

  RETURN COALESCE(v_new_count, 0);
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_article_view(UUID) TO anon, authenticated;

-- 4. Auto-publish scheduled articles (called by cron)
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
    RETURNING id
  )
  SELECT count(*) INTO v_published_count FROM updated;

  RETURN v_published_count;
END;
$$;

-- 5. Public storage bucket for AI-generated content images
INSERT INTO storage.buckets (id, name, public)
VALUES ('content-images', 'content-images', true)
ON CONFLICT (id) DO NOTHING;

-- 6. Storage RLS policies for content-images bucket
CREATE POLICY "Public can view content images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'content-images');

CREATE POLICY "Authenticated users can upload content images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'content-images');

CREATE POLICY "Admins can update content images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'content-images' AND has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete content images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'content-images' AND has_role(auth.uid(), 'admin'::app_role));