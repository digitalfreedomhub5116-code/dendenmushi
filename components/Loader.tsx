import React from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-pirate-cream z-50 flex flex-col items-center justify-center">
      <motion.div
        className="relative w-24 h-24"
        animate={{ 
          rotate: [0, 10, -10, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity
        }}
      >
         {/* Simple CSS shape for Straw Hat */}
        <div className="absolute bottom-4 left-0 w-24 h-4 bg-yellow-400 rounded-full border-2 border-black" /> {/* Brim */}
        <div className="absolute bottom-6 left-6 w-12 h-10 bg-yellow-400 rounded-t-full border-t-2 border-l-2 border-r-2 border-black" /> {/* Dome */}
        <div className="absolute bottom-7 left-6 w-12 h-3 bg-red-600 border-t-2 border-b-2 border-black" /> {/* Band */}
      </motion.div>
      <motion.p 
        className="mt-8 font-serif font-bold text-pirate-black tracking-widest"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        LOADING GEAR 5...
      </motion.p>
    </div>
  );
};
