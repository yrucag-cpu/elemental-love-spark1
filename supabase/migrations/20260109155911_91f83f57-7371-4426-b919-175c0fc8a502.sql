-- Security hardening: Remove overly permissive write policies
-- Keep SELECT policies for public viewing
-- Keep wishes INSERT (required for wish functionality)

DROP POLICY IF EXISTS "Anyone can insert bakery scenes" ON bakery_scenes;
DROP POLICY IF EXISTS "Anyone can update bakery scenes" ON bakery_scenes;
DROP POLICY IF EXISTS "Anyone can delete bakery scenes" ON bakery_scenes;

DROP POLICY IF EXISTS "Anyone can insert celebration videos" ON celebration_videos;
DROP POLICY IF EXISTS "Anyone can update celebration videos" ON celebration_videos;

DROP POLICY IF EXISTS "Anyone can insert memory images" ON memory_images;
DROP POLICY IF EXISTS "Anyone can update memory images" ON memory_images;

DROP POLICY IF EXISTS "Anyone can insert spark messages" ON spark_messages;
DROP POLICY IF EXISTS "Anyone can update spark messages" ON spark_messages;
DROP POLICY IF EXISTS "Anyone can delete spark messages" ON spark_messages;