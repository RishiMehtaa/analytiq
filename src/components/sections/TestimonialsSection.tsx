"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  Clock,
  SearchCheck,
  MessageSquare,
  Award,
  Handshake,
} from "lucide-react";
import { testimonialsData } from "@data/testimonials";

function getStrengthIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes("time")) return Clock;
  if (lower.includes("detail") || lower.includes("audit")) return SearchCheck;
  if (lower.includes("comm")) return MessageSquare;
  if (lower.includes("integ")) return ShieldCheck;
  if (lower.includes("amiable")) return Handshake;
  return Award;
}

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  // Floating scroll progress index used for smooth 3D stacking transforms
  const [scrollPosition, setScrollPosition] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);
  const didDragRef = useRef(false);

  const updateStackPositions = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    // Compute continuous index based on closest card's offset relative to card step
    const activeCard = cardRefs.current[closestIdx];
    if (activeCard && activeCard.offsetWidth > 0) {
      const cardCenter = activeCard.offsetLeft + activeCard.offsetWidth / 2;
      const normalizedOffset =
        (trackCenter - cardCenter) / (activeCard.offsetWidth * 0.85);
      setScrollPosition(closestIdx + normalizedOffset);
    }

    setActiveIdx(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateStackPositions);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateStackPositions]);

  const scrollToCard = useCallback((idx: number) => {
    const track = trackRef.current;
    const card = cardRefs.current[idx];
    if (!track || !card) return;

    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, []);

  const handlePrev = () => {
    const next = activeIdx === 0 ? testimonialsData.length - 1 : activeIdx - 1;
    scrollToCard(next);
  };

  const handleNext = () => {
    const next = activeIdx === testimonialsData.length - 1 ? 0 : activeIdx + 1;
    scrollToCard(next);
  };

  // Mouse drag-to-scroll support for desktop
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.pageX - track.offsetLeft;
    dragScrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!isDraggingRef.current || !track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = x - dragStartXRef.current;
    if (Math.abs(walk) > 6) {
      didDragRef.current = true;
      track.scrollLeft = dragScrollLeftRef.current - walk * 1.15;
    }
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="testimonials"
      className="relative bg-[#EDF3F7] dark:bg-[#101C2B] py-20 md:py-24 overflow-hidden border-y border-[#DCE5EC] dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Big Success Stories Header & Scroll Controls */}
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <h2
              className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC] tracking-tight leading-[1.05]"
              style={{ textWrap: "balance" }}
            >
              Success Stories
            </h2>
            <p className="text-base md:text-lg text-[#475569] dark:text-slate-300 mt-2">
              What Our Clients Say · Scroll or swipe horizontally across{" "}
              {testimonialsData.length} client endorsements
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-xs tabular-nums text-[#475569] dark:text-slate-400 mr-1">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(testimonialsData.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              suppressHydrationWarning
              onClick={handlePrev}
              aria-label="Previous success story"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#CBD8E3] dark:border-white/15 bg-white dark:bg-[#0A121C] text-[#0F1B29] dark:text-slate-200 hover:border-[#186A97] dark:hover:border-[#8AB0CB] hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-all duration-200 hover:-translate-y-0.5"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={handleNext}
              aria-label="Next success story"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#CBD8E3] dark:border-white/15 bg-white dark:bg-[#0A121C] text-[#0F1B29] dark:text-slate-200 hover:border-[#186A97] dark:hover:border-[#8AB0CB] hover:text-[#186A97] dark:hover:text-[#8AB0CB] transition-all duration-200 hover:-translate-y-0.5"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horizontally Scrollable 3D Stacked Card Deck */}
      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="flex items-center overflow-x-auto snap-x snap-mandatory no-scrollbar py-6 px-[7vw] sm:px-[calc(50%-270px)] md:px-[calc(50%-320px)] cursor-grab active:cursor-grabbing select-none"
        style={{ perspective: "1400px" }}
      >
        {testimonialsData.map((t, idx) => {
          const offset = idx - scrollPosition;
          const absOffset = Math.abs(offset);
          const clampedAbs = Math.min(absOffset, 2.5);

          // 3D depth stacking math: center card sits forward sharp & bright; out-of-focus neighbors blur, darken, and tuck behind
          const focusDistance = Math.max(0, clampedAbs - 0.18);
          const scale = Math.max(0.84, 1 - clampedAbs * 0.085);
          const rotateY = Math.max(-14, Math.min(14, offset * -7.5));
          const translateX = offset * -24;
          const opacity = Math.max(0.72, 1 - focusDistance * 0.13);
          const blurPx = Number(Math.min(focusDistance * 2.2, 4.2).toFixed(2));
          const brightness = Number(
            Math.max(0.74, 1 - focusDistance * 0.14).toFixed(3)
          );
          const zIndex = Math.round(50 - clampedAbs * 10);
          const isCenter = idx === activeIdx;

          return (
            <article
              key={t.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!didDragRef.current && idx !== activeIdx) {
                  scrollToCard(idx);
                }
              }}
              style={{
                transform: `translate3d(${translateX}px, 0, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                opacity,
                filter:
                  blurPx > 0 || brightness < 1
                    ? `blur(${blurPx}px) brightness(${brightness})`
                    : undefined,
                zIndex,
                transformStyle: "preserve-3d",
              }}
              className={`snap-center shrink-0 w-[86vw] sm:w-[540px] md:w-[640px] -mx-2 sm:-mx-4 bg-white dark:bg-[#0A121C] rounded-2xl p-6 sm:p-8 md:p-10 transition-[box-shadow,border-color,filter] duration-300 border ${
                isCenter
                  ? "border-[#186A97]/50 dark:border-[#8AB0CB]/50 shadow-[0_28px_60px_-16px_rgba(15,27,41,0.22)] dark:shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65)]"
                  : "border-[#DCE5EC] dark:border-white/10 shadow-[0_14px_32px_-12px_rgba(15,27,41,0.12)] cursor-pointer"
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5ECF2] dark:border-white/10">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EDF3F7] dark:bg-[#142334] text-[#186A97] dark:text-[#8AB0CB] flex items-center justify-center shrink-0">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#0F1B29] dark:text-[#F8FAFC]">
                      {t.author ?? "Verified Client"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#475569] dark:text-slate-400 mt-0.5">
                      <span>{t.project}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-xs tabular-nums text-[#E87A24] font-semibold">
                        {t.sqft}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-slate-500">
                  #{String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Complete Untruncated Testimonial (Never clipped) */}
              <blockquote className="font-serif text-lg sm:text-xl text-[#0F1B29] dark:text-slate-100 leading-[1.55] select-text">
                “{t.quote}”
              </blockquote>

              {/* Full Execution Strengths Grid when available */}
              {t.strengths && t.strengths.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#E5ECF2] dark:border-white/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#186A97] dark:text-[#8AB0CB] mb-3">
                    Highlighted Execution Strengths
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {t.strengths.map((s) => {
                      const Icon = getStrengthIcon(s.title);
                      return (
                        <div
                          key={s.title}
                          className="p-3 rounded-xl bg-[#FAF8F5] dark:bg-[#142334] border border-[#DCE5EC] dark:border-white/10 flex items-start gap-2.5"
                        >
                          <Icon className="w-4 h-4 text-[#E87A24] mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-[#0F1B29] dark:text-[#F8FAFC]">
                              {s.title}
                            </p>
                            <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed mt-0.5">
                              {s.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Pagination Dots */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 mt-4 flex items-center justify-center gap-2">
        {testimonialsData.map((t, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <button
              key={t.id}
              type="button"
              suppressHydrationWarning
              onClick={() => scrollToCard(idx)}
              aria-label={`Jump to testimonial ${idx + 1}: ${t.project}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                isCurrent
                  ? "w-8 bg-[#186A97] dark:bg-[#E87A24]"
                  : "w-2 bg-[#CBD8E3] dark:bg-white/20 hover:bg-[#8AB0CB]"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}