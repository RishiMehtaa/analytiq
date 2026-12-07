"use client";

import { motion } from "framer-motion";
import {
  Calculator,
  CalendarClock,
  PackageCheck,
  FileSpreadsheet,
  Scale,
  FileSignature,
  Handshake,
  ReceiptText,
  Users,
  Building2,
  Compass,
  HardHat,
  Truck,
  ShieldCheck,
  FileText,
  TrendingUp,
  ClipboardList,
  MessageSquare,
  Wallet,
  BellRing,
  FolderCheck,
  DraftingCompass,
  Award,
  type LucideIcon,
} from "lucide-react";
import { advantagesData } from "@data/advantages";

const pillarIconMap: Record<string, LucideIcon> = {
  planning: Compass,
  risk: ShieldCheck,
  finance: Wallet,
  stakeholders: Users,
  site: HardHat,
  handover: FolderCheck,
};

const pointIconMap: Record<string, LucideIcon> = {
  "Preparation of Budget": Calculator,
  "Planning for Site Activities": CalendarClock,
  "Ordering and Expediting long lead items": PackageCheck,
  "Techno Commercial Evaluation - Contractors": HardHat,
  "Checking & Preparation of BOQ": ClipboardList,
  "Making Comparison": Scale,
  "Making Contracts Terms & Conditions": FileSignature,
  "Negotiations with Contractors / Vendors": Handshake,
  "Bills Audit": ReceiptText,
  Client: Users,
  Vendors: Truck,
  Architect: Compass,
  "Building Authorities": Building2,
  Contractors: HardHat,
  "Monitoring quality of work & Materials": ShieldCheck,
  "Making minutes of Meeting": FileText,
  "Development Progress Report": TrendingUp,
  "Material Receipt Record": FileSpreadsheet,
  "Weekly Site Meeting": MessageSquare,
  "Monthly Review of Budget with Client": CalendarClock,
  "Making Payment Tracker": Wallet,
  "Alerts on Budget Overruns": BellRing,
  "Vendor Matrix": FolderCheck,
  "As Build Drawings": DraftingCompass,
  "Warranties File": Award,
};

export default function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="py-16 md:py-20 bg-[#EDF3F7] dark:bg-[#101C2B] border-y border-[#DCE5EC] dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Big "Why Choose AnalytIQ" Section Header */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0F1B29] dark:text-white tracking-tight leading-[1.05]"
              style={{ textWrap: "balance" }}
            >
              Why Choose AnalytIQ
            </h2>
            <p className="text-base md:text-lg font-medium text-[#E87A24] dark:text-[#F28C38] mt-2">
              6 Core Process Pillars
            </p>
          </div>
          <p className="text-sm text-[#475569] dark:text-slate-400 max-w-md leading-relaxed">
            Every stage of your residential interior project is governed by
            documented cost controls, vendor audits, and engineering rigor.
          </p>
        </motion.div>

        {/* Compact Single-Tier 6-Pillar Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantagesData.map((pillar, idx) => {
            const PillarIcon = pillarIconMap[pillar.id] ?? ShieldCheck;
            return (
              <motion.article
                key={pillar.id}
                initial={{ y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                  delay: Math.min(idx * 0.05, 0.25),
                }}
                className="group bg-white dark:bg-[#0A121C] border border-[#DCE5EC] dark:border-white/10 rounded-2xl p-6 shadow-[0_10px_28px_-14px_rgba(15,27,41,0.08)] hover:border-[#186A97] dark:hover:border-[#8AB0CB] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EDF3F7] dark:bg-[#142334] text-[#186A97] dark:text-[#8AB0CB] group-hover:bg-[#186A97] group-hover:text-white dark:group-hover:bg-[#E87A24] flex items-center justify-center transition-colors duration-200">
                      <PillarIcon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#E87A24] dark:text-[#F28C38]">
                      Pillar 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#0F1B29] dark:text-white leading-snug mb-2.5 group-hover:text-[#186A97] dark:group-hover:text-[#8AB0CB] transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[#E5ECF2] dark:border-white/10">
                  {pillar.points.map((pt) => {
                    const PointIcon = pointIconMap[pt] ?? ShieldCheck;
                    return (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium text-[#0F1B29] dark:text-slate-200"
                      >
                        <PointIcon className="w-3.5 h-3.5 text-[#186A97] dark:text-[#8AB0CB] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    );
                  })}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}