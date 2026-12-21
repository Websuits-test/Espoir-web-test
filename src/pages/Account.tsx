import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User as UserIcon, Package, MapPin, Heart, Settings, LogOut, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../utils/storage';
import { orderService } from '../services/orders';
import { products } from '../data/products';
import { formatINR } from '../utils/currency';
import { Address } from '../types/user';
import { Order } from '../types/order';
const tabs = [{ id: 'profile', t: 'My Profile', i: UserIcon }, { id: 'orders', t: 'My Orders', i: Package }, { id: 'addresses', t: 'Saved Addresses', i: MapPin }, { id: 'settings', t: 'Account Settings', i: Settings }];
const steps = ['Processing', 'Shipped', 'Out for delivery', 'Delivered'];
function Orders() {
  const [orders, setOrders] = useState<Order[] | null>(null); const [err, setErr] = useState('');
  useEffect(() => { orderService.list().then(setOrders).catch(() => setErr('We could not load your orders. Please try again.')); }, []);
  if (err) return <p role="alert" className="rounded-2xl bg-rose-50 p-5 text-sm font-semibold text-rose-700">{err}</p>;
  if (!orders) return <p className="text-brand-muted">Loading orders…</p>;
  if (!orders.length) return <div className="rounded-3xl bg-brand-soft p-10 text-center"><Package className="mx-auto text-sky-400" size={36} /><p className="mt-3 font-bold">No orders yet</p><p className="text-sm text-brand-muted">Orders you place will appear here.</p><Link to="/shop" className="btn-primary mt-5">Start shopping</Link></div>;
  return <ul className="space-y-4">{orders.map((o) => (<li key={o.id} className="rounded-3xl border border-slate-100 p-5"><div className="flex justify-between text-sm"><b>Order #{o.id}</b><span className="text-brand-muted">{new Date(o.placedAt).toLocaleDateString('en-IN')} · {formatINR(o.total)}</span></div>
    <p className="mt-1 text-xs text-brand-muted">{o.items.map((i) => products.find((p) => p.id === i.productId)?.name).filter(Boolean).join(', ')}</p>
    {o.local && <p className="mt-2 text-[11px] font-bold text-amber-700">Demo order – saved on this device only</p>}
    <ol className="mt-4 grid grid-cols-4 gap-2 text-center text-[11px] font-bold">{steps.map((s, i) => <li key={s} className={i <= steps.indexOf(o.status) ? 'text-brand-dark' : 'text-slate-300'}><span className={`mx-auto mb-1 block h-2 rounded-full ${i <= steps.indexOf(o.status) ? 'bg-sky-400' : 'bg-slate-200'}`} />{s}</li>)}</ol></li>))}</ul>;
}
function Addresses() {
  const [list, setList] = useLocalStorage<Address[]>('shcare:addresses', []);
  const [f, setF] = useState({ label: 'Home', name: '', phone: '', line1: '', city: '', state: '', pincode: '' }); const [err, setErr] = useState('');
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!f.name || !f.line1 || !f.city || !/^\d{6}$/.test(f.pincode) || !/^[6-9]\d{9}$/.test(f.phone)) return setErr('Fill all fields with a valid 10-digit mobile and 6-digit pincode.'); setList([...list, { ...f, id: String(Date.now()) }]); setF({ ...f, name: '', phone: '', line1: '', city: '', state: '', pincode: '' }); setErr(''); };
  const up = (k: keyof typeof f, ph: string) => <input className="input" placeholder={ph} aria-label={ph} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />;
  return (<div className="space-y-6">{list.length === 0 ? <p className="rounded-2xl bg-brand-soft p-5 text-sm text-brand-muted">No saved addresses yet. Add one below.</p> :
    <ul className="grid gap-4 sm:grid-cols-2">{list.map((a) => <li key={a.id} className="rounded-2xl border border-slate-100 p-4 text-sm"><b>{a.label} · {a.name}</b><p className="text-brand-muted">{a.line1}, {a.city}, {a.state} {a.pincode}</p><p className="text-brand-muted">{a.phone}</p><button onClick={() => setList(list.filter((x) => x.id !== a.id))} className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-rose-600"><Trash2 size={13} />Remove</button></li>)}</ul>}
    <form onSubmit={add} className="grid gap-3 rounded-3xl border border-slate-100 p-5 sm:grid-cols-2" noValidate><h3 className="font-sans font-extrabold sm:col-span-2">Add new address</h3>{up('label', 'Label (Home, Work)')}{up('name', 'Full name')}{up('phone', 'Mobile number')}{up('pincode', 'Pincode')}<div className="sm:col-span-2">{up('line1', 'Address')}</div>{up('city', 'City')}{up('state', 'State')}{err && <p role="alert" className="text-sm font-semibold text-rose-600 sm:col-span-2">{err}</p>}<button className="btn-primary sm:col-span-2">Save address</button></form></div>);
}
export default function Account() {
  const { user, logout } = useAuth(); const [sp, setSp] = useSearchParams(); const nav = useNavigate(); const tab = sp.get('tab') || 'profile';
  if (!user) return null;
  return (<div className="container-x py-10"><h1 className="text-3xl text-brand-dark">Hello, {user.name.split(' ')[0]}</h1>
    {user.demo && <p className="mt-2 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Demo mode – not a real account</p>}
    <div className="mt-8 grid gap-8 lg:grid-cols-[250px_1fr]"><aside className="flex gap-2 overflow-x-auto lg:flex-col">
      {tabs.map((t) => <button key={t.id} onClick={() => setSp({ tab: t.id })} className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold ${tab === t.id ? 'bg-brand-light text-brand-dark' : 'hover:bg-brand-soft'}`}><t.i size={17} />{t.t}</button>)}
      <Link to="/wishlist" className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold hover:bg-brand-soft"><Heart size={17} />Wishlist</Link>
      <button onClick={async () => { await logout(); nav('/'); }} className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-rose-600 hover:bg-rose-50"><LogOut size={17} />Logout</button></aside>
      <div>{tab === 'profile' && <dl className="grid gap-4 rounded-3xl border border-slate-100 p-6 sm:grid-cols-2">{[['Name', user.name], ['Email', user.email], ['Mobile', user.mobile || '—']].map(([k, v]) => <div key={k}><dt className="text-xs font-bold text-brand-muted">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>}
        {tab === 'orders' && <Orders />}{tab === 'addresses' && <Addresses />}
        {tab === 'settings' && <div className="space-y-3 rounded-3xl border border-slate-100 p-6 text-sm"><p className="font-bold">Account settings</p><p className="text-brand-muted">Password change and profile editing will be available once your backend is connected (see README).</p></div>}</div></div></div>);
}
