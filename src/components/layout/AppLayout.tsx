import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Toast from '../Toast';

export default function AppLayout() {
  const location = useLocation();
  const isTracking = location.pathname.startsWith('/tracking');

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Toast />
      {!isTracking && <Navbar />}
      
      <main className={`flex-grow ${!isTracking ? 'pt-0' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {!isTracking && <Footer />}
    </div>
  );
}
