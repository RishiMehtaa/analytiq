"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { founderData } from "@data/founder";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="py-20 md:py-24 bg-[#FAF8F5] dark:bg-[#0A121C] relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_32px_-12px_rgba(15,27,41,0.08)]"
        >
          <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
            {/* Compact Executive Portrait + Founder Quote Below */}
            <div className="w-full md:w-72 shrink-0 flex flex-col items-center md:items-start">
              <div className="w-48 sm:w-52 md:w-56">
                <div className="group relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-[#DCE5EC] dark:border-[#8AB0CB]/30 bg-[#EDF3F7] dark:bg-[#0A121C] shadow-md">
                  <Image
                    src={founderData.image}
                    alt={founderData.name}
                    fill
                    referrerPolicy="no-referrer"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="224px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B29]/30 via-transparent to-transparent" />
                </div>

                <div className="mt-4 text-center md:text-left">
                  <h2 className="font-serif text-2xl font-semibold text-[#0F1B29] dark:text-white">
                    {founderData.name}
                  </h2>
                  <p className="text-[#186A97] dark:text-[#8AB0CB] text-sm font-semibold mt-0.5">
                    {founderData.role}
                  </p>
                </div>
              </div>

              {/* Founder Quote Below Image */}
              {founderData.quote && (
                <div className="mt-5 pt-5 border-t border-[#DCE5EC] dark:border-white/10 w-full">
                  <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-white/10">
                    <Quote className="w-4 h-4 text-[#E87A24] mb-2" />
                    <blockquote className="font-serif italic text-base text-[#0F1B29] dark:text-slate-200 leading-relaxed">
                      “{founderData.quote}”
                    </blockquote>
                    <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400 mt-2.5">
                      — {founderData.name}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bio, Qualifications & Metrics Together in Same Frame */}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E87A24] dark:text-[#F28C38] mb-2">
                Leadership &amp; Experience
              </p>

              <p className="text-[#334155] dark:text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">
                {founderData.bio}
              </p>

              {/* Qualifications */}
              <div className="mb-6 pb-6 border-b border-[#DCE5EC] dark:border-white/10">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-2.5">
                  Education &amp; Qualifications
                </h4>
                <div className="flex flex-wrap gap-x-8 gap-y-2">
                  {founderData.qualifications.map((qual, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#0F1B29] dark:text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#E87A24]"
                      >
                        —
                      </span>
                      <span>{qual}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {founderData.experienceStats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAF8F5] dark:bg-[#0A121C] p-4 rounded-xl border border-[#DCE5EC] dark:border-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#186A97] dark:hover:border-[#8AB0CB]"
                  >
                    <span className="font-serif text-2xl font-semibold tabular-nums text-[#186A97] dark:text-[#8AB0CB] block">
                      {stat.value}
                    </span>
                    <span className="text-xs text-[#475569] dark:text-slate-400 font-medium mt-0.5 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}