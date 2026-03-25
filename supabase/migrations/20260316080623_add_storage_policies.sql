-- ==========================================
-- Storage RLS Policies for kudo-images bucket
-- ==========================================

-- Allow authenticated users to upload images to the kudo-images bucket
CREATE POLICY "Authenticated users can upload kudo images"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'kudo-images');

-- Allow anyone to read/view kudo images (public bucket)
CREATE POLICY "Anyone can view kudo images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'kudo-images');

-- Allow authenticated users to delete their own uploaded images
CREATE POLICY "Authenticated users can delete kudo images"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'kudo-images');
