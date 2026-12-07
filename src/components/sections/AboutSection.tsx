"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { aboutData } from "@data/about";
import towerWorliGlass from "@/assets/images/mumbai_tower_worli_glass_1796660835052.jpg";
import towerModernFacade from "@/assets/images/mumbai_tower_modern_facade_1796660834765.jpg";
import towerSeafaceSkyline from "@/assets/images/mumbai_tower_seaface_skyline_1796660835915.jpg";

interface TowerMeta {
  locality: string;
  image: StaticImageData;
  alt: string;
}

const towerDetails: Record<string, TowerMeta> = {
  "Oberoi 360": {
    locality: "Worli",
    image: towerWorliGlass,
    alt: "Oberoi 360 luxury residential supertall exterior in Worli, South Mumbai",
  },
  "Raheja Artesia": {
    locality: "Worli",
    image: towerModernFacade,
    alt: "Raheja Artesia luxury residential high-rise exterior in Worli, Mumbai",
  },
  "Indiabulls Blu": {
    locality: "Worli",
    image: towerWorliGlass,
    alt: "Indiabulls Blu glass residential towers overlooking the Arabian Sea in Worli",
  },
  "Samudra Mahal": {
    locality: "Worli Sea Face",
    image: towerSeafaceSkyline,
    alt: "Samudra Mahal waterfront luxury residential tower along Worli Sea Face",
  },
  "Four Seasons Apartment": {
    locality: "Worli",
    image: towerModernFacade,
    alt: "Four Seasons Private Residences luxury high-rise exterior in South Mumbai",
  },
  "Bishop Gate": {
    locality: "Breach Candy",
    image: towerSeafaceSkyline,
    alt: "Bishop Gate coastal luxury residential landmark in South Mumbai",
  },
  "Trump Tower": {
    locality: "Lower Parel",
    image: towerModernFacade,
    alt: "Trump Tower sculpted glass and bronze residential tower in Mumbai",
  },
  "Birla Centurion": {
    locality: "Worli",
    image: towerWorliGlass,
    alt: "Birla Centurion contemporary luxury tower exterior in Worli, Mumbai",
  },
  "Indiabulls Sky Forest": {
    locality: "Lower Parel",
    image: towerSeafaceSkyline,
    alt: "Indiabulls Sky Forest luxury residential skyline towers in South Mumbai",
  },
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 md:py-24 bg-[#FAF8F5] dark:bg-[#0A121C] border-t border-[#DCE5EC] dark:border-white/5 relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Clean Editorial Overview without distracting side/bottom image */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end"
        >
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38]">
              {aboutData.tagline}
            </p>
            <h2
              className="font-serif text-3xl md:text-5xl font-semibold text-[#0F1B29] dark:text-white mt-2 mb-5 leading-[1.1]"
              style={{ textWrap: "balance" }}
            >
              Pioneering PMC in Luxury Interior Design
            </h2>
            <p className="text-[#475569] dark:text-slate-300 text-base md:text-lg leading-relaxed max-w-3xl">
              {aboutData.heroText}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="w-full sm:w-auto px-7 py-5 bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-[#8AB0CB]/30 rounded-2xl shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                Total Delivered Area
              </span>
              <span className="font-serif text-3xl md:text-4xl font-semibold tabular-nums text-[#186A97] dark:text-[#8AB0CB] mt-1 block">
                {aboutData.deliveredSqft}
              </span>
              <span className="text-xs text-[#475569] dark:text-slate-400 mt-1.5 block">
                Across South Mumbai Iconic Towers
              </span>
            </div>
          </div>
        </motion.div>

        {/* Iconic Towers Image Carousel Marquee */}
        <div className="mt-16 pt-12 border-t border-[#DCE5EC] dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E87A24] dark:text-[#F28C38]">
                Architectural Footprint
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#0F1B29] dark:text-white mt-1">
                Mumbai&apos;s Iconic Towers
              </h3>
            </div>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Hover any landmark to pause the showcase
            </p>
          </div>

          <div className="overflow-hidden relative py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="flex gap-5 animate-marquee">
              {[...aboutData.iconicTowers, ...aboutData.iconicTowers].map(
                (tower, idx) => {
                  const meta = towerDetails[tower] ?? {
                    locality: "South Mumbai",
                    image: towerWorliGlass,
                    alt: `${tower} residential landmark exterior in Mumbai`,
                  };
                  return (
                    <div
                      key={`${tower}-${idx}`}
                      className="group w-64 sm:w-72 shrink-0 bg-white dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-xl overflow-hidden shadow-sm hover:border-[#186A97] dark:hover:border-[#8AB0CB] hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#EDF3F7] to-[#DCE5EC] dark:from-[#0A121C] dark:to-[#142334]">
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 flex items-center justify-center text-[#186A97]/30 dark:text-[#8AB0CB]/30"
                        >
                          <Building2 className="w-8 h-8" />
                        </div>
                        <Image
                          src={meta.image}
                          alt={meta.alt}
                          fill
                          sizes="288px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                      </div>

                      <div className="p-4">
                        <p className="font-serif text-lg font-semibold text-[#0F1B29] dark:text-white truncate group-hover:text-[#186A97] dark:group-hover:text-[#8AB0CB] transition-colors">
                          {tower}
                        </p>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
                          <span className="text-[#E87A24]" aria-hidden="true">
                            ◆
                          </span>
                          <span>{meta.locality}, Mumbai</span>
                        </p>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}