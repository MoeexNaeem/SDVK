import React from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Zap, ShieldCheck, Globe } from 'lucide-react';

import Green_Bottle from '../Images/Green_Bottle.png';
import light_green from '../Images/light_green.png';
import golden_bottle from '../Images/golden_bottle.png';
import barrel from '../Images/barrel.png';

const steps = [
  {
    kicker: "TIER 01",
    icon: <Globe size={14} strokeWidth={2.5} />,
    title: "Commercial Packaging",
    desc: "Precision-engineered retail bottles designed for maximum shelf impact, structural integrity, and fluid preservation.",
    image: Green_Bottle,
    side: "left",
  },
  {
    kicker: "TIER 02",
    icon: <Zap size={14} strokeWidth={2.5} />,
    title: "Hydraulic Bulk",
    desc: "High-capacity AW-32 drums engineered for massive industrial applications, ensuring zero contamination.",
    image: light_green,
    side: "right",
  },
  {
    kicker: "TIER 03",
    icon: <MousePointer2 size={14} strokeWidth={2.5} />,
    title: "Specialty Lubricants",
    desc: "Premium lithium complex grease packaged securely for extreme pressure industrial applications.",
    image: golden_bottle,
    side: "left",
  },
  {
    kicker: "TIER 04",
    icon: <ShieldCheck size={14} strokeWidth={2.5} />,
    title: "High-Volume Output",
    desc: "ISO-certified heavy-duty vessels ensuring secure port-to-port transit for global fulfillment.",
    image: barrel,
    side: "right",
  },
];

// ── Mobile card (single column) ───────────────────────────────────────────────
const MobileCard = ({ step, i }) => (
  <motion.div
    key={i}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
    className="relative bg-white border border-[#E8E8E8] rounded-[18px] overflow-hidden"
  >
    {/* Gold top accent bar */}
    <div className="absolute top-0 left-6 right-6 h-[2px] bg-brand-gold/40 rounded-b-full" />

    {/* Product image */}
    <div className="flex justify-center pt-8 pb-4">
      <img
        src={step.image}
        alt={step.title}
        className="w-[100px] h-[130px] object-contain mix-blend-multiply drop-shadow-lg"
      />
    </div>

    {/* Text */}
    <div className="px-6 pb-7">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-brand-gold">{step.icon}</span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
          {step.kicker}
        </span>
      </div>
      <h3 className="text-[17px] font-bold text-[#111] tracking-[-0.02em] leading-snug mb-2"
        style={{ fontFamily: "'Syne', sans-serif" }}>
        {step.title}
      </h3>
      <p className="text-[13px] text-[#888] font-light leading-[1.7]">{step.desc}</p>
    </div>
  </motion.div>
);

// ── Desktop card (zigzag timeline, unchanged) ─────────────────────────────────
const DesktopCard = ({ step }) => (
  <div className="relative bg-white border border-[#E8E8E8] group-hover:border-brand-gold
    rounded-[20px] w-full max-w-[420px] min-h-[164px] flex items-center
    group-hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-visible">

    <div className="absolute left-0 top-[20%] bottom-[20%] w-[3px] bg-brand-gold
      rounded-r-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div className="absolute -left-[60px] top-1/2 -translate-y-1/2 w-[120px] h-[155px]
      flex items-center justify-center pointer-events-none z-10">
      <img
        src={step.image}
        alt={step.title}
        className="w-full h-full object-contain mix-blend-multiply
          drop-shadow-xl group-hover:scale-[1.14] transition-transform duration-[450ms]
          ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      />
    </div>

    <div className="pl-[80px] pr-[30px] py-7 w-full">
      <div className="flex items-center gap-[7px] mb-2 text-brand-gold opacity-70 group-hover:opacity-100 transition-opacity duration-300">
        {step.icon}
        <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">{step.kicker}</span>
      </div>
      <h3 className="text-[18px] font-bold text-[#111] group-hover:text-brand-gold
        tracking-[-0.02em] leading-[1.2] mb-[9px] transition-colors duration-300"
        style={{ fontFamily: "'Syne', sans-serif" }}>
        {step.title}
      </h3>
      <p className="text-[13.5px] text-[#888] font-light leading-[1.7]">{step.desc}</p>
    </div>
  </div>
);

