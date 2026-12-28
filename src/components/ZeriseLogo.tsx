"use client";

import Image from "next/image";
import { useTheme } from "./ThemeProvider";

interface ZeriseLogoProps {
  className?: string;
  height?: number;
  /** Optional force theme override (e.g. if needed inside a specific surface) */
  forceTheme?: "light" | "dark";
}

/**
 * Official `zérise` logo component.
 * Automatically inverts:
 * - Light Theme (White BG): Solid Black logo
 * - Dark Theme (Black BG): Solid White logo
 */
export function ZeriseLogo({
  className = "",
  height = 28,
  forceTheme,
}: ZeriseLogoProps) {
  const { theme } = useTheme();
  const activeTheme = forceTheme ?? theme;
  // Original public/zerise.png aspect ratio is 1503 x 579 (~2.596)
  const width = Math.round(height * (1503 / 579));

  return (
    <span
      className={`relative inline-flex items-center select-none ${className}`}
      style={{ width, height }}
    >
      <Image
        src="/zerise.png"
        alt="zérise"
        width={width}
        height={height}
        priority
        className={`h-full w-full object-contain transition-[filter] duration-200 ${
          activeTheme === "light"
            ? "invert mix-blend-multiply"
            : "mix-blend-screen"
        }`}
      />
    </span>
  );
}
