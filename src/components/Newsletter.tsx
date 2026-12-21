import { useState } from 'react';
import { Mail, Check } from 'lucide-react';
export default function Newsletter() {
  const [email, setEmail] = useState(''); const [state, setState] = useState<'idle' | 'ok' | 'err'>('idle');
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setState('err'); /* TODO: POST to your newsletter provider */ setState('ok'); };
  return (
    <section className="section"><div className="container-x"><div className="rounded-[2rem] bg-brand-light px-6 py-12 text-center sm:px-12">
      <Mail className="mx-auto text-brand-dark" /><h2 className="mt-3 text-3xl text-brand-dark">Stay Connected with ESPOIR</h2>
      <p className="mx-auto mt-2 max-w-md text-brand-muted">New arrivals, care tips and offers – only when we have something useful to say.</p>
      {state === 'ok' ? <p className="mt-6 inline-flex items-center gap-2 font-bold text-brand-dark"><Check size={18} /> Thanks! (Demo: sign-up not saved yet)</p> : (
        <form onSubmit={submit} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row" noValidate><input className="input" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState('idle'); }} placeholder="Your email address" aria-label="Email address" /><button className="btn-primary shrink-0">Subscribe</button></form>)}
      {state === 'err' && <p className="mt-2 text-sm text-rose-600">Please enter a valid email address.</p>}
    </div></div></section>
  );
}
