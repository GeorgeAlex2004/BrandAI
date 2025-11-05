-- ============================================
-- CHAT HISTORY TABLE SETUP
-- Run this in Supabase SQL Editor to add chat history functionality
-- ============================================

-- Create the chat_history table
CREATE TABLE IF NOT EXISTS public.chat_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    brand_name TEXT,
    query TEXT NOT NULL,
    response TEXT NOT NULL,
    brand_profile_id UUID REFERENCES public.brand_profiles(id) ON DELETE CASCADE
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_chat_history_created_at ON public.chat_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_history_brand_profile_id ON public.chat_history(brand_profile_id);

-- Enable Row Level Security
ALTER TABLE public.chat_history ENABLE ROW LEVEL SECURITY;

-- Create policy to allow SELECT (read) for all users
CREATE POLICY "Allow public read access on chat_history" ON public.chat_history
    FOR SELECT
    USING (true);

-- Create policy to allow INSERT for all users
CREATE POLICY "Allow public insert on chat_history" ON public.chat_history
    FOR INSERT
    WITH CHECK (true);

-- Create policy to allow DELETE for all users
CREATE POLICY "Allow public delete on chat_history" ON public.chat_history
    FOR DELETE
    USING (true);

