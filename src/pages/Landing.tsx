import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Truck, Clock, Shield, ChevronRight, Phone, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-water.jpg";

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Same-day delivery to your doorstep. Order before noon for delivery by evening.",
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Set up recurring deliveries or order on-demand. You're in control.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    description: "Premium purified water tested daily. 100% satisfaction guaranteed.",
  },
];

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "50K+", label: "Deliveries Made" },
  { value: "99.9%", label: "On-time Rate" },
  { value: "24/7", label: "Support" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
              <Droplets className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">NN QUA</span>
          </Link>
          
          <div className="flex items-center gap-3">
            <Link to="/admin/dashboard">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                Management
              </Button>
            </Link>
            <Link to="/customer/home">
              <Button variant="default" size="sm">
                Order Water
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Crystal clear water" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary-foreground mb-6 animate-fadeIn">
              <Droplets className="w-4 h-4" />
              <span className="text-sm font-medium">Premium Water Delivery</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fadeIn" style={{ animationDelay: "0.1s" }}>
              Pure Water,
              <br />
              <span className="text-primary">Delivered Fresh</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-lg animate-fadeIn" style={{ animationDelay: "0.2s" }}>
              Experience the convenience of premium water delivery. Fresh, pure, and delivered right to your door.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fadeIn" style={{ animationDelay: "0.3s" }}>
              <Link to="/customer/order">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  Order Water Now
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/admin/dashboard">
                <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                  Management Login
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="text-center animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl sm:text-4xl font-display font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Why Choose NN QUA?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're committed to delivering the purest water with the best service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={feature.title} 
                  variant="interactive"
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 lg:p-8">
                    <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center mb-5">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Join thousands of satisfied customers enjoying fresh water delivery.
          </p>
          <Link to="/customer/order">
            <Button variant="heroOutline" size="xl">
              Start Your First Order
              <ChevronRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-sidebar-primary-foreground" />
                </div>
                <span className="font-display font-bold text-lg">NN QUA</span>
              </div>
              <p className="text-sidebar-foreground/70 text-sm">
                Premium water delivery service. Fresh, pure, and always on time.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li><Link to="/customer/home" className="hover:text-sidebar-foreground transition-colors">Home</Link></li>
                <li><Link to="/customer/order" className="hover:text-sidebar-foreground transition-colors">Order Water</Link></li>
                <li><Link to="/customer/orders" className="hover:text-sidebar-foreground transition-colors">My Orders</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Business</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li><Link to="/admin/dashboard" className="hover:text-sidebar-foreground transition-colors">Management Portal</Link></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Partner With Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-sidebar-foreground/70">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@nnqua.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>123 Water Street, City</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-sidebar-border text-center text-sm text-sidebar-foreground/50">
            © {new Date().getFullYear()} NN QUA. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
