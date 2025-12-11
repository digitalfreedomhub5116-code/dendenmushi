import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const CloudBackground: React.FC = () => {
  const { scrollY } = useScroll();

  // Parallax effects for different layers
  // The values represent the movement in pixels relative to scroll
  const ySlow = useTransform(scrollY, [0, 1000], [0, -100]);
  const yMedium = useTransform(scrollY, [0, 1000], [0, -250]);
  const yFast = useTransform(scrollY, [0, 1000], [0, -400]);
  const yReverse = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base Atmospheric Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-pirate-cream/20 to-pirate-cream/80" />

      {/* Cloud 1 - Top Left (Slow Parallax) */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute top-[-15%] left-[-10%] w-[60vw] h-[60vw] bg-white rounded-full blur-[100px] opacity-70"
        animate={{
          x: [0, 30, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Cloud 2 - Top Right (Medium Parallax) */}
      <motion.div
        style={{ y: yMedium }}
        className="absolute top-[5%] right-[-20%] w-[50vw] h-[50vw] bg-white rounded-full blur-[90px] opacity-60"
        animate={{
          x: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Gear 5 Hagoromo Cloud Strip - Middle (Reverse/Floating Parallax) */}
      <motion.div
        style={{ y: yReverse, rotate: -10 }}
        className="absolute top-[40%] -left-[10%] w-[120vw] h-[25vw] bg-white rounded-[100%] blur-[80px] opacity-40 mix-blend-soft-light"
        animate={{
          scaleY: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Cloud 3 - Bottom Left (Fast Parallax) */}
      <motion.div
        style={{ y: yFast }}
        className="absolute bottom-[-10%] left-[10%] w-[40vw] h-[40vw] bg-white rounded-full blur-[80px] opacity-50"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Cloud 4 - Bottom Right (Medium Parallax) */}
       <motion.div
        style={{ y: yMedium }}
        className="absolute bottom-[10%] right-[-5%] w-[35vw] h-[35vw] bg-pirate-white rounded-full blur-[70px] opacity-60"
        animate={{
          x: [0, -20, 0],
          scale: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Particles/Sparkles simulating Haki/Energy */}
      <motion.div 
        style={{ y: yFast }}
        className="absolute inset-0"
      >
        <div className="absolute top-[30%] left-[20%] w-2 h-2 bg-pirate-gold rounded-full blur-[1px] opacity-40 animate-pulse" />
        <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-pirate-gold rounded-full blur-[2px] opacity-30 animate-pulse" />
        <div className="absolute top-[80%] left-[40%] w-2 h-2 bg-pirate-gold rounded-full blur-[1px] opacity-50 animate-pulse" />
      </motion.div>

      {/* Enhanced Grain Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.06] mix-blend-multiply pointer-events-none" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }} 
      />
    </div>
  );
};