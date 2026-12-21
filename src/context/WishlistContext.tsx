import { createContext, useContext, ReactNode } from 'react';
import { useLocalStorage } from '../utils/storage';
interface WishCtx { ids: string[]; has: (id: string) => boolean; toggle: (id: string) => void }
const Ctx = createContext<WishCtx | null>(null);
export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>('shcare:wishlist', []);
  const value: WishCtx = { ids, has: (id) => ids.includes(id), toggle: (id) => setIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])) };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useWishlist = () => { const c = useContext(Ctx); if (!c) throw new Error('useWishlist outside provider'); return c; };
