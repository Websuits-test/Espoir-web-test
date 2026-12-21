import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Tag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CartLine } from '../components/CartDrawer';
import { formatINR } from '../utils/currency';
export function Summary({ cta }: { cta?: boolean }) {
  const { subtotal, shipping, discount, total, coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState(''); const [msg, setMsg] = useState('');
  const row = (a: string, b: string, cls = '') => <div className={`flex justify-between ${cls}`}><span>{a}</span><span>{b}</span></div>;
  return (<div className="space-y-3 rounded-3xl bg-brand-soft p-6 text-sm"><h2 className="text-xl text-brand-dark">Order summary</h2>
    {coupon ? <p className="flex items-center justify-between rounded-xl bg-white p-3 font-bold"><span className="flex items-center gap-2"><Tag size={15} />{coupon} applied</span><button type="button" onClick={removeCoupon} aria-label="Remove coupon"><X size={15} /></button></p> :
      <div className="flex gap-2"><input value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); setMsg(applyCoupon(code) ? '' : 'That code is not valid. Try WELCOME10 (sample).'); setCode(''); } }} placeholder="Coupon code" className="input !py-2.5" aria-label="Coupon code" /><button type="button" onClick={() => { setMsg(applyCoupon(code) ? '' : 'That code is not valid. Try WELCOME10 (sample).'); setCode(''); }} className="btn-ghost !py-2.5">Apply</button></div>}
    {msg && <p className="text-xs font-semibold text-rose-600">{msg}</p>}
    {row('Subtotal', formatINR(subtotal), 'text-brand-muted')}{discount > 0 && row('Discount', `− ${formatINR(discount)}`, 'text-emerald-600')}{row('Shipping', shipping ? formatINR(shipping) : 'Free', 'text-brand-muted')}
    <div className="border-t border-sky-100 pt-3">{row('Total', formatINR(total), 'text-lg font-extrabold')}</div>
    {cta && <Link to="/checkout" className="btn-primary w-full">Proceed to checkout</Link>}</div>);
}
export default function Cart() {
  const { items, clear } = useCart();
  if (!items.length) return <div className="container-x grid place-items-center py-24 text-center"><ShoppingBag size={48} className="text-sky-400" /><h1 className="mt-4 text-3xl">Your cart is empty</h1><p className="mt-1 text-brand-muted">Browse our range and add something you like.</p><Link to="/shop" className="btn-primary mt-6">Start shopping</Link></div>;
  return (<div className="container-x py-10"><div className="flex items-center justify-between"><h1 className="text-3xl text-brand-dark">Shopping cart</h1><button onClick={clear} className="text-sm font-bold text-brand-muted hover:text-rose-600">Clear cart</button></div>
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_380px]"><ul className="divide-y divide-slate-100 rounded-3xl border border-slate-100 px-5">{items.map((i) => <CartLine key={i.key} item={i} />)}</ul><Summary cta /></div></div>);
}
