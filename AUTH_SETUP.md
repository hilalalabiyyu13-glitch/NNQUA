# Sistem Autentikasi NNQUA

## Struktur File yang Ditambahkan

```
src/
├── pages/
│   └── auth/
│       ├── Login.tsx          # Form login (Customer & Admin)
│       └── Register.tsx       # Form register (Customer only)
├── lib/
│   └── auth.ts                # Auth utilities & functions
├── hooks/
│   └── useAuth.ts             # React hooks untuk auth
├── components/
│   └── ProtectedRoute.tsx      # Protected route wrapper
└── App.tsx                     # Updated dengan auth routes

supabase/
└── migrations/
    └── 01_create_users_table.sql  # Database schema
```

## Fitur Utama

### 1. Login
- **Form login** untuk dua role: Customer dan Admin
- **Validasi** email & password
- **Error handling** yang jelas
- **Role-based redirect**:
  - Admin → `/admin/dashboard`
  - Customer → `/customer/home`

### 2. Register
- **Register hanya untuk Customer**
- **Validasi form** lengkap (name, email, password)
- **Password confirmation**
- **Auto-redirect ke login** setelah berhasil

### 3. Keamanan
- **Password hashing** menggunakan Supabase Auth (bcrypt)
- **Session management** dengan Supabase
- **Row Level Security (RLS)** di database
- **Token-based auth** (Supabase JWT)

## Database Schema

### Tabel `users`
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Field:**
- `id` - UUID dari auth.users (auto-linked)
- `name` - Nama user
- `email` - Email unique
- `role` - 'admin' atau 'customer'
- `created_at` - Timestamp otomatis

## Setup & Konfigurasi

### 1. Jalankan Migration di Supabase

1. Buka Supabase Dashboard → SQL Editor
2. Copy isi file `supabase/migrations/01_create_users_table.sql`
3. Jalankan SQL
4. Verify tabel `users` sudah dibuat

### 2. Environment Variables

Pastikan `.env.local` atau `.env` sudah punya:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-public-key
```

Dapatkan dari Supabase Dashboard → Settings → API.

### 3. Tambahkan Admin Manualmente

Di Supabase Dashboard, jalankan SQL:

```sql
-- 1. Buat user di Auth (Supabase Dashboard → Authentication)
-- Copy UUID dari user yang dibuat

-- 2. Insert ke tabel users dengan role = admin
INSERT INTO users (id, name, email, role) VALUES 
  ('uuid-dari-auth-user', 'Admin Name', 'admin@example.com', 'admin');
```

## Penggunaan

### Login Page

```typescript
// User masuk ke /login
// Pilih role (Customer atau Admin)
// Input email & password
// Sistem cek di database dan redirect sesuai role
```

### Register Page

```typescript
// User baru ke /register
// Input name, email, password
// Otomatis jadi customer
// Redirect ke /login setelah berhasil
```

### Menggunakan Auth Utilities

```typescript
import { loginUser, registerCustomer, getCurrentUser, logoutUser } from "@/lib/auth";

// Login
const { user, profile } = await loginUser("user@email.com", "password");

// Register customer
const { user, profile } = await registerCustomer("Name", "email@example.com", "password");

// Get current user
const currentUser = await getCurrentUser();

// Logout
await logoutUser();

// Check authenticated
const isAuth = await isAuthenticated();

// Check role
const isAdmin = await hasRole("admin");
```

### Menggunakan Auth Hooks

```typescript
import { useAuthUser, useRequireAuth, useRequireRole } from "@/hooks/useAuth";

// Get current user
const { user, loading } = useAuthUser();

// Require authentication (redirect if not logged in)
const { user, loading } = useRequireAuth();

// Require specific role
const { user, loading } = useRequireRole("admin");
if (loading) return <div>Loading...</div>;
if (!user) return <div>Unauthorized</div>;
```

### Protected Routes

```typescript
import { ProtectedRoute } from "@/components/ProtectedRoute";

