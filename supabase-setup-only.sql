-- ============================================
-- BRANDVOICE AI STUDIO - SUPABASE SETUP
-- Run this after wiping Supabase to set up the application
-- ============================================

-- Create the brand_profiles table
CREATE TABLE public.brand_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    brand_name TEXT,
    voice_and_tone TEXT,
    color_palette TEXT
);

-- Enable Row Level Security
ALTER TABLE public.brand_profiles ENABLE ROW LEVEL SECURITY;

-- Create policy to allow SELECT (read) for all authenticated and anonymous users
CREATE POLICY "Allow public read access" ON public.brand_profiles
    FOR SELECT
    USING (true);

-- Create policy to allow INSERT for all users
CREATE POLICY "Allow public insert" ON public.brand_profiles
    FOR INSERT
    WITH CHECK (true);

-- Create policy to allow UPDATE for all users
CREATE POLICY "Allow public update" ON public.brand_profiles
    FOR UPDATE
    USING (true)
    WITH CHECK (true);

-- Create policy to allow UPSERT (insert or update) for all users
CREATE POLICY "Allow public upsert" ON public.brand_profiles
    FOR ALL
    USING (true)
    WITH CHECK (true);

-- Insert a default brand profile with the specific UUID we're using in the code
INSERT INTO public.brand_profiles (id, brand_name, voice_and_tone, color_palette)
VALUES (
    '00000000-0000-0000-0000-000000000000',
    NULL,
    NULL,
    NULL
)
ON CONFLICT (id) DO NOTHING;

