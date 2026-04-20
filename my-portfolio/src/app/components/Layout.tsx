import { Outlet, useLocation } from "react-router";
import { Navigation } from "./Navigation";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Layout() {
  const location = useLocation();
  const [overlayImage, setOverlayImage] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Navigation
        setOverlayImage={setOverlayImage}
        currentCategory={location.pathname}
      />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="pt-20">
        <Outlet context={{ overlayImage, setOverlayImage }} />
      </motion.main>
    </div>
  );
}
