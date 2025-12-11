import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CloudBackground } from './components/CloudBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { MangaGallery } from './components/MangaGallery';
import { ProductShowcase } from './components/ProductShowcase';
import { Footer } from './components/Footer';
import { Loader } from './components/Loader';
import { ContactPage } from './components/ContactPage';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'home' | 'contact'>('home');

  useEffect(() => {
    // Simulate asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleNavigate = (view: 'home' | 'contact', sectionId?: string) => {
    setCurrentView(view);
    
    if (sectionId) {
      // Allow time for view transition/rendering if switching views
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50"
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>

      <main className={`min-h-screen relative overflow-hidden ${loading ? 'h-screen overflow-hidden' : ''}`}>
        <CloudBackground />
        <Navbar onNavigate={handleNavigate} currentView={currentView} />
        
        {currentView === 'home' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <div className="relative z-10 space-y-20 pb-20">
              <Features />
              <MangaGallery />
              <ProductShowcase />
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ContactPage />
          </motion.div>
        )}
        
        <Footer />
      </main>
    </>
  );
};

export default App;