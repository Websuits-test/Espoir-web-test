import { ReactNode } from 'react';
import { isDemo } from '../services/api';
export default function AuthShell({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (<div className="grid min-h-[70vh] place-items-center bg-brand-soft px-4 py-12"><div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-lift sm:p-9">
    <h1 className="text-3xl text-brand-dark">{title}</h1><p className="mt-1 text-sm text-brand-muted">{sub}</p>
    {isDemo && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-800">Demo mode: no backend is connected, so accounts are not real and passwords are not checked. Connect your API (see README) to enable real sign-in.</p>}
    <div className="mt-6">{children}</div></div></div>);
}
