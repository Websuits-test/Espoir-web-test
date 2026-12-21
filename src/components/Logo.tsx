import { Link } from 'react-router-dom';
export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="ESPOIR home">
      <img src={`${import.meta.env.BASE_URL}logo-mark.png`} alt="" className="h-9 w-auto" />
      <span className="text-xl font-extrabold tracking-[.22em] text-brand-dark">ESPOIR</span>
    </Link>
  );
}
