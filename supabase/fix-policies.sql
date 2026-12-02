-- Fix RLS Policies - Allow anon key to do CRUD operations
-- Run this in Supabase SQL Editor

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Public can view available sheep" ON sheep;
DROP POLICY IF EXISTS "Authenticated users can do everything on sheep" ON sheep;
DROP POLICY IF EXISTS "Authenticated users can do everything on customers" ON customers;
DROP POLICY IF EXISTS "Authenticated users can do everything on transactions" ON transactions;
DROP POLICY IF EXISTS "Authenticated users can do everything on payments" ON payments;
DROP POLICY IF EXISTS "Authenticated users can update site settings" ON site_settings;
DROP POLICY IF EXISTS "Authenticated users can manage testimonials" ON testimonials;
DROP POLICY IF EXISTS "Public can view testimonials" ON testimonials;
DROP POLICY IF EXISTS "Public can view site settings" ON site_settings;

-- Create new permissive policies for anon key
-- (In production, you should implement proper auth)

-- Sheep: Allow all operations
CREATE POLICY "Allow all operations on sheep" ON sheep
    FOR ALL USING (true) WITH CHECK (true);

-- Customers: Allow all operations
CREATE POLICY "Allow all operations on customers" ON customers
    FOR ALL USING (true) WITH CHECK (true);

-- Transactions: Allow all operations
CREATE POLICY "Allow all operations on transactions" ON transactions
    FOR ALL USING (true) WITH CHECK (true);

-- Payments: Allow all operations
CREATE POLICY "Allow all operations on payments" ON payments
    FOR ALL USING (true) WITH CHECK (true);

-- Site Settings: Allow all operations
CREATE POLICY "Allow all operations on site_settings" ON site_settings
    FOR ALL USING (true) WITH CHECK (true);

-- Testimonials: Allow all operations
CREATE POLICY "Allow all operations on testimonials" ON testimonials
    FOR ALL USING (true) WITH CHECK (true);
