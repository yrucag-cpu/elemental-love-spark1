-- Create table for bakery scenes (for admin to edit story scenes)
CREATE TABLE public.bakery_scenes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  scene_number INT NOT NULL UNIQUE,
  text TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('ember', 'wade', 'both', 'special')),
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for celebration video
CREATE TABLE public.celebration_videos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  video_url TEXT NOT NULL,
  title TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for spark messages (SparkArchive messages)
CREATE TABLE public.spark_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  message_text TEXT NOT NULL,
  emoji TEXT DEFAULT '💕',
  order_index INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bakery_scenes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.celebration_videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.spark_messages ENABLE ROW LEVEL SECURITY;

-- Create public read policies (content is viewable by everyone)
CREATE POLICY "Anyone can view bakery scenes" 
ON public.bakery_scenes 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view celebration videos" 
ON public.celebration_videos 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can view spark messages" 
ON public.spark_messages 
FOR SELECT 
USING (true);

-- Create policies for content management (anyone can modify for now - no auth required)
CREATE POLICY "Anyone can insert bakery scenes" 
ON public.bakery_scenes 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update bakery scenes" 
ON public.bakery_scenes 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete bakery scenes" 
ON public.bakery_scenes 
FOR DELETE 
USING (true);

CREATE POLICY "Anyone can insert celebration videos" 
ON public.celebration_videos 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update celebration videos" 
ON public.celebration_videos 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can insert spark messages" 
ON public.spark_messages 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can update spark messages" 
ON public.spark_messages 
FOR UPDATE 
USING (true);

CREATE POLICY "Anyone can delete spark messages" 
ON public.spark_messages 
FOR DELETE 
USING (true);

-- Create update timestamp trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger for bakery_scenes
CREATE TRIGGER update_bakery_scenes_updated_at
BEFORE UPDATE ON public.bakery_scenes
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default scenes
INSERT INTO public.bakery_scenes (scene_number, text, type) VALUES
(1, 'Wade arrives at Blaze''s Bakery with a special mission...', 'wade'),
(2, '"I need the most magical cake for the most wonderful person!"', 'wade'),
(3, '"Ah, a celebration of love! Leave it to me!" says Blaze with a fiery smile.', 'ember'),
(4, 'Blaze starts mixing ingredients with passionate flames...', 'ember'),
(5, 'Wade watches in awe as magical sparks fly around the kitchen...', 'wade'),
(6, 'The aroma of love and sweetness fills the air...', 'both'),
(7, '"This cake needs something special... your love essence!" Blaze declares.', 'ember'),
(8, 'Wade adds a drop of pure water, creating a beautiful steam swirl...', 'wade'),
(9, 'Fire and water merge, creating the most beautiful frosting ever seen...', 'both'),
(10, '"Almost ready! But first, the final touch..."', 'ember'),
(11, 'The cake glows with the combined power of fire and water...', 'both'),
(12, 'Now comes the moment of choice... How should we decorate this masterpiece?', 'special'),
(13, 'The cake is complete! A beautiful creation of fire and water love...', 'both'),
(14, 'As the candles flicker out, wishes soar into the universe...', 'special'),
(15, 'And so, another beautiful memory is created in the flames of love...', 'special');

-- Insert default spark messages
INSERT INTO public.spark_messages (message_text, emoji, order_index) VALUES
('Every moment with you is a treasure', '💎', 1),
('Your smile lights up my world', '✨', 2),
('Together we make magic', '🪄', 3),
('You are my favorite adventure', '🌟', 4),
('Love grows stronger each day', '💕', 5);