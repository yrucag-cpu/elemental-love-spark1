-- Create memory_images table
CREATE TABLE public.memory_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  date_label TEXT NOT NULL,
  description TEXT NOT NULL,
  emoji TEXT DEFAULT '💕',
  image_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.memory_images ENABLE ROW LEVEL SECURITY;

-- RLS policies
CREATE POLICY "Anyone can view memory images"
  ON public.memory_images FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert memory images"
  ON public.memory_images FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update memory images"
  ON public.memory_images FOR UPDATE
  USING (true);

-- Seed with initial data
INSERT INTO public.memory_images (title, date_label, description, emoji, order_index) VALUES
  ('Our First Adventure', 'The Beginning', 'Where it all started...', '🔥', 1),
  ('That Silly Moment', 'A Fun Day', 'When we couldn''t stop laughing...', '💧', 2),
  ('Late Night Talks', 'Under the Stars', 'Sharing dreams and fears...', '✨', 3),
  ('Our Favorite Place', 'Our Spot', 'That special corner...', '💕', 4),
  ('Just Us Being Us', 'Every Day', 'The everyday magic...', '🌟', 5);

-- Create storage bucket for media
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true);

-- Storage policies
CREATE POLICY "Anyone can view media"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'media');

CREATE POLICY "Anyone can upload media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'media');