import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, Variants, AnimatePresence } from 'framer-motion';
import { RubberButton } from './RubberButton';
import { Sparkles } from 'lucide-react';
import { IMAGES, PLACEHOLDERS } from '../constants';
import { ImageWithFallback } from './ImageWithFallback';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  
  // Only apply parallax on larger screens (roughly > 768px)
  // We use a simple check; for true responsiveness, we'd use media queries, 
  // but framer motion transforms run always unless conditioned.
  // Here we keep the transform definition but will conditionally apply it in style.
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
      }, 3000); 
      return () => clearInterval(timer);
  }, []);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const textRevealVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    },
  };

  const liberationVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, scale: 1, y: 0,
      transition: { type: "spring", stiffness: 200, damping: 10, delay: 0.4 }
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
          style={{ y: isMobile ? 0 : y1 }}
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
            style={{ y: isMobile ? 0 : y2 }}
            className="relative w-full max-w-2xl aspect-square flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Optimized Rotating Rings - Removed Dashed Borders for performance */}
            <motion.div 
              className="absolute inset-0 m-auto w-[115%] h-[115%] border border-pirate-black/10 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            />
             <motion.div 
              className="absolute inset-0 m-auto w-[95%] h-[95%] border border-pirate-gold/30 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            />
            
            {/* Static background glow instead of animated radial */}
            <div className="absolute inset-0 bg-pirate-gold/10 rounded-full blur-3xl transform scale-90" />
            
            {/* Main Product Image Carousel */}
            <motion.div
              animate={isMobile ? {} : { y: [-10, 10, -10] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              className="relative z-10 w-full h-full p-6"
            >
               <div className="relative w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/20 bg-white/5 ring-1 ring-pirate-gold/30">
                  <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                 >
                     <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-xl border border-white/10 bg-pirate-black/5">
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
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                 >
                     <h2 className="font-serif font-black text-2xl text-pirate-black mb-2 uppercase leading-none">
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
    </section>
  );
};