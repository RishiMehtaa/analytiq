"use client";

import { motion } from "framer-motion";
import { advantagesData } from "@data/advantages";

export default function AdvantagesSection() {
  return (
    <section id="advantages" className="py-24 bg-[#142132]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-[#E87A24]">
            Why Choose AnalytIQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">
            6 Core Process Pillars
          </h2>
        </div>

        {/* Process Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantagesData.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-[#0B131E] p-8 rounded-xl border border-white/5 hover:border-[#D4AF37]/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Number Badge */}
                <span className="text-3xl font-extrabold text-[#D4AF37]/40 group-hover:text-[#D4AF37] transition-colors">
                  0{idx + 1}
                </span>

                {/* Pillar Title & Description */}
                <h3 className="text-xl font-bold text-white mt-4 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Points List */}
                <ul className="space-y-2 border-t border-white/5 pt-4">
                  {pillar.points.map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}