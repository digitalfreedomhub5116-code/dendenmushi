import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES, PLACEHOLDERS } from '../constants';
import { ImageWithFallback } from './ImageWithFallback';

export const MangaGallery: React.FC = () => {
  return (
    <section className="relative z-10 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-white p-4 shadow-2xl border-4 border-pirate-black rotate-1 hover:rotate-0 transition-transform duration-500"
        >
          {/* Manga Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-pirate-black border-4 border-pirate-black">
            
            {/* Main Panel - Left Side (Image 3 - Side View) */}
            <div className="md:col-span-7 relative h-[400px] md:h-[600px] overflow-hidden group bg-white">
              <ImageWithFallback 
                src={IMAGES.side} 
                fallbackSrc={PLACEHOLDERS.side}
                alt="Side Profile" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-white border-2 border-pirate-black px-3 py-1 font-serif font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
                SIDE PROFILE
              </div>
              <div className="absolute bottom-10 right-10 text-6xl font-black text-transparent stroke-text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 select-none pointer-events-none italic z-10" style={{ WebkitTextStroke: '2px black' }}>
                SHING!
              </div>
            </div>

            {/* Right Column Panels */}
            <div className="md:col-span-5 flex flex-col gap-4">
              
              {/* Top Right Panel (Image 2 - Face) */}
              <div className="relative h-[250px] md:h-[350px] overflow-hidden group bg-white">
                <ImageWithFallback 
                  src={IMAGES.face}
                  fallbackSrc={PLACEHOLDERS.face}
                  alt="Face Detail" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                />
                <div className="absolute top-4 right-4 bg-white border-2 border-pirate-black px-3 py-1 font-serif font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
                  FACE DETAIL
                </div>
                 {/* Speech Bubble */}
                 <div className="absolute bottom-4 left-4 bg-white rounded-[50%] px-6 py-4 border-2 border-pirate-black text-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-300 origin-bottom-left z-20">
                  <p className="font-serif font-bold text-xs">PIRATE KING<br/>QUALITY!</p>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-white border-b-2 border-l-2 border-pirate-black transform rotate-45"></div>
                </div>
              </div>

              {/* Bottom Right Panel (Image 4 - Back) */}
              <div className="relative flex-grow overflow-hidden group bg-white min-h-[200px]">
                <ImageWithFallback 
                  src={IMAGES.back}
                  fallbackSrc={PLACEHOLDERS.back}
                  alt="Back Detail" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                 <div className="absolute bottom-4 right-4 bg-white border-2 border-pirate-black px-3 py-1 font-serif font-bold text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
                  REAR ACOUSTICS
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};