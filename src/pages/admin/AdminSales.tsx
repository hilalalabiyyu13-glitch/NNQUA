import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp, Calendar, Download } from "lucide-react";

const salesData = [
  { period: "Today", revenue: 1284.50, orders: 23, avgOrder: 55.85 },
  { period: "This Week", revenue: 8456.30, orders: 156, avgOrder: 54.21 },
  { period: "This Month", revenue: 34892.75, orders: 642, avgOrder: 54.35 },
  { period: "Last Month", revenue: 31245.00, orders: 598, avgOrder: 52.25 },
];

const topProducts = [
  { name: "20L Water Bottle", sold: 342, revenue: 3074.58 },
  { name: "10L Water Bottle", sold: 256, revenue: 1405.44 },
  { name: "5L Water Pack (x4)", sold: 128, revenue: 1662.72 },
];

export default function AdminSales() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
              Sales
            </h1>
            <p className="text-muted-foreground">Track revenue and sales performance</p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>

        {/* Sales Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {salesData.map((data) => (
            <Card key={data.period} variant="stat">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{data.period}</span>
                </div>
                <p className="text-2xl font-bold text-foreground mb-1">
                  ${data.revenue.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  {data.orders} orders · ${data.avgOrder.toFixed(2)} avg
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Top Selling Products
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, idx) => (
                <div key={product.name} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{product.name}</p>
                    <p className="text-sm text-muted-foreground">{product.sold} units sold</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">${product.revenue.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
