"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { playTactileClick } from "@/lib/sound";

interface TactileButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  enableSound?: boolean;
}

/**
 * Apple-style tactile spring button:
 * - Press: scale 0.94
 * - Release: spring back with subtle pop (stiffness 400, damping 25)
 */
export function TactileButton({
  children,
  className = "",
  enableSound = true,
  onPointerDown,
  onPointerUp,
  disabled,
  ...props
}: TactileButtonProps) {
  return (
    <motion.button
      whileTap={disabled ? undefined : { scale: 0.94 }}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      onPointerDown={(e) => {
        if (!disabled && enableSound) playTactileClick("press");
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        if (!disabled && enableSound) playTactileClick("release");
        onPointerUp?.(e);
      }}
      disabled={disabled}
      className={`cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
