import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart, FREE_SHIPPING_ABOVE } from '../context/CartContext';
import { products } from '../data/products';
import { formatINR } from '../utils/currency';
import ProductImage from './ProductImage';
export function CartLine({ item }: { item: ReturnType<typeof useCart>['items'][number] }) {
  const { setQty, remove, updateVariant } = useCart();
  const p = products.find((x) => x.id === item.productId); if (!p) return null;
  const hex = p.colors.find((c) => c.name === item.color)?.hex;
  return (
    <li className="flex gap-3 py-4">
      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"><ProductImage product={p} color={hex} /></div>
      <div className="flex-1 text-sm">
        <Link to={`/product/${p.slug}`} className="font-bold leading-snug hover:text-brand-dark">{p.name}</Link>
        {item.compression && <p className="text-xs text-brand-muted">{item.compression}</p>}
        <div className="mt-1.5 flex flex-wrap gap-2">
          <select aria-label="Size" value={item.size} onChange={(e) => updateVariant(item.key, { size: e.target.value })} className="rounded-lg border border-slate-200 px-2 py-1 text-xs">{p.sizes.map((s) => <option key={s}>{s}</option>)}</select>
          <select aria-label="Color" value={item.color} onChange={(e) => updateVariant(item.key, { color: e.target.value })} className="rounded-lg border border-slate-200 px-2 py-1 text-xs">{p.colors.map((c) => <option key={c.name}>{c.name}</option>)}</select>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center rounded-full border border-slate-200">
            <button aria-label="Decrease quantity" onClick={() => setQty(item.key, item.qty - 1)} className="grid h-8 w-8 place-items-center"><Minus size={14} /></button>
            <span className="w-6 text-center font-bold">{item.qty}</span>
            <button aria-label="Increase quantity" onClick={() => setQty(item.key, item.qty + 1)} className="grid h-8 w-8 place-items-center"><Plus size={14} /></button>
          </div><b className="text-brand-dark">{formatINR(p.price * item.qty)}</b>
        </div>
      </div>
      <button aria-label="Remove item" onClick={() => remove(item.key)} className="self-start p-1 text-brand-muted hover:text-rose-500"><Trash2 size={16} /></button>
    </li>
  );
}
export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, items, subtotal, shipping, total, count } = useCart();
  const close = () => setDrawerOpen(false); const left = Math.max(0, FREE_SHIPPING_ABOVE - subtotal);
  return (
    <AnimatePresence>
      {drawerOpen && (<>
        <motion.div key="bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} className="fixed inset-0 z-[70] bg-brand-ink/40" />
        <motion.aside key="panel" role="dialog" aria-label="Shopping cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.28 }} className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-white shadow-lift">
          <div className="flex items-center justify-between border-b border-slate-100 p-5"><h2 className="text-xl">Your Cart ({count})</h2><button onClick={close} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-brand-light"><X size={18} /></button></div>
          {items.length === 0 ? (
            <div className="grid flex-1 place-items-center p-8 text-center"><div><ShoppingBag className="mx-auto text-sky-400" size={42} /><p className="mt-3 font-bold">Your cart is empty</p><p className="mt-1 text-sm text-brand-muted">Add a product to see it here.</p><Link to="/shop" onClick={close} className="btn-primary mt-5">Browse products</Link></div></div>
          ) : (<>
            <div className="flex-1 overflow-y-auto px-5"><p className="mt-4 rounded-xl bg-brand-soft p-3 text-xs font-semibold text-brand-dark">{left > 0 ? `Add ${formatINR(left)} more for free shipping` : 'You have free shipping 🎉'}</p><ul className="divide-y divide-slate-100">{items.map((i) => <CartLine key={i.key} item={i} />)}</ul></div>
            <div className="space-y-2 border-t border-slate-100 p-5 text-sm">
              <div className="flex justify-between text-brand-muted"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
              <div className="flex justify-between text-brand-muted"><span>Shipping</span><span>{shipping ? formatINR(shipping) : 'Free'}</span></div>
              <div className="flex justify-between text-base font-extrabold"><span>Total</span><span>{formatINR(total)}</span></div>
              <div className="grid grid-cols-2 gap-3 pt-2"><Link to="/cart" onClick={close} className="btn-ghost">View Cart</Link><Link to="/checkout" onClick={close} className="btn-primary">Checkout</Link></div>
            </div></>)}
        </motion.aside></>)}
    </AnimatePresence>
  );
}
