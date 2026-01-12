# Integration Checklist - Autentikasi NNQUA

## ✅ File yang Sudah Dibuat

### Frontend Pages
- ✅ `src/pages/auth/Login.tsx` - Form login untuk Customer & Admin
- ✅ `src/pages/auth/Register.tsx` - Form register untuk Customer

### Utilities & Hooks
- ✅ `src/lib/auth.ts` - Auth functions (login, register, getCurrentUser, dll)
- ✅ `src/hooks/useAuth.ts` - React hooks untuk auth (useAuthUser, useRequireRole, dll)
- ✅ `src/components/ProtectedRoute.tsx` - Protected route wrapper

### Database
- ✅ `supabase/migrations/01_create_users_table.sql` - Database schema

### Documentation
- ✅ `AUTH_SETUP.md` - Dokumentasi lengkap setup & usage
- ✅ `src/components/AuthExample.tsx` - Contoh penggunaan hooks

### Updated
- ✅ `src/App.tsx` - Added auth routes

---

## 🚀 Quick Start (5 Menit)

### 1. Jalankan Database Migration (2 min)
```
1. Buka Supabase Dashboard
2. Settings → SQL Editor
3. Paste isi `supabase/migrations/01_create_users_table.sql`
4. Klik "RUN"
5. Selesai! Tabel users sudah dibuat
```

### 2. Setup Admin (1 min)
```
1. Supabase Dashboard → Authentication
2. Click "Add user" → Input email & password
3. Copy UUID dari user tersebut
4. Back ke SQL Editor, jalankan:
   INSERT INTO users (id, name, email, role) VALUES 
     ('PASTE-UUID-HERE', 'Admin Name', 'admin@example.com', 'admin');
5. Selesai! Admin sudah bisa login
```

### 3. Start Development
```bash
npm run dev
# Buka http://localhost:5173/login
```

### 4. Test Flow
- **Register**: http://localhost:5173/register
  - Input name, email, password
  - Klik "Daftar"
  - Auto redirect ke /login
  
- **Login Customer**: http://localhost:5173/login
  - Pilih role "Customer"
  - Masukkan email & password customer
  - Klik "Masuk"
  - Redirect ke /customer/home
  
- **Login Admin**: http://localhost:5173/login
  - Pilih role "Admin"
  - Masukkan email & password admin
  - Klik "Masuk"
  - Redirect ke /admin/dashboard

---

## 📝 Usage di Project

### A. Protect Admin Routes
Buka `src/App.tsx`, update admin routes:

```tsx
import { ProtectedRoute } from "@/components/ProtectedRoute";

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminDashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/sales"
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminSales />
    </ProtectedRoute>
  }
/>
// ... etc untuk semua admin routes
```

### B. Protect Customer Routes
```tsx
<Route
  path="/customer/home"
  element={
    <ProtectedRoute requiredRole="customer">
      <CustomerHome />
    </ProtectedRoute>
  }
/>
// ... etc untuk semua customer routes
```

### C. Add Logout Button
Di navbar atau profile page:

```tsx
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return <button onClick={handleLogout}>Logout</button>;
}
```

### D. Display User Info
```tsx
import { useAuthUser } from "@/hooks/useAuth";

function UserProfile() {
  const { user, loading } = useAuthUser();

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>Not logged in</div>;

  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
```

---

## 🎨 Design Notes

### Konsistensi Tema
- ✅ Menggunakan gradient blue-indigo sesuai NNQUA
- ✅ Menggunakan shadcn UI components yang sudah ada
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern & minimal aesthetic
- ✅ Consistent spacing & typography

### Color Palette
```
Primary Blue:     #2563eb (blue-600)
Secondary Indigo: #4f46e5 (indigo-600)
Background:       Gradient blue-50 → white → indigo-50
Text Dark:        #111827 (gray-900)
Text Gray:        #4b5563 (gray-600)
Error Red:        #dc2626 (red-600)
```

---

## 🔒 Security Checklist

- ✅ Password hashing (Supabase Auth bcrypt)
- ✅ Session management (JWT + localStorage)
- ✅ Row Level Security (RLS) policies di database
- ✅ Frontend validation
- ✅ Input sanitization
- ✅ Error messages safe (tidak reveal info sensitive)
- ✅ Protected routes dengan role check
- ⚠️ TODO: HTTPS only cookies (production)
- ⚠️ TODO: Email verification flow
- ⚠️ TODO: Password reset flow

---

## 📚 File References

| File | Purpose |
|------|---------|
| `src/pages/auth/Login.tsx` | Form login UI |
| `src/pages/auth/Register.tsx` | Form register UI |
| `src/lib/auth.ts` | Auth logic & API calls |
| `src/hooks/useAuth.ts` | React hooks untuk auth |
| `src/components/ProtectedRoute.tsx` | Route protection wrapper |
| `src/components/AuthExample.tsx` | Contoh usage |
| `src/App.tsx` | Routes configuration |
| `supabase/migrations/01_create_users_table.sql` | Database schema |
| `AUTH_SETUP.md` | Full documentation |

---

## 🐛 Troubleshooting

### Problem: "Email atau password salah" padahal benar
**Solution:**
- Pastikan user sudah created di Supabase Auth (Dashboard → Authentication)
- Email di auth.users harus match dengan yang dicoba login
- Jika baru register, mungkin perlu email verification (optional)

### Problem: Tidak bisa login admin
**Solution:**
- Pastikan admin sudah diinsert ke `users` table dengan role='admin'
- Verify UUID di INSERT statement sesuai dengan UUID di auth.users
- Run SQL migration terlebih dahulu

### Problem: Page blank setelah login
**Solution:**
- Check browser console untuk errors
- Verify routes sudah di-add di `src/App.tsx`
- Pastikan component files ada (CustomerHome.tsx, AdminDashboard.tsx, dll)

### Problem: Session hilang setelah refresh
**Solution:**
- Check VITE_SUPABASE_URL & VITE_SUPABASE_PUBLISHABLE_KEY di .env.local
- Check browser localStorage ada `supabase.auth.token`
- Verify RLS policies tidak block user access

---

## 📞 Need Help?

1. Check `AUTH_SETUP.md` untuk dokumentasi lengkap
2. Review `src/components/AuthExample.tsx` untuk contoh usage
3. Check Supabase dashboard untuk verify database state
4. Check browser console untuk error messages

---

## 🎯 Next Features (Optional)

- [ ] Email verification untuk register
- [ ] Password reset flow
- [ ] Logout button di navbar
- [ ] User profile update
- [ ] Admin user management
- [ ] Google OAuth integration
- [ ] 2FA untuk admin
- [ ] Activity logging
- [ ] Permission system (role-based)
