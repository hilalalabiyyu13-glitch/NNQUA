import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, User, Bell, Shield, Truck, CreditCard, ChevronRight } from "lucide-react";
import { toast } from "sonner";

const settingsGroups = [
  {
    title: "Business",
    items: [
      { icon: User, label: "Profile Settings", description: "Update business name, logo, and contact info" },
      { icon: Truck, label: "Delivery Settings", description: "Configure delivery zones and schedules" },
      { icon: CreditCard, label: "Payment Settings", description: "Manage payment methods and pricing" },
    ],
  },
  {
    title: "System",
    items: [
      { icon: Bell, label: "Notifications", description: "Configure alerts and email notifications" },
      { icon: Shield, label: "Security", description: "Password, two-factor authentication, and access" },
      { icon: Settings, label: "General", description: "App preferences and regional settings" },
    ],
  },
];

export default function AdminSettings() {
  const handleSettingClick = (label: string, description: string) => {
    toast.info(`${label}`, {
      description: `${description.charAt(0).toLowerCase() + description.slice(1)} feature coming soon`,
    });
  };

  const handleDeleteData = () => {
    toast.error("Delete action not implemented", {
      description: "This is a destructive action that requires confirmation",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
            Settings
          </h1>
          <p className="text-muted-foreground">Configure your business and system preferences</p>
        </div>

        {settingsGroups.map((group) => (
          <Card key={group.title}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">{group.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => handleSettingClick(item.label, item.description)}
                    className="w-full flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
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
        ))}

        {/* Danger Zone */}
        <Card className="border-destructive/30">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/5">
              <div>
                <p className="font-medium text-foreground">Delete All Data</p>
                <p className="text-sm text-muted-foreground">Permanently delete all business data</p>
              </div> onClick={handleDeleteData}
              <Button variant="destructive" size="sm">Delete</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