<Routes>
  {/* Admin only */}
  <Route
    path="/admin/dashboard"
    element={
      <ProtectedRoute requiredRole="admin">
        <AdminDashboard />
      </ProtectedRoute>
    }
  />

  {/* Customer only */}
  <Route
    path="/customer/home"
    element={
      <ProtectedRoute requiredRole="customer">
        <CustomerHome />
      </ProtectedRoute>
    }
  />
</Routes>
```

## Alur Autentikasi

### Register Flow
```
User Input → Validasi Frontend → POST /register
→ Supabase Auth.signUp() → Create user di auth.users
→ Insert ke users table (role='customer')
→ Success Response → Redirect /login
```

### Login Flow
```
User Input → Validasi Frontend → POST /login
→ Supabase Auth.signInWithPassword()
→ Check role di users table
→ Validate role matches input
→ JWT Token returned → Store in session
→ Redirect sesuai role
```

### Protected Route Flow
```
User akses /admin/dashboard
→ ProtectedRoute check session
→ Get user dari useRequireRole()
→ Validasi role = 'admin'
→ Jika OK: render component
→ Jika tidak: redirect ke home atau login
```

## Validasi & Error Handling

### Frontend Validation
- **Required fields** - semua field wajib
- **Email format** - regex validation
- **Password length** - minimal 8 karakter
- **Password match** - confirm password harus sama
- **Real-time error** - error message muncul saat user type

### Backend Validation (Supabase)
- **Unique email** - constraint di database
- **Role check** - hanya admin atau customer
- **RLS policies** - cegah unauthorized access

### Error Messages (UX)
```
- "Email atau password salah." → Wrong credentials
- "Password minimal 8 karakter" → Validation error
- "Email sudah terdaftar" → Duplicate email
- "Akun ini adalah admin. Gunakan role yang tepat." → Role mismatch
```

## Style & Tema

### Warna & Gradient
- Primary: `blue-600` (#2563eb)
- Secondary: `indigo-600` (#4f46e5)
- Gradient: `from-blue-600 to-indigo-600`
- Background: `from-blue-50 via-white to-indigo-50`

### Komponen yang Dipakai
- `Button` - dari `@/components/ui/button`
- `Input` - dari `@/components/ui/input`
- `Label` - dari `@/components/ui/label`
- `Card` - dari `@/components/ui/card`
- `Alert` - dari `@/components/ui/alert`
- Icons dari `lucide-react`

### Responsive
- Mobile-first design
- Max-width 428px untuk card di mobile
- Padding & spacing konsisten
- Touch-friendly buttons (h-10 = 40px)

## Testing

### Test Login Customer
1. Buka http://localhost:5173/login
2. Pilih role "Customer"
3. Input customer email & password
4. Klik "Masuk"
5. Harus redirect ke `/customer/home`

### Test Login Admin
1. Buka http://localhost:5173/login
2. Pilih role "Admin"
3. Input admin email & password (sesuai yang ditambah manual)
4. Klik "Masuk"
5. Harus redirect ke `/admin/dashboard`

### Test Register
1. Buka http://localhost:5173/register
2. Input name, email (baru), password
3. Klik "Daftar"
4. Harus success dan redirect ke `/login`
5. Login dengan email & password yang baru

## Troubleshooting

### "Email atau password salah"
- Periksa email sudah benar
- Password harus match dengan yang di database
- Jika baru register, pastikan sudah verify email (jika enabled)

### "Role mismatch"
- Pastikan role di database sesuai dengan yang dipilih
- Admin hanya bisa login dengan role "Admin"
- Customer hanya bisa login dengan role "Customer"

### Session tidak persist
- Check browser localStorage
- Verify VITE_SUPABASE_URL & VITE_SUPABASE_PUBLISHABLE_KEY benar
- Clear browser cache dan coba lagi

### RLS Error
- Pastikan policies sudah di-create (run migration)
- Check user role di users table
- Verify Supabase auth session aktif

## Next Steps (Optional)

1. **Add logout button** di navbar/profile
2. **Add password reset** flow
3. **Add email verification** untuk customer baru
4. **Add user profile update** page
5. **Add admin user management** page
6. **Add activity logging** untuk audit trail
7. **Add 2FA** untuk admin
8. **Add role-based permissions** system
