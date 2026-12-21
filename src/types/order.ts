import { CartItem } from './product';
import { Address } from './user';
export interface OrderDraft { items: CartItem[]; address: Omit<Address, 'id' | 'label'>; email: string; subtotal: number; shipping: number; discount: number; total: number }
export interface Order { id: string; placedAt: string; status: 'Processing' | 'Shipped' | 'Out for delivery' | 'Delivered' | 'Cancelled'; total: number; items: CartItem[]; local?: boolean }
