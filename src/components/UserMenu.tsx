import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User as UserIcon, LogOut, Package, Heart, MapPin, Settings } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
export default function UserMenu() {
  const { user, logout } = useAuth(); const [open, setOpen] = useState(false); const nav = useNavigate();
  if (!user) return <Link to="/login" aria-label="Login" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-light"><UserIcon size={20} /></Link>;
  const first = user.name.split(' ')[0];
  const items = [{ to: '/account?tab=profile', icon: UserIcon, t: 'My Profile' }, { to: '/account?tab=orders', icon: Package, t: 'My Orders' }, { to: '/account?tab=addresses', icon: MapPin, t: 'Saved Addresses' }, { to: '/wishlist', icon: Heart, t: 'Wishlist' }, { to: '/account?tab=settings', icon: Settings, t: 'Settings' }];
  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button onClick={() => setOpen((o) => !o)} onMouseEnter={() => setOpen(true)} className="flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 hover:bg-brand-light" aria-expanded={open}>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-dark text-sm font-bold text-white">{first[0]?.toUpperCase()}</span><span className="hidden text-sm font-bold xl:block">Hello, {first}</span>
      </button>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} className="absolute right-0 top-full z-50 w-56 overflow-hidden rounded-2xl border border-slate-100 bg-white p-2 shadow-lift">
          {user.demo && <p className="mb-1 rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-700">Demo mode – not a real account</p>}
          {items.map((i) => <Link key={i.t} to={i.to} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-brand-soft"><i.icon size={16} className="text-brand-muted" />{i.t}</Link>)}
          <button onClick={async () => { await logout(); setOpen(false); nav('/'); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"><LogOut size={16} />Logout</button>
        </motion.div>)}</AnimatePresence>
    </div>
  );
}
