import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Filter, Eye, Truck, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const orders = [
  { id: "ORD-007", customer: "Alice Brown", items: 4, total: 35.96, status: "Pending", date: "Dec 27, 2024", address: "456 Oak Ave" },
  { id: "ORD-006", customer: "Sarah Williams", items: 2, total: 17.98, status: "Delivered", date: "Dec 27, 2024", address: "789 Pine St" },
  { id: "ORD-005", customer: "Mike Johnson", items: 8, total: 71.92, status: "In Transit", date: "Dec 27, 2024", address: "321 Elm Rd" },
  { id: "ORD-004", customer: "Jane Smith", items: 3, total: 26.97, status: "Processing", date: "Dec 26, 2024", address: "654 Maple Ln" },
  { id: "ORD-003", customer: "John Doe", items: 5, total: 37.95, status: "Delivered", date: "Dec 26, 2024", address: "123 Main St" },
];

const statusColors = {
  "Pending": "bg-muted text-muted-foreground",
  "Processing": "bg-primary/10 text-primary",
  "In Transit": "bg-warning/10 text-warning",
  "Delivered": "bg-success/10 text-success",
};

export default function AdminOrders() {
  const handleViewOrder = (orderId: string) => {
    toast.info(`Viewing order details`, {
      description: `Order ${orderId} details coming soon`,
    });
  };

  const handleShipOrder = (orderId: string) => {
    toast.success(`Order shipped!`, {
      description: `${orderId} marked as shipped and in transit`,
    });
  };

  const handleCompleteOrder = (orderId: string) => {
    toast.success(`Order delivered!`, {
      description: `${orderId} marked as delivered`,
    });
  };

  const handleFilter = () => {
    toast.info("Filter feature coming soon!", {
      description: "Advanced filtering options will be available soon",
    });
  };

  const handleSearch = () => {
    toast.info("Search feature coming soon!", {
      description: "You'll be able to search orders by ID, customer, or date",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
              Orders
            </h1>
            <p className="text-muted-foreground">Manage and track all customer orders</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleFilter}>
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm" onClick={handleSearch}>
              <Search className="w-4 h-4 mr-2" />
              Search
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Order ID</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Customer</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Address</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Items</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Total</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-medium text-foreground">{order.id}</span>
                        <p className="text-xs text-muted-foreground">{order.date}</p>
                      </td>
                      <td className="py-4 px-4 text-sm text-foreground">{order.customer}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{order.address}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{order.items}</td>
                      <td className="py-4 px-4 text-sm font-medium text-foreground">${order.total.toFixed(2)}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[order.status as keyof typeof statusColors]}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => handleViewOrder(order.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {order.status === "Pending" && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-primary"
                              onClick={() => handleShipOrder(order.id)}
                            >
                              <Truck className="w-4 h-4" />
                            </Button>
                          )}
                          {order.status === "In Transit" && (
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-success"
                              onClick={() => handleCompleteOrder(order.id)}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                          )}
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
