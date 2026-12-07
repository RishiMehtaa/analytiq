// src/components/sections/MapSection.tsx
"use client";

import { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getMapPins } from "@lib/groupProjectsByLocation";
import { generateProjectDescription } from "@lib/generateDescription";
import { testimonialToSrNo } from "@lib/testimonialLinks";
import { testimonialsData } from "@data/testimonials";

const PLACEHOLDER_IMAGE = "/images/project-placeholder.png";

const srNoToTestimonial = Object.fromEntries(
  Object.entries(testimonialToSrNo)
    .filter(([, srNo]) => srNo !== null)
    .map(([testimonialId, srNo]) => [srNo as unknown as number, Number(testimonialId)])
);

function createMarkerIcon(confidence: string) {
  const color =
    confidence === "confirmed" ? "#D4AF37" : confidence === "approximate" ? "#E87A24" : "#94A3B8";
  return L.divIcon({
    className: "",
    html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid #0B131E;box-shadow:0 0 0 2px ${color}55;"></div>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8],
  });
}

export default function MapSection() {
  const pins = useMemo(() => getMapPins(), []);

  return (
    <section id="map" className="relative bg-brand-dark py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-brand-light mb-2">
          Where We've Worked
        </h2>
        <p className="text-brand-muted mb-8">
          {pins.length} project locations across Mumbai.
        </p>

        <div className="rounded-xl overflow-hidden border border-white/10 shadow-card h-[500px]">
          <MapContainer
            center={[19.03, 72.84]}
            zoom={12}
            scrollWheelZoom={false}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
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
                  icon={createMarkerIcon(pin.confidence)}
                  title={pin.projectLocation}
                >
                  <Popup>
                    <div className="w-56">
                      <img
                        src={PLACEHOLDER_IMAGE}
                        alt={pin.projectLocation}
                        className="w-full h-28 object-cover rounded-md mb-2"
                      />
                      <p className="font-semibold text-sm mb-1">{project.clientName}</p>
                      <p className="text-xs text-gray-600 mb-2">
                        {generateProjectDescription(project)}
                      </p>
                      {testimonial && (
                        <p className="text-xs italic text-gray-500 border-t pt-2 mt-2">
                          “{testimonial.quote.slice(0, 120)}
                          {testimonial.quote.length > 120 ? "…" : ""}”
                        </p>
                      )}
                      {pin.confidence !== "confirmed" && (
                        <p className="text-[10px] text-amber-600 mt-2">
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