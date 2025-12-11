import React from 'react';
import { motion } from 'framer-motion';
import { ButtonProps } from '../types';

export const RubberButton: React.FC<ButtonProps> = ({ children, onClick, className = '', variant = 'primary' }) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold text-lg transition-colors duration-300 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-pirate-red text-white shadow-lg hover:shadow-pirate-red/40 border-2 border-transparent",
    secondary: "bg-pirate-gold text-pirate-black shadow-md hover:shadow-pirate-gold/40",
    outline: "bg-transparent border-2 border-pirate-black text-pirate-black hover:bg-pirate-black hover:text-white"
  };

  return (
    <motion.button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ 
        scale: 1.05, 
        transition: { type: "spring", stiffness: 400, damping: 10 } 
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {/* Rubber liquid effect background */}
      <motion.div 
        className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
        initial={{ scale: 0, borderRadius: '100%' }}
        whileHover={{ scale: 1.5, borderRadius: '0%' }}
        transition={{ duration: 0.4 }}
      />
    </motion.button>
  );
};
