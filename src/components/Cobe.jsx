import React, { useEffect, useRef, useState, useCallback } from 'react';
import createGlobe from 'cobe';
import { motion, useInView } from 'framer-motion';

// South Africa HQ + key oil trade partner ports
const MARKERS = [
  // HQ - Johannesburg, South Africa
  { location: [-26.2041, 28.0473], size: 0.08, id: 'jhb', label: 'Johannesburg HQ', region: 'Africa' },
  // Durban Port - major SA oil export hub
  { location: [-29.8587, 31.0218], size: 0.055, id: 'durban', label: 'Durban Port', region: 'Africa' },
  // Cape Town
  { location: [-33.9249, 18.4241], size: 0.05, id: 'cpt', label: 'Cape Town', region: 'Africa' },
  // Rotterdam - global oil hub
  { location: [51.9225, 4.4792], size: 0.055, id: 'rotterdam', label: 'Rotterdam', region: 'Europe' },
  // Dubai
  { location: [25.2048, 55.2708], size: 0.055, id: 'dubai', label: 'Dubai', region: 'Middle East' },
  // Singapore
  { location: [1.3521, 103.8198], size: 0.055, id: 'singapore', label: 'Singapore', region: 'Asia' },
  // Houston
  { location: [29.7604, -95.3698], size: 0.05, id: 'houston', label: 'Houston', region: 'Americas' },
  // Mumbai
  { location: [19.076, 72.8777], size: 0.045, id: 'mumbai', label: 'Mumbai', region: 'Asia' },
  // Lagos
  { location: [6.5244, 3.3792], size: 0.045, id: 'lagos', label: 'Lagos', region: 'Africa' },
  // Shanghai
  { location: [31.2304, 121.4737], size: 0.05, id: 'shanghai', label: 'Shanghai', region: 'Asia' },
];

// Arc routes FROM South Africa outward
const ARCS = [
  { from: [-26.2041, 28.0473], to: [51.9225, 4.4792] },   // JHB → Rotterdam
  { from: [-29.8587, 31.0218], to: [25.2048, 55.2708] },  // Durban → Dubai
  { from: [-29.8587, 31.0218], to: [1.3521, 103.8198] },  // Durban → Singapore
  { from: [-33.9249, 18.4241], to: [29.7604, -95.3698] }, // Cape Town → Houston
  { from: [-26.2041, 28.0473], to: [6.5244, 3.3792] },    // JHB → Lagos
  { from: [-29.8587, 31.0218], to: [19.076, 72.8777] },   // Durban → Mumbai
  { from: [-26.2041, 28.0473], to: [31.2304, 121.4737] }, // JHB → Shanghai
];

