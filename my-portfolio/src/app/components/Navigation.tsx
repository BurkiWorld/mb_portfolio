import { NavLink } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Logo } from "./Logo";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import orangeBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_orange.png";
import blueBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_blau.png";
import redBeanie from "../../imports/3d_Cartoon_MB_redBeanie.png";
import greenBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_green.png";

export const categories = {
  fotografie: { name: "Fotografie", color: "#f59e0b" },
  webdev: { name: "Web Dev", color: "#3b82f6" },
  design: { name: "Design", color: "#891814" },
  other: { name: "Other", color: "#10b981" },
};

interface NavigationProps {
  currentCategory: string;
  setOverlayImage?: (image: string | null) => void;
}

export function Navigation({
  currentCategory,
  setOverlayImage,
}: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getCurrentColor = () => {
    const category = Object.entries(categories).find(([key]) =>
      window.location.pathname.includes(key),
    );
    return category ? category[1].color : "#891814";
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4">
        <div className="flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-2 sm:gap-3"
            onClick={closeMenu}>
            <Logo
              color={getCurrentColor()}
              className="w-10 h-10 sm:w-12 sm:h-12"
            />
            <motion.span
              className="text-lg sm:text-xl tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}>
              Marco Burkhardt
            </motion.span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <NavLink
              to="/fotografie"
              onMouseEnter={() =>
                setOverlayImage && setOverlayImage(orangeBeanie)
              }
              onMouseLeave={() => setOverlayImage && setOverlayImage(null)}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Fotografie
            </NavLink>
            <NavLink
              to="/webdev"
              onMouseEnter={() =>
                setOverlayImage && setOverlayImage(blueBeanie)
              }
              onMouseLeave={() => setOverlayImage && setOverlayImage(null)}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Web Dev
            </NavLink>
            <NavLink
              to="/design"
              onMouseEnter={() => setOverlayImage && setOverlayImage(redBeanie)}
              onMouseLeave={() => setOverlayImage && setOverlayImage(null)}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Design
            </NavLink>
            <NavLink
              to="/other"
              onMouseEnter={() =>
                setOverlayImage && setOverlayImage(greenBeanie)
              }
              onMouseLeave={() => setOverlayImage && setOverlayImage(null)}
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Andere
            </NavLink>
            <span className="w-px h-6 bg-gray-200" />
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Über mich
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-sm tracking-wide transition-all hover:opacity-60 ${
                  isActive ? "opacity-100" : "opacity-40"
                }`
              }>
              Kontakt
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu">
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-gray-100 bg-white">
            <div className="px-4 py-6 space-y-4 text-center">
              <NavLink
                to="/fotografie"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Fotografie
              </NavLink>
              <NavLink
                to="/webdev"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Web Dev
              </NavLink>
              <NavLink
                to="/design"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Design
              </NavLink>
              <NavLink
                to="/other"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Andere
              </NavLink>
              <div className="h-px bg-gray-200 my-2" />
              <NavLink
                to="/about"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Über mich
              </NavLink>
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-base tracking-wide transition-all ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`
                }>
                Kontakt
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
