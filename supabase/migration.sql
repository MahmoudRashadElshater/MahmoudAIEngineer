-- =============================================
-- AI Engineer Portfolio — Database Migration
-- Run this in your Supabase SQL Editor
-- =============================================

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  short_description TEXT,
  problem TEXT,
  solution TEXT,
  tools TEXT,
  result TEXT,
  github_url TEXT,
  video_url TEXT,
  cover_image_url TEXT,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed default categories
INSERT INTO categories (name, slug) VALUES
  ('AI Agents', 'ai-agents'),
  ('Automation Systems', 'automation-systems'),
  ('Self-hosted AI', 'self-hosted-ai')
ON CONFLICT (slug) DO NOTHING;

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Public read categories" ON categories
  FOR SELECT USING (true);

CREATE POLICY "Public read projects" ON projects
  FOR SELECT USING (true);

-- Authenticated write access policies
CREATE POLICY "Auth insert projects" ON projects
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Auth update projects" ON projects
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Auth delete projects" ON projects
  FOR DELETE USING (auth.role() = 'authenticated');

-- Authenticated write access for categories (admin)
CREATE POLICY "Auth insert categories" ON categories
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Auth update categories" ON categories
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Auth delete categories" ON categories
  FOR DELETE USING (auth.role() = 'authenticated');
