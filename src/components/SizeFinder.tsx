import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ruler } from 'lucide-react';
import { sizeChart } from '../data/sizes';

const pick = (v: number, key: 'ankle' | 'calf') => sizeChart.find((r) => v >= r[key][0] && v <= r[key][1])?.size;

export default function SizeFinder() {
  const [ankle, setAnkle] = useState(''); const [calf, setCalf] = useState(''); const [res, setRes] = useState<{ ok: boolean; text: string } | null>(null);
  const run = (e: React.FormEvent) => {
    e.preventDefault(); const a = Number(ankle), c = Number(calf);
    if (!a || !c || a < 10 || a > 50 || c < 20 || c > 90) return setRes({ ok: false, text: 'Please enter your ankle and calf measurements in cm (for example 22 and 38).' });
    const sa = pick(a, 'ankle'), sc = pick(c, 'calf');
    if (!sa || !sc) return setRes({ ok: false, text: 'Your measurements fall outside our sample chart. Please contact us for help choosing a size.' });
    if (sa === sc) return setRes({ ok: true, text: `Suggested size: ${sa}` });
    setRes({ ok: true, text: `Your measurements sit between ${sa} and ${sc}. Please contact us before ordering, or ask your doctor or pharmacist.` });
  };
  return (
    <div className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-soft sm:p-8">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-light text-brand-dark"><Ruler size={20} /></span><h3 className="text-2xl text-brand-dark">Size finder</h3></div>
      <p className="mt-2 text-sm text-brand-muted">Measure in the morning, then enter your measurements. Uses our sample size chart.</p>
      <form onSubmit={run} className="mt-5 grid gap-3 sm:grid-cols-2" noValidate>
        <label className="text-sm font-bold">Ankle (cm)<input className="input mt-1.5 font-normal" inputMode="decimal" value={ankle} onChange={(e) => setAnkle(e.target.value)} placeholder="e.g. 22" /></label>
        <label className="text-sm font-bold">Calf – widest part (cm)<input className="input mt-1.5 font-normal" inputMode="decimal" value={calf} onChange={(e) => setCalf(e.target.value)} placeholder="e.g. 38" /></label>
        <button className="btn-primary sm:col-span-2">Find my size</button>
      </form>
      {res && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl p-4 text-sm font-semibold ${res.ok ? 'bg-brand-light text-brand-dark' : 'bg-amber-50 text-amber-800'}`}>{res.text}{res.ok && res.text.startsWith('Suggested') && <Link to="/shop" className="ml-2 underline">Shop now</Link>}</motion.div>}
    </div>
  );
}
