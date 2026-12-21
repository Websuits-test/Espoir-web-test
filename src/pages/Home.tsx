import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck, Feather, Lock, ChevronDown, Ruler, Layers, Headphones, Star, Truck, RotateCcw, MessageCircle } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import ProductImage from '../components/ProductImage';
import Newsletter from '../components/Newsletter';
import SizeFinder from '../components/SizeFinder';
import Reveal from '../components/Reveal';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { faqs } from '../data/navigation';

const trust = [{ i: ShieldCheck, t: 'Quality Medical Garments' }, { i: Feather, t: 'Comfort-Focused Design' }, { i: Lock, t: 'Secure Shopping' }];
const why = [{ i: ShieldCheck, t: 'Quality-focused products', d: 'Each style is chosen for fit, finish and everyday durability.' }, { i: Layers, t: 'Comfortable materials', d: 'Soft, breathable knits that feel good through a long day.' }, { i: Ruler, t: 'Multiple size options', d: 'A clear size guide on every product helps you pick with confidence.' }, { i: Headphones, t: 'Customer support', d: 'Questions about size or care? Our team replies quickly.' }];
const reviews = [{ n: 'Sample Customer A', t: 'Comfortable all day and easy to put on. The size guide made ordering simple.' }, { n: 'Sample Customer B', t: 'Neat finish and soft feel. Delivery was quick.' }, { n: 'Sample Customer C', t: 'Good support for long shifts. I would reorder.' }];
const steps = [{ n: '1', t: 'Measure in the morning', d: 'Legs are least swollen early in the day, which gives the most reliable numbers.' }, { n: '2', t: 'Note ankle and calf', d: 'Use a soft tape. For thigh-high styles, measure the thigh as well.' }, { n: '3', t: 'Match to the size guide', d: 'Every product page has a size guide. Unsure? Message us before ordering.' }];
const perks = ['Free shipping above ₹999', 'Easy 7-day returns on unused items', 'Soft, breathable fabrics', 'Clear size guide on every product', 'Friendly customer support'];
const container = { hidden: {}, show: { transition: { staggerChildren: 0.11 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } } };

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (<div className="mx-auto max-w-3xl divide-y divide-slate-100 rounded-3xl border border-slate-100 bg-white shadow-soft">
    {faqs.map((f, i) => (<div key={f.q}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold">{f.q}<ChevronDown className={`shrink-0 transition ${open === i ? 'rotate-180' : ''}`} size={18} /></button>
      <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="px-5 pb-5 text-sm leading-relaxed text-brand-muted">{f.a}</p></motion.div>}</AnimatePresence></div>))}</div>);
}

