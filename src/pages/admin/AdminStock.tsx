import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, AlertTriangle, Plus, Edit } from "lucide-react";

const inventory = [
  { id: 1, name: "20L Water Bottle", sku: "WB-20L", stock: 245, minStock: 50, price: 8.99, status: "In Stock" },
  { id: 2, name: "10L Water Bottle", sku: "WB-10L", stock: 180, minStock: 40, price: 5.49, status: "In Stock" },
  { id: 3, name: "5L Water Pack (x4)", sku: "WP-5L-4", stock: 12, minStock: 30, price: 12.99, status: "Low Stock" },
  { id: 4, name: "Empty 20L Bottle", sku: "EB-20L", stock: 89, minStock: 20, price: 3.99, status: "In Stock" },
];

const statusColors = {
  "In Stock": "bg-success/10 text-success",
  "Low Stock": "bg-warning/10 text-warning",
  "Out of Stock": "bg-destructive/10 text-destructive",
};

export default function AdminStock() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
              Stock Management
            </h1>
            <p className="text-muted-foreground">Monitor and manage your inventory</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Low Stock Alert */}
        <Card className="border-warning/50 bg-warning/5">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <div className="flex-1">
              <p className="font-medium text-foreground">Low Stock Alert</p>
              <p className="text-sm text-muted-foreground">1 product is running low on stock</p>
            </div>
            <Button variant="outline" size="sm">View</Button>
          </CardContent>
        </Card>

        {/* Inventory Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              Current Inventory
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Product</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">SKU</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Stock</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Min Stock</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Price</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inventory.map((item) => (
                    <tr key={item.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="py-4 px-4 font-medium text-foreground">{item.name}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{item.sku}</td>
                      <td className="py-4 px-4 text-sm font-medium text-foreground">{item.stock}</td>
                      <td className="py-4 px-4 text-sm text-muted-foreground">{item.minStock}</td>
                      <td className="py-4 px-4 text-sm font-medium text-foreground">${item.price.toFixed(2)}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[item.status as keyof typeof statusColors]}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="w-4 h-4" />
                        </Button>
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
