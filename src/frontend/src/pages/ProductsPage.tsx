import { useNavigate } from '@tanstack/react-router';
import Seo from '@/components/Seo';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function ProductsPage() {
  const navigate = useNavigate();

  return (
    <>
      <Seo
        title="Products"
        description="Browse our collection of handcrafted wooden products including parametric wall art and wooden lamps."
      />
      
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Our Products</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our curated collection of handcrafted wooden pieces, each designed to bring warmth and elegance to your space.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product) => (
              <div
                key={product.slug}
                onClick={() => navigate({ to: '/products/$slug', params: { slug: product.slug } })}
                className="cursor-pointer"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
