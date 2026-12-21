import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../types/product';
import { formatINR, discountPct } from '../utils/currency';
import ProductImage from './ProductImage';
import WishlistButton from './WishlistButton';
import Stars from './Stars';
import QuickView from './QuickView';
export default function ProductCard({ product: p }: { product: Product }) {
  const [qv, setQv] = useState(false); const off = discountPct(p.price, p.mrp);
  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} whileHover={{ y: -4 }} transition={{ duration: 0.45 }} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft hover:shadow-lift">
      <Link to={`/product/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <ProductImage product={p} className="transition duration-500 group-hover:scale-105" />
        {off > 0 && <span className="absolute left-3 top-3 rounded-full bg-brand-dark px-2.5 py-1 text-xs font-bold text-white">{off}% off</span>}
        <WishlistButton id={p.id} className="absolute right-3 top-3" />
        {!p.inStock && <span className="absolute inset-x-0 bottom-0 bg-white/90 py-1.5 text-center text-xs font-bold text-rose-600">Out of stock</span>}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Stars value={p.rating} count={p.ratingCount} />
        <Link to={`/product/${p.slug}`} className="line-clamp-2 min-h-[2.5rem] text-sm font-bold leading-snug hover:text-brand-dark">{p.name}</Link>
        <div className="flex items-baseline gap-2"><span className="text-lg font-extrabold text-brand-dark">{formatINR(p.price)}</span>{off > 0 && <span className="text-sm text-brand-muted line-through">{formatINR(p.mrp)}</span>}</div>
        {p.grade && <p className="text-xs font-bold text-brand-mid">Compression {p.grade}{p.pressure ? ` · ${p.pressure}` : ''}</p>}
        <p className="text-xs text-brand-muted">Sizes: {p.sizes.join(', ')}</p>
        <div className="flex items-center gap-1.5" aria-label="Available colors">{p.colors.map((c) => <span key={c.name} title={c.name} className="h-4 w-4 rounded-full border border-slate-200" style={{ background: c.hex }} />)}</div>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
          <Link to={`/product/${p.slug}`} className="btn-ghost !px-3 !py-2.5 text-xs">Details</Link>
          <button disabled={!p.inStock} onClick={() => setQv(true)} className="btn-primary !px-3 !py-2.5 text-xs"><ShoppingBag size={14} /> Add to Cart</button>
        </div>
      </div>
      {createPortal(<AnimatePresence>{qv && <QuickView product={p} onClose={() => setQv(false)} />}</AnimatePresence>, document.body)}
    </motion.article>
  );
}
