"use client";

import { motion } from "framer-motion";
import { aboutData } from "@data/about";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0B131E] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mb-12"
        >
          <span className="text-xs uppercase font-bold tracking-widest text-[#E87A24]">
            {aboutData.tagline}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 mb-6">
            Pioneering PMC in Luxury Interior Design
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            {aboutData.heroText}
          </p>

          {/* Delivered Sqft Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#142132] border border-[#D4AF37]/30 rounded-lg">
            <span className="text-xs uppercase tracking-wider text-slate-400">Total Delivered Area:</span>
            <span className="text-sm font-bold text-[#D4AF37]">{aboutData.deliveredSqft}</span>
          </div>
        </motion.div>

        {/* Iconic Towers Marquee */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs uppercase tracking-widest text-slate-400 mb-6 font-semibold">
            Presence Across Mumbai's Iconic Towers
          </p>
          <div className="overflow-hidden whitespace-nowrap relative py-4">
            <div className="flex gap-8 animate-marquee">
              {[...aboutData.iconicTowers, ...aboutData.iconicTowers].map((tower, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 px-6 py-3 bg-[#142132] border border-white/10 rounded-md text-sm font-medium text-slate-200"
                >
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  {tower}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}