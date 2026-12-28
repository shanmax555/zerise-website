"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ZeriseLogo } from "./ZeriseLogo";

/**
 * 2-Second Brand Preloader:
 * 0.0s - 0.5s: Fade In centered `zérise` logo
 * 0.5s - 1.0s: Editorial hold
 * 1.0s - 1.5s: ONLY the dot on `i` illuminates in Solid Gold (#D4AF37) and emits a wide radiant bloom
 * 1.5s - 2.0s: Fade out cleanly to reveal the storefront
 */
export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [blooming, setBlooming] = useState(false);

  useEffect(() => {
    // Only play full preloader once per session unless reloaded
    const tBloom = setTimeout(() => setBlooming(true), 1000);
    const tHide = setTimeout(() => setVisible(false), 1650);
    return () => {
      clearTimeout(tBloom);
      clearTimeout(tHide);
    };
  }, []);

  // Logo dimensions in preloader: height 68px -> width ~176px
  const logoHeight = 68;
  const logoWidth = Math.round(logoHeight * (1503 / 579));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="zerise-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--bg)]"
          aria-label="Loading zérise"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative flex items-center justify-center"
            style={{ width: logoWidth, height: logoHeight }}
          >
            <ZeriseLogo height={logoHeight} />

            {/* Exact i-dot overlay: center (56.4%, 9.2%) */}
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "56.4%", top: "9.2%" }}
            >
              {/* Wide radiant spreading gold bloom (1.0s - 1.5s) */}
              <motion.span
                initial={{ scale: 0.4, opacity: 0 }}
                animate={
                  blooming
                    ? { scale: [0.4, 24, 38], opacity: [0, 0.45, 0] }
                    : { scale: 0.4, opacity: 0 }
                }
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]"
                style={{
                  boxShadow:
                    "0 0 60px 24px rgba(212, 175, 55, 0.55), 0 0 140px 60px rgba(212, 175, 55, 0.30)",
                }}
              />

              {/* Secondary crisp gold ring */}
              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={
                  blooming
                    ? { scale: [0.8, 8], opacity: [0, 0.75, 0] }
                    : { scale: 0.8, opacity: 0 }
                }
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]"
              />

              {/* Core Solid Gold (#D4AF37) i-dot */}
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={
                  blooming
                    ? { opacity: 1, scale: 1.15 }
                    : { opacity: 0, scale: 0.8 }
                }
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="block h-[9px] w-[9px] rounded-full bg-[#D4AF37]"
                style={{
                  boxShadow: "0 0 18px 6px rgba(212, 175, 55, 0.85)",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Compact shining gold `i`-dot loading indicator for AI Virtual Try-On processing.
 */
export function GoldDotLoader({ label = "Draping your look..." }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-8">
      <div className="relative flex h-12 w-12 items-center justify-center">
        <motion.span
          animate={{ scale: [1, 3.2, 1], opacity: [0.65, 0, 0.65] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute h-4 w-4 rounded-full bg-[#D4AF37]"
          style={{ boxShadow: "0 0 28px 10px rgba(212, 175, 55, 0.5)" }}
        />
        <motion.span
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative h-3.5 w-3.5 rounded-full bg-[#D4AF37]"
          style={{ boxShadow: "0 0 14px 4px rgba(212, 175, 55, 0.8)" }}
        />
      </div>
      {label && (
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
          {label}
        </p>
      )}
    </div>
  );
}
