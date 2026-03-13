-- =============================================================
-- Qutfa RLS Policies — Execute in Supabase SQL Editor
-- =============================================================

-- 1. Enable Row Level Security on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE snippets ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;

-- 2. Profiles: Everyone can read, only owner can update
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- 3. Snippets: Full CRUD for owner, public READ for shared
CREATE POLICY "Users can manage their own snippets"
  ON snippets FOR ALL
  USING (auth.uid() = user_id);

CREATE POLICY "Public snippets are viewable by everyone"
  ON snippets FOR SELECT
  USING (is_public = true);

-- 4. Collections: Strictly private to owner
CREATE POLICY "Users can manage their own collections"
  ON collections FOR ALL
  USING (auth.uid() = user_id);

-- 5. Refresh PostgREST cache
NOTIFY pgrst, 'reload schema';
