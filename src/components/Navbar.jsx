import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Shop', path: '/shop' },
    { title: 'Service', path: '/services' },
    { title: 'Company', path: '/about' },
  ];

  const menuVariants = {
    closed: { opacity: 0, y: -20 },
    open: {
      opacity: 1,
      y: 0,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <>
      {/* Enterprise Utility Bar (Top) */}
      <div className="bg-brand-black text-brand-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex space-x-6">
            <span className="flex items-center gap-2">
              <svg className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
              Global Operations
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              contact@sdvk.com
            </span>
          </div>
          <div className="flex space-x-4">
            <NavLink to="/portal" className="hover:text-brand-gold transition-colors">Client Portal</NavLink>
            <NavLink to="/careers" className="hover:text-brand-gold transition-colors">Careers</NavLink>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer group">
              <NavLink to="/" className="text-brand-black font-extrabold text-3xl tracking-tighter flex items-end">
                SDVK
                <span className="inline-block w-2 h-2 bg-brand-gold rounded-full ml-1 mb-1 group-hover:scale-150 transition-transform duration-300"></span>
              </NavLink>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1 relative">
              {navLinks.map((link, index) => (
                <NavLink
                  key={index}
                  to={link.path}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={({ isActive }) => 
                    `relative px-5 py-2 text-sm font-semibold uppercase tracking-wider transition-colors duration-300 ${
                      /* REMOVED ACTIVE STATE FOR HOME */
                      isActive && link.title !== 'Home' ? 'text-brand-gold' : 'text-brand-black'
                    }`
                  }
                >
                  {link.title}
                  {hoveredIndex === index && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </NavLink>
              ))}
              
              <div className="pl-6 border-l border-gray-300 ml-2">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex items-center justify-center px-6 py-2.5 bg-brand-gold text-brand-black font-bold text-sm uppercase tracking-wider overflow-hidden rounded-sm"
                >
                  <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-brand-black rounded-full group-hover:w-56 group-hover:h-56"></span>
                  <span className="relative flex items-center gap-2 group-hover:text-brand-white transition-colors duration-300">
                    Partner With Us
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </span>
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-brand-black p-2 focus:outline-none"
              >
                <motion.div animate={isOpen ? "open" : "closed"} className="w-6 h-5 flex flex-col justify-between">
                  <motion.span 
                    variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 8 } }} 
                    className="w-full h-0.5 bg-brand-black block transition-transform origin-left"
                  ></motion.span>
                  <motion.span 
                    variants={{ closed: { opacity: 1 }, open: { opacity: 0 } }} 
                    className="w-full h-0.5 bg-brand-black block transition-opacity"
                  ></motion.span>
                  <motion.span 
                    variants={{ closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -8 } }} 
                    className="w-full h-0.5 bg-brand-black block transition-transform origin-left"
                  ></motion.span>
                </motion.div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="md:hidden absolute top-full left-0 w-full bg-brand-white border-b border-gray-200 shadow-2xl"
            >
              <div className="px-6 py-8 space-y-6 flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.div key={index} variants={itemVariants}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `text-2xl font-bold hover:text-brand-gold transition-colors duration-200 flex items-center justify-between ${
                          /* REMOVED ACTIVE STATE FOR HOME */
                          isActive && link.title !== 'Home' ? 'text-brand-gold' : 'text-brand-black'
                        }`
                      }
                      onClick={() => setIsOpen(false)}
                    >
                      {link.title}
                      <svg className="w-5 h-5 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                    </NavLink>
                  </motion.div>
                ))}
                <motion.div variants={itemVariants} className="pt-6 border-t border-gray-100">
                  <button className="w-full bg-brand-gold text-brand-black px-6 py-4 rounded-sm font-bold text-sm uppercase tracking-wider hover:bg-brand-black hover:text-brand-white transition-colors duration-300 flex justify-center items-center gap-2">
                    Partner With Us
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;