import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User } from '../types/user';
import { authService } from '../services/auth';
import { useLocalStorage } from '../utils/storage';
interface AuthCtx { user: User | null; loading: boolean; login: (e: string, p: string) => Promise<void>; register: (d: { name: string; email: string; mobile: string; password: string }) => Promise<void>; logout: () => Promise<void> }
const Ctx = createContext<AuthCtx | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useLocalStorage<User | null>('shcare:user', null); // only non-secret profile; real tokens belong in an httpOnly cookie
  const [loading, setLoading] = useState(true);
  useEffect(() => { authService.me().then((u) => { if (u) setUser(u); }).finally(() => setLoading(false)); /* eslint-disable-next-line */ }, []);
  const value: AuthCtx = { user, loading, login: async (e, p) => setUser((await authService.login(e, p)).user), register: async (d) => setUser((await authService.register(d)).user), logout: async () => { await authService.logout(); setUser(null); } };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useAuth = () => { const c = useContext(Ctx); if (!c) throw new Error('useAuth outside provider'); return c; };
