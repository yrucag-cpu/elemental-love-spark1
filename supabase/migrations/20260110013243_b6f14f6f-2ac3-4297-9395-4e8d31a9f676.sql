-- Remove unrestricted upload policy from media bucket to prevent anonymous uploads
DROP POLICY IF EXISTS "Anyone can upload media" ON storage.objects;