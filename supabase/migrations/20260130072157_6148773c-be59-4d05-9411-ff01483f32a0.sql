-- Drop the overly permissive insert policy
DROP POLICY "Anyone can insert analytics events" ON public.content_analytics;

-- Create a more restrictive policy that only allows inserts for valid published articles
CREATE POLICY "Anyone can insert analytics for published articles"
ON public.content_analytics
FOR INSERT
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.content_articles 
        WHERE id = article_id AND status = 'published'
    )
);