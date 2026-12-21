import { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '../services/auth';
import { isDemo } from '../services/api';
import AuthShell from './AuthShell';
export default function ForgotPassword() {
  const [email, setEmail] = useState(''); const [done, setDone] = useState(false); const [err, setErr] = useState('');
  const submit = async (e: React.FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email address.'); try { await authService.forgotPassword(email); setDone(true); setErr(''); } catch (x) { setErr(x instanceof Error ? x.message : 'Something went wrong.'); } };
  return (<AuthShell title="Reset your password" sub="Enter your email and we will send a reset link.">
    {done ? <p className="rounded-xl bg-brand-light p-4 text-sm font-semibold text-brand-dark">{isDemo ? 'Demo mode: no email was sent because no backend is connected.' : 'If that email has an account, a reset link is on its way.'}</p> :
      <form onSubmit={submit} className="space-y-4" noValidate><input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />{err && <p role="alert" className="text-sm font-semibold text-rose-600">{err}</p>}<button className="btn-primary w-full">Send reset link</button></form>}
    <p className="mt-5 text-center text-sm"><Link to="/login" className="font-bold text-brand-dark">Back to login</Link></p></AuthShell>);
}
