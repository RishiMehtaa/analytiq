"use client";

import { motion } from "framer-motion";
import { aboutData } from "@data/about";

export default function VisionMissionSection() {
  return (
    <section
      id="vision"
      className="py-20 md:py-24 bg-[#EDF3F7] dark:bg-[#101C2B] border-y border-[#DCE5EC] dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Vision Card */}
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group p-8 md:p-11 rounded-2xl bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-[#8AB0CB]/25 hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_32px_-12px_rgba(15,27,41,0.06)] flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#186A97] dark:text-[#8AB0CB] mb-4">
                Vision
              </h2>
              <div className="h-px w-12 bg-[#E87A24] mb-6 transition-all duration-300 group-hover:w-20" />
              <p className="text-lg md:text-xl font-medium text-[#0F1B29] dark:text-slate-100 leading-relaxed">
                {aboutData.vision}
              </p>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="group p-8 md:p-11 rounded-2xl bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-[#E87A24]/30 hover:border-[#E87A24] dark:hover:border-[#F28C38] transition-all duration-300 hover:-translate-y-1 shadow-[0_12px_32px_-12px_rgba(15,27,41,0.06)] flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#E87A24] dark:text-[#F28C38] mb-4">
                Mission
              </h2>
              <div className="h-px w-12 bg-[#186A97] dark:bg-[#8AB0CB] mb-6 transition-all duration-300 group-hover:w-20" />
              <p className="text-lg md:text-xl font-medium text-[#0F1B29] dark:text-slate-100 leading-relaxed">
                {aboutData.mission}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}