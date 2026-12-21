import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Minus, Plus, Ruler, X, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { getProduct, products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatINR, discountPct } from '../utils/currency';
import ProductImage from '../components/ProductImage';
import ProductCard from '../components/ProductCard';
import Stars from '../components/Stars';
import { useLocalStorage } from '../utils/storage';
const chart: [string, string, string, string][] = [['S', '18–21 cm', '30–36 cm', '46–54 cm'], ['M', '21–24 cm', '36–41 cm', '54–60 cm'], ['L', '24–27 cm', '41–46 cm', '60–66 cm'], ['XL', '27–30 cm', '46–52 cm', '66–74 cm'], ['XXL', '30–33 cm', '52–58 cm', '74–82 cm']];
function SizeGuide({ onClose }: { onClose: () => void }) {
  return (<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] grid place-items-center bg-brand-ink/50 p-4" onClick={onClose}>
    <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} role="dialog" aria-label="Size guide" onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-lift">
      <div className="flex items-center justify-between"><h2 className="text-2xl text-brand-dark">Size guide</h2><button onClick={onClose} aria-label="Close size guide"><X /></button></div>
      <p className="mt-2 text-sm text-brand-muted">Measure in the morning, before swelling. Sample chart – replace with your verified measurements.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100"><table className="w-full text-sm"><thead className="bg-brand-light text-left text-brand-dark"><tr>{['Size', 'Ankle', 'Calf', 'Thigh'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody>{chart.map((r) => <tr key={r[0]} className="border-t border-slate-100">{r.map((c, i) => <td key={i} className={`px-4 py-2.5 ${i === 0 ? 'font-bold' : ''}`}>{c}</td>)}</tr>)}</tbody></table></div>
      <button onClick={onClose} className="btn-primary mt-5 w-full">Got it</button></motion.div></motion.div>);
}
function Acc({ t, children }: { t: string; children: React.ReactNode }) {
  return <details className="group border-t border-slate-100 py-4"><summary className="flex cursor-pointer list-none items-center justify-between font-bold">{t}<ChevronRight size={16} className="transition group-open:rotate-90" /></summary><div className="mt-3 text-sm leading-relaxed text-brand-muted">{children}</div></details>;
}
export default function ProductDetails() {
  const { slug = '' } = useParams(); const nav = useNavigate(); const [sp] = useSearchParams();
  const p = getProduct(slug); const { add } = useCart(); const { has, toggle } = useWishlist();
  const [size, setSize] = useState(''); const [color, setColor] = useState(''); const [comp, setComp] = useState('');
  const [qty, setQty] = useState(1); const [img, setImg] = useState(0); const [guide, setGuide] = useState(false); const [err, setErr] = useState(sp.get('pick') ? 'Please choose a size to add this to your cart.' : '');
  const [recent, setRecent] = useLocalStorage<string[]>('espoir:recent', []);
  useEffect(() => { if (slug) setRecent((r) => [slug, ...r.filter((x) => x !== slug)].slice(0, 8)); }, [slug]); // eslint-disable-line
  useEffect(() => { if (p) { setColor(p.colors[0].name); setComp(p.compressionLevels?.[0] || ''); setSize(''); setQty(1); setImg(0); } }, [p?.id]); // eslint-disable-line
  if (!p) return <div className="container-x py-24 text-center"><h1 className="text-3xl">Product not found</h1><p className="mt-2 text-brand-muted">This product may have been removed.</p><Link to="/shop" className="btn-primary mt-6">Back to shop</Link></div>;
  const hex = p.colors.find((c) => c.name === color)?.hex; const off = discountPct(p.price, p.mrp);
  const validate = () => { if (!size) { setErr('Please choose a size before continuing.'); return false; } setErr(''); return true; };
  const doAdd = () => validate() && add(p, { size, color, compression: comp || undefined, qty });
  const buyNow = () => { if (!validate()) return; add(p, { size, color, compression: comp || undefined, qty }); nav('/checkout'); };
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).concat(products.filter((x) => x.category !== p.category && x.id !== p.id)).slice(0, 4);
  const recentList = recent.filter((r) => r !== slug).map((r) => products.find((x) => x.slug === r)).filter((x): x is NonNullable<typeof x> => !!x).slice(0, 4);
  return (<div className="container-x py-8 pb-28 lg:pb-8">
    <nav className="mb-6 text-sm text-brand-muted"><Link to="/" className="hover:text-brand-dark">Home</Link> / <Link to="/shop" className="hover:text-brand-dark">Shop</Link> / <span className="text-brand-ink">{p.name}</span></nav>
    <div className="grid gap-10 lg:grid-cols-2">
      <div><div className="aspect-[4/5] overflow-hidden rounded-3xl border border-slate-100"><ProductImage product={p} color={hex} index={img} /></div>
        <div className="mt-3 grid grid-cols-4 gap-3">{[0, 1, 2, 3].map((i) => <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`} className={`aspect-square overflow-hidden rounded-2xl border-2 ${img === i ? 'border-sky-400' : 'border-transparent'}`}><ProductImage product={p} color={hex} index={i} /></button>)}</div></div>
      <div>
        <Stars value={p.rating} count={p.ratingCount} /><h1 className="mt-2 text-3xl text-brand-dark sm:text-4xl">{p.name}</h1>
        <div className="mt-3 flex items-baseline gap-3"><span className="text-3xl font-extrabold text-brand-dark">{formatINR(p.price)}</span>{off > 0 && <><span className="text-brand-muted line-through">{formatINR(p.mrp)}</span><span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-bold text-brand-dark">{off}% off</span></>}</div>
        <p className="mt-4 leading-relaxed text-brand-muted">{p.description}</p>
        <div className="mt-5 grid gap-3 rounded-2xl bg-brand-soft p-4 text-sm sm:grid-cols-2">{p.grade && <div><p className="text-xs font-bold text-brand-muted">Compression grade</p><p className="font-bold text-brand-dark">{p.grade}{p.pressure ? ` · ${p.pressure}` : ''}</p></div>}<div><p className="text-xs font-bold text-brand-muted">Best for</p><p className="font-bold text-brand-dark">{p.bestFor}</p></div></div>
        <ul className="mt-4 space-y-1.5 text-sm text-brand-muted">{p.details.map((d) => <li key={d} className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />{d}</li>)}</ul>
        {p.grade && <p className="mt-3 text-xs font-semibold text-amber-700">Grade and pressure values are sample data – confirm against your product specification before launch.</p>}
        <div className="mt-6"><div className="flex items-center justify-between"><h2 className="font-sans text-sm font-extrabold">Size {size && <span className="font-normal text-brand-muted">· {size}</span>}</h2><button onClick={() => setGuide(true)} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark underline"><Ruler size={15} />Size guide</button></div>
          <div className="mt-2 flex flex-wrap gap-2">{p.sizes.map((s) => <button key={s} onClick={() => { setSize(s); setErr(''); }} aria-pressed={size === s} className={`min-w-12 rounded-xl border-2 px-4 py-2.5 text-sm font-bold transition ${size === s ? 'border-brand-dark bg-brand-dark text-white' : 'border-slate-200 hover:border-sky-400'}`}>{s}</button>)}</div>
          {err && <p role="alert" className="mt-2 text-sm font-semibold text-rose-600">{err}</p>}</div>
        <div className="mt-5"><h2 className="font-sans text-sm font-extrabold">Color · <span className="font-normal text-brand-muted">{color}</span></h2><div className="mt-2 flex gap-3">{p.colors.map((c) => <button key={c.name} onClick={() => setColor(c.name)} aria-label={c.name} aria-pressed={color === c.name} className={`h-9 w-9 rounded-full border-2 border-white ring-2 transition ${color === c.name ? 'ring-sky-400' : 'ring-slate-200'}`} style={{ background: c.hex }} />)}</div></div>
        {p.compressionLevels && <div className="mt-5"><h2 className="font-sans text-sm font-extrabold">Compression level</h2><div className="mt-2 flex gap-2">{p.compressionLevels.map((c) => <button key={c} onClick={() => setComp(c)} aria-pressed={comp === c} className={`rounded-xl border-2 px-4 py-2.5 text-sm font-bold ${comp === c ? 'border-brand-dark bg-brand-dark text-white' : 'border-slate-200 hover:border-sky-400'}`}>{c}</button>)}</div><p className="mt-1.5 text-xs text-brand-muted">Not sure? Ask your doctor or pharmacist which level suits you.</p></div>}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-full border border-slate-200"><button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center"><Minus size={16} /></button><span className="w-8 text-center font-bold">{qty}</span><button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))} className="grid h-11 w-11 place-items-center"><Plus size={16} /></button></div>
          <button onClick={doAdd} disabled={!p.inStock} className="btn-primary flex-1 sm:flex-none">Add to Cart</button><button onClick={buyNow} disabled={!p.inStock} className="btn-sky flex-1 sm:flex-none">Buy Now</button>
          <button onClick={() => toggle(p.id)} aria-pressed={has(p.id)} aria-label="Toggle wishlist" className="grid h-12 w-12 place-items-center rounded-full border border-slate-200 hover:bg-brand-light"><Heart className={has(p.id) ? 'fill-rose-500 text-rose-500' : ''} size={20} /></button></div>
        {!p.inStock && <p className="mt-2 text-sm font-bold text-rose-600">Currently out of stock</p>}
        <div className="mt-8">
          <Acc t="Product specifications"><ul className="space-y-1">{p.specs.map(([k, v]) => <li key={k}><b className="text-brand-ink">{k}:</b> {v}</li>)}</ul></Acc>
          <Acc t="Material information">{p.material}</Acc>
          <Acc t="Care instructions"><ul className="list-disc pl-5">{p.care.map((c) => <li key={c}>{c}</li>)}</ul></Acc>
          <Acc t="Shipping & returns"><p className="flex items-center gap-2"><Truck size={15} /> Delivery in 3–7 business days. Free shipping above ₹999.</p><p className="mt-2 flex items-center gap-2"><RotateCcw size={15} /> Unused, sealed items can be returned within 7 days. <Link className="font-bold text-brand-dark underline" to="/info/returns">Read policy</Link></p></Acc>
        </div>
      </div>
    </div>
    {recentList.length > 0 && <section className="mt-16"><h2 className="mb-6 text-2xl text-brand-dark">Recently viewed</h2><div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{recentList.map((r) => <ProductCard key={r.id} product={r} />)}</div></section>}
    <section className="mt-16"><h2 className="mb-6 text-2xl text-brand-dark">You may also like</h2><div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{related.map((r) => <ProductCard key={r.id} product={r} />)}</div></section>
    <div className="fixed inset-x-0 bottom-[3.9rem] z-30 flex items-center justify-between gap-3 border-t border-slate-100 bg-white/95 px-4 py-3 backdrop-blur lg:hidden"><div><p className="text-xs text-brand-muted">{p.name.slice(0, 28)}…</p><b className="text-brand-dark">{formatINR(p.price)}</b></div><button onClick={doAdd} disabled={!p.inStock} className="btn-primary !py-2.5">Add to Cart</button></div>
    <AnimatePresence>{guide && <SizeGuide onClose={() => setGuide(false)} />}</AnimatePresence>
  </div>);
}
