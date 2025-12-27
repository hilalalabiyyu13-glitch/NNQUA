import { AdminLayout } from "@/components/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Search, Mail, Phone, ChevronRight } from "lucide-react";

const customers = [
  { id: 1, name: "John Doe", email: "john.doe@email.com", phone: "+1 555-123-4567", orders: 12, totalSpent: 456.78, lastOrder: "Dec 27, 2024" },
  { id: 2, name: "Jane Smith", email: "jane.smith@email.com", phone: "+1 555-234-5678", orders: 8, totalSpent: 312.45, lastOrder: "Dec 26, 2024" },
  { id: 3, name: "Mike Johnson", email: "mike.j@email.com", phone: "+1 555-345-6789", orders: 24, totalSpent: 892.30, lastOrder: "Dec 27, 2024" },
  { id: 4, name: "Sarah Williams", email: "sarah.w@email.com", phone: "+1 555-456-7890", orders: 5, totalSpent: 189.55, lastOrder: "Dec 25, 2024" },
  { id: 5, name: "Alice Brown", email: "alice.b@email.com", phone: "+1 555-567-8901", orders: 15, totalSpent: 567.80, lastOrder: "Dec 27, 2024" },
];

export default function AdminCustomers() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-1">
              Customers
            </h1>
            <p className="text-muted-foreground">View and manage customer information</p>
          </div>
          <Button variant="outline" size="sm">
            <Search className="w-4 h-4 mr-2" />
            Search Customers
          </Button>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card variant="stat">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">1,247</p>
                <p className="text-sm text-muted-foreground">Total Customers</p>
              </div>
            </CardContent>
          </Card>
          <Card variant="stat">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">89</p>
                <p className="text-sm text-muted-foreground">Active This Week</p>
              </div>
            </CardContent>
          </Card>
          <Card variant="stat">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">23</p>
                <p className="text-sm text-muted-foreground">New This Month</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Customer List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">All Customers</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {customers.map((customer) => (
                <div key={customer.id} className="p-4 hover:bg-muted/20 transition-colors flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-semibold">
                    {customer.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{customer.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {customer.email}
                      </span>
                      <span className="hidden sm:flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {customer.phone}
                      </span>
                    </div>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="font-medium text-foreground">${customer.totalSpent.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">{customer.orders} orders</p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <ChevronRight className="w-5 h-5" />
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
