import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orders';
import { isDemo } from '../services/api';
import { products } from '../data/products';
import { formatINR } from '../utils/currency';
import { Summary } from './Cart';
import { Order } from '../types/order';

export default function Checkout() {
  const { items, subtotal, shipping, discount, total, clear } = useCart(); const { user } = useAuth();
  const [f, setF] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.mobile || '', line1: '', city: '', state: '', pincode: '' });
  const [errs, setErrs] = useState<Record<string, string>>({}); const [busy, setBusy] = useState(false); const [fail, setFail] = useState(''); const [done, setDone] = useState<Order | null>(null);

  if (done) return (<div className="container-x grid place-items-center py-24 text-center"><CheckCircle2 size={52} className="text-emerald-500" /><h1 className="mt-4 text-3xl text-brand-dark">Order placed</h1><p className="mt-2 text-brand-muted">Your order number is <b className="text-brand-ink">#{done.id}</b>.</p>
    {done.local && <p className="mt-3 max-w-md rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">Demo mode: this order is saved on this device only. No backend is connected, so the store has not received it.</p>}
    <div className="mt-6 flex gap-3"><Link to="/account?tab=orders" className="btn-primary">View my orders</Link><Link to="/shop" className="btn-ghost">Continue shopping</Link></div></div>);
  if (!items.length) return <div className="container-x py-24 text-center"><h1 className="text-3xl">Nothing to check out</h1><Link to="/shop" className="btn-primary mt-6">Browse products</Link></div>;

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = 'Enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email';
    if (!/^[6-9]\d{9}$/.test(f.phone)) e.phone = 'Enter a 10-digit Indian mobile number';
    if (f.line1.trim().length < 5) e.line1 = 'Enter your full address';
    if (!f.city.trim()) e.city = 'Enter your city'; if (!f.state.trim()) e.state = 'Enter your state';
    if (!/^\d{6}$/.test(f.pincode)) e.pincode = 'Enter a 6-digit pincode';
    setErrs(e); return !Object.keys(e).length;
  };
  const place = async (ev: React.FormEvent) => {
    ev.preventDefault(); setFail(''); if (!validate()) return; setBusy(true);
    try {
      const o = await orderService.place({ items, email: f.email, subtotal, shipping, discount, total, address: { name: f.name, phone: f.phone, line1: f.line1, city: f.city, state: f.state, pincode: f.pincode } });
      clear(); setDone(o);
    } catch (e) { setFail(e instanceof Error ? e.message : 'Something went wrong. Please try again.'); } finally { setBusy(false); }
  };
  const inp = (k: keyof typeof f, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (<label className="block text-sm font-bold">{label}<input {...props} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={`input mt-1.5 font-normal ${errs[k] ? '!border-rose-400' : ''}`} />{errs[k] && <span className="mt-1 block text-xs font-semibold text-rose-600">{errs[k]}</span>}</label>);

  return (<form onSubmit={place} noValidate className="container-x py-10"><h1 className="text-3xl text-brand-dark">Checkout</h1>
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_400px]"><div className="space-y-8">
      <section className="rounded-3xl border border-slate-100 p-6"><h2 className="mb-4 text-xl">Customer details</h2><div className="grid gap-4 sm:grid-cols-2">{inp('name', 'Full name', { autoComplete: 'name' })}{inp('phone', 'Mobile number', { inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}<div className="sm:col-span-2">{inp('email', 'Email', { type: 'email', autoComplete: 'email' })}</div></div></section>
      <section className="rounded-3xl border border-slate-100 p-6"><h2 className="mb-4 text-xl">Delivery address</h2><div className="grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2">{inp('line1', 'Address (house, street, area)', { autoComplete: 'street-address' })}</div>{inp('city', 'City')}{inp('state', 'State')}{inp('pincode', 'Pincode', { inputMode: 'numeric', maxLength: 6 })}</div></section>
    </div>
    <div className="space-y-4"><div className="rounded-3xl border border-slate-100 p-5"><h2 className="mb-3 text-xl">Your items</h2><ul className="space-y-2 text-sm">{items.map((i) => { const p = products.find((x) => x.id === i.productId)!; return <li key={i.key} className="flex justify-between gap-3"><span>{p.name} <span className="text-brand-muted">({i.size}, {i.color}) × {i.qty}</span></span><b>{formatINR(p.price * i.qty)}</b></li>; })}</ul></div>
      <Summary />
      {isDemo && <p className="rounded-2xl bg-amber-50 p-3 text-xs font-semibold text-amber-800">Demo mode: orders are saved on this device only.</p>}
      {fail && <p role="alert" className="flex gap-2 rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-700"><AlertTriangle size={18} className="shrink-0" />{fail}</p>}
      <button disabled={busy} className="btn-primary w-full">{busy ? 'Placing order…' : `Place order · ${formatINR(total)}`}</button></div></div></form>);
}
