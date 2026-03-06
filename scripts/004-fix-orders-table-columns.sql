-- Ensure orders table has the required columns and types.
-- Safe to re-run.

ALTER TABLE IF EXISTS orders
  ADD COLUMN IF NOT EXISTS customer_name TEXT,
  ADD COLUMN IF NOT EXISTS phone_number TEXT,
  ADD COLUMN IF NOT EXISTS product_name TEXT,
  ADD COLUMN IF NOT EXISTS size TEXT,
  ADD COLUMN IF NOT EXISTS quantity INTEGER,
  ADD COLUMN IF NOT EXISTS delivery_date DATE,
  ADD COLUMN IF NOT EXISTS notes TEXT,
  ADD COLUMN IF NOT EXISTS total_price NUMERIC,
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

DO $$
BEGIN
  -- Rename legacy "phone" column to "phone_number" if needed.
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'orders'
      AND column_name = 'phone'
  ) AND NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'orders'
      AND column_name = 'phone_number'
  ) THEN
    EXECUTE 'ALTER TABLE orders RENAME COLUMN phone TO phone_number';
  END IF;
END $$;

ALTER TABLE IF EXISTS orders
  ALTER COLUMN customer_name TYPE TEXT,
  ALTER COLUMN phone_number TYPE TEXT,
  ALTER COLUMN product_name TYPE TEXT,
  ALTER COLUMN size TYPE TEXT,
  ALTER COLUMN quantity TYPE INTEGER,
  ALTER COLUMN delivery_date TYPE DATE,
  ALTER COLUMN notes TYPE TEXT,
  ALTER COLUMN total_price TYPE NUMERIC,
  ALTER COLUMN created_at TYPE TIMESTAMPTZ,
  ALTER COLUMN created_at SET DEFAULT NOW();
