import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  DollarSign, 
  Package, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock
} from "lucide-react";

const stats = [
  {
    title: "Today's Revenue",
    value: "$1,284.50",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
  },
  {
    title: "Active Orders",
    value: "23",
    change: "+5",
    trend: "up",
    icon: Package,
  },
  {
    title: "Total Customers",
    value: "1,247",
    change: "+8",
    trend: "up",
    icon: Users,
  },
  {
    title: "Avg Order Value",
    value: "$34.20",
    change: "-2.3%",
    trend: "down",
    icon: TrendingUp,
  },
];

const recentOrders = [
  { id: "ORD-003", customer: "John Doe", items: 5, total: 37.95, status: "In Transit", time: "10 min ago" },
  { id: "ORD-004", customer: "Jane Smith", items: 3, total: 26.97, status: "Processing", time: "25 min ago" },
  { id: "ORD-005", customer: "Mike Johnson", items: 8, total: 71.92, status: "Pending", time: "1 hour ago" },
  { id: "ORD-006", customer: "Sarah Williams", items: 2, total: 17.98, status: "Delivered", time: "2 hours ago" },
];

const statusColors = {
  "In Transit": "bg-warning/10 text-warning",
  "Processing": "bg-primary/10 text-primary",
  "Pending": "bg-muted text-muted-foreground",
  "Delivered": "bg-success/10 text-success",
};

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening today.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} variant="stat">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div
                      className={`flex items-center gap-0.5 text-sm font-medium ${
                        stat.trend === "up" ? "text-success" : "text-destructive"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4" />
                      )}
                      {stat.change}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Order</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Items</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Total</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 text-sm font-medium text-foreground">{order.id}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{order.customer}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{order.items}</td>
                      <td className="py-3 px-4 text-sm font-medium text-foreground">${order.total.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            statusColors[order.status as keyof typeof statusColors]
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {order.time}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
