import { motion } from "motion/react";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import orangeBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_orange.png";
import blueBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_blau.png";
import redBeanie from "../../imports/3d_Cartoon_MB_redBeanie.png";
import greenBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_green.png";

export function Home() {
  const [overlayImage, setOverlayImage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const categories = [
    {
      path: "/photography",
      name: "Photography",
      color: "#f59e0b",
      image: orangeBeanie,
    },
    { path: "/webdev", name: "Web Dev", color: "#3b82f6", image: blueBeanie },
    { path: "/design", name: "Design", color: "#a855f7", image: redBeanie },
    { path: "/other", name: "Other", color: "#10b981", image: greenBeanie },
  ];

  return (
    <div className="fixed inset-0 bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-4 sm:px-8 lg:px-16 xl:px-24 py-4 sm:py-8">
        <div className="w-full max-w-[1800px] mx-auto h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 lg:gap-8">
          {/* Title - Top on mobile, Left on desktop */}
          <div className="relative z-10 w-full lg:flex-1 flex flex-col items-center lg:items-start justify-center space-y-2 lg:space-y-6">
            <div className="space-y-0 lg:space-y-2 text-center lg:text-left">
              <motion.p
                className="text-xs lg:text-sm text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}>
                👋 Welcome to my creative space
              </motion.p>

              <h1 className="relative -mb-2 lg:mb-0">
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}>
                  Digital
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}>
                  ideation
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}>
                  creative
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}>
                  mind
                </motion.span>
              </h1>
            </div>

            <motion.div
              className="flex flex-wrap gap-2 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}>
              <Link
                to="/about"
                className="px-4 lg:px-5 py-1.5 lg:py-2 bg-black text-white rounded-full text-xs tracking-wide hover:bg-gray-800 transition-colors">
                About me
              </Link>
              <Link
                to="/contact"
                className="px-4 lg:px-5 py-1.5 lg:py-2 border-2 border-black rounded-full text-xs tracking-wide hover:bg-black hover:text-white transition-all">
                Get in touch
              </Link>
            </motion.div>
          </div>

          {/* 3D Character with Buttons - Bottom on mobile, Right on desktop */}
          <div className="relative flex-1 w-full h-full flex items-end lg:items-center justify-center pointer-events-auto pb-20 lg:pb-0">
            <div className="relative w-full max-w-[500px] lg:max-w-[700px] h-[350px] sm:h-[450px] lg:h-[700px] flex items-center justify-center">
              {/* 3D Character: redBeanie immer im Hintergrund */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ zIndex: 0 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}>
                <img
                  src={redBeanie}
                  alt="3D Character Base"
                  className="h-[300px] sm:h-[400px] lg:h-[65vh] max-h-[650px] w-auto object-contain select-none"
                  draggable={false}
                />
              </motion.div>
              {/* Overlay-Image */}
              {overlayImage && (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  style={{ zIndex: 1 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}>
                  <img
                    src={overlayImage}
                    alt="Category Overlay"
                    className="h-[300px] sm:h-[400px] lg:h-[65vh] max-h-[650px] w-auto object-contain select-none"
                    draggable={false}
                  />
                </motion.div>
              )}

              {/* Category Buttons - Positioned in arc on left side - Desktop/Tablet only */}
              {!isMobile &&
                categories.map((category, index) => {
                  const startAngle = 180 - 60;
                  const endAngle = 180 + 60;
                  const angle =
                    startAngle +
                    (endAngle - startAngle) * (index / (categories.length - 1));
                  const radius = isMobile ? 180 : 300;
                  const x = Math.cos((angle * Math.PI) / 180) * radius;
                  const y = Math.sin((angle * Math.PI) / 180) * radius;

                  return (
                    <Link
                      key={category.path}
                      to={category.path}
                      onMouseEnter={() => setOverlayImage(category.image)}
                      onMouseLeave={() => setOverlayImage(null)}
                      className="group absolute"
                      style={{
                        left: "50%",
                        top: "50%",
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      }}>
                      <motion.div
                        className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 rounded-full border-2 text-xs sm:text-sm font-medium whitespace-nowrap"
                        style={{
                          borderColor: category.color,
                          color: category.color,
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: 0.9 + index * 0.1,
                          duration: 0.15,
                        }}
                        whileHover={{
                          scale: 1.1,
                          backgroundColor: category.color,
                          color: "#ffffff",
                          transition: { duration: 0.2 },
                        }}>
                        {category.name}
                      </motion.div>
                    </Link>
                  );
                })}
            </div>

            {/* Mobile Category Buttons - Fixed at bottom */}
            {isMobile && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 flex-wrap justify-center max-w-[350px] px-4">
                {categories.map((category, index) => (
                  <Link
                    key={category.path}
                    to={category.path}
                    onClick={() => setOverlayImage(category.image)}
                    className="group">
                    <motion.div
                      className="px-4 py-2 rounded-full border-2 text-xs font-medium whitespace-nowrap"
                      style={{
                        borderColor: category.color,
                        color: category.color,
                        backgroundColor:
                          overlayImage === category.image
                            ? category.color
                            : "transparent",
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        color:
                          overlayImage === category.image
                            ? "#ffffff"
                            : category.color,
                      }}
                      transition={{ delay: 0.9 + index * 0.1, duration: 0.15 }}>
                      {category.name}
                    </motion.div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
