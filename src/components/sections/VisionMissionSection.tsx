"use client";

import { motion } from "framer-motion";
import { aboutData } from "@data/about";

export default function VisionMissionSection() {
  return (
    <section id="vision" className="py-24 bg-[#142132] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl bg-[#0B131E] border border-[#D4AF37]/20 relative overflow-hidden"
          >
            <span className="text-xs uppercase font-bold tracking-widest text-[#D4AF37]">Our Vision</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-3 mb-4">
              Professionalizing Interior Execution
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {aboutData.vision}
            </p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl bg-[#0B131E] border border-[#1E6B9B]/30 relative overflow-hidden"
          >
            <span className="text-xs uppercase font-bold tracking-widest text-[#1E6B9B]">Our Mission</span>
            <h3 className="text-2xl md:text-3xl font-bold text-white mt-3 mb-4">
              Financial Risk Reduction & Efficiency
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {aboutData.mission}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}