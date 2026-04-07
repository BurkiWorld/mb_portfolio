import { motion } from "motion/react";
import { Link } from "react-router";
import { Logo } from "../components/Logo";
import { ArrowRight } from "lucide-react";

export function Home() {
  const categories = [
    { path: "/photography", name: "Photography", color: "#f59e0b" },
    { path: "/webdev", name: "Web Development", color: "#3b82f6" },
    { path: "/design", name: "Design", color: "#891814" },
    { path: "/other", name: "Other Projects", color: "#10b981" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 sm:py-20">
        <div className="max-w-6xl w-full">
          <motion.div
            className="text-center space-y-6 sm:space-y-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}>
            <motion.div
              className="flex justify-center mb-6 sm:mb-8"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}>
              <Logo color="#891814" className="w-24 h-24 sm:w-32 sm:h-32" />
            </motion.div>

            <motion.h1
              className="text-4xl sm:text-5xl md:text-7xl tracking-tighter px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}>
              Creative Portfolio
            </motion.h1>

            <motion.p
              className="text-base sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}>
              Exploring creativity across multiple disciplines—photography, web
              development, design, and beyond.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-6 sm:pt-8 px-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}>
              <Link
                to="/about"
                className="w-full sm:w-auto px-8 py-3 bg-black text-white rounded-full text-sm tracking-wide hover:bg-gray-800 transition-colors text-center">
                About Me
              </Link>
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3 border border-gray-200 rounded-full text-sm tracking-wide hover:border-gray-400 transition-colors text-center">
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="px-4 sm:px-8 pb-12 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}>
            {categories.map((category, index) => (
              <motion.div
                key={category.path}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}>
                <Link to={category.path}>
                  <motion.div
                    className="group relative p-6 sm:p-8 rounded-2xl border border-gray-200 hover:border-gray-400 transition-all cursor-pointer overflow-hidden"
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}>
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                      style={{ backgroundColor: category.color }}
                    />
                    <div className="relative z-10 space-y-3 sm:space-y-4">
                      <motion.div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: category.color + "20" }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}>
                        <div
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded-full"
                          style={{ backgroundColor: category.color }}
                        />
                      </motion.div>
                      <h3 className="text-base sm:text-lg tracking-tight">
                        {category.name}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 group-hover:text-gray-900 transition-colors">
                        <span>Explore</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
