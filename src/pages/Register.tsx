import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from './AuthShell';
export default function Register() {
  const { register } = useAuth(); const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', mobile: '', password: '', confirm: '' }); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const up = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr('Enter your full name.');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return setErr('Enter a valid email address.');
    if (!/^[6-9]\d{9}$/.test(f.mobile)) return setErr('Enter a 10-digit Indian mobile number.');
    if (f.password.length < 8) return setErr('Password must be at least 8 characters.');
    if (f.password !== f.confirm) return setErr('Passwords do not match.');
    setBusy(true); setErr('');
    try { await register({ name: f.name.trim(), email: f.email, mobile: f.mobile, password: f.password }); nav('/account'); } catch (x) { setErr(x instanceof Error ? x.message : 'Could not create account.'); } finally { setBusy(false); }
  };
  return (<AuthShell title="Create your account" sub="Save addresses, track orders and keep a wishlist."><form onSubmit={submit} className="space-y-4" noValidate>
    <input className="input" placeholder="Full name" value={f.name} onChange={up('name')} aria-label="Full name" autoComplete="name" />
    <input className="input" type="email" placeholder="Email address" value={f.email} onChange={up('email')} aria-label="Email" autoComplete="email" />
    <input className="input" inputMode="numeric" maxLength={10} placeholder="Mobile number" value={f.mobile} onChange={up('mobile')} aria-label="Mobile number" autoComplete="tel" />
    <input className="input" type="password" placeholder="Password (8+ characters)" value={f.password} onChange={up('password')} aria-label="Password" autoComplete="new-password" />
    <input className="input" type="password" placeholder="Confirm password" value={f.confirm} onChange={up('confirm')} aria-label="Confirm password" autoComplete="new-password" />
    {err && <p role="alert" className="text-sm font-semibold text-rose-600">{err}</p>}
    <button disabled={busy} className="btn-primary w-full">{busy ? 'Creating account…' : 'Sign Up'}</button>
    <p className="text-center text-sm">Already have an account? <Link to="/login" className="font-bold text-brand-dark">Login</Link></p></form></AuthShell>);
}
