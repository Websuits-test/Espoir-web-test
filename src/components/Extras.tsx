import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { site } from '../data/site';

export default function Extras() {
  const { scrollYProgress } = useScroll(); const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 700); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  return (<>
    <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-brand-dark to-sky-400" />
    <div className="fixed bottom-20 right-4 z-40 flex flex-col items-center gap-3 lg:bottom-6">
      <AnimatePresence>{show && (
        <motion.button initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="grid h-11 w-11 place-items-center rounded-full bg-white text-brand-dark shadow-lift hover:bg-brand-light"><ArrowUp size={18} /></motion.button>)}</AnimatePresence>
      {site.whatsapp && (
        <motion.a initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: 'spring' }} whileHover={{ scale: 1.08 }} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift"><MessageCircle size={24} /></motion.a>)}
    </div>
  </>);
}
