import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { type Product } from '@/data/products';
import { createOrderMailto } from '@/utils/mailto';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleOrderViaEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const mailtoLink = createOrderMailto({ productName: product.name });
    window.location.href = mailtoLink;
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
        <p className="text-muted-foreground mb-4">{product.shortDescription}</p>
        <p className="text-2xl font-bold">₹{product.price.toLocaleString('en-IN')}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button
          variant="outline"
          className="w-full"
          onClick={handleOrderViaEmail}
        >
          Order via Email
        </Button>
      </CardFooter>
    </Card>
  );
}