const STATS = [
  { value: '45+', label: 'Markets Served' },
  { value: '12M+', label: 'Litres Shipped' },
  { value: '98%', label: 'On-Time Delivery' },
  { value: '24/7', label: 'Operations' },
];

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Cobe() {
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const phiRef = useRef(1.8); // Start centered on Africa
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const frameRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeMarker, setActiveMarker] = useState(null);
  const [globeReady, setGlobeReady] = useState(false);

  const initGlobe = useCallback(() => {
    if (!canvasRef.current) return;

    const size = canvasRef.current.offsetWidth;
    const dpr = Math.min(window.devicePixelRatio, 2);

    globeRef.current = createGlobe(canvasRef.current, {
      devicePixelRatio: dpr,
      width: size * dpr,
      height: size * dpr,
      phi: phiRef.current,
      theta: 0.25,
      dark: 0,
      diffuse: 1.6,
      mapSamples: 20000,
      mapBrightness: 5,
      mapBaseBrightness: 0.05,
      baseColor: [0.97, 0.95, 0.9],
      markerColor: [0.85, 0.65, 0.0],   // gold
      glowColor: [0.95, 0.88, 0.7],
      arcColor: [0.85, 0.65, 0.0],
      arcWidth: 0.6,
      arcHeight: 0.35,
      markers: MARKERS,
      arcs: ARCS,
      scale: 1.0,
      opacity: 1,
    });

    setGlobeReady(true);

    let lastTime = 0;
    const animate = (time) => {
      frameRef.current = requestAnimationFrame(animate);
      const delta = time - lastTime;
      lastTime = time;
      if (!isDragging.current) {
        phiRef.current += 0.0025 * (delta / 16.67);
      }
      globeRef.current?.update({ phi: phiRef.current });
    };
    frameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(initGlobe, 100);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frameRef.current);
      globeRef.current?.destroy();
      globeRef.current = null;
      setGlobeReady(false);
    };
  }, [isInView, initGlobe]);

  // Drag to rotate
  const handlePointerDown = (e) => {
    isDragging.current = true;
    lastX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    phiRef.current += (x - lastX.current) * 0.008;
    lastX.current = x;
  };
  const handlePointerUp = () => { isDragging.current = false; };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#181a1f] w-full overflow-hidden py-24 lg:py-32"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,215,0,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Warm glow behind globe */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-brand-gold/5 blur-[100px]" />
      </div>

      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="w-8 h-[1px] bg-brand-gold" />
            <span className="text-brand-gold/80 text-xs font-bold uppercase tracking-[0.25em]">
              Global Distribution Network
            </span>
            <span className="w-8 h-[1px] bg-brand-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl lg:text-5xl xl:text-6xl font-black text-white leading-[1.05] tracking-tight"
          >
            Shipped From{' '}
            <span className="text-brand-gold">South Africa.</span>
            <br />
            <span className="font-light text-white/70">Delivered Everywhere.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-base text-white/50 max-w-xl mx-auto leading-relaxed"
          >
            From our Johannesburg headquarters and Durban port operations, SDVK routes
            premium lubricants to 45+ markets across every continent.
          </motion.p>
        </div>

        {/* Globe + Sidebar layout */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-0">

          {/* Left stats column */}
          <div className="lg:w-[22%] flex flex-row lg:flex-col gap-4 lg:gap-6 lg:pr-8">
            {STATS.slice(0, 2).map((s, i) => (
              <motion.div
                key={s.label}
                custom={i}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={itemVariants}
                className="flex-1 lg:flex-none border border-white/10 rounded-sm p-4 lg:p-6 bg-white/[0.03]"
              >
                <p className="text-3xl lg:text-4xl font-black text-brand-gold">{s.value}</p>
                <p className="text-xs text-white/40 uppercase tracking-[0.15em] mt-1 font-semibold">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Globe */}
          <div className="lg:flex-1 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[500px] lg:h-[500px] cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              {/* Ring decoration */}
              <div className="absolute inset-[-12px] rounded-full border border-brand-gold/10 pointer-events-none" />
              <div className="absolute inset-[-28px] rounded-full border border-brand-gold/5 pointer-events-none" />

              {/* Loading shimmer */}
              {!globeReady && (
                <div className="absolute inset-0 rounded-full bg-white/5 animate-pulse flex items-center justify-center">
                  <span className="text-white/20 text-xs uppercase tracking-widest">Loading</span>
                </div>
              )}

              <canvas
                ref={canvasRef}
                style={{
                  width: '100%',
                  height: '100%',
                  opacity: globeReady ? 1 : 0,
                  transition: 'opacity 1s ease',
                }}
              />

              {/* Origin badge */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#181a1f]/80 border border-brand-gold/30 rounded-full px-3 py-1.5 backdrop-blur-sm pointer-events-none"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shadow-[0_0_6px_rgba(255,215,0,0.8)] animate-pulse" />
                <span className="text-[10px] text-brand-gold font-bold uppercase tracking-[0.2em]">
                  Johannesburg, ZA
                </span>
              </motion.div>
            </motion.div>

            {/* Drag hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5 }}
              className="mt-4 text-[10px] text-white/25 uppercase tracking-[0.2em] flex items-center gap-2"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
              </svg>
              Drag to rotate
            </motion.p>
          </div>

          {/* Right stats column */}
          <div className="lg:w-[22%] flex flex-row lg:flex-col gap-4 lg:gap-6 lg:pl-8">
            {STATS.slice(2, 4).map((s, i) => (
              <motion.div
                key={s.label}
                custom={i + 2}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                variants={itemVariants}
                className="flex-1 lg:flex-none border border-white/10 rounded-sm p-4 lg:p-6 bg-white/[0.03] lg:text-right"
              >
                <p className="text-3xl lg:text-4xl font-black text-brand-gold">{s.value}</p>
                <p className="text-xs text-white/40 uppercase tracking-[0.15em] mt-1 font-semibold">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Route legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {[
            { region: 'Africa', ports: 'Durban · Cape Town · Lagos' },
            { region: 'Europe', ports: 'Rotterdam' },
            { region: 'Middle East', ports: 'Dubai' },
            { region: 'Asia', ports: 'Singapore · Mumbai · Shanghai' },
            { region: 'Americas', ports: 'Houston' },
          ].map((item) => (
            <div
              key={item.region}
              className="flex items-center gap-2 border border-white/10 rounded-sm px-4 py-2 bg-white/[0.02]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0" />
              <span className="text-[10px] text-white/60 uppercase tracking-[0.15em] font-semibold">
                {item.region}
              </span>
              <span className="text-[10px] text-white/30">·</span>
              <span className="text-[10px] text-white/35 tracking-wide">{item.ports}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}