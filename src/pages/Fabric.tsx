import { Check, X } from 'lucide-react';
import Reveal from '../components/Reveal';
import { fabricAdvantages, fabricRange, washSteps, washDont } from '../data/fabric';

export default function Fabric() {
  return (<div>
    <section className="bg-brand-soft py-14"><div className="container-x max-w-3xl"><h1 className="text-4xl text-brand-dark sm:text-5xl">Fabric Care</h1><p className="mt-4 text-lg text-brand-muted">What our garments are made from, and how to look after them so they stay comfortable and supportive.</p><p className="mt-3 inline-block rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">Sample content – replace with your verified fabric details.</p></div></section>

    <section id="advantage" className="section"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Fabric Advantage</h2><p className="mt-2 max-w-2xl text-brand-muted">Fabric is chosen to feel comfortable, last well and move with you.</p></Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{fabricAdvantages.map((f, i) => <Reveal key={f.t} delay={(i % 3) * 0.08}><div className="h-full rounded-3xl border border-slate-100 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand-dark"><f.i size={22} /></span><h3 className="mt-4 text-lg">{f.t}</h3><p className="mt-1 text-sm leading-relaxed text-brand-muted">{f.d}</p></div></Reveal>)}</div></div></section>

    <section id="range" className="section bg-brand-soft"><div className="container-x"><Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Fabric Range</h2><p className="mt-2 max-w-2xl text-brand-muted">A few of the knits used across our products.</p></Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">{fabricRange.map((f, i) => <Reveal key={f.t} delay={i * 0.08}><div className="h-full rounded-3xl bg-white p-6 shadow-soft"><div className="mb-4 h-24 rounded-2xl" style={{ background: ['#E8CDB5', '#9FB0CC', '#D3DCEA'][i], backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.25) 0 2px, transparent 2px 8px)' }} /><h3 className="text-lg">{f.t}</h3><p className="mt-1 text-sm text-brand-muted">{f.d}</p></div></Reveal>)}</div></div></section>

    <section id="washing" className="section"><div className="container-x grid gap-10 lg:grid-cols-2">
      <Reveal><h2 className="text-3xl text-brand-dark sm:text-4xl">Fabric Washing</h2><p className="mt-2 text-brand-muted">Gentle care keeps the elastic fresh and the fit consistent.</p>
        <ol className="mt-6 space-y-4">{washSteps.map((s, i) => <li key={s} className="flex gap-4"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-dark text-sm font-bold text-white">{i + 1}</span><p className="pt-1.5 text-sm">{s}</p></li>)}</ol></Reveal>
      <Reveal delay={0.1}><div className="rounded-3xl bg-brand-light p-7"><h3 className="text-xl text-brand-dark">Please avoid</h3><ul className="mt-4 space-y-3">{washDont.map((d) => <li key={d} className="flex items-center gap-3 text-sm font-semibold"><X size={18} className="shrink-0 text-rose-500" />{d}</li>)}</ul>
        <h3 className="mt-7 text-xl text-brand-dark">Good habits</h3><ul className="mt-4 space-y-3">{['Keep a spare pair to rotate', 'Check the care label on each product', 'Replace garments when they lose their stretch'].map((d) => <li key={d} className="flex items-center gap-3 text-sm font-semibold"><Check size={18} className="shrink-0 text-emerald-500" />{d}</li>)}</ul></div></Reveal></div></section>
  </div>);
}
