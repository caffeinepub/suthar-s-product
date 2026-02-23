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
    slug: 'wooden-bowl',
    name: 'Handcrafted Wooden Bowl',
    shortDescription: 'Elegant wooden bowl with natural grain patterns',
    description:
      'This beautifully handcrafted wooden bowl showcases the natural beauty of premium wood. Each piece is carefully turned and finished to highlight the unique grain patterns, making it perfect for serving or as a decorative centerpiece. A timeless addition to any home.',
    price: 2499,
    material: 'Premium Natural Wood',
    dimensions: '10" × 10" × 4"',
    finish: 'Natural Oil Finish',
    images: [
      '/assets/generated/wooden-bowl.dim_800x800.png',
    ],
  },
  {
    slug: 'wooden-tray',
    name: 'Wooden Serving Tray',
    shortDescription: 'Handmade wooden tray for serving and display',
    description:
      'Elevate your serving experience with this handcrafted wooden tray. Featuring smooth edges and a beautiful natural finish, this tray is perfect for breakfast in bed, entertaining guests, or as a decorative accent piece. Each tray is unique with its own wood grain character.',
    price: 1999,
    material: 'Handpicked Natural Wood',
    dimensions: '16" × 12" × 2"',
    finish: 'Hand-Rubbed Oil Finish',
    images: [
      '/assets/generated/wooden-tray.dim_800x800.png',
    ],
  },
  {
    slug: 'wooden-elephant',
    name: 'Wooden Elephant Sculpture',
    shortDescription: 'Handcarved wooden elephant figurine',
    description:
      'This charming wooden elephant sculpture is meticulously handcarved by skilled artisans. A symbol of wisdom and good fortune, this piece brings warmth and character to any space. The natural wood finish highlights the intricate details and craftsmanship.',
    price: 1499,
    material: 'Premium Natural Wood',
    dimensions: '6" × 4" × 5"',
    finish: 'Natural Wax Finish',
    images: [
      '/assets/generated/wooden-elephant.dim_800x800.png',
    ],
  },
  {
    slug: 'wooden-jewelry-box',
    name: 'Wooden Jewelry Box',
    shortDescription: 'Elegant handcrafted jewelry storage box',
    description:
      'Store your precious treasures in this exquisite handcrafted wooden jewelry box. Featuring smooth construction and a beautiful natural finish, this box combines functionality with timeless elegance. The perfect gift or personal keepsake for organizing jewelry and small valuables.',
    price: 2999,
    material: 'Premium Natural Wood',
    dimensions: '8" × 6" × 3"',
    finish: 'Hand-Rubbed Oil Finish',
    images: [
      '/assets/generated/wooden-jewelry-box.dim_800x800.png',
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
