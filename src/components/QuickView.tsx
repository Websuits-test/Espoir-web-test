import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Product } from '../types/product';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';
import ProductImage from './ProductImage';

export default function QuickView({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const [size, setSize] = useState(''); const [color, setColor] = useState(p.colors[0].name); const [lv, setLv] = useState(p.compressionLevels?.[0] || ''); const [err, setErr] = useState('');
  const hex = p.colors.find((c) => c.name === color)?.hex;
  const submit = () => { if (!size) return setErr('Please choose a size.'); add(p, { size, color, compression: lv || undefined }); onClose(); };
  const chip = (on: boolean) => `rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition ${on ? 'border-brand-dark bg-brand-dark text-white' : 'border-slate-200 hover:border-sky-400'}`;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[90] grid place-items-end bg-brand-ink/50 sm:place-items-center sm:p-4">
      <motion.div role="dialog" aria-label={`Quick add ${p.name}`} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', damping: 26, stiffness: 260 }} onClick={(e) => e.stopPropagation()} className="grid max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:grid-cols-2 sm:rounded-3xl">
        <div className="hidden aspect-[4/5] sm:block"><ProductImage product={p} color={hex} /></div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-3"><h3 className="text-xl leading-snug text-brand-dark">{p.name}</h3><button onClick={onClose} aria-label="Close" className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-brand-light"><X size={18} /></button></div>
          <p className="mt-2 text-2xl font-extrabold text-brand-dark">{formatINR(p.price)}</p>
          <p className="mt-4 text-sm font-extrabold">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} onClick={() => { setSize(s); setErr(''); }} className={chip(size === s)}>{s}</button>)}</div>
          {err && <p role="alert" className="mt-2 text-sm font-semibold text-rose-600">{err}</p>}
          <p className="mt-4 text-sm font-extrabold">Color · <span className="font-normal text-brand-muted">{color}</span></p>
          <div className="mt-2 flex gap-3">{p.colors.map((c) => <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} className={`h-8 w-8 rounded-full border-2 border-white ring-2 ${color === c.name ? 'ring-sky-400' : 'ring-slate-200'}`} style={{ background: c.hex }} />)}</div>
          {p.compressionLevels && <><p className="mt-4 text-sm font-extrabold">Compression level</p><div className="mt-2 flex gap-2">{p.compressionLevels.map((c) => <button key={c} onClick={() => setLv(c)} className={chip(lv === c)}>{c}</button>)}</div></>}
          <button onClick={submit} className="btn-primary mt-6 w-full">Add to Cart</button>
          <Link to={`/product/${p.slug}`} onClick={onClose} className="mt-3 block text-center text-sm font-bold text-brand-dark underline">View full details</Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
