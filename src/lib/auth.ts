import { supabase } from "@/integrations/supabase/client";

export type UserRole = "admin" | "customer";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

/**
 * Login dengan email dan password
 */
export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error("Login gagal");
  }

  // Get user role from users table
  const { data: userData, error: userError } = await supabase
    .from("users")
    .select("*")
    .eq("id", data.user.id)
    .single();

  if (userError || !userData) {
    throw new Error("Data pengguna tidak ditemukan");
  }

  return {
    user: data.user,
    profile: userData as AuthUser,
  };
}

/**
 * Register customer baru
 */
export async function registerCustomer(name: string, email: string, password: string) {
  // Create auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    throw new Error(authError.message);
  }

  if (!authData.user) {
    throw new Error("Pendaftaran gagal");
  }

  // Create user profile with role = customer
  const { data: userData, error: insertError } = await supabase
    .from("users")
    .insert([
      {
        id: authData.user.id,
        name,
        email,
        role: "customer",
      },
    ])
    .select()
    .single();

  if (insertError) {
    // Clean up auth user if profile creation failed
    await supabase.auth.admin.deleteUser(authData.user.id);
    throw new Error(insertError.message);
  }

  return {
    user: authData.user,
    profile: userData as AuthUser,
  };
}

/**
 * Logout user
 */
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Get current session
 */
export async function getCurrentSession() {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();

  if (error || !session) {
    return null;
  }

  return session;
}

/**
 * Get current user with role
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const session = await getCurrentSession();

  if (!session?.user) {
    return null;
  }

  const { data: userData, error } = await supabase
    .from("users")
    .select("*")
    .eq("id", session.user.id)
    .single();

  if (error || !userData) {
    return null;
  }

  return userData as AuthUser;
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(): Promise<boolean> {
  const session = await getCurrentSession();
  return !!session;
}

/**
 * Check if user has specific role
 */
export async function hasRole(requiredRole: UserRole): Promise<boolean> {
  const user = await getCurrentUser();
  return user?.role === requiredRole;
}
