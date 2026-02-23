import { useParams, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/Seo';
import ImageGallery from '@/components/ImageGallery';
import OrderForm from '@/components/OrderForm';
import { getProductBySlug } from '@/data/products';

export default function ProductDetailPage() {
  const { slug } = useParams({ from: '/products/$slug' });
  const navigate = useNavigate();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product not found</h1>
        <Button onClick={() => navigate({ to: '/products' })}>
          Back to Products
        </Button>
      </div>
    );
  }

  return (
    <>
      <Seo
        title={product.name}
        description={product.description}
      />
      
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <Button
            variant="ghost"
            onClick={() => navigate({ to: '/products' })}
            className="mb-6"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div>
              <ImageGallery images={product.images} productName={product.name} />
            </div>

            {/* Product Details */}
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-primary mb-6">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Specifications */}
              <div className="border-t border-border pt-6 space-y-3">
                <h2 className="text-xl font-semibold mb-4">Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Material</p>
                    <p className="font-medium">{product.material}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Dimensions</p>
                    <p className="font-medium">{product.dimensions}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground">Finish</p>
                    <p className="font-medium">{product.finish}</p>
                  </div>
                </div>
              </div>

              {/* Order Form */}
              <div className="border-t border-border pt-6">
                <h2 className="text-2xl font-semibold mb-6">Place Your Order</h2>
                <OrderForm product={product} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
