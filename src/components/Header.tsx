import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Home, Store } from 'lucide-react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import ProductImage from './ProductImage';
import { navLinks } from '../data/navigation';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR } from '../utils/currency';

const Badge = ({ n }: { n: number }) => n > 0 ? <motion.span key={n} initial={{ scale: 1.8 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 18 }} className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-dark px-1 text-[10px] font-extrabold text-white">{n}</motion.span> : null;

export default function Header() {
  const [mobile, setMobile] = useState(false); const [menu, setMenu] = useState<string | null>(null); const [search, setSearch] = useState(false); const [scrolled, setScrolled] = useState(false);
  const { count, setDrawerOpen } = useCart(); const { ids } = useWishlist(); const loc = useLocation();
  useEffect(() => { setMobile(false); setMenu(null); }, [loc.pathname, loc.search, loc.hash]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 8); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const featured = products.filter((p) => p.bestSeller).slice(0, 2);
  const linkCls = ({ isActive }: { isActive: boolean }) => `inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-bold transition hover:bg-brand-light hover:text-brand-dark ${isActive ? 'text-brand-dark' : 'text-brand-ink'}`;
  return (<>
    <div className="bg-brand-light py-1.5 text-center text-xs font-semibold text-brand-dark">Free shipping on orders above ₹999</div>
    <header className={`sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-lg transition-shadow duration-300 ${scrolled ? 'shadow-soft' : ''}`}>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <button className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-light lg:hidden" onClick={() => setMobile(true)} aria-label="Open menu"><Menu size={22} /></button>
        <Logo />
        <nav className="hidden items-center lg:flex" onMouseLeave={() => setMenu(null)}>
          {navLinks.map((l) => (
            <div key={l.label} className={l.kind === 'fabric' ? 'relative' : ''} onMouseEnter={() => setMenu(l.kind || null)}>
              <NavLink to={l.to} end={l.to === '/'} className={linkCls}>{l.label}{l.kind && <ChevronDown size={14} />}</NavLink>
              <AnimatePresence>{menu === 'fabric' && l.kind === 'fabric' && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute left-0 top-full z-50 w-52 rounded-2xl border border-slate-100 bg-white p-2 shadow-lift">
                  {l.children!.map((c) => <Link key={c.label} to={c.to} className="block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-brand-soft">{c.label}</Link>)}</motion.div>)}</AnimatePresence>
            </div>))}
          <AnimatePresence>{menu === 'products' && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute inset-x-0 top-full hidden border-b border-slate-100 bg-white shadow-lift lg:block">
              <div className="container-x grid grid-cols-12 gap-8 py-8">
                <div className="col-span-5"><p className="mb-3 text-sm font-bold text-brand-muted">Shop by category</p><ul className="grid gap-1">{categories.map((c) => <li key={c.id}><Link to={`/shop?cat=${c.id}`} className="block rounded-xl px-3 py-2.5 hover:bg-brand-soft"><b className="text-sm">{c.name}</b><span className="block text-xs text-brand-muted">{c.blurb}</span></Link></li>)}</ul></div>
                <div className="col-span-7"><p className="mb-3 text-sm font-bold text-brand-muted">Featured</p>
                  <div className="grid grid-cols-2 gap-4">{featured.map((p) => <Link key={p.id} to={`/product/${p.slug}`} className="flex gap-3 rounded-2xl border border-slate-100 p-3 hover:shadow-soft"><div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"><ProductImage product={p} /></div><div><p className="text-sm font-bold leading-snug">{p.name}</p><p className="mt-1 font-extrabold text-brand-dark">{formatINR(p.price)}</p></div></Link>)}</div>
                  <Link to="/shop" className="btn-primary mt-5">View all products</Link></div>
              </div></motion.div>)}</AnimatePresence>
        </nav>
        <div className="flex items-center gap-0.5">
          <button onClick={() => setSearch(true)} aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-light"><Search size={20} /></button>
          <Link to="/wishlist" aria-label="Wishlist" className="relative hidden h-10 w-10 place-items-center rounded-full hover:bg-brand-light sm:grid"><Heart size={20} /><Badge n={ids.length} /></Link>
          <button onClick={() => setDrawerOpen(true)} aria-label="Open cart" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-brand-light"><ShoppingBag size={20} /><Badge n={count} /></button>
        </div>
      </div>
    </header>
    <AnimatePresence>{mobile && (<>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobile(false)} className="fixed inset-0 z-[70] bg-brand-ink/40" />
      <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'tween', duration: 0.25 }} className="fixed left-0 top-0 z-[80] flex h-full w-[85%] max-w-sm flex-col overflow-y-auto bg-white p-5">
        <div className="mb-6 flex items-center justify-between"><Logo /><button onClick={() => setMobile(false)} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-brand-light"><X size={20} /></button></div>
        <nav className="flex flex-col gap-1">{navLinks.map((l) => (<div key={l.label}><Link to={l.to} className="block rounded-xl px-4 py-3 font-bold hover:bg-brand-soft">{l.label}</Link>
          {l.children && <div className="ml-4 border-l border-slate-100 pl-3">{l.children.map((c) => <Link key={c.label} to={c.to} className="block rounded-lg px-3 py-2 text-sm font-semibold text-brand-muted hover:bg-brand-soft hover:text-brand-dark">{c.label}</Link>)}</div>}</div>))}
          <Link to="/wishlist" className="rounded-xl px-4 py-3 font-bold hover:bg-brand-soft">Wishlist ({ids.length})</Link></nav>
      </motion.aside></>)}</AnimatePresence>
    <AnimatePresence>{search && <SearchBar onClose={() => setSearch(false)} />}</AnimatePresence>
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-slate-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden" aria-label="Quick navigation">
      {[{ to: '/', i: Home, t: 'Home' }, { to: '/shop', i: Store, t: 'Products' }, { to: '/wishlist', i: Heart, t: 'Wishlist', n: ids.length }].map((x) => (
        <NavLink key={x.t} to={x.to} end className={({ isActive }) => `relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold ${isActive ? 'text-brand-dark' : 'text-brand-muted'}`}><x.i size={20} />{x.t}{!!x.n && <span className="absolute right-[30%] top-1 h-2 w-2 rounded-full bg-sky-400" />}</NavLink>))}
      <button onClick={() => setDrawerOpen(true)} className="relative flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold text-brand-muted"><ShoppingBag size={20} />Cart{count > 0 && <span className="absolute right-[28%] top-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-dark px-1 text-[9px] text-white">{count}</span>}</button>
    </nav>
  </>);
}
