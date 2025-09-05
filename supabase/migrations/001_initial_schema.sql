
-- Initial database schema
-- This file will be run when setting up the database

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- Create custom types
-- Add your custom types here if needed

-- Create tables
-- Example table structure (uncomment and modify as needed):

-- CREATE TABLE IF NOT EXISTS public.profiles (
--     id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
--     email TEXT NOT NULL,
--     full_name TEXT,
--     avatar_url TEXT,
--     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
--     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
-- );

-- Enable Row Level Security
-- ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
-- CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
--     FOR SELECT USING (true);

-- CREATE POLICY "Users can insert their own profile" ON public.profiles
--     FOR INSERT WITH CHECK (auth.uid() = id);

-- CREATE POLICY "Users can update their own profile" ON public.profiles
--     FOR UPDATE USING (auth.uid() = id);

-- Create functions
-- Add your custom functions here

-- Create triggers
-- Add your triggers here if needed

-- Add indexes for performance
-- CREATE INDEX IF NOT EXISTS profiles_email_idx ON public.profiles(email);
