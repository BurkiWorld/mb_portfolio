import { motion } from "motion/react";
import { Link } from "react-router";
import { useState, useEffect } from "react";
import orangeBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_orange.png";
import blueBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_blau.png";
import redBeanie from "../../imports/3d_Cartoon_MB_redBeanie.png";
import greenBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_green.png";
import characterBase from "../../imports/3d_Cartoon_MB_redBeanie.png";
import { useOutletContext } from "react-router";

export function Home() {
  const [isMobile, setIsMobile] = useState(false);
  const { overlayImage, setOverlayImage } = useOutletContext();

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
    { path: "/design", name: "Design", color: "#891814", image: redBeanie },
    { path: "/other", name: "Other", color: "#10b981", image: greenBeanie },
  ];

  return (
    <div className="fixed inset-0 bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between px-4 sm:px-8 lg:px-16 xl:px-24 py-4 sm:py-8 z-10">
        <div className="w-full max-w-[1800px] mx-auto h-full flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 lg:gap-8">
          {/* Title - Top on mobile, Left on desktop */}
          <div className="relative z-10 w-full lg:flex-1 flex flex-col items-center lg:items-start justify-center space-y-2 lg:space-y-6">
            <div className="space-y-0 lg:space-y-2 text-center lg:text-left">
              <motion.p
                className="text-xs lg:text-lg text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}>
                👋 Welcome to my creative space
              </motion.p>

              <h1 className="relative -mb-2 lg:mb-0">
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}>
                  Digital
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}>
                  ideation
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}>
                  creative
                </motion.span>
                <motion.span
                  className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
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
            {/* Verspielte Avatar-Positionierung */}
            <div
              className="relative"
              style={{
                width: "1020px",
                height: "1120px",
                bottom: "-200px",
                transform: "translate(40px, 18px)",
                zIndex: 2,
              }}
              onMouseLeave={() => setOverlayImage(null)}>
              {/* Basis-Charakter */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ zIndex: 2 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}>
                <img
                  src={characterBase}
                  alt="3D Character Base"
                  className="h-full w-auto object-contain select-none"
                  draggable={false}
                  style={{
                    filter: "drop-shadow(0 20px 32px rgba(0,0,0,0.50))",
                  }}
                />
              </motion.div>
              {/* Beanie separat als Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={{ zIndex: 3 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}>
                <img
                  src={overlayImage || redBeanie}
                  alt="Beanie"
                  className="h-full w-auto object-contain select-none"
                  draggable={false}
                />
              </motion.div>
            </div>

            {/* Mobile: grösse 3d Avatar */}
          </div>
        </div>
      </section>
    </div>
  );
}
