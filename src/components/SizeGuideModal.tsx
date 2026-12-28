"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { TactileButton } from "./TactileButton";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: "XS", chest: '34"', waist: '26"', hip: '36"', length: '26"' },
  { size: "S", chest: '36"', waist: '28"', hip: '38"', length: '27"' },
  { size: "M", chest: '38"', waist: '30"', hip: '40"', length: '28"' },
  { size: "L", chest: '40"', waist: '32"', hip: '42"', length: '29"' },
  { size: "XL", chest: '42"', waist: '34"', hip: '44"', length: '30"' },
  { size: "XXL", chest: '44"', waist: '36"', hip: '46"', length: '31"' },
];

export function SizeGuideModal({ open, onClose }: SizeGuideModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="theme-transition w-full max-w-md border border-[var(--border)] bg-[var(--surface)] p-6 text-[var(--fg)]"
          >
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37]">
                  Zérise Fit Standard
                </p>
                <h3 className="mt-1 text-lg font-medium tracking-tight">
                  Size Guide
                </h3>
              </div>
              <TactileButton
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] hover:border-[#D4AF37]"
              >
                <X className="h-4 w-4" />
              </TactileButton>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                    <th className="py-2.5 pr-3">Size</th>
                    <th className="py-2.5 px-3">Chest</th>
                    <th className="py-2.5 px-3">Waist</th>
                    <th className="py-2.5 px-3">Hip</th>
                    <th className="py-2.5 pl-3">Length</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZE_ROWS.map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[var(--border)] last:border-b-0"
                    >
                      <td className="py-2.5 pr-3 font-medium">{row.size}</td>
                      <td className="py-2.5 px-3 text-[var(--muted)]">{row.chest}</td>
                      <td className="py-2.5 px-3 text-[var(--muted)]">{row.waist}</td>
                      <td className="py-2.5 px-3 text-[var(--muted)]">{row.hip}</td>
                      <td className="py-2.5 pl-3 text-[var(--muted)]">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--muted)]">
              Measurements are in inches. For Free Size garments, refer to the product description or message us on WhatsApp for exact fit guidance.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
