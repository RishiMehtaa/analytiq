"use client";

import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getMapPins } from "@lib/groupProjectsByLocation";
import { generateProjectDescription } from "@lib/generateDescription";
import { testimonialToSrNo } from "@lib/testimonialLinks";
import { testimonialsData } from "@data/testimonials";
import { useTheme } from "@/components/providers/ThemeProvider";

const srNoToTestimonial = Object.fromEntries(
  Object.entries(testimonialToSrNo)
    .filter(([, srNo]) => srNo !== null)
    .map(([testimonialId, srNo]) => [
      srNo as unknown as number,
      Number(testimonialId),
    ])
);

const focusAreas: {
  id: string;
  label: string;
  center: [number, number];
  zoom: number;
}[] = [
  { id: "all", label: "All Mumbai", center: [19.02, 72.84], zoom: 12 },
  { id: "worli", label: "Worli", center: [19.003, 72.818], zoom: 14 },
  {
    id: "malabar",
    label: "Malabar Hill & Pedder Rd",
    center: [18.962, 72.805],
    zoom: 14,
  },
  { id: "bkc", label: "BKC & Prabhadevi", center: [19.04, 72.845], zoom: 13 },
];

function MapController({
  center,
  zoom,
}: {
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 0.7 });
  }, [map, center, zoom]);
  return null;
}

function createMarkerIcon(confidence: string, isDark: boolean) {
  const color =
    confidence === "confirmed"
      ? isDark
        ? "#6EB5E0"
        : "#186A97"
      : confidence === "approximate"
      ? "#E87A24"
      : "#94A3B8";
  const ring = isDark ? "#0A121C" : "#FFFFFF";
  return L.divIcon({
    className: "",
    html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2.5px solid ${ring};box-shadow:0 2px 8px rgba(0,0,0,0.3);transition:transform 0.2s ease;"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8],
  });
}

export default function MapSection() {
  const pins = useMemo(() => getMapPins(), []);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [activeFocus, setActiveFocus] = useState(focusAreas[0]);

  return (
    <section
      id="map"
      className="relative bg-[#FAF8F5] dark:bg-[#0A121C] py-20 md:py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold tracking-wide text-[#E87A24] dark:text-[#F28C38] mb-1.5">
              Geographic Footprint
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] mb-2">
              Where We&apos;ve Worked
            </h2>
            <p className="text-[#475569] dark:text-slate-400">
              {pins.length} project locations across Mumbai.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Focus Area Controls */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EDF3F7] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 rounded-xl">
              {focusAreas.map((area) => {
                const selected = activeFocus.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setActiveFocus(area)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                      selected
                        ? "bg-white dark:bg-[#0A121C] text-[#186A97] dark:text-[#8AB0CB] shadow-sm font-semibold"
                        : "text-[#475569] dark:text-slate-400 hover:text-[#0F1B29] dark:hover:text-white"
                    }`}
                  >
                    {area.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 text-xs text-[#475569] dark:text-slate-400 shrink-0">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#186A97] dark:bg-[#6EB5E0]"
                />
                Confirmed Landmark
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#E87A24]"
                />
                Approximate Area
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-0 isolate rounded-2xl overflow-hidden border border-[#DCE5EC] dark:border-white/10 shadow-[0_12px_32px_-12px_rgba(15,27,41,0.12)] h-[500px]">
          <MapContainer
            center={activeFocus.center}
            zoom={activeFocus.zoom}
            scrollWheelZoom={false}
            style={{ height: "100%", width: "100%" }}
          >
            <MapController center={activeFocus.center} zoom={activeFocus.zoom} />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {pins.map((pin) => {
              const project = pin.projects[0];
              const testimonialId = srNoToTestimonial[project.srNo];
              const testimonial = testimonialId
                ? testimonialsData.find((t) => t.id === testimonialId)
                : undefined;

              return (
                <Marker
                  key={pin.key}
                  position={[pin.lat, pin.lng]}
                  icon={createMarkerIcon(pin.confidence, isDark)}
                  title={pin.projectLocation}
                >
                  <Popup>
                    <div className="w-64 p-4">
                      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#DCE5EC] dark:border-white/10">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#186A97] dark:text-[#8AB0CB]">
                          {pin.projectLocation}
                        </span>
                        <span className="font-mono text-[11px] tabular-nums font-semibold text-[#E87A24]">
                          {project.area}
                        </span>
                      </div>

                      <p className="font-serif font-semibold text-base text-[#0F1B29] dark:text-[#F8FAFC] mb-1">
                        {project.clientName}
                      </p>
                      <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed mb-2">
                        {generateProjectDescription(project)}
                      </p>

                      {testimonial && (
                        <p className="text-xs italic text-[#64748B] dark:text-slate-400 border-t border-[#DCE5EC] dark:border-white/10 pt-2 mt-2 leading-relaxed">
                          “{testimonial.quote.slice(0, 140)}
                          {testimonial.quote.length > 140 ? "…" : ""}”
                        </p>
                      )}

                      {pin.confidence !== "confirmed" && (
                        <p className="text-[11px] font-medium text-[#E87A24] mt-2">
                          Approximate location
                        </p>
                      )}
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}