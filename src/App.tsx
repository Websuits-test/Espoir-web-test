import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Extras from './components/Extras';
import { useAuth } from './context/AuthContext';
import Home from './pages/Home';
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));
const Account = lazy(() => import('./pages/Account'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Info = lazy(() => import('./pages/Info'));
const NotFound = lazy(() => import('./pages/NotFound'));
function Private({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth();
  if (loading) return <p className="p-16 text-center text-brand-muted">Loading…</p>;
  return user ? children : <Navigate to="/login" replace />;
}
export default function App() {
  const loc = useLocation();
  useEffect(() => { if (!loc.hash) window.scrollTo(0, 0); else document.querySelector(loc.hash)?.scrollIntoView({ behavior: 'smooth' }); }, [loc.pathname, loc.hash]);
  return (
    <div className="min-h-screen pb-16 lg:pb-0">
      <Header /><CartDrawer />
      <AnimatePresence mode="wait">
        <motion.main key={loc.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <Suspense fallback={<p className="p-16 text-center text-brand-muted">Loading…</p>}>
            <Routes location={loc}>
              <Route path="/" element={<Home />} /><Route path="/shop" element={<Shop />} /><Route path="/product/:slug" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} /><Route path="/checkout" element={<Checkout />} />
              <Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /><Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/account" element={<Private><Account /></Private>} />
              <Route path="/wishlist" element={<Wishlist />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact />} />
              <Route path="/info/:page" element={<Info />} /><Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <Extras />
    </div>
  );
}
