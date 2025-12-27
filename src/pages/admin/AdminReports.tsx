import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, Download, Calendar, TrendingUp, TrendingDown } from "lucide-react";

const reportTypes = [
  { name: "Sales Report", description: "Revenue, orders, and product performance", icon: TrendingUp },
  { name: "Customer Report", description: "Customer acquisition and retention metrics", icon: BarChart3 },
  { name: "Inventory Report", description: "Stock levels and movement history", icon: Calendar },
  { name: "Delivery Report", description: "Delivery times and success rates", icon: TrendingDown },
];

const recentReports = [
  { name: "December 2024 Sales", type: "Sales", date: "Dec 27, 2024", size: "2.4 MB" },
  { name: "Q4 Customer Analysis", type: "Customer", date: "Dec 20, 2024", size: "1.8 MB" },
  { name: "Weekly Inventory", type: "Inventory", date: "Dec 22, 2024", size: "892 KB" },
];

export default function AdminReports() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
            Reports
          </h1>
          <p className="text-muted-foreground">Generate and download business reports</p>
        </div>

        {/* Report Types */}
        <div className="grid sm:grid-cols-2 gap-4">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <Card key={report.name} variant="interactive" className="cursor-pointer">
                <CardContent className="p-5 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{report.name}</h3>
                    <p className="text-sm text-muted-foreground">{report.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Reports */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Reports</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {recentReports.map((report) => (
                <div key={report.name} className="p-4 flex items-center justify-between hover:bg-muted/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{report.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {report.type} · {report.date} · {report.size}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
