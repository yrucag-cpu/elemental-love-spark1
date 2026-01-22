-- Create wishes table for storing birthday wishes
CREATE TABLE public.wishes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  wish_text TEXT NOT NULL,
  chosen_path TEXT NOT NULL CHECK (chosen_path IN ('candles', 'heartsticks')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.wishes ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert wishes
CREATE POLICY "Anyone can insert wishes"
ON public.wishes
FOR INSERT
WITH CHECK (true);

-- Allow anyone to view wishes
CREATE POLICY "Anyone can view wishes"
ON public.wishes
FOR SELECT
USING (true);