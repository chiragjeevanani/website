import { useQuery } from '@tanstack/react-query';
import { DashboardStats, Order } from '@shared/schema';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Package, ShoppingCart, DollarSign, Clock } from 'lucide-react';
import { format } from 'date-fns';

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  Processing: 'bg-blue-100 text-blue-800 border-blue-200',
  Shipped: 'bg-purple-100 text-purple-800 border-purple-200',
  Delivered: 'bg-green-100 text-green-800 border-green-200',
};

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ['/api/admin/dashboard'],
  });

  const { data: recentOrders, isLoading: ordersLoading } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-bold text-4xl mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your admin panel</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsLoading ? (
          [...Array(4)].map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-12 w-12 rounded-full mb-4" />
              <Skeleton className="h-8 w-24 mb-2" />
              <Skeleton className="h-4 w-32" />
            </Card>
          ))
        ) : (
          <>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold mb-1" data-testid="text-total-products">
                {stats?.totalProducts || 0}
              </div>
              <div className="text-sm text-muted-foreground">Total Products</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <ShoppingCart className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold mb-1" data-testid="text-total-orders">
                {stats?.totalOrders || 0}
              </div>
              <div className="text-sm text-muted-foreground">Total Orders</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="text-4xl font-bold mb-1" data-testid="text-total-revenue">
                ${stats?.totalRevenue.toFixed(2) || '0.00'}
              </div>
              <div className="text-sm text-muted-foreground">Total Revenue</div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-700" />
                </div>
              </div>
              <div className="text-4xl font-bold mb-1" data-testid="text-pending-orders">
                {stats?.pendingOrdersCount || 0}
              </div>
              <div className="text-sm text-muted-foreground">Pending Orders</div>
            </Card>
          </>
        )}
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="font-heading font-semibold text-2xl mb-6">Recent Orders</h2>
        
        {ordersLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-16 w-16" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-2" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <Skeleton className="h-6 w-20" />
              </div>
            ))}
          </div>
        ) : !recentOrders || recentOrders.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {recentOrders.slice(0, 10).map((order) => (
              <div
                key={order._id}
                className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg border hover-elevate transition-all"
                data-testid={`order-row-${order._id}`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold">#{order.orderId}</span>
                    <Badge className={STATUS_COLORS[order.orderStatus]}>
                      {order.orderStatus}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.shipping.name} • {format(new Date(order.createdAt), 'MMM dd, yyyy')}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-bold text-lg">${order.totalAmount.toFixed(2)}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