export default function Home() {
  const best = products.filter((p) => p.bestSeller).slice(0, 4); const hero = [products[0], products[4], products[5]];
  return (<>
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-soft to-white">
      <motion.div animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl" />
      <motion.div animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand-light blur-2xl" />
      <div className="container-x relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="mb-4 inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-mid shadow-soft">Move • Recover • Live Better</motion.p>
          <motion.h1 variants={item} className="text-4xl leading-[1.1] text-brand-dark sm:text-5xl lg:text-6xl">Comfort, Care &amp; Confidence in Every Step.</motion.h1>
          <motion.p variants={item} className="mt-5 max-w-lg text-lg text-brand-muted">Discover premium medical compression garments designed to support your everyday comfort and wellbeing.</motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3"><Link to="/shop" className="btn-primary px-8">Shop Now</Link><button onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })} className="btn-ghost px-8">Explore Products</button></motion.div>
          <motion.ul variants={item} className="mt-10 grid gap-3 sm:grid-cols-3">{trust.map((x) => <li key={x.t} className="flex items-center gap-2.5 text-sm font-bold"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-light text-brand-dark"><x.i size={17} /></span>{x.t}</li>)}</motion.ul>
        </motion.div>
        <div className="relative mx-auto grid w-full max-w-md grid-cols-3 items-end gap-3">
          <div className="absolute inset-x-6 bottom-0 top-8 rounded-[3rem] bg-sky-200/40" />
          {hero.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}>
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }} className={`relative overflow-hidden rounded-3xl shadow-lift ${i === 1 ? 'aspect-[3/5]' : 'aspect-[3/4]'}`}><ProductImage product={p} index={i} /></motion.div>
            </motion.div>))}
        </div>
      </div>
    </section>

    <div className="overflow-hidden border-y border-slate-100 bg-brand-light/60 py-3.5" aria-hidden>
      <div className="marquee flex w-max gap-12 whitespace-nowrap text-sm font-bold text-brand-mid">{[...perks, ...perks].map((t, i) => <span key={i} className="flex items-center gap-12">{t}<span className="h-1.5 w-1.5 rounded-full bg-sky-400" /></span>)}</div>
    </div>

    <section className="section"><div className="container-x grid gap-4 sm:grid-cols-3">
      {[{ i: Truck, t: 'Free shipping above ₹999', d: 'Delivered in 3–7 business days' }, { i: RotateCcw, t: 'Easy 7-day returns', d: 'For unused, sealed items' }, { i: MessageCircle, t: 'Sizing help', d: 'Ask us before you order' }].map((x, i) => (
        <Reveal key={x.t} delay={i * 0.08}><div className="flex items-center gap-4 rounded-3xl border border-slate-100 p-5 shadow-soft"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-light text-brand-dark"><x.i size={22} /></span><div><p className="font-bold">{x.t}</p><p className="text-sm text-brand-muted">{x.d}</p></div></div></Reveal>))}
    </div></section>

    <section id="categories" className="pb-16 sm:pb-20"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Shop by category</h2><p className="mt-2 max-w-xl text-brand-muted">Find the right support for your legs, your routine and your comfort.</p></Reveal>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{categories.map((c, i) => <Reveal key={c.id} delay={(i % 3) * 0.08}><CategoryCard cat={c} /></Reveal>)}</div></div></section>

    <section className="section bg-brand-soft"><div className="container-x"><Reveal><div className="flex items-end justify-between"><h2 className="text-3xl text-brand-dark sm:text-4xl">Featured products</h2><Link to="/shop" className="text-sm font-bold text-brand-dark underline">View all</Link></div></Reveal>
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}</div></div></section>

    <section className="section"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Why choose ESPOIR?</h2></Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{why.map((w, i) => <Reveal key={w.t} delay={i * 0.08}><div className="h-full rounded-3xl border border-slate-100 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand-dark"><w.i /></span><h3 className="mt-4 text-lg">{w.t}</h3><p className="mt-1 text-sm text-brand-muted">{w.d}</p></div></Reveal>)}</div></div></section>

    <section className="section bg-brand-soft"><div className="container-x grid items-start gap-10 lg:grid-cols-2">
      <Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Not sure about your size?</h2><p className="mt-2 text-brand-muted">Three quick steps to a better fit.</p>
        <ol className="mt-7 space-y-5">{steps.map((s) => <li key={s.n} className="flex gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-dark font-bold text-white">{s.n}</span><div><p className="font-bold">{s.t}</p><p className="text-sm text-brand-muted">{s.d}</p></div></li>)}</ol></Reveal>
      <Reveal delay={0.1}><SizeFinder /></Reveal>
    </div></section>

    <section className="section bg-brand-light/60"><div className="container-x grid items-center gap-10 lg:grid-cols-2">
      <Reveal className="grid grid-cols-2 gap-4"><div className="aspect-[3/4] overflow-hidden rounded-3xl"><ProductImage product={products[1]} index={1} /></div><div className="mt-10 aspect-[3/4] overflow-hidden rounded-3xl"><ProductImage product={products[7]} index={3} /></div></Reveal>
      <Reveal delay={0.1}><h2 className="text-3xl text-brand-dark sm:text-4xl">About our brand</h2>
        <p className="mt-4 leading-relaxed text-brand-muted">ESPOIR makes compression wear approachable. We focus on comfortable fabrics, honest sizing information and helpful support, so choosing the right garment feels simple.</p>
        <p className="mt-3 leading-relaxed text-brand-muted">Our products are for general comfort and support. For any medical condition, please talk to your doctor about the right compression level.</p><Link to="/about" className="btn-primary mt-6">Our story</Link></Reveal></div></section>

    <section className="section"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Best sellers</h2></Reveal><div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{best.map((p) => <ProductCard key={p.id} product={p} />)}</div></div></section>

    <section className="section bg-brand-soft"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Customer reviews</h2><p className="mt-2 text-sm font-semibold text-amber-700">Demo reviews – replace with genuine customer reviews before launch.</p></Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map((r, i) => <Reveal key={r.n} delay={i * 0.1}><figure className="h-full rounded-3xl bg-white p-6 shadow-soft"><div className="flex gap-0.5">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={16} className="fill-amber-400 text-amber-400" />)}</div><blockquote className="mt-3 text-sm leading-relaxed">{r.t}</blockquote><figcaption className="mt-4 text-sm font-bold text-brand-dark">{r.n} <span className="font-normal text-brand-muted">(demo)</span></figcaption></figure></Reveal>)}</div></div></section>

    <Reveal><Newsletter /></Reveal>
    <section id="faq" className="section pt-0"><div className="container-x"><Reveal><h2 className="mb-8 text-center text-3xl text-brand-dark sm:text-4xl">Frequently asked questions</h2></Reveal><Reveal delay={0.08}><FAQ /></Reveal></div></section>
  </>);
}
