import { useAuthUser } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

/**
 * Contoh component yang menggunakan auth hooks
 * Ini adalah template untuk update customer pages
 */
export function AuthExample() {
  const navigate = useNavigate();
  const { user, loading } = useAuthUser();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (!user) {
    return <div className="text-center py-8">Not authenticated</div>;
  }

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600">Logged in as:</p>
        <p className="text-lg font-semibold">{user.name}</p>
        <p className="text-sm text-gray-500">{user.email}</p>
        <p className="text-xs text-blue-600 uppercase font-semibold mt-2">Role: {user.role}</p>
      </div>

      <Button onClick={handleLogout} variant="outline" className="w-full">
        Logout
      </Button>
    </div>
  );
}

export default AuthExample;
