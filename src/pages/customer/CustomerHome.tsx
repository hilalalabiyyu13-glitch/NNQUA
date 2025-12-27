import { CustomerLayout } from "@/components/layouts/CustomerLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Droplets, Truck, Clock, ChevronRight, Package } from "lucide-react";

const quickActions = [
  {
    icon: Droplets,
    title: "Order Water",
    description: "Get fresh water delivered",
    path: "/customer/order",
    color: "primary",
  },
  {
    icon: Package,
    title: "My Orders",
    description: "Track your deliveries",
    path: "/customer/orders",
    color: "accent",
  },
];

const recentOrders = [
  { id: "ORD-001", date: "Dec 25, 2024", status: "Delivered", items: "5 × 20L Bottles" },
  { id: "ORD-002", date: "Dec 20, 2024", status: "Delivered", items: "3 × 20L Bottles" },
];

export default function CustomerHome() {
  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-6 lg:py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Welcome back! 👋
          </h1>
          <p className="text-muted-foreground">
            Ready to order fresh water? We're here to help.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.path} to={action.path}>
                <Card variant="interactive" className="h-full">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Status Banner */}
        <Card className="mb-8 gradient-hero border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary-foreground mb-1">Delivery Available</h3>
                <p className="text-sm text-primary-foreground/80">
                  Order now for same-day delivery before 6 PM
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-semibold text-foreground">Recent Orders</h2>
            <Link to="/customer/orders">
              <Button variant="ghost" size="sm">
                View All
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Card key={order.id} variant="default">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-foreground">{order.id}</span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{order.items}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {order.date}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
