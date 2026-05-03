import React from 'react';
import { motion } from 'framer-motion';

// Move static data outside to prevent it from re-allocating memory on every render
const services = [
  {
    id: "01",
    title: "Industrial Barrels",
    description: "High-capacity oil and lubricant drums engineered for massive industrial applications. ISO-certified vessels ensuring zero contamination and maximum transport efficiency.",
    metrics: ["55-Gal Capacity", "Epoxy-Lined", "Bulk Output"],
    bgClass: "bg-white border border-gray-200 shadow-[0_20px_40px_rgba(0,0,0,0.06)]",
    textClass: "text-brand-black",
    descClass: "text-brand-black/70",
    accent: "bg-brand-gold",
    kicker: "text-brand-gold"
  },
  {
    id: "02",
    title: "Commercial Bottles",
    description: "Premium, retail-ready commercial lubricant packaging. Precision-engineered bottles designed for maximum shelf impact, structural integrity, and fluid preservation.",
    metrics: ["Custom Molded", "Tamper-Evident", "Multi-Viscosity"],
    bgClass: "bg-[#FAFAFA] border border-gray-300 shadow-[0_20px_40px_rgba(0,0,0,0.08)]",
    textClass: "text-brand-black",
    descClass: "text-brand-black/70",
    accent: "bg-brand-black/20",
    kicker: "text-brand-black/40"
  },
  {
    id: "03",
    title: "Global Logistics",
    description: "Uncompromising end-to-end supply chain management. We navigate complex international shipping routes to deliver your high-volume orders exactly when required.",
    metrics: ["45+ Markets", "ISO 9001", "Port-to-Port"],
    bgClass: "bg-brand-black border border-brand-black shadow-[0_20px_50px_rgba(0,0,0,0.3)]",
    textClass: "text-white",
    descClass: "text-white/70",
    accent: "bg-brand-gold",
    kicker: "text-brand-gold"
  }
];

const Main_Service = () => {
  return (
    <section className="bg-[#F4F4F4] w-full relative pt-24 pb-48 z-20">
      
      {/* Kept the lightweight dot grid, but completely removed the heavy SVG noise filter */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#000 1.2px, transparent 1.2px)', backgroundSize: '30px 30px' }}
      />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 relative">
          
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-32 flex flex-col items-start pr-0 lg:pr-8">
              
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-brand-gold"></span>
                  <span className="text-brand-black/60 text-xs font-bold uppercase tracking-[0.25em]">Core Capabilities</span>
                </div>
                
                <h2 className="text-4xl lg:text-6xl font-black tracking-tight text-brand-black leading-[1.05] mb-8">
                  Engineered for <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-black to-gray-500">Global Scale.</span>
                </h2>
                
                <p className="text-base lg:text-lg text-brand-black/70 font-normal leading-relaxed mb-10 max-w-md">
                  We don't just supply products; we engineer the entire supply chain. From high-capacity industrial barrels to retail-ready commercial bottles, our infrastructure is built for uncompromising reliability.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-8 border-t border-gray-300/50 w-full max-w-md">
                  <div>
                    <p className="text-3xl font-black text-brand-black mb-1">99.9%</p>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-black/50">Fulfillment Rate</p>
                  </div>
                  <div>
                    <p className="text-3xl font-black text-brand-black mb-1">ISO</p>
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand-black/50">9001 Certified</p>
                  </div>
                </div>

              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-[15vh] lg:gap-[30vh] mt-16 lg:mt-0">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="sticky w-full"
                style={{ top: `calc(8rem + ${index * 2.5}rem)`, zIndex: index }}
              >
                <div className={`w-full p-8 sm:p-10 lg:p-14 rounded-[32px] flex flex-col ${service.bgClass}`}>
                  
                  <div className="flex justify-between items-start mb-10 lg:mb-12">
                    <h3 className={`text-3xl lg:text-4xl font-black tracking-tight w-2/3 ${service.textClass}`}>{service.title}</h3>
                    <p className={`font-black text-xl lg:text-2xl tracking-[0.1em] ${service.kicker}`}>{service.id}</p>
                  </div>

                  <p className={`text-sm lg:text-base font-normal leading-relaxed mb-10 lg:mb-12 max-w-lg ${service.descClass}`}>
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-current/10 mt-auto">
                    {service.metrics.map((metric, idx) => (
                      <div key={idx} className="flex flex-col">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`h-[2px] w-4 ${service.accent}`}></span>
                          <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${service.textClass} opacity-50`}>Spec 0{idx + 1}</p>
                        </div>
                        <p className={`text-sm font-bold tracking-wide ${service.textClass}`}>{metric}</p>
                      </div>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default React.memo(Main_Service);