// ── Main component ────────────────────────────────────────────────────────────
const InfrastructureTree = () => {
  return (
    <section className="bg-[#F4F4F4] py-24 overflow-hidden relative z-20">

      {/* Dot texture */}
      <div
        className="absolute inset-0 z-0 opacity-[0.055] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#000 1.2px, transparent 1.2px)', backgroundSize: '30px 30px' }}
      />

      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-[72px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="mb-[18px] flex items-center justify-center gap-3">
              <span className="w-8 h-[2px] bg-brand-gold" />
              <span className="text-brand-gold text-[10px] font-semibold uppercase tracking-[0.28em]">Global Inventory</span>
              <span className="w-8 h-[2px] bg-brand-gold" />
            </div>
            <h2 className="text-[clamp(2.2rem,4vw,3.4rem)] font-black tracking-[-0.03em] text-[#111] leading-none mb-[14px]"
              style={{ fontFamily: "'Syne', sans-serif" }}>
              Product <span className="text-brand-gold">Hierarchy.</span>
            </h2>
            <p className="text-[15px] text-[#666] font-light max-w-[520px] mx-auto leading-[1.75]">
              Explore our comprehensive supply chain architecture, from premium commercial packaging up to high-volume industrial barrels.
            </p>
          </motion.div>
        </div>

        {/* ── MOBILE layout (hidden on lg+) ── */}
        <div className="lg:hidden">
          {/* Vertical spine behind cards */}
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#E0E0E0] rounded-full pointer-events-none">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-brand-gold origin-top rounded-full"
              />
            </div>

            <div className="flex flex-col gap-5 relative z-10">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-3">
                  {/* Diamond node */}
                  <div className="w-9 h-9 bg-[#F4F4F4] border-2 border-[#111] rotate-45 flex items-center justify-center shadow-sm shrink-0">
                    <div className="w-2 h-2 bg-brand-gold" />
                  </div>
                  {/* Card — full width with side padding */}
                  <div className="w-full px-2">
                    <MobileCard step={step} i={i} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── DESKTOP layout (hidden below lg) — completely unchanged ── */}
        <div className="hidden lg:block">
          <div className="relative max-w-[1000px] mx-auto">

            {/* Spine */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#E0E0E0] z-0 rounded-full">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-brand-gold origin-top rounded-full"
              />
            </div>

            <div className="flex flex-col">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease: "easeOut" }}
                  className="group grid items-center min-h-[220px]"
                  style={{ gridTemplateColumns: '1fr 80px 1fr' }}
                >
                  {/* Left cell */}
                  <div className="flex justify-end pr-10">
                    {step.side === 'left' && <DesktopCard step={step} />}
                  </div>

                  {/* Node */}
                  <div className="flex justify-center items-center relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-[#D8D8D8] group-hover:bg-brand-gold transition-colors duration-300 z-0" />
                    <div className="relative w-11 h-11 bg-[#F4F4F4] border-2 border-[#111]
                      group-hover:border-brand-gold rotate-45 flex items-center justify-center
                      group-hover:scale-[1.12] transition-all duration-300 z-10 shadow-sm">
                      <div className="w-2.5 h-2.5 bg-brand-gold" />
                    </div>
                  </div>

                  {/* Right cell */}
                  <div className="flex justify-start pl-10">
                    {step.side === 'right' && <DesktopCard step={step} />}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer globe */}
            <div className="flex justify-center mt-0 relative z-20">
              <div className="w-[2px] h-10 bg-gradient-to-b from-brand-gold to-brand-gold/30" />
            </div>
            <div className="flex justify-center relative z-20">
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                className="w-16 h-16 bg-[#111] rounded-[16px] flex items-center justify-center
                  text-brand-gold shadow-lg border border-brand-gold/25"
              >
                <Globe size={28} strokeWidth={2} />
              </motion.div>
            </div>

          </div>
        </div>

        {/* Globe on mobile too */}
        <div className="lg:hidden flex flex-col items-center mt-6 relative z-20">
          <div className="w-[2px] h-8 bg-gradient-to-b from-brand-gold to-brand-gold/30" />
          <motion.div
            initial={{ scale: 0, rotate: -45 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
            className="w-14 h-14 bg-[#111] rounded-[14px] flex items-center justify-center
              text-brand-gold shadow-lg border border-brand-gold/25"
          >
            <Globe size={24} strokeWidth={2} />
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default InfrastructureTree;