# Database Setup Guide for NN QUA

## Step 1: Run Migration in Supabase Dashboard

Go to your Supabase project → SQL Editor and run this migration:

```sql
-- Create users table with proper structure
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')) DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, name, email, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'User'),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'role', 'customer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user profile after signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Policies for users table
-- Allow users to read their own profile
CREATE POLICY "Users can read own profile" ON users
  FOR SELECT USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- Allow admins to read all users
CREATE POLICY "Admins can read all users" ON users
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM users admin_check
      WHERE admin_check.id = auth.uid()
      AND admin_check.role = 'admin'
    )
  );

-- Allow admins to update all users
CREATE POLICY "Admins can update all users" ON users
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users admin_check
      WHERE admin_check.id = auth.uid()
      AND admin_check.role = 'admin'
    )
  );

-- Allow authenticated users to insert (for registration)
CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);
```

## Step 2: Create Test Users

### Option A: Via Supabase Dashboard (Recommended)
1. Go to Authentication → Users
2. Click "Add user"
3. Create admin user:
   - Email: `admin@nnqua.com`
   - Password: `admin123`
4. Create customer user:
   - Email: `customer@nnqua.com` 
   - Password: `customer123`

### Option B: Via SQL (After creating auth users)
```sql
-- Get the UUIDs from auth.users table first
SELECT id, email FROM auth.users;

-- Then insert into users table (replace with actual UUIDs)
INSERT INTO users (id, name, email, role) VALUES 
('931487de-4fd2-4ea3-985b-83db406366d3', 'Admin NNQUA', 'admin@nnqua.com', 'admin'),
('3d64ef61-e247-4f21-9213-cbe710561f4b', 'cust NNQUA','customer@nnqua.com', 'customer');


## Step 3: Test Login

1. Open http://localhost:8081
2. Try login with:
   - Admin: `admin@nnqua.com` / `admin123`
   - Customer: `customer@nnqua.com` / `customer123`

## Troubleshooting

If login still fails:
1. Check browser console for errors
2. Verify Supabase URL and keys in .env file
3. Ensure migration ran successfully
4. Check that users were created in both auth.users and users tables