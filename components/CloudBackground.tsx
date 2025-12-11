import React from 'react';
import { motion } from 'framer-motion';

export const CloudBackground: React.FC = () => {
  // Removed useScroll/useTransform to prevent layout thrashing on mobile scroll
  // Replaced large blur values (100px) with smaller ones (40-60px) to reduce GPU load

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-pirate-cream/20">
      {/* Base Atmospheric Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-pirate-cream/80" />

      {/* Cloud 1 - Top Left */}
      <motion.div
        className="absolute top-[-5%] left-[-10%] w-[50vw] h-[50vw] bg-white rounded-full blur-[50px] opacity-60 will-change-transform"
        animate={{
          x: [0, 20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Cloud 2 - Top Right */}
      <motion.div
        className="absolute top-[10%] right-[-20%] w-[45vw] h-[45vw] bg-white rounded-full blur-[45px] opacity-50 will-change-transform"
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Gear 5 Hagoromo Cloud Strip - Middle */}
      <motion.div
        className="absolute top-[40%] -left-[10%] w-[120vw] h-[20vw] bg-white rounded-[100%] blur-[40px] opacity-30 mix-blend-soft-light will-change-transform"
        style={{ rotate: -10 }}
        animate={{
          scaleY: [1, 1.1, 1],
          opacity: [0.3, 0.4, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Cloud 3 - Bottom */}
      <motion.div
        className="absolute bottom-[-10%] left-[10%] w-[40vw] h-[40vw] bg-white rounded-full blur-[50px] opacity-40 will-change-transform"
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Simplified Particles - Removed large opacity layers */}
      <div className="absolute inset-0">
        <div className="absolute top-[30%] left-[20%] w-2 h-2 bg-pirate-gold rounded-full opacity-40 animate-pulse" />
        <div className="absolute top-[60%] left-[80%] w-3 h-3 bg-pirate-gold rounded-full opacity-30 animate-pulse" />
      </div>

      {/* Removed SVG Noise Filter for performance */}
    </div>
  );
};