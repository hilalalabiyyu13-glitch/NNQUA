import { CustomerLayout } from "@/components/layouts/CustomerLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Package, Truck, CheckCircle2, ChevronRight } from "lucide-react";

const orders = [
  {
    id: "ORD-003",
    date: "Dec 27, 2024",
    status: "In Transit",
    statusColor: "warning",
    items: [
      { name: "20L Water Bottle", qty: 3 },
      { name: "10L Water Bottle", qty: 2 },
    ],
    total: 37.95,
    estimatedDelivery: "Today, 4-6 PM",
  },
  {
    id: "ORD-002",
    date: "Dec 25, 2024",
    status: "Delivered",
    statusColor: "success",
    items: [{ name: "20L Water Bottle", qty: 5 }],
    total: 44.95,
    deliveredAt: "Dec 25, 3:45 PM",
  },
  {
    id: "ORD-001",
    date: "Dec 20, 2024",
    status: "Delivered",
    statusColor: "success",
    items: [
      { name: "20L Water Bottle", qty: 2 },
      { name: "5L Water Pack (x4)", qty: 1 },
    ],
    total: 30.97,
    deliveredAt: "Dec 20, 2:30 PM",
  },
];

const statusIcons = {
  "In Transit": Truck,
  "Delivered": CheckCircle2,
  "Processing": Package,
};

export default function CustomerOrders() {
  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
            My Orders
          </h1>
          <p className="text-muted-foreground">Track and view your order history</p>
        </div>

        <div className="space-y-4">
          {orders.map((order) => {
            const StatusIcon = statusIcons[order.status as keyof typeof statusIcons] || Package;
            return (
              <Card key={order.id} variant="default">
                <CardContent className="p-4 sm:p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{order.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            order.statusColor === "success"
                              ? "bg-success/10 text-success"
                              : order.statusColor === "warning"
                              ? "bg-warning/10 text-warning"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {order.date}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-primary">${order.total.toFixed(2)}</p>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-4 p-3 rounded-lg bg-muted/50">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between text-sm py-1"
                      >
                        <span className="text-foreground">{item.name}</span>
                        <span className="text-muted-foreground">× {item.qty}</span>
                      </div>
                    ))}
                  </div>

                  {/* Status Info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <StatusIcon
                        className={`w-5 h-5 ${
                          order.statusColor === "success"
                            ? "text-success"
                            : order.statusColor === "warning"
                            ? "text-warning"
                            : "text-muted-foreground"
                        }`}
                      />
                      <span className="text-sm text-muted-foreground">
                        {order.estimatedDelivery
                          ? `Est. delivery: ${order.estimatedDelivery}`
                          : `Delivered: ${order.deliveredAt}`}
                      </span>
                    </div>
                    <Button variant="ghost" size="sm">
                      Details
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </CustomerLayout>
  );
}
