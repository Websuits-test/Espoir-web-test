import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
export default function Wishlist() {
  const { ids } = useWishlist(); const list = products.filter((p) => ids.includes(p.id));
  return (<div className="container-x py-10"><h1 className="text-3xl text-brand-dark">Your wishlist</h1>
    {list.length === 0 ? <div className="mt-8 grid place-items-center rounded-3xl bg-brand-soft p-14 text-center"><Heart className="text-sky-400" size={40} /><p className="mt-3 font-bold">No saved products yet</p><p className="text-sm text-brand-muted">Tap the heart on any product to save it here.</p><Link to="/shop" className="btn-primary mt-5">Browse products</Link></div> :
      <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>}</div>);
}
