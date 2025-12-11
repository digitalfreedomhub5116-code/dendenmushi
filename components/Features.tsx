import React from 'react';
import { motion } from 'framer-motion';
import { Bluetooth, Battery, Zap, Volume2, Radio, Mic } from 'lucide-react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, icon, colSpan = 1, delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    transition={{ duration: 0.5, delay }}
    className={`bg-white/70 backdrop-blur-md p-6 md:p-8 rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(212,175,55,0.1)] border border-white/50 hover:shadow-[0_20px_40px_-10px_rgba(212,175,55,0.3)] transition-all duration-300 flex flex-col justify-between group ${colSpan === 2 ? 'md:col-span-2' : ''}`}
  >
    <div className="mb-4 md:mb-6 bg-pirate-cream w-12 h-12 md:w-16 md:h-16 rounded-2xl flex items-center justify-center text-pirate-black group-hover:scale-110 transition-transform duration-300 shadow-inner">
      {icon}
    </div>
    <div>
      <h3 className="font-serif font-bold text-lg md:text-2xl mb-2 text-pirate-black group-hover:text-pirate-red transition-colors">{title}</h3>
      <p className="text-gray-600 font-sans leading-relaxed text-sm md:text-base">{description}</p>
    </div>
  </motion.div>
);

export const Features: React.FC = () => {
  return (
    <section className="relative z-10 py-16 md:py-24 px-4 bg-transparent">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          className="text-center mb-10 md:mb-16 relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-pirate-red font-bold tracking-widest uppercase text-xs md:text-sm mb-2 block">Technological Awakening</span>
          <h2 className="font-serif text-3xl md:text-5xl font-black text-pirate-black mb-4">GEAR 5 PERFORMANCE</h2>
          <div className="w-16 md:w-24 h-1 bg-pirate-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 relative">
           {/* Background decorative lightning */}
           <div className="absolute -top-20 -right-20 w-64 h-64 bg-pirate-gold/10 rounded-full blur-[80px] pointer-events-none" />

          <FeatureCard 
            title="Drums of Liberation Bass" 
            description="Custom-tuned subwoofers that make the ground shake. Feel every beat with our proprietary Bass Boost technology."
            icon={<Volume2 size={28} strokeWidth={1.5} />}
            colSpan={2}
            delay={0.1}
          />
          <FeatureCard 
            title="800 Year Battery" 
            description="Okay, maybe just 48 hours. But that's enough to sail from East Blue to the Grand Line on a single charge."
            icon={<Battery size={28} strokeWidth={1.5} />}
            delay={0.2}
          />
          <FeatureCard 
            title="Haki Connection" 
            description="Bluetooth 5.3 with ultra-low latency. Connects instantly like Conqueror's Haki."
            icon={<Bluetooth size={28} strokeWidth={1.5} />}
            delay={0.3}
          />
          <FeatureCard 
            title="Voice of All Things" 
            description="Built-in high fidelity speakers for crystal clear audio, even in a storm."
            icon={<Mic size={28} strokeWidth={1.5} />}
            delay={0.4}
          />
          <FeatureCard 
            title="Buster Call Ready" 
            description="IP67 Dustproof. Drop it in the sand? No problem (mostly)."
            icon={<Radio size={28} strokeWidth={1.5} />}
            delay={0.5}
          />
        </div>
      </div>
      
      {/* Background Comic Element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 opacity-[0.05] pointer-events-none select-none z-0">
         <span className="font-serif font-black text-[10rem] md:text-[25rem] text-black">DON!</span>
      </div>
    </section>
  );
};