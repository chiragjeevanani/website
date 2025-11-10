import { Link } from 'wouter';
import { Product } from '@shared/schema';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (product.stock === 0) {
      toast({
        title: 'Out of stock',
        description: 'This product is currently unavailable',
        variant: 'destructive',
      });
      return;
    }

    addToCart({
      product: product._id,
      title: product.title,
      image: product.images[0],
      price: product.price,
      qty: 1,
      stock: product.stock,
    });

    toast({
      title: 'Added to cart',
      description: `${product.title} has been added to your cart`,
    });
  };

  return (
    <Link href={`/product/${product._id}`}>
      <Card className="overflow-hidden hover-elevate transition-transform h-full flex flex-col" data-testid={`card-product-${product._id}`}>
        <div className="aspect-square relative overflow-hidden bg-muted">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {product.stock === 0 && (
            <Badge className="absolute top-2 right-2" variant="destructive">
              Out of Stock
            </Badge>
          )}
        </div>
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-heading font-semibold text-lg line-clamp-2 mb-2" data-testid={`text-product-title-${product._id}`}>
            {product.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-1">{product.category}</p>
          <div className="flex items-baseline gap-2 mt-auto mb-3">
            <span className="text-2xl font-bold" data-testid={`text-product-price-${product._id}`}>
              ${product.price.toFixed(2)}
            </span>
            {product.stock > 0 && product.stock < 10 && (
              <span className="text-xs text-muted-foreground">
                Only {product.stock} left
              </span>
            )}
          </div>
          <Button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="w-full"
            data-testid={`button-add-to-cart-${product._id}`}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </Card>
    </Link>
  );
}
