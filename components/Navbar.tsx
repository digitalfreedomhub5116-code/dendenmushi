import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { RubberButton } from './RubberButton';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'contact', sectionId?: string) => void;
  currentView: 'home' | 'contact';
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [bgOpacity, setBgOpacity] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    // Don't hide navbar if menu is open
    if (!isMenuOpen && latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    // Always show background if we aren't at the very top, OR if we are on the contact page
    if (latest > 50 || currentView === 'contact' || isMenuOpen) {
      setBgOpacity(1);
    } else {
      setBgOpacity(0);
    }
  });

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  const handleWhatsAppClick = () => {
    const message = "Ahoy! I'm interested in buying the Pirate Speaker. Can you tell me more?";
    window.open(`https://wa.me/918530085116?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleNavClick = (view: 'home' | 'contact', sectionId?: string) => {
    onNavigate(view, sectionId);
    setIsMenuOpen(false);
  };

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <>
      <button 
        onClick={() => handleNavClick('home')}
        className={`font-sans font-bold transition-colors ${mobile ? 'text-3xl py-2' : 'text-base'} ${currentView === 'home' ? 'text-pirate-red' : 'text-pirate-black hover:text-pirate-gold'}`}
      >
        Home
      </button>

      <button 
        onClick={() => handleNavClick('home', 'engrave-section')}
        className={`font-sans font-bold transition-colors ${mobile ? 'text-3xl py-2' : 'text-base'} ${currentView === 'home' && !mobile ? 'text-pirate-black hover:text-pirate-gold' : 'text-pirate-black hover:text-pirate-gold'}`}
      >
        Engrave Your Name
      </button>

      <button 
        onClick={() => handleNavClick('contact')}
        className={`font-sans font-bold transition-colors ${mobile ? 'text-3xl py-2' : 'text-base'} ${currentView === 'contact' ? 'text-pirate-red' : 'text-pirate-black hover:text-pirate-gold'}`}
      >
        Contact Us
      </button>
    </>
  );

  return (
    <>
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: -100 },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${bgOpacity || currentView === 'contact' ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center relative">
          {/* Left: Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="text-lg md:text-2xl font-serif font-black text-pirate-black tracking-tight hover:opacity-80 transition-opacity z-10 relative"
          >
            PIRATE<span className="text-pirate-red">.</span>GEAR
          </button>

          {/* Center: Desktop Navigation */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8">
            <NavLinks />
          </div>

          {/* Right: Actions & Mobile Toggle */}
          <div className="flex items-center gap-3 z-10">
            {/* Hamburger Toggle */}
            <button 
              className="md:hidden p-2 text-pirate-black focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <RubberButton 
              variant="primary" 
              className="!px-5 !py-2 !text-xs md:!text-base whitespace-nowrap"
              onClick={handleWhatsAppClick}
            >
              Buy Now
            </RubberButton>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-pirate-cream/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden pt-20"
          >
            <NavLinks mobile />
            
            {/* Decorative Element in Menu */}
            <div className="absolute bottom-10 opacity-10 pointer-events-none">
               <span className="font-serif font-black text-6xl text-pirate-black">MENU</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};