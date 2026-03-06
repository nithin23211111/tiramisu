-- =============================================================================
-- Supabase: Allow anonymous order submissions (no auth)
-- Run this in Supabase Dashboard → SQL Editor if "Order via WhatsApp" fails
-- with "Failed to save order" (often due to RLS blocking the anon role).
-- =============================================================================

-- 1. Enable Row Level Security on orders (if not already)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- 2. Drop existing policies so this script is idempotent (re-run safe)
DROP POLICY IF EXISTS "Allow anon to insert orders" ON orders;
DROP POLICY IF EXISTS "Anyone can insert orders" ON orders;
DROP POLICY IF EXISTS "Allow anon to select orders" ON orders;
DROP POLICY IF EXISTS "Anyone can view orders" ON orders;

-- 3. Allow anonymous (unauthenticated) users to INSERT into orders
CREATE POLICY "Allow anon to insert orders"
  ON orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- 4. Allow anon to SELECT so that INSERT ... RETURNING id works from the client
CREATE POLICY "Allow anon to select orders"
  ON orders
  FOR SELECT
  TO anon
  USING (true);

-- 5. Do NOT create UPDATE or DELETE policies for anon (public cannot modify/delete orders)
