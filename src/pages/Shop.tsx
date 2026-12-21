import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SlidersHorizontal, X, SearchX } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { formatINR } from '../utils/currency';
const allSizes = [...new Set(products.flatMap((p) => p.sizes))];
const allColors = [...new Set(products.flatMap((p) => p.colors.map((c) => c.name)))];
const MAX = Math.max(...products.map((p) => p.price));
export default function Shop() {
  const [sp, setSp] = useSearchParams(); const [drawer, setDrawer] = useState(false);
  const cat = sp.get('cat') || ''; const q = sp.get('q') || ''; const sort = sp.get('sort') || 'newest'; const maxPrice = Number(sp.get('max')) || MAX;
  const sizes = sp.getAll('size'); const colors = sp.getAll('color');
  const set = (k: string, v?: string) => { const n = new URLSearchParams(sp); v ? n.set(k, v) : n.delete(k); setSp(n, { replace: true }); };
  const toggle = (k: string, v: string) => { const n = new URLSearchParams(sp); const cur = n.getAll(k); n.delete(k); (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]).forEach((x) => n.append(k, x)); setSp(n, { replace: true }); };
  const list = useMemo(() => {
    const r = products.filter((p) => (!cat || p.category === cat) && p.price <= maxPrice && (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase())) && (!sizes.length || p.sizes.some((s) => sizes.includes(s))) && (!colors.length || p.colors.some((c) => colors.includes(c.name))));
    const by: Record<string, (a: typeof r[0], b: typeof r[0]) => number> = { 'price-asc': (a, b) => a.price - b.price, 'price-desc': (a, b) => b.price - a.price, newest: (a, b) => +new Date(b.addedOn) - +new Date(a.addedOn), best: (a, b) => b.ratingCount - a.ratingCount };
    return r.sort(by[sort] || by.newest);
  }, [cat, q, sort, maxPrice, sizes.join(), colors.join()]); // eslint-disable-line
  const chip = (on: boolean) => `rounded-full border px-3 py-1.5 text-xs font-bold transition ${on ? 'border-brand-dark bg-brand-dark text-white' : 'border-slate-200 hover:border-sky-400'}`;
  const Filters = (<div className="space-y-7">
    <div><h3 className="mb-3 font-sans text-sm font-extrabold">Category</h3><div className="flex flex-col gap-1"><button onClick={() => set('cat')} className={`rounded-xl px-3 py-2 text-left text-sm font-semibold ${!cat ? 'bg-brand-light text-brand-dark' : 'hover:bg-brand-soft'}`}>All products</button>{categories.map((c) => <button key={c.id} onClick={() => set('cat', c.id)} className={`rounded-xl px-3 py-2 text-left text-sm font-semibold ${cat === c.id ? 'bg-brand-light text-brand-dark' : 'hover:bg-brand-soft'}`}>{c.name}</button>)}</div></div>
    <div><h3 className="mb-3 font-sans text-sm font-extrabold">Max price: {formatINR(maxPrice)}</h3><input type="range" min={500} max={MAX} step={100} value={maxPrice} onChange={(e) => set('max', e.target.value === String(MAX) ? undefined : e.target.value)} className="w-full accent-sky-500" aria-label="Maximum price" /></div>
    <div><h3 className="mb-3 font-sans text-sm font-extrabold">Size</h3><div className="flex flex-wrap gap-2">{allSizes.map((s) => <button key={s} onClick={() => toggle('size', s)} aria-pressed={sizes.includes(s)} className={chip(sizes.includes(s))}>{s}</button>)}</div></div>
    <div><h3 className="mb-3 font-sans text-sm font-extrabold">Color</h3><div className="flex flex-wrap gap-2">{allColors.map((c) => <button key={c} onClick={() => toggle('color', c)} aria-pressed={colors.includes(c)} className={chip(colors.includes(c))}>{c}</button>)}</div></div>
    <button onClick={() => setSp({}, { replace: true })} className="text-sm font-bold text-brand-dark underline">Clear all filters</button></div>);
  return (<div className="container-x py-10">
    <h1 className="text-3xl text-brand-dark sm:text-4xl">{categories.find((c) => c.id === cat)?.name || 'Shop all products'}</h1>
    <p className="mt-1 text-sm text-brand-muted">{q ? `Results for “${q}” · ` : ''}{list.length} product{list.length === 1 ? '' : 's'}</p>
    <div className="mt-6 flex items-center justify-between gap-3">
      <button onClick={() => setDrawer(true)} className="btn-ghost !py-2.5 lg:hidden"><SlidersHorizontal size={16} /> Filters</button>
      <input value={q} onChange={(e) => set('q', e.target.value || undefined)} placeholder="Search in shop" aria-label="Search in shop" className="input hidden max-w-xs sm:block" />
      <select value={sort} onChange={(e) => set('sort', e.target.value)} aria-label="Sort products" className="input !w-auto ml-auto"><option value="newest">Newest</option><option value="best">Best selling</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option></select></div>
    <div className="mt-8 grid gap-10 lg:grid-cols-[250px_1fr]"><aside className="hidden lg:block">{Filters}</aside>
      <div>{list.length === 0 ? (<div className="grid place-items-center rounded-3xl bg-brand-soft p-14 text-center"><SearchX className="text-sky-400" size={40} /><p className="mt-3 font-bold">No products match these filters</p><p className="text-sm text-brand-muted">Try removing a filter or searching a different word.</p><button onClick={() => setSp({}, { replace: true })} className="btn-primary mt-5">Clear filters</button></div>) : <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>}</div></div>
    <AnimatePresence>{drawer && (<><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-brand-ink/40" />
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'tween', duration: 0.25 }} className="fixed inset-x-0 bottom-0 z-[80] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6">
        <div className="mb-5 flex items-center justify-between"><h2 className="text-xl">Filters</h2><button onClick={() => setDrawer(false)} aria-label="Close filters"><X /></button></div>{Filters}<button onClick={() => setDrawer(false)} className="btn-primary mt-6 w-full">Show {list.length} products</button></motion.div></>)}</AnimatePresence>
  </div>);
}
