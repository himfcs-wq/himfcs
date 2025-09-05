
-- This file contains sample data for development and testing
-- It's run when you start the local Supabase instance

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- Create custom types if needed
-- Example: CREATE TYPE user_role AS ENUM ('admin', 'user', 'moderator');

-- Create sample data here
-- Example tables and data can be added based on your project needs

-- Insert any initial configuration or seed data
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at) VALUES 
('00000000-0000-0000-0000-000000000000', 'admin@himfcs.com', crypt('password123', gen_salt('bf')), now(), now(), now())
ON CONFLICT (id) DO NOTHING;

-- Add any other seed data your application needs
