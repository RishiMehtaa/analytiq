"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDownRight,
  ShieldCheck,
  Compass,
  Calculator,
  ClipboardCheck,
  Layers,
  KeyRound,
} from "lucide-react";

const heroMetrics = [
  {
    value: "200,000+",
    label: "Sq. Ft. Delivered",
    accent: "text-[#186A97] dark:text-[#5DA9DC]",
  },
  {
    value: "25+ Years",
    label: "Founder Experience",
    accent: "text-[#E87A24] dark:text-[#F28C38]",
  },
  {
    value: "34+",
    label: "Iconic Luxury Projects",
    accent: "text-[#0F1B29] dark:text-[#8AB0CB]",
  },
];

const lifecycleStages = [
  {
    step: "01",
    title: "Budget & Activity Planning",
    detail: "Baseline cashflow schedule, site sequencing & long-lead procurement.",
    icon: Compass,
  },
  {
    step: "02",
    title: "BOQ & Techno-Commercial Audit",
    detail: "Line-by-line vendor comparison, contracts & bill verification.",
    icon: Calculator,
  },
  {
    step: "03",
    title: "Stakeholder Alignment",
    detail: "Single-point coordination across architect, contractors & towers.",
    icon: Layers,
  },
  {
    step: "04",
    title: "Site Quality & Spend Control",
    detail: "Weekly progress reports, material logs & budget overrun alerts.",
    icon: ClipboardCheck,
  },
  {
    step: "05",
    title: "As-Built & Turnkey Handover",
    detail: "Complete vendor matrix, as-built drawings & warranties dossier.",
    icon: KeyRound,
  },
];

export default function HeroSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#FAF8F5] dark:bg-[#0A121C] overflow-hidden">
      {/* Subtle architectural CAD blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(138, 176, 203, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(138, 176, 203, 0.18) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Two-column editorial hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38] mb-3">
              Project Management Consultancy
            </p>

            <h1
              className="font-serif font-semibold text-[#0F1B29] dark:text-white tracking-tight leading-[1.06] mb-6"
              style={{
                fontSize: "clamp(2.5rem, 4.1vw, 4.15rem)",
                textWrap: "balance",
              }}
            >
              Precision Management for{" "}
              <span className="text-[#186A97] dark:text-[#6EB5E0] italic font-medium">
                Luxury Interior Real Estate
              </span>
            </h1>

            <p className="text-base md:text-lg text-[#475569] dark:text-slate-300 max-w-xl leading-relaxed mb-8">
              Engineered execution, complete spend visibility, and uncompromised
              quality for Mumbai’s most prestigious residential spaces.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#186A97] hover:bg-[#125378] dark:bg-[#E87A24] dark:hover:bg-[#d16a18] rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md whitespace-nowrap"
              >
                <span>Schedule Private Consultation</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#0F1B29] dark:text-slate-200 border border-[#CBD8E3] dark:border-white/15 bg-white/90 dark:bg-[#142334]/80 hover:border-[#186A97] dark:hover:border-[#8AB0CB] rounded-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Explore Delivered Portfolio</span>
                <ArrowDownRight className="w-4 h-4 text-[#E87A24] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Privacy-Safe Interactive Architectural PMC Blueprint Panel */}
          <motion.div
            initial={{ scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-2xl border border-[#DCE5EC] dark:border-white/12 bg-white dark:bg-[#142334] p-6 md:p-8 shadow-[0_20px_50px_-15px_rgba(24,106,151,0.14)] flex flex-col justify-between overflow-hidden">
              {/* Subtle Architectural Drafting Corner Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 240 240"
                className="absolute -right-8 -top-8 w-52 h-52 text-[#8AB0CB]/25 dark:text-[#8AB0CB]/10 pointer-events-none"
                fill="none"
              >
                <circle cx="120" cy="120" r="95" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="120" cy="120" r="65" stroke="currentColor" strokeWidth="1" />
                <path d="M20 120H220M120 20V220" stroke="currentColor" strokeWidth="1" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E5ECF2] dark:border-white/10">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#186A97] dark:text-[#8AB0CB]">
                      Execution Control Architecture
                    </p>
                    <h2 className="font-serif text-xl md:text-2xl font-semibold text-[#0F1B29] dark:text-white mt-0.5">
                      End-to-End Interior Governance
                    </h2>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#E87A24] dark:text-[#F28C38] font-medium">
                    5 Stages
                  </span>
                </div>

                {/* Interactive Lifecycle Rows */}
                <div className="space-y-2.5">
                  {lifecycleStages.map((stage, idx) => {
                    const Icon = stage.icon;
                    const isActive = activeStage === idx;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        suppressHydrationWarning
                        onMouseEnter={() => setActiveStage(idx)}
                        onFocus={() => setActiveStage(idx)}
                        onClick={() => setActiveStage(idx)}
                        className={`w-full text-left flex items-start gap-4 p-3.5 rounded-xl border transition-all duration-200 ${
                          isActive
                            ? "bg-[#F1F6FA] dark:bg-[#0A121C] border-[#186A97]/50 dark:border-[#8AB0CB]/50 translate-x-1 shadow-sm"
                            : "bg-transparent border-transparent hover:bg-[#FAF8F5] dark:hover:bg-[#192B40]"
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isActive
                              ? "bg-[#186A97] text-white dark:bg-[#E87A24]"
                              : "bg-[#EDF3F7] dark:bg-[#0A121C] text-[#186A97] dark:text-[#8AB0CB]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0F1B29] dark:text-white">
                              {stage.step}. {stage.title}
                            </span>
                          </div>
                          <p className="text-xs text-[#475569] dark:text-slate-400 mt-0.5 leading-relaxed">
                            {stage.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Confidentiality Notice */}
              <div className="relative z-10 mt-5 pt-4 border-t border-[#E5ECF2] dark:border-white/10 flex items-center justify-between gap-3 text-xs text-[#475569] dark:text-slate-400">
                <span className="inline-flex items-center gap-2 font-medium text-[#186A97] dark:text-[#8AB0CB]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  Client Privacy Protected
                </span>
                <span>Zero public residence photography</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Metric Strip below the hero split */}
        <motion.div
          initial={{ y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-3 bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-xl shadow-[0_12px_32px_-12px_rgba(15,27,41,0.08)] divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5EC] dark:divide-white/10"
        >
          {heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="group px-8 py-6 md:py-7 text-center transition-colors duration-200 hover:bg-[#F1F6FA] dark:hover:bg-[#1A2D42]"
            >
              <h3
                className={`font-serif text-3xl md:text-4xl font-semibold tabular-nums transition-transform duration-200 group-hover:-translate-y-0.5 ${metric.accent}`}
              >
                {metric.value}
              </h3>
              <p className="text-xs md:text-sm font-medium text-[#475569] dark:text-slate-400 mt-1.5 tracking-wide">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}