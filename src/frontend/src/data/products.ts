export interface Product {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  material: string;
  dimensions: string;
  finish: string;
  images: string[];
}

export const products: Product[] = [
  {
    slug: 'parametric-wall-art',
    name: 'Parametric Wall Art',
    shortDescription: 'CNC-cut wooden wall décor with geometric patterns',
    description:
      'Transform your space with this stunning parametric wall art. Each piece is precision CNC-cut from premium natural wood, featuring intricate geometric patterns that create beautiful shadows and depth. A perfect blend of modern design and traditional craftsmanship.',
    price: 4999,
    material: 'Premium Natural Wood',
    dimensions: '24" × 24" × 0.5"',
    finish: 'Natural Oil Finish',
    images: [
      '/assets/generated/product-parametric-wall-art-1.dim_1200x1200.png',
      '/assets/generated/product-parametric-wall-art-2.dim_1200x1200.png',
    ],
  },
  {
    slug: 'wooden-lamp',
    name: 'Wooden Lamp',
    shortDescription: 'Handmade wooden lighting with warm ambience',
    description:
      'Illuminate your home with this handcrafted wooden lamp. Each lamp is carefully shaped and finished by hand, creating a unique piece that casts a warm, inviting glow. The natural wood grain adds character and warmth to any room.',
    price: 3499,
    material: 'Handpicked Natural Wood',
    dimensions: '8" × 8" × 12"',
    finish: 'Hand-Rubbed Oil Finish',
    images: [
      '/assets/generated/product-wooden-lamp-1.dim_1200x1200.png',
      '/assets/generated/product-wooden-lamp-2.dim_1200x1200.png',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
