-- SQL script to create sample admin user
-- Run this manually in Supabase SQL Editor after setting up auth

-- Step 1: Create admin user in auth.users
-- You need to do this via Supabase dashboard or invite system
-- Email: admin@nnqua.com
-- Password: admin123

-- Step 2: After creating auth user, get the UUID and run:
INSERT INTO users (id, name, email, role) VALUES 
('YOUR_ADMIN_UUID_HERE', 'Admin NNQUA', 'admin@nnqua.com', 'admin');

-- Step 3: Create sample customer user (optional)
-- Email: customer@nnqua.com
-- Password: customer123

-- After creating auth user, run:
INSERT INTO users (id, name, email, role) VALUES 
('YOUR_CUSTOMER_UUID_HERE', 'Customer Test', 'customer@nnqua.com', 'customer');

-- Verify users
SELECT * FROM users;