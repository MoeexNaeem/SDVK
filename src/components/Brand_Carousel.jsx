import React from 'react';
import { motion } from 'framer-motion';

// Product Images
import castrol_color from '../Images/Logos/castrol_color.png';
import castrol from '../Images/Logos/castrol.png';
import sdvk from '../Images/Logos/sdvk.png';
import shiplubes from '../Images/Logos/shiplubes.png';

const Brand_Carousel = () => {
  const brands = [
    { name: "Castrol", src: castrol_color },
    { name: "Castrol Classic", src: castrol },
    { name: "SDVK", src: sdvk },
    { name: "ShipLubes", src: shiplubes }
  ];

  const singleSet = [...brands, ...brands, ...brands, ...brands];

  return (
    <section className="bg-[#F4F4F4] py-24 border-t border-b border-gray-200 overflow-hidden relative z-20">
      
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 mb-16 flex flex-col items-center text-center">
        <div className="mb-5 flex items-center justify-center gap-3">
          <span className="w-8 h-[2px] bg-brand-gold"></span>
          <span className="text-brand-black/60 text-xs font-bold uppercase tracking-[0.25em]">Global Network</span>
          <span className="w-8 h-[2px] bg-brand-gold"></span>
        </div>
        <h2 className="text-4xl md:text-4xl font-black tracking-tight text-brand-black">
          Trusted Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-black to-gray-500">Partners.</span>
        </h2>
      </div>

      <div className="relative w-full max-w-[100rem] mx-auto flex items-center">
        
        <div className="absolute left-0 top-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#F4F4F4] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#F4F4F4] to-transparent z-10 pointer-events-none"></div>

        <div className="flex w-full overflow-hidden">
          <motion.div 
            className="flex w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 100 
            }}
            style={{ willChange: "transform" }}
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex items-center gap-16 md:gap-32 pr-16 md:pr-32">
                {singleSet.map((brand, index) => (
                  <div 
                    key={index} 
                    className="flex-shrink-0 w-32 md:w-44 flex justify-center items-center h-16 group"
                  >
                    <img 
                      src={brand.src} 
                      alt={brand.name} 
                      className="max-h-[2.5rem] md:max-h-[3.5rem] max-w-full object-contain transition-transform duration-300 hover:scale-105" 
                    />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Brand_Carousel;