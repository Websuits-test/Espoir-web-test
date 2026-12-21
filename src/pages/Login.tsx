import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthShell from './AuthShell';
export default function Login() {
  const { login } = useAuth(); const nav = useNavigate();
  const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email) || pw.length < 6) return setErr('Enter a valid email and a password of at least 6 characters.');
    setBusy(true); setErr('');
    try { await login(email, pw); nav('/account'); } catch (x) { setErr(x instanceof Error ? x.message : 'Could not sign in.'); } finally { setBusy(false); }
  };
  return (<AuthShell title="Welcome back" sub="Log in to see your orders, wishlist and saved addresses."><form onSubmit={submit} className="space-y-4" noValidate>
    <input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" autoComplete="email" />
    <input className="input" type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Password" autoComplete="current-password" />
    {err && <p role="alert" className="text-sm font-semibold text-rose-600">{err}</p>}
    <button disabled={busy} className="btn-primary w-full">{busy ? 'Logging in…' : 'Login'}</button>
    <div className="flex justify-between text-sm"><Link to="/forgot-password" className="font-bold text-brand-dark">Forgot password?</Link><Link to="/register" className="font-bold text-brand-dark">Create account</Link></div></form></AuthShell>);
}
