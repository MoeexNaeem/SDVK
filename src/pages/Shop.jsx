import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Adjusted path imports
import Green_Bottle from '../Images/Green_Bottle.png';
import light_green from '../Images/light_green.png'
import golden_bottle from '../Images/golden_bottle.png'
import barrel from '../Images/barrel.png'

// Move arrays outside to stop recreation on render
const products = [
  {
    id: "PRD-SD-001",
    name: "Castrol Edge 5W-30",
    category: "Commercial Bottles",
    spec: "Advanced Full Synthetic",
    description: "Engineered with Fluid TITANIUM Technology to withstand higher pressures and reduce friction.",
    price: "$48.99",
    imageURL: Green_Bottle 
  },
  {
    id: "PRD-SD-002",
    name: "55-Gal Hydraulic Fluid Bulk",
    category: "Industrial Barrels",
    spec: "AW-32 Anti-Wear",
    description: "High-performance hydraulic fluid designed for heavy industrial machinery.",
    price: "$51.99",
    imageURL: light_green
  },
  {
    id: "PRD-SD-003",
    name: "Heavy-Duty Grease Keg",
    category: "Industrial Barrels",
    spec: "NLGI Grade 2 Lithium",
    description: "Premium multi-purpose lithium complex grease for extreme pressure applications.",
    price: "$210.00",
    imageURL: golden_bottle
  },
  {
    id: "PRD-SD-004",
    name: "Castrol GTX High Mileage",
    category: "Commercial Bottles",
    spec: "20W-50 Synthetic Blend",
    description: "Formulated to help prevent emission system failure and extend the life of older vehicles.",
    price: "$32.50",
    imageURL: barrel
  },
  {
    id: "PRD-SD-005",
    name: "275-Gal Transmission Tote",
    category: "Specialty",
    spec: "Multi-Vehicle ATF",
    description: "Bulk intermediate container of advanced transmission fluid.",
    price: "Request Quote",
    imageURL: "https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "PRD-SD-006",
    name: "Industrial Gear Oil",
    category: "Industrial Barrels",
    spec: "ISO 220 / 55 Gallons",
    description: "Extreme pressure gear lubricant designed for enclosed industrial gear drives.",
    price: "Request Quote",
    imageURL: "https://images.unsplash.com/photo-1627916607164-1629d8a37989?q=80&w=800&auto=format&fit=crop"
  }
];

const categories = ["All Products", "Industrial Barrels", "Commercial Bottles", "Specialty"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
};

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All Products");

  // useMemo ensures the filter logic only runs when activeCategory actually changes
  const filteredProducts = useMemo(() => {
    return activeCategory === "All Products" 
      ? products 
      : products.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-[#F4F4F4] min-h-screen w-full relative pt-32 pb-32 z-20 overflow-hidden">
      
      {/* Kept the lightweight dot grid, completely removed the heavy SVG noise filter */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.08] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#000 1.2px, transparent 1.2px)', backgroundSize: '30px 30px' }}
      />

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-brand-gold"></span>
              <span className="text-brand-black/60 text-xs font-bold uppercase tracking-[0.25em]">Global Inventory</span>
              <span className="w-8 h-[2px] bg-brand-gold"></span>
            </div>
            <h1 className="text-4xl lg:text-[4.5rem] font-black tracking-tight text-brand-black leading-none mb-6">
              Product Catalog.
            </h1>
            <p className="text-brand-black/70 max-w-2xl mx-auto text-lg">
              Browse our high-capacity industrial reserves and commercial packaging. Engineered for performance, delivered at scale.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 mb-16 border-b border-gray-200 pb-4">
          {categories.map((category) => (
            <div key={category} className="relative">
              <button
                onClick={() => setActiveCategory(category)}
                className={`text-xs font-bold uppercase tracking-[0.15em] pb-2 transition-colors duration-300 ${
                  activeCategory === category ? "text-brand-black" : "text-brand-black/40 hover:text-brand-black/70"
                }`}
              >
                {category}
              </button>
              {activeCategory === category && (
                <motion.div 
                  layoutId="activeCategory"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </div>
          ))}
        </div>

        <motion.div 
          variants={containerVariants} initial="hidden" animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id} variants={itemVariants} layout
                className="group relative w-full h-[520px] flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white hover:border-gray-300 hover:shadow-2xl transition-all duration-500 cursor-pointer"
              >
                
                <div className="relative w-full h-[50%] bg-gradient-to-b from-[#F4F4F4] to-[#EAEAEA] flex items-center justify-center p-8 overflow-hidden">
                  <div className="absolute top-4 left-4 z-20">
                    <span className="bg-white/80 backdrop-blur-sm border border-white text-brand-black text-[9px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-sm">
                      {product.category}
                    </span>
                  </div>

                  <img 
                    src={product.imageURL} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-xl group-hover:scale-110 transition-transform duration-700 ease-out z-10"
                  />
                </div>

                <div className="relative w-full h-[50%] p-6 flex flex-col bg-white">
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-gray-400 tracking-widest">
                      {product.id}
                    </span>
                    <span className="flex items-center gap-1.5 text-[9px] font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                      In Stock
                    </span>
                  </div>

                  <h3 className="text-xl lg:text-2xl font-black text-brand-black leading-tight mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-2">
                    {product.spec}
                  </p>

                  <p className="text-xs text-brand-black/60 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  <div className="flex-grow"></div>

                  <div className="w-full h-[1px] bg-gray-100 mb-4 group-hover:bg-brand-gold/30 transition-colors duration-500"></div>

                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Your Price</p>
                      <p className="text-2xl font-black text-brand-black tracking-tight">{product.price}</p>
                    </div>
                    
                    <button className="bg-brand-black text-white h-11 px-6 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase tracking-widest group-hover:bg-brand-gold group-hover:text-brand-black transition-colors duration-300 shadow-md">
                      {product.price === "Request Quote" ? "Quote" : "Add to Cart"}
                    </button>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default React.memo(Shop);