import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { CartItem, Product } from '../types/product';
import { products } from '../data/products';
import { useLocalStorage } from '../utils/storage';
export const FREE_SHIPPING_ABOVE = 999;
export const SHIPPING_FEE = 79;
const COUPONS: Record<string, number> = { WELCOME10: 10 }; // sample coupon \u2013 validate on server in production
interface CartCtx {
  items: CartItem[]; count: number; subtotal: number; shipping: number; discount: number; total: number;
  coupon: string | null; applyCoupon: (code: string) => boolean; removeCoupon: () => void;
  add: (p: Product, o: { size: string; color: string; compression?: string; qty?: number }) => void;
  remove: (key: string) => void; setQty: (key: string, qty: number) => void;
  updateVariant: (key: string, v: { size?: string; color?: string }) => void; clear: () => void;
  drawerOpen: boolean; setDrawerOpen: (o: boolean) => void;
}
const Ctx = createContext<CartCtx | null>(null);
const makeKey = (id: string, size: string, color: string, comp?: string) => [id, size, color, comp || ''].join('|');
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('shcare:cart', []);
  const [coupon, setCoupon] = useLocalStorage<string | null>('shcare:coupon', null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const value = useMemo<CartCtx>(() => {
    const subtotal = items.reduce((s, i) => s + (products.find((p) => p.id === i.productId)?.price || 0) * i.qty, 0);
    const discount = coupon ? Math.round((subtotal * (COUPONS[coupon] || 0)) / 100) : 0;
    const shipping = items.length === 0 || subtotal - discount >= FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
    const merge = (list: CartItem[], next: CartItem) => { const hit = list.find((i) => i.key === next.key); return hit ? list.map((i) => (i.key === next.key ? { ...i, qty: Math.min(10, i.qty + next.qty) } : i)) : [...list, next]; };
    return {
      items, count: items.reduce((s, i) => s + i.qty, 0), subtotal, shipping, discount, total: subtotal - discount + shipping, coupon,
      applyCoupon: (code) => { const c = code.trim().toUpperCase(); if (COUPONS[c]) { setCoupon(c); return true; } return false; },
      removeCoupon: () => setCoupon(null),
      add: (p, o) => { setItems((l) => merge(l, { key: makeKey(p.id, o.size, o.color, o.compression), productId: p.id, size: o.size, color: o.color, compression: o.compression, qty: o.qty || 1 })); setDrawerOpen(true); },
      remove: (key) => setItems((l) => l.filter((i) => i.key !== key)),
      setQty: (key, qty) => setItems((l) => (qty <= 0 ? l.filter((i) => i.key !== key) : l.map((i) => (i.key === key ? { ...i, qty: Math.min(10, qty) } : i)))),
      updateVariant: (key, v) => setItems((l) => { const cur = l.find((i) => i.key === key); if (!cur) return l; const upd = { ...cur, ...v }; upd.key = makeKey(upd.productId, upd.size, upd.color, upd.compression); return merge(l.filter((i) => i.key !== key), upd); }),
      clear: () => { setItems([]); setCoupon(null); }, drawerOpen, setDrawerOpen
    };
  }, [items, coupon, drawerOpen, setItems, setCoupon]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useCart = () => { const c = useContext(Ctx); if (!c) throw new Error('useCart outside provider'); return c; };
