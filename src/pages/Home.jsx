import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Main_Service from '../components/Main_Service'; 
import InfrastructureTree from '../components/InfrastructureTree';
import Brand_Carousel from '../components/Brand_Carousel';
import Cobe from '../components/Cobe';
import Footer from '../components/Footer';

// 1. Move static data outside the component so it isn't recreated on every single frame
const phrases = ["Global Scale.", "Industrial Barrels.", "Commercial Bottles."];

const sidebarContent = {
  left: [
    { id: 1, label: "Operations", value: "Fulfilling Global Orders", icon: <span className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span> },
    { id: 2, label: "Network", value: "Active in 45+ Markets", icon: <svg className="w-3 h-3 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg> }
  ],
  right: [
    { id: 1, label: "Standards", value: "ISO 9001 Certified", icon: <svg className="w-3 h-3 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> },
    { id: 2, label: "Supply Chain", value: "High-Volume Capacity", icon: <svg className="w-3 h-3 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg> }
  ]
};

const snappySpring = { type: "spring", stiffness: 400, damping: 25 };
const smoothSpring = { type: "spring", stiffness: 100, damping: 20 };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const sidebarSlide = {
  initial: { y: -40, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: 40, opacity: 0 },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
};

// 2. Memoize the heavy background graphics to prevent re-rendering every 3.5 seconds
const HeavyBackgrounds = memo(() => (
  <>
    <div 
      className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none" 
      style={{ backgroundImage: 'radial-gradient(#000 1.2px, transparent 1.2px)', backgroundSize: '30px 30px' }}
    />
    <div 
      className="absolute inset-0 z-0 pointer-events-none opacity-[0.04] mix-blend-overlay"
      style={{ 
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        transform: 'translateZ(0)'
      }}
    />
    {/* Note: Removed manual willChange styles, Framer Motion handles memory better automatically */}
    <motion.div animate={{ x: [0, 20, 0], y: [0, 30, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/2 left-[-10%] transform -translate-y-1/2 w-[40vw] h-[80vh] min-w-[500px] bg-brand-gold/10 rounded-full blur-[140px] pointer-events-none z-0" />
    <motion.div animate={{ x: [0, -20, 0], y: [0, -30, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-1/2 right-[-10%] transform -translate-y-1/2 w-[40vw] h-[80vh] min-w-[500px] bg-brand-gold/10 rounded-full blur-[140px] pointer-events-none z-0" />
    <div className="absolute top-0 left-0 w-[15vw] h-full bg-gradient-to-r from-brand-black/[0.02] to-transparent pointer-events-none z-0" />
    <div className="absolute top-0 right-0 w-[15vw] h-full bg-gradient-to-l from-brand-black/[0.02] to-transparent pointer-events-none z-0" />
  </>
));

const Home = () => {
  const [index, setIndex] = useState(0);
  const [sideIndex, setSideIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
      setSideIndex((prev) => (prev + 1) % 2);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="bg-[#F4F4F4] w-full min-h-[85vh] flex items-center overflow-hidden relative">
        <HeavyBackgrounds />
        
        <div className="max-w-[90rem] mx-auto w-full px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" variants={containerVariants} initial="hidden" animate="visible">
            
            <motion.div variants={itemVariants} className="hidden lg:flex lg:col-span-3 h-32 flex-col justify-center relative overflow-hidden pl-4 border-l-2 border-brand-black/10" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)' }}>
              <AnimatePresence mode="wait">
                <motion.div key={sideIndex} {...sidebarSlide} className="flex flex-col space-y-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                    {sidebarContent.left[sideIndex].icon}
                    {sidebarContent.left[sideIndex].label}
                  </p>
                  <p className="text-sm font-semibold text-brand-black tracking-wide">{sidebarContent.left[sideIndex].value}</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <motion.div className="col-span-1 lg:col-span-6 flex flex-col items-center text-center z-10 px-4">
              <motion.div variants={itemVariants} className="mb-6 flex items-center justify-center gap-3">
                <span className="w-8 h-[1px] bg-brand-gold"></span>
                <span className="text-brand-black/60 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">SDVK Industrial Supply</span>
                <span className="w-8 h-[1px] bg-brand-gold"></span>
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-5xl lg:text-[4.2rem] xl:text-[4.8rem] leading-[1.1] tracking-tight text-brand-black mb-6">
                <span className="font-black drop-shadow-sm">Premium Oil.</span> <br />
                <div className="h-[1.2em] relative overflow-hidden block w-full mt-1">
                  <AnimatePresence mode="popLayout">
                    <motion.span key={index} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -60, opacity: 0 }} transition={smoothSpring} className="absolute inset-0 text-brand-gold font-normal drop-shadow-sm">
                      {phrases[index]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-base sm:text-lg text-brand-black/70 font-regular leading-relaxed mb-10 max-w-xl mx-auto">
                Optimizing the global supply chain for lubricants. We deliver high-volume industrial barrels and premium bottles worldwide with uncompromising precision.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-5">
                <motion.button whileHover={{ scale: 1.02, backgroundColor: "#FFD700", color: "#000000" }} whileTap={{ scale: 0.98 }} transition={snappySpring} className="w-full sm:w-auto px-10 py-4 bg-brand-black text-brand-white font-bold text-sm uppercase tracking-[0.15em] rounded-sm shadow-xl shadow-black/10">
                  View Catalog
                </motion.button>
                <motion.button whileHover={{ scale: 1.02, borderColor: "#000000" }} whileTap={{ scale: 0.98 }} transition={snappySpring} className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-gray-300 text-brand-black font-bold text-sm uppercase tracking-[0.15em] flex items-center justify-center gap-3 rounded-sm group">
                  Request Quote
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div variants={itemVariants} className="hidden lg:flex lg:col-span-3 h-32 flex-col justify-center relative overflow-hidden text-right pr-4 border-r-2 border-brand-black/10" style={{ maskImage: 'linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)' }}>
              <AnimatePresence mode="wait">
                <motion.div key={sideIndex} {...sidebarSlide} className="flex flex-col space-y-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] flex items-center justify-end gap-2">
                    {sidebarContent.right[sideIndex].label}
                    {sidebarContent.right[sideIndex].icon}
                  </p>
                  <p className="text-sm font-semibold text-brand-black tracking-wide">{sidebarContent.right[sideIndex].value}</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>

          </motion.div>
        </div>
      </div>

      <Main_Service />
      <Brand_Carousel/>
      <InfrastructureTree/>
      <Cobe/>
      <Footer/>
    </>
  );
};

export default Home;