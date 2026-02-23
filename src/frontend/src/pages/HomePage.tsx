import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import Seo from '@/components/Seo';
import { products } from '@/data/products';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <Seo
        title="Home"
        description="Handcrafted wooden products designed with soul. Premium parametric wall art and wooden lamps."
      />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 to-background z-10" />
        <img
          src="/assets/generated/hero-wood.dim_1600x900.png"
          alt="Handcrafted wooden products"
          className="w-full h-[70vh] md:h-[80vh] object-cover"
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 drop-shadow-lg">
              Crafted in Wood.<br />Designed with Soul.
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
              <Button asChild size="lg" className="min-w-[160px]">
                <button onClick={() => navigate({ to: '/products' })}>View Products</button>
              </Button>
              <Button asChild variant="outline" size="lg" className="min-w-[160px]">
                <button onClick={() => navigate({ to: '/products/$slug', params: { slug: products[0].slug } })}>
                  Order Now
                </button>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Why Suthar's Product</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Handcrafted</h3>
                <p className="text-muted-foreground">
                  Every piece is carefully crafted by skilled artisans with attention to detail.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Natural Wood</h3>
                <p className="text-muted-foreground">
                  We use only premium natural wood, celebrating its unique grain and character.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-semibold">Indian Craftsmanship</h3>
                <p className="text-muted-foreground">
                  Rooted in traditional Indian woodworking techniques passed down through generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
