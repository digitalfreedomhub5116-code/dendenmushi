import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, Variants, AnimatePresence } from 'framer-motion';
import { RubberButton } from './RubberButton';
import { Sparkles } from 'lucide-react';
import { IMAGES, PLACEHOLDERS } from '../constants';
import { ImageWithFallback } from './ImageWithFallback';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  
  // Carousel State for Mobile & Desktop
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselData = [
      {
          image: IMAGES.hero,
          title: "DRUMS OF LIBERATION",
          desc: "Experience the rhythm of freedom with high bass sound."
      },
      {
          image: IMAGES.face,
          title: "PIRATE KING AESTHETIC",
          desc: "Hand-painted finish worthy of the future King of Pirates."
      },
      {
          image: IMAGES.side,
          title: "GEAR 5 PERFORMANCE",
          desc: "800-year battery life and Haki-infused connectivity."
      },
      {
          image: IMAGES.back,
          title: "360° SOUNDSCAPE",
          desc: "Immersive audio that surrounds you like the Grand Line waters."
      },
      {
          image: IMAGES.detail,
          title: "THE WILL OF D.",
          desc: "A collector's piece with limited edition engravings."
      }
  ];

  useEffect(() => {
      const timer = setInterval(() => {
          setCurrentSlide((prev) => (prev + 1) % carouselData.length);
      }, 3000); // 3 seconds per slide
      return () => clearInterval(timer);
  }, []);

  // Staggered container for text elements
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Increased stagger slightly
        delayChildren: 0.3,
      },
    },
  };

  // Standard text reveal - playful but controlled
  const textRevealVariants: Variants = {
    hidden: { 
      opacity: 0, 
      y: 30, 
      rotate: -5,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotate: 0,
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 120, 
        damping: 14, 
      }
    },
  };

  // "LIBERATION" specific variant - pronounced wobble, delay, and impact
  const liberationVariants: Variants = {
    hidden: { 
      opacity: 0, 
      scale: 0.2, 
      rotate: 15, 
      y: 60,
      filter: "blur(12px)" 
    },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotate: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { 
        type: "spring", 
        stiffness: 400, // High stiffness for strong rebound
        damping: 6,     // Low damping for extended wobble
        mass: 2.5,      // Heavy mass for momentum
        delay: 0.4      // Distinct delay to separate from "THE DRUMS OF"
      }
    },
  };

  const handleClaimClick = () => {
    const message = "Ahoy! I want to claim my Limited Edition Pirate Speaker!";
    window.open(`https://wa.me/918530085116?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-24 md:pt-32 pb-12 overflow-hidden">
      
      {/* ================= DESKTOP VIEW ================= */}
      <div className="hidden md:grid container mx-auto grid-cols-2 gap-2 items-center">
        
        {/* Left Content */}
        <motion.div 
          style={{ y: y1 }}
          className="text-left space-y-6 relative z-20 pr-6 pl-10"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div 
            variants={textRevealVariants}
            className="inline-flex items-center gap-2 px-4 py-2 bg-pirate-gold/10 border border-pirate-gold/30 rounded-full text-pirate-gold font-bold text-sm tracking-wider uppercase backdrop-blur-sm"
          >
            <Sparkles size={14} className="w-4 h-4" />
            <span>Limited Edition Drop</span>
          </motion.div>

          <div className="font-serif font-black leading-[1.1] text-pirate-black relative">
            <motion.div variants={textRevealVariants} className="text-7xl">
              THE DRUMS OF
            </motion.div>
            
            <div className="relative inline-block my-2">
               <motion.div variants={liberationVariants} className="text-8xl text-transparent bg-clip-text bg-gradient-to-r from-pirate-gold to-yellow-600 drop-shadow-sm py-2 origin-center">
                 LIBERATION
               </motion.div>
               
               {/* Impact Ripple Effect behind text */}
               <motion.div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-pirate-gold/30 rounded-full -z-10"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: [0, 1, 0], scale: 1.5 }}
                  transition={{ duration: 1.5, delay: 1.2, repeat: Infinity, repeatDelay: 2 }}
               />
            </div>
            
            <motion.div variants={textRevealVariants} className="text-6xl">
              IN HIGH FIDELITY
            </motion.div>
          </div>
          
          <motion.p 
            variants={textRevealVariants}
            className="text-gray-600 text-xl max-w-lg font-sans leading-relaxed"
          >
            The ultimate collector's speaker. Hand-crafted sound engineering fit for the future Pirate King. Feel the rhythm of freedom.
          </motion.p>

          <motion.div variants={textRevealVariants} className="flex flex-col sm:flex-row gap-4 justify-start pt-4">
            <RubberButton onClick={handleClaimClick}>
              Claim Yours
            </RubberButton>
          </motion.div>
        </motion.div>

        {/* Right Content - Floating Product Carousel */}
        <div className="relative flex justify-center items-center h-auto">
          <motion.div
            style={{ y: y2 }}
            className="relative w-full max-w-2xl aspect-square flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Rotating Gear 5 Aura Ring - Outer */}
            <motion.div 
              className="absolute inset-0 m-auto w-[115%] h-[115%] border-[2px] border-pirate-black/10 rounded-full border-dashed"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            />
            
             {/* Rotating Gear 5 Aura Ring - Inner */}
             <motion.div 
              className="absolute inset-0 m-auto w-[95%] h-[95%] border-[2px] border-pirate-gold/30 rounded-full border-dotted"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            />
            
            {/* Background Glow */}
            <motion.div 
              className="absolute inset-0 bg-gradient-radial from-pirate-gold/20 to-transparent rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            {/* Main Product Image Carousel */}
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              className="relative z-10 w-full h-full p-6"
            >
               <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/20 bg-white/5 backdrop-blur-sm ring-1 ring-pirate-gold/30">
                  <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0"
                    >
                        <ImageWithFallback 
                            src={carouselData[currentSlide].image} 
                            fallbackSrc={PLACEHOLDERS.hero}
                            alt={carouselData[currentSlide].title} 
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Subtle shine overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
               </div>
            </motion.div>

            {/* Floating 'Bounty' Element */}
            <motion.div
              className="absolute top-0 -right-4 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-pirate-gold/20 z-20"
              initial={{ opacity: 0, x: 20 }}
              animate={{ 
                opacity: 1, 
                x: 0,
                y: [10, -10, 10], 
                rotate: [0, 5, 0] 
              }}
              transition={{ 
                opacity: { delay: 1, duration: 0.5 },
                x: { delay: 1, duration: 0.5 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pirate-black rounded-full flex items-center justify-center">
                  <span className="text-pirate-gold text-xl font-bold">₹</span>
                </div>
                <div>
                  <span className="block font-serif font-bold text-xl text-pirate-black leading-none">2,199</span>
                  <span className="block text-[10px] text-gray-500 font-sans uppercase tracking-widest">Berry Bountiful Sound</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* ================= MOBILE CAROUSEL VIEW ================= */}
      <div className="md:hidden w-full flex flex-col items-center justify-center relative min-h-[70vh]">
         {/* Carousel Container */}
         <div className="relative w-full aspect-square mb-6">
             <AnimatePresence mode='wait'>
                 <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0"
                 >
                     <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 bg-pirate-black/5">
                        {/* Background Aura */}
                        <div className="absolute inset-0 bg-gradient-radial from-pirate-gold/10 to-transparent opacity-60" />
                        
                        <ImageWithFallback 
                            src={carouselData[currentSlide].image} 
                            fallbackSrc={PLACEHOLDERS.hero}
                            alt={carouselData[currentSlide].title} 
                            className="w-full h-full object-cover relative z-10"
                        />
                     </div>
                 </motion.div>
             </AnimatePresence>
         </div>

         {/* Text Carousel */}
         <div className="text-center px-4 space-y-4 z-20 h-32 flex flex-col justify-center">
             <AnimatePresence mode='wait'>
                 <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                 >
                     <h2 className="font-serif font-black text-3xl text-pirate-black mb-2 uppercase leading-none">
                         {carouselData[currentSlide].title}
                     </h2>
                     <p className="font-sans text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                         {carouselData[currentSlide].desc}
                     </p>
                 </motion.div>
             </AnimatePresence>
         </div>

         {/* Indicators */}
         <div className="flex gap-2 mb-6">
            {carouselData.map((_, index) => (
                <div 
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${currentSlide === index ? 'w-8 bg-pirate-red' : 'w-2 bg-pirate-black/20'}`}
                />
            ))}
         </div>

         {/* CTA */}
         <RubberButton onClick={handleClaimClick} className="!w-4/5 shadow-xl !py-3">
             Claim Yours
         </RubberButton>
      </div>
      
      {/* Scroll Indicator (Desktop Only) */}
      <motion.div 
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ 
          opacity: { delay: 1.5, duration: 0.5 },
          y: { duration: 2, repeat: Infinity } 
        }}
      >
        <div className="w-6 h-10 border-2 border-pirate-black/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-pirate-black/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};