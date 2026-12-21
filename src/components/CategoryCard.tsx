import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Category } from '../types/product';
export default function CategoryCard({ cat }: { cat: Category }) {
  const shape = { leg: 'M38 8H62L60 70Q65 110 58 140Q56 150 66 153Q71 157 56 157H40Q33 157 40 140Q36 100 40 70Z', pantyhose: 'M24 8H76L73 42L67 150Q66 157 56 157H52L50 52L48 157H44Q34 157 34 150L27 42Z', garment: 'M26 20Q50 4 74 20L84 62L72 72V142H28V72L16 62Z', sleeve: 'M32 8H68L65 56Q71 104 62 152H38Q29 104 35 56Z', sheet: 'M24 36H76Q84 36 84 44V122Q84 130 76 130H24Q16 130 16 122V44Q16 36 24 36Z' }[cat.shape];
  return (
    <motion.div whileHover={{ y: -4 }} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft hover:shadow-lift">
      <Link to={`/shop?cat=${cat.id}`} className="block">
        <div className="grid h-44 place-items-center" style={{ background: cat.tint }}><svg viewBox="0 0 100 165" className="h-36 drop-shadow-[0_10px_12px_rgba(27,47,75,.2)]"><path d={shape} fill="#6B80A3" opacity=".85" /><path d={shape} fill="#1B2F4B" opacity=".12" transform="translate(3 3)" /></svg></div>
        <div className="p-5"><h3 className="text-lg font-semibold leading-snug">{cat.name}</h3><p className="mt-1 text-sm text-brand-muted">{cat.blurb}</p><span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-dark">Explore Category <ArrowRight size={16} /></span></div>
      </Link>
    </motion.div>
  );
}
