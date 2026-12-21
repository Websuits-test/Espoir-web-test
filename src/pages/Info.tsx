import { Link, useParams } from 'react-router-dom';
import { policyPages } from '../data/navigation';
export default function Info() {
  const { page = '' } = useParams(); const d = policyPages[page];
  if (!d) return <div className="container-x py-24 text-center"><h1 className="text-3xl">Page not found</h1><Link to="/" className="btn-primary mt-6">Go home</Link></div>;
  return <div className="container-x max-w-3xl py-14"><h1 className="text-4xl text-brand-dark">{d.title}</h1><div className="mt-6 space-y-3 text-brand-muted">{d.body.map((t) => <p key={t}>{t}</p>)}</div></div>;
}
