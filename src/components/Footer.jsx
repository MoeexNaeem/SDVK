import React from 'react';
import { Mail, MapPin, Phone, ArrowRight, ChevronRight } from 'lucide-react';

const footerLinks = {
  products: [
    { name: 'Commercial Packaging', href: '#' },
    { name: 'Hydraulic Bulk Drums', href: '#' },
    { name: 'Specialty Lubricants', href: '#' },
    { name: 'Heavy-Duty Vessels', href: '#' },
  ],
  company: [
    { name: 'About SDVK', href: '#' },
    { name: 'Global Network', href: '#' },
    { name: 'ISO 9001 Certification', href: '#' },
    { name: 'Sustainability', href: '#' },
    { name: 'Careers', href: '#' },
  ],
  support: [
    { name: 'Request a Quote', href: '#' },
    { name: 'Technical Data Sheets', href: '#' },
    { name: 'Shipping & Logistics', href: '#' },
    { name: 'Contact Support', href: '#' },
  ]
};

const Footer = () => {
  return (
    <footer className="bg-[#0a0b0f] pt-20 pb-8 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Newsletter / CTA */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 pb-16 border-b border-white/10">
          <div className="max-w-xl">
            <h3 className="text-white text-2xl font-bold tracking-tight mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
              Global Supply Chain Insights.
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Subscribe to receive the latest updates on industrial lubricant logistics, market shifts, and technical data sheets directly to your inbox.
            </p>
          </div>
          <form className="flex w-full lg:w-auto h-12" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Business email address" 
              className="bg-white/5 border border-white/10 text-white px-5 py-3 outline-none focus:border-[#D4AF37] transition-colors w-full lg:w-80 text-sm placeholder:text-gray-600 rounded-l-sm"
              required
            />
            <button 
              type="submit" 
              className="bg-[#D4AF37] hover:bg-[#c29e2f] text-black px-6 flex items-center justify-center transition-colors rounded-r-sm group"
            >
              <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 py-16">
          
          {/* Company Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#D4AF37] flex items-center justify-center rounded-sm text-black font-black text-xl leading-none">
                S
              </div>
              <span className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
                SDVK <span className="text-gray-500 font-light">INDUSTRIAL</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 pr-4">
              Precision-engineered lubricants and high-volume industrial bulk packaged securely for global port-to-port fulfillment. Originating in South Africa, delivered worldwide.
            </p>
            <div className="flex items-center gap-4">
              <span className="px-3 py-1 border border-white/10 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-sm">ISO 9001:2015</span>
              <span className="px-3 py-1 border border-white/10 text-gray-400 text-[10px] font-bold uppercase tracking-widest rounded-sm">Global Partner</span>
            </div>
          </div>

          {/* Products Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Products</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-[#D4AF37] transition-colors flex items-center group">
                    <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-[#D4AF37] mr-1" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Company</h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 text-sm hover:text-[#D4AF37] transition-colors flex items-center group">
                    <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-[#D4AF37] mr-1" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Headquarters</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm group">
                <MapPin size={18} className="text-gray-500 group-hover:text-[#D4AF37] transition-colors shrink-0 mt-0.5" />
                <p className="leading-relaxed">120 Industrial Logistics Park<br />Johannesburg, 2000<br />South Africa</p>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm group">
                <Phone size={18} className="text-gray-500 group-hover:text-[#D4AF37] transition-colors shrink-0" />
                <a href="tel:+27115550198" className="hover:text-white transition-colors">+27 (11) 555-0198</a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm group">
                <Mail size={18} className="text-gray-500 group-hover:text-[#D4AF37] transition-colors shrink-0" />
                <a href="mailto:global@sdvk-industrial.com" className="hover:text-white transition-colors">global@sdvk-industrial.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} SDVK Industrial Supply. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</a>
            
            <div className="h-4 w-[1px] bg-white/20 mx-2 hidden sm:block"></div>
            
            {/* Social SVGs */}
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-500 hover:text-[#D4AF37] transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;