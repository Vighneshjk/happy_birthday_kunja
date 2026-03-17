"use client";

import { motion } from "framer-motion";

export default function GirlSilhouette() {
  return (
    <div className="fixed bottom-0 right-0 w-[300px] h-[400px] pointer-events-none z-0 opacity-20 hidden md:block">
      <motion.svg
        viewBox="0 0 200 300"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 1 }}
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="gf-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: "#ff6b9d", stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: "#c678dd", stopOpacity: 0.2 }} />
          </linearGradient>
        </defs>
        
        {/* Stylized Romantic Silhouette of a girl looking at the moon */}
        <path
          d="M100,50 C120,50 135,70 130,95 C125,120 110,130 100,140 C90,130 75,120 70,95 C65,70 80,50 100,50 Z"
          fill="url(#gf-grad)"
        />
        <path
          d="M100,140 L120,280 L80,280 Z"
          fill="url(#gf-grad)"
          opacity="0.8"
        />
        {/* Hair strokes */}
        <path
          d="M80,60 Q60,100 80,140 M120,60 Q140,100 120,140"
          stroke="#ff6b9d"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        
        {/* Floating Hearts near her */}
        <motion.circle 
          cx="150" cy="80" r="3" fill="#ff6b9d"
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.circle 
          cx="140" cy="110" r="2" fill="#c678dd"
          animate={{ y: [10, -10, 10], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.circle 
          cx="60" cy="90" r="4" fill="#ffd700"
          animate={{ y: [-5, 5, -5], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.svg>
    </div>
  );
}
