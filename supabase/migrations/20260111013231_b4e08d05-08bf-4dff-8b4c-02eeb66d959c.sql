-- Remove public SELECT access from wishes table to protect user privacy
-- Wishes will be write-only: users can submit wishes but they remain private
DROP POLICY IF EXISTS "Anyone can view wishes" ON public.wishes;