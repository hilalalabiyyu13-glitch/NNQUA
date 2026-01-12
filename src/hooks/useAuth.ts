import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, type UserRole } from "@/lib/auth";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

/**
 * Hook untuk mendapatkan user saat ini dan status loading
 */
export function useAuthUser() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function fetchUser() {
      const currentUser = await getCurrentUser();
      if (mounted) {
        setUser(currentUser);
        setLoading(false);
      }
    }

    fetchUser();

    return () => {
      mounted = false;
    };
  }, []);

  return { user, loading };
}

/**
 * Hook untuk redirect jika tidak authenticated
 */
export function useRequireAuth() {
  const navigate = useNavigate();
  const { user, loading } = useAuthUser();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/login");
    }
  }, [user, loading, navigate]);

  return { user, loading };
}

/**
 * Hook untuk redirect jika tidak memiliki role tertentu
 */
export function useRequireRole(requiredRole: UserRole) {
  const navigate = useNavigate();
  const { user, loading } = useAuthUser();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login");
      } else if (user.role !== requiredRole) {
        navigate("/");
      }
    }
  }, [user, loading, navigate, requiredRole]);

  return { user, loading };
}
