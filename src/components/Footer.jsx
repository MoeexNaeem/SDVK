import React from 'react';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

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
    { name: 'ISO Certification', href: '#' },
    { name: 'Careers', href: '#' },
  ],
  support: [
    { name: 'Request a Quote', href: '#' },
    { name: 'Technical Sheets', href: '#' },
    { name: 'Shipping & Logistics', href: '#' },
    { name: 'Contact Support', href: '#' },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-[#080909] border-t border-white/[0.06]">

      {/* ── Main grid ── */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-12 gap-x-8 gap-y-12">

          {/* Brand column */}
          <div className="col-span-12 lg:col-span-4">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 bg-[#D4AF37] flex items-center justify-center rounded-[2px] text-black font-black text-base leading-none shrink-0">
                S
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                SDVK <span className="text-white/30 font-light">INDUSTRIAL</span>
              </span>
            </div>

            <p className="text-white/40 text-[13px] leading-[1.75] mb-7 max-w-xs">
              High-volume lubricant supply for global markets. Precision-packaged from Johannesburg, delivered port-to-port worldwide.
            </p>

            {/* Badges */}
            <div className="flex items-center gap-2 mb-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 border border-white/10 px-2.5 py-1 rounded-[2px]">
                ISO 9001:2015
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/25 border border-white/10 px-2.5 py-1 rounded-[2px]">
                45+ Markets
              </span>
            </div>

            {/* Email subscribe */}
            <div className="flex h-10">
              <input
                type="email"
                placeholder="Business email"
                className="flex-1 min-w-0 bg-white/[0.04] border border-white/10 border-r-0 text-white text-[13px] px-4 outline-none focus:border-[#D4AF37]/60 transition-colors placeholder:text-white/20 rounded-l-[2px]"
              />
              <button className="bg-[#D4AF37] hover:bg-[#c9a630] transition-colors px-4 flex items-center justify-center rounded-r-[2px] group shrink-0">
                <ArrowRight size={15} className="text-black group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Products */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/25 mb-5">Products</p>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/45 hover:text-[#D4AF37] text-[13px] transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-6 sm:col-span-4 lg:col-span-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/25 mb-5">Company</p>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/45 hover:text-[#D4AF37] text-[13px] transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/25 mb-5">Contact</p>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5">
                <MapPin size={13} className="text-white/20 mt-0.5 shrink-0" />
                <span className="text-white/40 text-[13px] leading-relaxed">
                  120 Industrial Logistics Park<br />Johannesburg, South Africa
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={13} className="text-white/20 shrink-0" />
                <a href="tel:+27115550198" className="text-white/40 hover:text-white text-[13px] transition-colors">
                  +27 (11) 555-0198
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={13} className="text-white/20 shrink-0" />
                <a href="mailto:global@sdvk-industrial.com" className="text-white/40 hover:text-white text-[13px] transition-colors">
                  global@sdvk-industrial.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-[11px] tracking-wide">
            © {new Date().getFullYear()} SDVK Industrial Supply. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/20 hover:text-white/60 text-[11px] tracking-wide transition-colors">Privacy</a>
            <a href="#" className="text-white/20 hover:text-white/60 text-[11px] tracking-wide transition-colors">Terms</a>
            <div className="w-px h-3 bg-white/10" />
            {/* LinkedIn */}
            <a href="#" aria-label="LinkedIn" className="text-white/20 hover:text-[#D4AF37] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            {/* X / Twitter */}
            <a href="#" aria-label="Twitter" className="text-white/20 hover:text-[#D4AF37] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;