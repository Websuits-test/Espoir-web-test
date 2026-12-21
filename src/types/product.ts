export type CategoryId = 'knee-high' | 'thigh-high' | 'pantyhose' | 'garments' | 'travel' | 'recovery';
export type ProductShape = 'leg' | 'pantyhose' | 'garment';
export interface ColorOption { name: string; hex: string }
export interface Product {
  id: string; slug: string; name: string; category: CategoryId; shape: ProductShape;
  price: number; mrp: number; sizes: string[]; colors: ColorOption[];
  compressionLevels?: string[];
  description: string; specs: [string, string][]; material: string; care: string[];
  inStock: boolean; addedOn: string; bestSeller: boolean; rating: number; ratingCount: number; // rating = SAMPLE data
  images?: string[];
}
export interface Category { id: CategoryId; name: string; blurb: string; shape: ProductShape; tint: string }
export interface CartItem { key: string; productId: string; size: string; color: string; compression?: string; qty: number }
