import { useCart, SHIPPING_FEE } from '@/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useLocation, Link } from 'wouter';
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleCheckout = () => {
    if (!user) {
      setLocation('/login?redirect=/checkout');
    } else {
      setLocation('/checkout');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <ShoppingCart className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h2 className="font-heading font-bold text-3xl mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-8">
            Add some products to your cart to get started
          </p>
          <Link href="/products">
            <Button size="lg" data-testid="button-browse-products">
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-heading font-bold text-4xl mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.product} className="p-4" data-testid={`cart-item-${item.product}`}>
                <div className="flex gap-4">
                  <Link href={`/product/${item.product}`}>
                    <div className="w-24 h-24 rounded-md overflow-hidden bg-muted flex-shrink-0 hover-elevate">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/product/${item.product}`}>
                      <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors" data-testid={`text-item-title-${item.product}`}>
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-lg font-bold mb-3" data-testid={`text-item-price-${item.product}`}>
                      ${item.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.product, item.qty - 1)}
                          data-testid={`button-decrease-${item.product}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="font-semibold w-8 text-center" data-testid={`text-quantity-${item.product}`}>
                          {item.qty}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.product, item.qty + 1)}
                          disabled={item.qty >= item.stock}
                          data-testid={`button-increase-${item.product}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.product)}
                        className="text-destructive hover:text-destructive"
                        data-testid={`button-remove-${item.product}`}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold" data-testid={`text-item-total-${item.product}`}>
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-20">
              <h2 className="font-heading font-semibold text-2xl mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-base">
                  <span className="text-muted-foreground">Subtotal ({cartCount} items)</span>
                  <span className="font-semibold" data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold" data-testid="text-shipping">${SHIPPING_FEE.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-2xl" data-testid="text-total">${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                size="lg"
                className="w-full h-12 text-base"
                data-testid="button-checkout"
              >
                Proceed to Checkout
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Link href="/products">
                <Button variant="outline" className="w-full mt-3" data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
