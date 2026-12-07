"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { UserCheck } from "lucide-react";
import { teamData, type TeamMember } from "@data/team";

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  return (
    <motion.div
      initial={{ y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        delay: Math.min(index * 0.08, 0.32),
      }}
      className="group bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-2xl overflow-hidden shadow-[0_12px_32px_-12px_rgba(15,27,41,0.06)] hover:shadow-[0_20px_40px_-15px_rgba(24,106,151,0.18)] hover:border-[#186A97] dark:hover:border-[#8AB0CB] transition-all duration-300 hover:-translate-y-1 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#EDF3F7] to-[#DCE5EC] dark:from-[#0A121C] dark:to-[#142334]">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-[#186A97]/30 dark:text-[#8AB0CB]/30"
        >
          <UserCheck className="w-10 h-10" />
        </div>
        <Image
          src={member.image}
          alt={`${member.name} — ${member.designation}`}
          fill
          referrerPolicy="no-referrer"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/25 to-transparent" />
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] group-hover:text-[#186A97] dark:group-hover:text-[#8AB0CB] transition-colors">
            {member.name}
          </h3>
          <p className="text-sm font-medium text-[#E87A24] dark:text-[#F28C38] mt-0.5">
            {member.designation}
          </p>
        </div>

        {member.portfolio && member.portfolio.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[#E5ECF2] dark:border-white/10 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-2.5">
              Portfolio Focus
            </p>
            <ul className="space-y-2">
              {member.portfolio.map((point, idx) => (
                <li
                  key={idx}
                  className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed flex items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="text-[#186A97] dark:text-[#8AB0CB] font-semibold mt-px shrink-0"
                  >
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function TeamSection() {
  if (teamData.length === 0) return null;

  return (
    <section
      id="team"
      className="relative bg-[#FAF8F5] dark:bg-[#0A121C] py-20 md:py-24 px-6 md:px-10 border-t border-[#DCE5EC] dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38] mb-1.5">
            Execution Specialists
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] mb-2">
            Meet the Team
          </h2>
          <p className="text-[#475569] dark:text-slate-400 max-w-xl mx-auto">
            Dedicated project controllers, quantity auditors, and site leads
            behind every residence we deliver.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {teamData.map((member, i) => (
            <TeamCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}