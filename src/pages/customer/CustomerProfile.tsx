import { useEffect, useState } from "react";
import { CustomerLayout } from "@/components/layouts/CustomerLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, MapPin, Bell, CreditCard, ChevronRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { toast } from "sonner";

const menuItems = [
  { icon: MapPin, label: "Manage Addresses", description: "Add or edit delivery addresses" },
  { icon: Bell, label: "Notifications", description: "Manage your notification preferences" },
  { icon: CreditCard, label: "Payment Methods", description: "Add or manage payment options" },
];

export default function CustomerProfile() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setLoading(false);
    };
    fetchUser();
  }, []);

  if (loading) {
    return (
      <CustomerLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-6 lg:py-8 max-w-2xl">
        <div className="mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
            My Profile
          </h1>
          <p className="text-muted-foreground">Manage your account settings</p>
        </div>

        {/* Profile Card */}
        <Card variant="elevated" className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {user?.name || 'User'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {user?.role === 'customer' ? 'Customer' : 'Admin'} account
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-medium text-foreground">{user?.email || 'N/A'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Phone className="w-5 h-5 text-muted-foreground" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-sm font-medium text-foreground">+1 (555) 000-0000</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Default Address</p>
                  <p className="text-sm font-medium text-foreground">123 Main St, City, State 12345</p>
                </div>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => toast.info("Edit profile feature coming soon!")}
            >
              Edit Profile
            </Button>
          </CardContent>
        </Card>

        {/* Menu Items */}
        <Card variant="default" className="mb-6">
          <CardContent className="p-2">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              const handleMenuClick = () => {
                toast.info(`${item.label} feature coming soon!`, {
                  description: item.description,
                });
              };
              return (
                <button
                  key={idx}
                  onClick={handleMenuClick}
                  className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-secondary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </CustomerLayout>
  );
}
