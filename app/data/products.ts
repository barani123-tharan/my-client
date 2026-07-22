export type Product = {
  id: string;
  title: string;
  category: string;
  originalPrice: number;
  discountedPrice: number;
  image: string;
  isSale: boolean;
};

const CATEGORIES = ['Resin Work', 'Keychains', 'Paper Art', 'Blood Art'];
const IMAGE_MAP: Record<string, string> = {
  'Resin Work': '/sample_resin.jpg',
  'Keychains': '/sample_keychain.jpg',
  'Paper Art': '/sample_paper.jpg',
  'Blood Art': '/sample_blood.jpg'
};

export const generateProducts = (): Product[] => {
  const products: Product[] = [];
  for (let i = 1; i <= 100; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    
    // Deterministic price based on index to prevent hydration mismatch
    const originalPrice = 500 + ((i * 15) % 1500);
    const discountedPrice = Math.floor(originalPrice * 0.75);
    
    products.push({
      id: `prod-${i}`,
      title: `${category} Custom Piece #${i}`,
      category: category,
      originalPrice: originalPrice,
      discountedPrice: discountedPrice,
      image: IMAGE_MAP[category],
      isSale: true,
    });
  }
  return products;
};

export const products = generateProducts();
