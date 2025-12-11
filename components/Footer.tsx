import React, { useState } from 'react';
import { RubberButton } from './RubberButton';
import { Twitter, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleBoardShip = () => {
    const message = `Ahoy! I want to join the Grand Fleet to get updates.\nEmail: ${email}`;
    window.open(`https://wa.me/918530085116?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <footer className="relative z-10 bg-pirate-black text-pirate-gold py-16 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        
        <div className="max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4 text-white">Join the Grand Fleet</h2>
          <p className="text-gray-400 mb-8 font-sans text-sm md:text-base">
            Subscribe to our transponder snail network. Get updates on new drops, bounties, and secret treasures.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address" 
              className="px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:outline-none focus:border-pirate-gold focus:ring-1 focus:ring-pirate-gold w-full sm:w-80 transition-all text-sm"
            />
            <RubberButton variant="primary" className="whitespace-nowrap" onClick={handleBoardShip}>
              Board the Ship
            </RubberButton>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 md:pt-12 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
          <div className="text-xl md:text-2xl font-serif font-black tracking-widest text-white">
            PIRATE<span className="text-pirate-red">.</span>GEAR
          </div>
          
          <div className="flex gap-6">
            {[Twitter, Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" className="text-gray-400 hover:text-pirate-gold transition-colors transform hover:scale-110">
                <Icon size={20} className="md:w-6 md:h-6" />
              </a>
            ))}
          </div>
          
          <div className="text-gray-500 text-xs md:text-sm">
            © {new Date().getFullYear()} The Pirate Gear. All rights reserved.
          </div>
        </div>

      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pirate-red via-pirate-gold to-pirate-red" />
    </footer>
  );
};