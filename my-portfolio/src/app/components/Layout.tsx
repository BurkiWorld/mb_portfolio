import { Outlet, useLocation } from 'react-router';
import { Navigation } from './Navigation';
import { motion } from 'motion/react';
import { useEffect } from 'react';

export function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentCategory={location.pathname} />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="pt-20"
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
