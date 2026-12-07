"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { testimonialsData } from "@data/testimonials";

const TRUNCATE_LENGTH = 200;

function truncateQuote(quote: string, limit: number) {
  if (quote.length <= limit) return { truncated: quote, isTruncated: false };
  const cut = quote.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  const safeCut = lastSpace > 0 ? cut.slice(0, lastSpace) : cut;
  return { truncated: `${safeCut}…`, isTruncated: true };
}

export default function TestimonialsSection() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  function toggleExpanded(id: number) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="testimonials"
      className="relative bg-brand-dark py-24 px-6 md:px-12 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="font-serif text-3xl md:text-4xl text-brand-light mb-2 text-center">
          What Our Clients Say
        </h2>
        <p className="text-brand-muted mb-10 text-center">
          {testimonialsData.length} clients share their experience working with us.
        </p>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          slidesPerView={1}
          centeredSlides
          grabCursor
          autoHeight
          spaceBetween={24}
          className="testimonials-swiper pb-12"
        >
          {testimonialsData.map((t) => {
            const { truncated, isTruncated } = truncateQuote(t.quote, TRUNCATE_LENGTH);
            const isExpanded = !!expanded[t.id];

            return (
              <SwiperSlide key={t.id}>
                <div className="bg-brand-card border border-white/10 rounded-xl p-6 md:p-8 shadow-card hover:shadow-glow transition-shadow duration-300">
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="font-serif text-lg text-brand-light">
                        {t.author ?? "Verified Client"}
                      </h3>
                      <p className="text-sm text-brand-muted">{t.project}</p>
                    </div>
                    <span className="text-xs text-brand-accent whitespace-nowrap border border-brand-accent/30 rounded-full px-3 py-1">
                      {t.sqft}
                    </span>
                  </div>

                  <p className="text-brand-light leading-relaxed">
                    “{isExpanded ? t.quote : truncated}”
                  </p>

                  {isTruncated && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(t.id)}
                      className="mt-3 text-sm font-medium text-brand-accent hover:underline focus:outline-none"
                    >
                      {isExpanded ? "Read less" : "Read more"}
                    </button>
                  )}

                  {isExpanded && t.strengths && t.strengths.length > 0 && (
                    <div className="mt-6 grid sm:grid-cols-2 gap-4">
                      {t.strengths.map((s) => (
                        <div key={s.title} className="border-t border-white/10 pt-3">
                          <p className="text-sm font-semibold text-brand-light mb-1">
                            {s.title}
                          </p>
                          <p className="text-xs text-brand-muted leading-relaxed">
                            {s.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </motion.div>

      <style jsx global>{`
        .testimonials-swiper .swiper-pagination-bullet {
          background: #94a3b8;
          opacity: 0.5;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          background: #d4af37;
          opacity: 1;
        }
      `}</style>
    </section>
  );
}