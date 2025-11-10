import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { shippingInfoSchema, InsertOrder } from '@shared/schema';
import { useCart, SHIPPING_FEE } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useLocation } from 'wouter';
import { CreditCard, Package } from 'lucide-react';
import { z } from 'zod';

type ShippingFormData = z.infer<typeof shippingInfoSchema>;

export default function Checkout() {
  const { items, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormData>({
    resolver: zodResolver(shippingInfoSchema),
  });

  const createOrderMutation = useMutation({
    mutationFn: async (orderData: InsertOrder) => {
      return await apiRequest('POST', '/api/orders', orderData);
    },
    onSuccess: () => {
      clearCart();
      toast({
        title: 'Order placed successfully!',
        description: 'Your order has been confirmed. Check your order history for details.',
      });
      setLocation('/orders');
    },
    onError: (error: any) => {
      toast({
        title: 'Order failed',
        description: error.message || 'Failed to place order. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: ShippingFormData) => {
    setStep(2);
  };

  const handlePlaceOrder = () => {
    const formData = document.querySelector('form') as HTMLFormElement;
    const shipping = {
      name: (formData.elements.namedItem('name') as HTMLInputElement).value,
      phone: (formData.elements.namedItem('phone') as HTMLInputElement).value,
      address: (formData.elements.namedItem('address') as HTMLInputElement).value,
      city: (formData.elements.namedItem('city') as HTMLInputElement).value,
      pincode: (formData.elements.namedItem('pincode') as HTMLInputElement).value,
    };

    const orderData: InsertOrder = {
      items: items.map(item => ({
        product: item.product,
        productTitle: item.title,
        productImage: item.image,
        qty: item.qty,
        price: item.price,
      })),
      shipping,
      totalAmount: cartTotal,
    };

    createOrderMutation.mutate(orderData);
  };

  if (items.length === 0) {
    setLocation('/cart');
    return null;
  }

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-heading font-bold text-4xl mb-8">Checkout</h1>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>
                1
              </div>
              <span className="font-medium hidden sm:inline">Shipping</span>
            </div>
            <div className="h-0.5 w-12 bg-border"></div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>
                2
              </div>
              <span className="font-medium hidden sm:inline">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              {step === 1 ? (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <h2 className="font-heading font-semibold text-2xl mb-6">Shipping Information</h2>

                  <div>
                    <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      {...register('name')}
                      placeholder="John Doe"
                      data-testid="input-name"
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium mb-2 block">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      {...register('phone')}
                      placeholder="+1234567890"
                      data-testid="input-phone"
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="address" className="text-sm font-medium mb-2 block">
                      Address
                    </Label>
                    <Input
                      id="address"
                      {...register('address')}
                      placeholder="123 Main Street"
                      data-testid="input-address"
                    />
                    {errors.address && (
                      <p className="text-sm text-destructive mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="city" className="text-sm font-medium mb-2 block">
                        City
                      </Label>
                      <Input
                        id="city"
                        {...register('city')}
                        placeholder="New York"
                        data-testid="input-city"
                      />
                      {errors.city && (
                        <p className="text-sm text-destructive mt-1">{errors.city.message}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="pincode" className="text-sm font-medium mb-2 block">
                        Pincode
                      </Label>
                      <Input
                        id="pincode"
                        {...register('pincode')}
                        placeholder="10001"
                        data-testid="input-pincode"
                      />
                      {errors.pincode && (
                        <p className="text-sm text-destructive mt-1">{errors.pincode.message}</p>
                      )}
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full h-12" data-testid="button-continue-payment">
                    Continue to Payment
                  </Button>
                </form>
              ) : (
                <div className="space-y-6">
                  <h2 className="font-heading font-semibold text-2xl mb-6">Payment Information</h2>

                  <div className="bg-muted/50 border border-border rounded-lg p-6 text-center">
                    <CreditCard className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">Simulated Payment</h3>
                    <p className="text-muted-foreground mb-6">
                      This is a demo application. Click the button below to simulate payment and complete your order.
                    </p>
                    <div className="flex gap-3 justify-center">
                      <Button variant="outline" onClick={() => setStep(1)} data-testid="button-back-shipping">
                        Back to Shipping
                      </Button>
                      <Button
                        onClick={handlePlaceOrder}
                        disabled={createOrderMutation.isPending}
                        size="lg"
                        data-testid="button-place-order"
                      >
                        {createOrderMutation.isPending ? 'Processing...' : 'Place Order'}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-20">
              <h2 className="font-heading font-semibold text-xl mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.product} className="flex gap-3">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-2">{item.title}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.qty}</p>
                      <p className="text-sm font-semibold">${(item.price * item.qty).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">${SHIPPING_FEE.toFixed(2)}</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-base">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-xl">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
