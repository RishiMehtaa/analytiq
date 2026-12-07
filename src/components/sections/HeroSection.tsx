"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0B131E] overflow-hidden pt-24 pb-16">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1E6B9B]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-xs md:text-sm font-semibold tracking-widest uppercase text-[#D4AF37] mb-4 border border-[#D4AF37]/30 px-4 py-1.5 rounded-full bg-[#142132]/60">
            Project Management Consultancy
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight max-w-5xl mx-auto mb-6">
            Precision Management for <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#f1d77e] to-[#E87A24]">
              Luxury Interior Real Estate
            </span>
          </h1>
          <p className="text-base md:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed mb-10">
            Engineered execution, complete spend visibility, and uncompromised quality for Mumbai’s most prestigious residential spaces.
          </p>
        </motion.div>

        {/* Hero Quick Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mt-12 bg-[#142132]/80 border border-white/10 p-6 md:p-8 rounded-xl backdrop-blur-md shadow-2xl"
        >
          <div className="text-center sm:border-r border-white/10 last:border-none p-2">
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#D4AF37]">200,000+</h3>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">Sq. Ft. Delivered</p>
          </div>
          <div className="text-center sm:border-r border-white/10 last:border-none p-2">
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#E87A24]">25+ Years</h3>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">Founder Experience</p>
          </div>
          <div className="text-center p-2">
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#1E6B9B]">34+</h3>
            <p className="text-xs uppercase tracking-wider text-slate-400 mt-1">Iconic Luxury Projects</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}