import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { IMAGES, PLACEHOLDERS } from '../constants';
import { Info } from 'lucide-react';
import { RubberButton } from './RubberButton';

export const ProductShowcase: React.FC = () => {
  const [hovered, setHovered] = useState(false);
  const [imgSrc, setImgSrc] = useState(IMAGES.detail);
  const [cursor, setCursor] = useState({ x: 0, y: 0, width: 0, height: 0 });
  
  // Customization State
  const [customName, setCustomName] = useState("Pruthvi");
  const inputSectionRef = useRef<HTMLDivElement>(null);
  const [isHighlighted, setIsHighlighted] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
    });
  };

  const handleError = () => {
    setImgSrc(PLACEHOLDERS.detail);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Limit name length to prevent breaking layout
    if (e.target.value.length <= 12) {
      setCustomName(e.target.value);
    }
  };

  const handleCustomOrderClick = () => {
    const message = `Ahoy! I want to order a customized Den Den Mushi speaker.\n\nDesired Engraving: ${customName} D. PIRATE`;
    window.open(`https://wa.me/918530085116?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleInspectClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (inputSectionRef.current) {
      inputSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setIsHighlighted(true);
      setTimeout(() => setIsHighlighted(false), 2000);
    }
  };

  // Lens Configuration
  const LENS_SIZE = 200; 
  const ZOOM_LEVEL = 2.5; 

  return (
    <section id="engrave-section" className="relative z-10 py-16 md:py-24 bg-white/50 backdrop-blur-sm border-t border-pirate-cream">
      <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row items-center gap-10 md:gap-16">
        
        {/* Detail Image Area - Focused on Will of D */}
        <div className="w-full md:w-[55%] order-2 md:order-1">
          <div className="relative">
            <div 
              className="relative w-full aspect-square rounded-full overflow-hidden cursor-crosshair group shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] border-8 border-white bg-white"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onMouseMove={handleMouseMove}
            >
              {/* Base Image */}
              <img 
                src={imgSrc} 
                alt="Will of D. Engraving" 
                onError={handleError}
                className="w-full h-full object-cover"
              />

              {/* Engraving Overlay - Realtime Preview */}
              <div className="absolute bottom-[15%] left-1/2 -translate-x-1/2 w-[65%] z-10 pointer-events-none">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-black/60 backdrop-blur-sm border border-pirate-gold/40 p-3 rounded-xl text-center shadow-xl"
                >
                  <p className="text-[8px] md:text-[10px] text-pirate-cream/80 font-sans uppercase tracking-[0.2em] mb-1">
                    Will of D. Passed on to
                  </p>
                  <p className="font-serif font-black text-base md:text-xl text-transparent bg-clip-text bg-gradient-to-b from-pirate-gold via-yellow-200 to-yellow-600 drop-shadow-sm uppercase tracking-wide">
                    {customName || "YOUR NAME"} D. PIRATE
                  </p>
                </motion.div>
              </div>
              
              {/* Lens Effect */}
              {hovered && cursor.width > 0 && (
                <motion.div 
                  className="absolute border-4 border-pirate-gold bg-no-repeat pointer-events-none shadow-2xl z-20 bg-white"
                  style={{
                    width: LENS_SIZE,
                    height: LENS_SIZE,
                    borderRadius: '50%',
                    top: cursor.y - LENS_SIZE / 2,
                    left: cursor.x - LENS_SIZE / 2,
                    backgroundImage: `url('${imgSrc}')`,
                    backgroundSize: `${cursor.width * ZOOM_LEVEL}px ${cursor.height * ZOOM_LEVEL}px`,
                    backgroundPosition: `-${cursor.x * ZOOM_LEVEL - LENS_SIZE / 2}px -${cursor.y * ZOOM_LEVEL - LENS_SIZE / 2}px`
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                />
              )}
              
              <div 
                onClick={handleInspectClick}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-pirate-black/80 backdrop-blur-sm px-6 py-2 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest text-pirate-gold cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-pirate-black z-30 shadow-lg"
              >
                Inspect the Base
              </div>
            </div>

            {/* Decorative ring around image */}
            <div className="absolute -inset-4 border border-pirate-gold/30 rounded-full -z-10 animate-spin-slow dashed-circle" />
          </div>
        </div>

        {/* Text Area */}
        <div className="w-full md:w-[45%] space-y-6 md:space-y-8 order-1 md:order-2">
          <div className="relative">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100px' }}
              className="h-1 bg-pirate-red mb-4 md:mb-6"
            />
            <h2 className="font-serif text-3xl md:text-5xl font-black mb-4 text-pirate-black">The Will of D.</h2>
            <h3 className="text-xl md:text-2xl text-pirate-gold font-serif font-bold mb-4 md:mb-6">
              Passed to {customName || "You"} D. Pirate
            </h3>
            <p className="text-gray-700 leading-loose text-base md:text-lg">
              Hidden on the base, you'll find the engraving <strong className="text-pirate-black">"Will of D."</strong> — a mark of quality reserved for those who dare to seek freedom.
            </p>
            <p className="text-gray-600 leading-loose mt-4 text-sm md:text-base">
              Every curve of the Den Den Mushi speaker is crafted with intention. From the resin-cast shell that mimics the organic texture of the snail, to the metallic gold finish on the communicator dial. This isn't just a speaker; it's a testament to your journey.
            </p>
          </div>

          <div className="space-y-6">
            {/* Custom Name Input */}
            <div 
              ref={inputSectionRef}
              className={`bg-white p-4 md:p-6 rounded-2xl border-2 shadow-lg transition-all duration-500 ${isHighlighted ? 'border-pirate-red shadow-[0_0_20px_rgba(255,0,0,0.3)] scale-[1.02]' : 'border-pirate-cream'}`}
            >
               <h4 className="font-serif font-bold mb-4 flex items-center gap-2 text-pirate-black text-lg">
                <span className="w-2 h-2 rounded-full bg-pirate-red" />
                Engrave Your Name
              </h4>
              <div className="relative">
                <input 
                  type="text" 
                  value={customName}
                  onChange={handleNameChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-pirate-cream/30 border-2 border-transparent focus:border-pirate-gold focus:bg-white rounded-xl outline-none transition-all font-sans font-bold text-pirate-black placeholder-gray-400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 font-serif font-bold text-gray-400 pointer-events-none text-sm md:text-base">
                  D. PIRATE
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-3 flex items-center gap-2">
                <Info size={14} /> 
                Preview updates in real-time on the image. Max 12 chars.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 px-2">
                 <span className="font-sans font-bold text-gray-500 uppercase tracking-widest text-xs md:text-sm">Total Bounty</span>
                 <div className="flex items-baseline gap-1">
                   <span className="font-serif font-black text-2xl md:text-3xl text-pirate-black">₹2,199</span>
                   <span className="text-xs text-pirate-red font-bold line-through">₹4,999</span>
                 </div>
              </div>
              {/* CTA Button */}
              <RubberButton 
                variant="primary" 
                className="w-full justify-center !text-lg md:!text-xl !py-4 md:!py-6 shadow-xl hover:shadow-2xl !rounded-2xl"
                onClick={handleCustomOrderClick}
              >
                Get Your Customized Speaker Now!
              </RubberButton>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};