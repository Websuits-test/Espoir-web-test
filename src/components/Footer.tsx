import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { categories } from '../data/categories';
import { site } from '../data/site';
const col = (title: string, links: [string, string][]) => (<div><h3 className="font-sans text-sm font-extrabold text-brand-dark">{title}</h3><ul className="mt-4 space-y-2.5">{links.map(([t, to]) => <li key={t}><Link to={to} className="text-sm text-brand-muted hover:text-brand-dark">{t}</Link></li>)}</ul></div>);
export default function Footer() {
  const socials = [{ i: Instagram, l: 'Instagram' }, { i: Facebook, l: 'Facebook' }, { i: Youtube, l: 'YouTube' }, { i: MessageCircle, l: 'WhatsApp' }];
  return (
    <footer className="mt-8 border-t border-brand-dark/10 bg-brand-light pb-24 pt-14 lg:pb-10">
      <div className="container-x grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2"><Logo /><p className="mt-2 text-xs font-semibold tracking-wide text-brand-mid">Move • Recover • Live Better</p>
          <p className="mt-4 max-w-sm text-sm text-brand-muted">Medical compression and recovery garments designed for everyday comfort, with clear sizing help and friendly support.</p>
          <div className="mt-4 space-y-1 text-sm text-brand-muted">{site.email && <p>{site.email}</p>}{site.phone && <p>{site.phone}</p>}{site.address && <p>{site.address}</p>}</div>
          <div className="mt-5 flex gap-2.5">{socials.map((s) => <a key={s.l} href="#" onClick={(e) => e.preventDefault()} aria-label={s.l} className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-dark shadow-soft transition hover:bg-brand-dark hover:text-white"><s.i size={18} /></a>)}</div></div>
        {col('Company', [['Home', '/'], ['About Us', '/about'], ['Contact Us', '/contact'], ['Wishlist', '/wishlist']])}
        {col('Products', categories.map((c) => [c.name, `/shop?cat=${c.id}`] as [string, string]))}
        {col('Fabric Care & Legal', [['Fabric Advantage', '/fabric#advantage'], ['Fabric Range', '/fabric#range'], ['Fabric Washing', '/fabric#washing'], ['Shipping Policy', '/info/shipping'], ['Return Policy', '/info/returns'], ['Privacy Policy', '/info/privacy'], ['Terms & Conditions', '/info/terms']])}
      </div>
      <div className="container-x mt-12 border-t border-brand-dark/10 pt-6 text-center text-xs text-brand-muted">© 2026 ESPOIR. All Rights Reserved.</div>
    </footer>
  );
}
