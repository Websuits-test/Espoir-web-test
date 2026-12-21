export type CategoryId = 'stockings' | 'sleeves-gloves' | 'binders-supports' | 'liposuction' | 'face-stump' | 'silicone-gel';
export type ProductShape = 'leg' | 'pantyhose' | 'garment' | 'sleeve' | 'sheet';
export interface ColorOption { name: string; hex: string }
export interface Product {
  id: string; slug: string; name: string; category: CategoryId; shape: ProductShape;
  price: number; mrp: number; sizes: string[]; colors: ColorOption[];
  compressionLevels?: string[];            // only where applicable
  grade?: string; pressure?: string;       // SAMPLE values \u2013 confirm with your product specification
  bestFor: string; details: string[];
  description: string; specs: [string, string][]; material: string; care: string[];
  inStock: boolean; addedOn: string; bestSeller: boolean; rating: number; ratingCount: number; // rating = SAMPLE data
  images?: string[];
}
export interface Category { id: CategoryId; name: string; blurb: string; shape: ProductShape; tint: string }
export interface CartItem { key: string; productId: string; size: string; color: string; compression?: string; qty: number }
