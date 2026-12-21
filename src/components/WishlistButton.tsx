import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '../context/WishlistContext';
export default function WishlistButton({ id, className = '' }: { id: string; className?: string }) {
  const { has, toggle } = useWishlist(); const on = has(id);
  return (
    <motion.button whileTap={{ scale: 0.8 }} onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(id); }} aria-pressed={on} aria-label={on ? 'Remove from wishlist' : 'Add to wishlist'}
      className={`grid h-10 w-10 place-items-center rounded-full bg-white/95 shadow-soft transition hover:scale-105 ${className}`}>
      <Heart size={18} className={on ? 'fill-rose-500 text-rose-500' : 'text-brand-muted'} />
    </motion.button>
  );
}
