"use client";

import { useSyncExternalStore } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

function subscribeNoop() {
  return () => {};
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#E87A24] via-[#186A97] to-[#8AB0CB] origin-left z-[1200] pointer-events-none"
    />
  );
}

export default function ScrollProgress() {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  if (!mounted) return null;
  return <ScrollProgressBar />;
}
