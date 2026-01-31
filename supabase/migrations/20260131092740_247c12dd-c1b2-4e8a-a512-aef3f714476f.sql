-- Add additional tables to the realtime publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.ip_assets;
ALTER PUBLICATION supabase_realtime ADD TABLE public.agreements;
ALTER PUBLICATION supabase_realtime ADD TABLE public.content_sources;
ALTER PUBLICATION supabase_realtime ADD TABLE public.content_scrape_jobs;

-- Create a test notification to verify the real-time system works
INSERT INTO public.notifications (user_id, title, message, type, action_url, metadata)
SELECT 
  id as user_id,
  'Real-Time System Test' as title,
  'This is a test notification to verify the real-time notification system is working correctly. You can dismiss this notification.' as message,
  'info' as type,
  '/dashboard' as action_url,
  '{"test": true, "timestamp": "2026-01-30T07:30:00Z"}'::jsonb as metadata
FROM auth.users
LIMIT 5;