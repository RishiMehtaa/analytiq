"use client";

import dynamic from "next/dynamic";

const MapSection = dynamic(() => import("@/components/sections/MapSection"), {
  ssr: false,
  loading: () => (
    <section
      id="map"
      className="relative bg-[#FAF8F5] dark:bg-[#0A121C] py-20 md:py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] mb-2">
          Where We&apos;ve Worked
        </h2>
        <p className="text-[#475569] dark:text-slate-400 mb-8">
          Loading Mumbai project map…
        </p>
        <div className="h-[500px] rounded-2xl border border-[#DCE5EC] dark:border-white/10 bg-[#EDF3F7] dark:bg-[#142334] animate-pulse" />
      </div>
    </section>
  ),
});

export default function MapSectionLoader() {
  return <MapSection />;
}