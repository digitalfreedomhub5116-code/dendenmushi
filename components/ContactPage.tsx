import React from 'react';
import { motion } from 'framer-motion';
import { RubberButton } from './RubberButton';
import { MapPin, Mail, Phone } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="mr-2">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export const ContactPage: React.FC = () => {

  const handleWhatsAppSupport = () => {
    const text = "Ahoy! I need some assistance regarding the Pirate Speaker.";
    window.open(`https://wa.me/918530085116?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="relative z-10 pt-28 md:pt-32 pb-20 px-4 min-h-screen flex flex-col justify-center items-center">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 md:gap-16 bg-white/60 backdrop-blur-lg rounded-[2.5rem] p-6 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-white/60 items-center"
        >
           {/* Left: Info Side */}
           <div className="space-y-6 md:space-y-10 flex flex-col justify-center">
              <div>
                  <motion.span 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-pirate-red font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block"
                  >
                    Transponder Snail Network
                  </motion.span>
                  <h2 className="font-serif text-3xl md:text-5xl font-black text-pirate-black mb-4 md:mb-6 leading-tight">
                    SUMMON THE <br/>FLEET
                  </h2>
                  <p className="font-sans text-gray-700 text-base md:text-lg leading-relaxed">
                      Have questions about the Will of D.? Need help navigating the checkout Grand Line? 
                      Our shipwrights and navigators are ready to receive your signal.
                  </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4 md:space-y-6">
                  <div className="flex items-center gap-4 md:gap-5 group">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl border-2 border-pirate-cream flex items-center justify-center text-pirate-black shadow-sm group-hover:scale-110 transition-transform duration-300">
                          <MapPin size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div>
                          <h4 className="font-bold font-serif text-base md:text-lg text-pirate-black">Secret Base</h4>
                          <p className="text-gray-600 font-sans text-sm md:text-base">New World, Island #420</p>
                      </div>
                  </div>
                   <div className="flex items-center gap-4 md:gap-5 group">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl border-2 border-pirate-cream flex items-center justify-center text-pirate-black shadow-sm group-hover:scale-110 transition-transform duration-300">
                          <Mail size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div>
                          <h4 className="font-bold font-serif text-base md:text-lg text-pirate-black">Den Den Mushi</h4>
                          <p className="text-gray-600 font-sans text-sm md:text-base">mushi@pirate-speaker.com</p>
                      </div>
                  </div>
                  <div className="flex items-center gap-4 md:gap-5 group">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl border-2 border-pirate-cream flex items-center justify-center text-pirate-black shadow-sm group-hover:scale-110 transition-transform duration-300">
                          <Phone size={20} className="md:w-6 md:h-6" />
                      </div>
                      <div>
                          <h4 className="font-bold font-serif text-base md:text-lg text-pirate-black">Emergency Line</h4>
                          <p className="text-gray-600 font-sans text-sm md:text-base">+1 (800) GUM-GUM</p>
                      </div>
                  </div>
              </div>
           </div>

           {/* Right: Actions Side */}
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.4 }}
             className="bg-white/80 p-6 md:p-8 rounded-3xl shadow-sm border border-pirate-cream/50 flex flex-col justify-center items-center h-full min-h-[250px] md:min-h-[300px]"
           >
              <div className="text-center mb-6 md:mb-8">
                <h3 className="font-serif font-bold text-xl md:text-2xl text-pirate-black mb-2">Need Immediate Help?</h3>
                <p className="text-gray-600 text-sm md:text-base">Our support team is active on the Grand Line.</p>
              </div>

              <RubberButton 
                onClick={handleWhatsAppSupport} 
                className="w-full justify-center !bg-[#25D366] !text-white hover:!shadow-[#25D366]/40 !border-transparent !text-base md:!text-lg !py-4 md:!py-5"
              >
                  <WhatsAppIcon /> Get Assistance On Whatsapp
              </RubberButton>
              
              <p className="mt-4 md:mt-6 text-[10px] md:text-xs text-gray-500 text-center">
                Average response time: Faster than Kizaru's light kick.
              </p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-pirate-gold/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-pirate-red/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};