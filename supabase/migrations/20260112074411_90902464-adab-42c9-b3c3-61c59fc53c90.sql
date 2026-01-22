-- Create background_songs table for music selection
CREATE TABLE public.background_songs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT,
  audio_url TEXT,
  order_index INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS
ALTER TABLE public.background_songs ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Anyone can view songs" ON public.background_songs
  FOR SELECT USING (true);