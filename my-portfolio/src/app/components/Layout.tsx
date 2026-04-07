import { Outlet, useLocation } from 'react-router';
import { Navigation } from './Navigation';
import { motion, AnimatePresence } from 'motion/react';

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentCategory={location.pathname} />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="pt-20"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
