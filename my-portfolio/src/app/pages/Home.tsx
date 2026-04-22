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
      name: "photography",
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
      <section className="relative w-full h-full flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-between px-4 sm:px-8 lg:px-24 xl:px-24 py-4 sm:py-8 z-10">
        <div className="w-full max-w-[1800px] mx-auto h-full flex lg:flex-row items-start lg:items-center justify-center lg:justify-between gap-2 lg:gap-8 px-4 sm:px-8 lg:px-24 xl:px-24 py-8 lg:py-14 pt-16 sm:pt-12">
          {/* Title - Top on mobile, Left on desktop */}
          <div className="absolute sm:relative z-10 w-full lg:flex-1 flex flex-col items-start lg:items-start space-y-6 lg:space-y-6 pt-8 px-6">
            <div className="space-y-2 lg:space-y-2 text-start lg:text-left">
              <motion.p
                className="text-sm lg:text-lg text-gray-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}>
                👋 Willkommen auf meiner kreativen Seite
              </motion.p>

              <h1 className="relative mb-0 space-y-1">
                <motion.span
                  className="block text-8xl sm:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}>
                  Digital
                </motion.span>
                <motion.span
                  className="block text-8xl sm:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}>
                  ideation
                </motion.span>
                <motion.span
                  className="block text-8xl sm:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}>
                  creative
                </motion.span>
                <motion.span
                  className="block text-8xl sm:text-9xl 2xl:text-[7rem] font-bold tracking-tighter leading-[0.7] lg:leading-[0.75] text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}>
                  mind
                </motion.span>
              </h1>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-2 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}>
              <Link
                to="/about"
                className="px-4 lg:px-8 py-1.5 lg:py-3 bg-black text-white rounded-full text-md tracking-wide hover:bg-gray-800 transition-colors">
                Über mich
              </Link>
              <Link
                to="/contact"
                className="px-4 lg:px-8 py-1.5 lg:py-3 border-2 border-black rounded-full text-md tracking-wide hover:bg-black hover:text-white transition-all">
                Kontakt aufnehmen
              </Link>
            </motion.div>
          </div>

          {/* 3D Character*/}
          <div className="absolute sm:relative flex-1 w-full h-full flex justify-center lg:justify-end items-end lg:items-center pointer-events-auto pb-0 lg:pb-0 mt-8 sm:mt-12">
            {/* Avatar-Positionierung: Desktop rechts, Mobile mittig */}
            <div
              className="relative flex justify-center lg:justify-end w-full"
              style={
                isMobile
                  ? {
                      width: "13.6875rem",
                      height: "31.8125rem",
                      aspectRatio: "37/86",
                      bottom: "110px",
                      right: "10px",
                      position: "absolute",
                      zIndex: 11,
                    }
                  : {
                      width: "100%",
                      maxWidth: "1020px",
                      height: "auto",
                      minHeight: "1500px",
                      marginTop: "0",
                      marginBottom: "0",
                      bottom: "-430px",

                      zIndex: 11,
                    }
              }
              onMouseLeave={() => setOverlayImage(null)}>
              {/* Basis-Charakter */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={
                  isMobile
                    ? {
                        zIndex: 11,
                        width: "13.6875rem",
                        height: "31.8125rem",
                        aspectRatio: "37/86",
                        left: 0,
                        right: 0,
                        margin: "0 auto",
                      }
                    : {
                        zIndex: 11,
                        width: "100%",
                        maxWidth: "1020px",
                        height: "100%",
                        maxHeight: "1120px",
                        left: 0,
                        right: 0,
                        margin: "0 auto",
                      }
                }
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
                    width: "100%",
                    height: "100%",
                  }}
                />
              </motion.div>
              {/* Beanie separat als Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                style={
                  isMobile
                    ? {
                        zIndex: 12,
                        width: "13.6875rem",
                        height: "31.8125rem",
                        aspectRatio: "37/86",
                        left: 0,
                        right: 0,
                        margin: "0 auto",
                      }
                    : {
                        zIndex: 12,
                        width: "100%",
                        maxWidth: "1020px",
                        height: "100%",
                        maxHeight: "1120px",
                        left: 0,
                        right: 0,
                        margin: "0 auto",
                      }
                }
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}>
                <img
                  src={overlayImage || redBeanie}
                  alt="Beanie"
                  className="h-full w-auto object-contain select-none"
                  draggable={false}
                  style={{
                    width: "100%",
                    height: "100%",
                  }}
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
