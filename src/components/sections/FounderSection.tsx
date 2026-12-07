"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { founderData, additionalTeamNote } from "@data/founder";

export default function FounderSection() {
  return (
    <section id="founder" className="py-24 bg-[#0B131E] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#D4AF37]/30 bg-[#142132]">
              <Image
                src={founderData.image}
                alt={founderData.name}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B131E] via-transparent to-transparent opacity-60" />
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <span className="text-xs uppercase font-bold tracking-widest text-[#E87A24]">
              Leadership & Experience
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mt-2">
              {founderData.name}
            </h2>
            <p className="text-[#D4AF37] text-lg font-medium mt-1 mb-6">
              {founderData.role}
            </p>

            <p className="text-slate-300 leading-relaxed mb-8">
              {founderData.bio}
            </p>

            {/* Qualifications */}
            <div className="mb-8">
              <h4 className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">
                Education & Qualifications
              </h4>
              <ul className="space-y-2">
                {founderData.qualifications.map((qual, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-slate-200">
                    <span className="w-2 h-2 rounded-full bg-[#E87A24]" />
                    {qual}
                  </li>
                ))}
              </ul>
            </div>

            {/* Experience Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {founderData.experienceStats.map((stat, idx) => (
                <div key={idx} className="bg-[#142132] p-4 rounded-xl border border-white/5">
                  <span className="text-2xl font-extrabold text-[#D4AF37] block">
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Additional Team Note Banner */}
        <div className="mt-16 p-6 rounded-xl bg-[#142132]/60 border border-white/5 text-center">
          <p className="text-xs md:text-sm text-slate-400 tracking-wide italic">
            {additionalTeamNote}
          </p>
        </div>
      </div>
    </section>
  );
}