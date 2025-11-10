import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/Header";
import { AdminSidebar } from "@/components/AdminSidebar";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Orders from "@/pages/Orders";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProducts from "@/pages/admin/Products";
import AdminOrders from "@/pages/admin/Orders";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component, adminOnly = false }: { component: any; adminOnly?: boolean }) {
  const { user, isAdmin } = useAuth();
  const [location, setLocation] = useLocation();
  
  useEffect(() => {
    if (!user) {
      setLocation('/login');
    } else if (adminOnly && !isAdmin) {
      setLocation('/');
    }
  }, [user, isAdmin, adminOnly, setLocation, location]);

  if (!user || (adminOnly && !isAdmin)) {
    return null;
  }

  return <Component />;
}

function AdminLayout() {
  const sidebarStyle = {
    "--sidebar-width": "16rem",
  } as React.CSSProperties;

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full">
        <AdminSidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <h2 className="font-heading font-semibold text-xl">Admin Panel</h2>
          </header>
          <main className="flex-1 overflow-y-auto p-8">
            <Switch>
              <Route path="/admin" component={() => <ProtectedRoute component={AdminDashboard} adminOnly />} />
              <Route path="/admin/products" component={() => <ProtectedRoute component={AdminProducts} adminOnly />} />
              <Route path="/admin/orders" component={() => <ProtectedRoute component={AdminOrders} adminOnly />} />
            </Switch>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}

function PublicLayout() {
  return (
    <>
      <Header />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/product/:id" component={ProductDetail} />
          <Route path="/cart" component={Cart} />
          <Route path="/checkout" component={() => <ProtectedRoute component={Checkout} />} />
          <Route path="/orders" component={() => <ProtectedRoute component={Orders} />} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          <Route component={NotFound} />
        </Switch>
      </main>
    </>
  );
}

function Router() {
  const [location] = useLocation();
  const isAdminRoute = location.startsWith('/admin');

  return isAdminRoute ? <AdminLayout /> : <PublicLayout />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <CartProvider>
            <Router />
            <Toaster />
          </CartProvider>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
