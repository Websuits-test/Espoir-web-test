import { useState } from 'react';
import { Mail, Phone, MapPin, Check } from 'lucide-react';
import { site } from '../data/site';
export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', message: '' }); const [state, setState] = useState<'idle' | 'ok' | 'err'>('idle');
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 10) return setState('err'); /* TODO: POST /contact on your backend */ setState('ok'); };
  const info = [{ I: Phone, t: site.phone || 'Add your phone number in src/data/site.ts' }, { I: Mail, t: site.email || 'Add your support email in src/data/site.ts' }, { I: MapPin, t: site.address || 'Add your business address in src/data/site.ts' }];
  return (<div className="container-x grid gap-10 py-14 lg:grid-cols-2"><div><h1 className="text-4xl text-brand-dark">Contact us</h1><p className="mt-3 text-brand-muted">Questions about sizing, care or your order? Send a message and we will get back to you.</p>
    <ul className="mt-8 space-y-4 text-sm">{info.map(({ I, t }) => <li key={t} className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-brand-light text-brand-dark"><I size={17} /></span>{t}</li>)}</ul></div>
    {state === 'ok' ? <div className="grid place-items-center rounded-3xl bg-brand-soft p-10 text-center"><div><Check className="mx-auto text-emerald-500" /><p className="mt-2 font-bold">Message ready to send</p><p className="text-sm text-brand-muted">Demo: the form is not connected to a backend yet, so nothing was sent.</p></div></div> :
      <form onSubmit={submit} noValidate className="space-y-4 rounded-3xl border border-slate-100 p-6 shadow-soft"><input className="input" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-label="Name" /><input className="input" type="email" placeholder="Email address" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-label="Email" /><textarea className="input min-h-32" placeholder="How can we help?" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-label="Message" />
        {state === 'err' && <p role="alert" className="text-sm font-semibold text-rose-600">Please add your name, a valid email and a message of at least 10 characters.</p>}<button className="btn-primary w-full">Send message</button></form>}</div>);
}
