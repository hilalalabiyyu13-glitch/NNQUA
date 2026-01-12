import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CustomerLayout } from "@/components/layouts/CustomerLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Droplets, Plus, Minus, ShoppingCart, Truck, MapPin } from "lucide-react";
import { toast } from "sonner";
import { getCurrentUser } from "@/lib/auth";

const products = [
  { id: 1, name: "20L Water Bottle", price: 8.99, description: "Premium purified water" },
  { id: 2, name: "10L Water Bottle", price: 5.49, description: "Convenient size" },
  { id: 3, name: "5L Water Pack (x4)", price: 12.99, description: "Perfect for home" },
];

export default function CustomerOrder() {
  const navigate = useNavigate();
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [address, setAddress] = useState("123 Main Street, Apt 4B");

  const updateQuantity = (id: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  const total = products.reduce(
    (sum, product) => sum + (quantities[product.id] || 0) * product.price,
    0
  );

  const itemCount = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleOrder = async () => {
    // Check if user is logged in
    const user = await getCurrentUser();
    if (!user) {
      toast.error("Please login first", {
        description: "You need to be logged in to place an order.",
      });
      navigate("/login");
      return;
    }

    if (itemCount === 0) {
      toast.error("Please add items to your order");
      return;
    }
    toast.success("Order placed successfully!", {
      description: "Your water will be delivered soon.",
    });
    setQuantities({});
  };

  return (
    <CustomerLayout>
      <div className="container mx-auto px-4 py-6 lg:py-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Order Water
          </h1>
          <p className="text-muted-foreground">Select products and place your order</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Products */}
          <div className="lg:col-span-2 space-y-4">
            {products.map((product) => (
              <Card key={product.id} variant="default">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl gradient-water flex items-center justify-center shrink-0">
                      <Droplets className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-1">{product.description}</p>
                      <p className="text-lg font-bold text-primary">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(product.id, -1)}
                        disabled={!quantities[product.id]}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-medium">
                        {quantities[product.id] || 0}
                      </span>
                      <Button
                        variant="default"
                        size="icon"
                        onClick={() => updateQuantity(product.id, 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card variant="elevated" className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Delivery Address */}
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-1">Deliver to</p>
                      <p className="text-sm font-medium text-foreground">{address}</p>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">
                      Change
                    </Button>
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-success/10 text-success">
                  <Truck className="w-4 h-4" />
                  <span className="text-sm font-medium">Same-day delivery available</span>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  {products.map((product) => {
                    const qty = quantities[product.id] || 0;
                    if (qty === 0) return null;
                    return (
                      <div key={product.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {product.name} × {qty}
                        </span>
                        <span className="font-medium text-foreground">
                          ${(qty * product.price).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-border">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                  </div>
                  <Button
                    variant="hero"
                    size="lg"
                    className="w-full"
                    onClick={handleOrder}
                    disabled={itemCount === 0}
                  >
                    Place Order ({itemCount} items)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </CustomerLayout>
  );
}
