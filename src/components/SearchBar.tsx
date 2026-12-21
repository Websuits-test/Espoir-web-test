import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { formatINR } from '../utils/currency';
import ProductImage from './ProductImage';
export default function SearchBar({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState(''); const ref = useRef<HTMLInputElement>(null); const nav = useNavigate();
  useEffect(() => { ref.current?.focus(); const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const hits = useMemo(() => (q.trim() ? products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).slice(0, 5) : []), [q]);
  const go = (to: string) => { nav(to); onClose(); };
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-brand-ink/40 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ y: -20 }} animate={{ y: 0 }} className="container-x mt-20 max-w-2xl" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={(e) => { e.preventDefault(); if (q.trim()) go(`/shop?q=${encodeURIComponent(q.trim())}`); }} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lift">
          <Search className="ml-2 text-brand-muted" size={20} />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stockings, pantyhose, garments…" className="flex-1 bg-transparent py-2 text-base outline-none" aria-label="Search products" />
          <button type="button" onClick={onClose} aria-label="Close search" className="grid h-9 w-9 place-items-center rounded-full hover:bg-brand-light"><X size={18} /></button>
        </form>
        {q.trim() && (<div className="mt-2 overflow-hidden rounded-2xl bg-white shadow-lift">
          {hits.length === 0 ? <p className="p-5 text-sm text-brand-muted">No products match “{q}”. Try “stockings” or “pantyhose”.</p> :
            hits.map((p) => (<button key={p.id} onClick={() => go(`/product/${p.slug}`)} className="flex w-full items-center gap-3 p-3 text-left hover:bg-brand-soft"><div className="h-14 w-12 overflow-hidden rounded-lg"><ProductImage product={p} /></div><span className="flex-1 text-sm font-semibold">{p.name}</span><span className="text-sm font-bold text-brand-dark">{formatINR(p.price)}</span></button>))}
          {hits.length > 0 && <button onClick={() => go(`/shop?q=${encodeURIComponent(q.trim())}`)} className="w-full border-t border-slate-100 p-3 text-center text-sm font-bold text-brand-dark hover:bg-brand-soft">See all results</button>}
        </div>)}
      </motion.div>
    </motion.div>
  );
}
