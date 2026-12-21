import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { Product } from '../types/product';
import { formatINR } from '../utils/currency';
import ProductImage from './ProductImage';
import QuickView from './QuickView';
import Reveal from './Reveal';

export default function FeatureBlock({ product: p, flip = false }: { product: Product; flip?: boolean }) {
  const [qv, setQv] = useState(false);
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <Reveal className={flip ? 'lg:order-2' : ''}><Link to={`/product/${p.slug}`} className="block aspect-square overflow-hidden rounded-[2rem] shadow-soft"><ProductImage product={p} className="transition duration-700 hover:scale-105" /></Link></Reveal>
      <Reveal delay={0.1}>
        <h3 className="text-2xl text-brand-dark sm:text-3xl">{p.name}</h3>
        <div className="mt-4 flex flex-wrap gap-2">{p.pressure && <span className="rounded-full bg-brand-light px-3.5 py-1.5 text-sm font-bold text-brand-dark">{p.pressure} pressure</span>}{p.grade && <span className="rounded-full bg-brand-dark px-3.5 py-1.5 text-sm font-bold text-white">Compression {p.grade}</span>}</div>
        <p className="mt-4 text-sm font-bold text-brand-mid">Best for: <span className="font-semibold">{p.bestFor}</span></p>
        <p className="mt-3 leading-relaxed text-brand-muted">{p.description}</p>
        <ul className="mt-4 space-y-2 text-sm">{p.details.map((d) => <li key={d} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-sky-500" />{d}</li>)}</ul>
        <p className="mt-5 text-2xl font-extrabold text-brand-dark">{formatINR(p.price)}</p>
        <div className="mt-4 flex flex-wrap gap-3"><Link to={`/product/${p.slug}`} className="btn-ghost">Read more</Link><button onClick={() => setQv(true)} className="btn-primary">Add to Cart</button></div>
        {createPortal(<AnimatePresence>{qv && <QuickView product={p} onClose={() => setQv(false)} />}</AnimatePresence>, document.body)}
      </Reveal>
    </div>
  );
}
