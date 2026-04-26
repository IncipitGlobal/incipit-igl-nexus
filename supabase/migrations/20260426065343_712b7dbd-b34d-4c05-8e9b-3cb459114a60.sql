DROP POLICY IF EXISTS "Authenticated users can upload content images" ON storage.objects;

CREATE POLICY "Admins can upload content images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'content-images' AND has_role(auth.uid(), 'admin'::app_role));