import { Link } from 'react-router-dom';
export default function NotFound() { return <div className="container-x py-24 text-center"><h1 className="text-5xl text-brand-dark">404</h1><p className="mt-2 text-brand-muted">We could not find that page.</p><Link to="/" className="btn-primary mt-6">Back to home</Link></div>; }
