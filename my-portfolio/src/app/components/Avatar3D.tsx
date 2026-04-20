import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Avatar3DProps {
  hatColor?: string;
}

export function Avatar3D({ hatColor = "#e74c3c" }: Avatar3DProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <motion.div
        className="relative"
        animate={{
          rotateY: mousePosition.x,
          rotateX: -mousePosition.y,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}>
        <svg
          width="400"
          height="500"
          viewBox="0 0 400 500"
          className="drop-shadow-2xl">
          {/* Shadow */}
          <ellipse cx="200" cy="480" rx="80" ry="15" fill="rgba(0,0,0,0.2)" />

          {/* Legs */}
          <rect
            x="160"
            y="350"
            width="30"
            height="120"
            rx="15"
            fill="#2c3e50"
          />
          <rect
            x="210"
            y="350"
            width="30"
            height="120"
            rx="15"
            fill="#2c3e50"
          />

          {/* Body */}
          <rect
            x="140"
            y="220"
            width="120"
            height="140"
            rx="15"
            fill="#891814"
          />

          {/* Arms */}
          <motion.rect
            x="100"
            y="240"
            width="30"
            height="100"
            rx="15"
            fill="#891814"
            animate={{ rotate: [0, -10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{ transformOrigin: "115px 240px" }}
          />
          <motion.rect
            x="270"
            y="240"
            width="30"
            height="100"
            rx="15"
            fill="#891814"
            animate={{ rotate: [0, 10, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            style={{ transformOrigin: "285px 240px" }}
          />

          {/* Neck */}
          <rect x="180" y="200" width="40" height="30" fill="#ffdbac" />

          {/* Head */}
          <motion.g
            animate={{
              x: mousePosition.x * 0.5,
              y: mousePosition.y * 0.3,
            }}
            transition={{ type: "spring", stiffness: 150, damping: 15 }}>
            <circle cx="200" cy="150" r="60" fill="#ffdbac" />

            {/* Beanie */}
            <motion.ellipse
              cx="200"
              cy="100"
              rx="65"
              ry="35"
              animate={{ fill: hatColor }}
              transition={{ duration: 0.3 }}
            />
            <motion.circle
              cx="200"
              cy="85"
              r="12"
              animate={{ fill: hatColor }}
              transition={{ duration: 0.3 }}
              style={{ filter: "brightness(0.85)" }}
            />

            {/* Glasses frame */}
            <circle
              cx="180"
              cy="145"
              r="18"
              fill="none"
              stroke="#34495e"
              strokeWidth="3"
            />
            <circle
              cx="220"
              cy="145"
              r="18"
              fill="none"
              stroke="#34495e"
              strokeWidth="3"
            />
            <line
              x1="198"
              y1="145"
              x2="202"
              y2="145"
              stroke="#34495e"
              strokeWidth="3"
            />

            {/* Eyes */}
            <motion.circle
              cx="180"
              cy="145"
              r="5"
              fill="#2c3e50"
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            <motion.circle
              cx="220"
              cy="145"
              r="5"
              fill="#2c3e50"
              animate={{ scaleY: [1, 0.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />

            {/* Smile */}
            <path
              d="M 185 165 Q 200 175 215 165"
              fill="none"
              stroke="#2c3e50"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>
      </motion.div>

      {/* Floating animation background */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{
          background: [
            "radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 70% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </div>
  );
}
