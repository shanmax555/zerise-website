"use client";

import React from "react";
import Link from "next/link";
import { Moon, Sun, User } from "lucide-react";
import { ZeriseLogo } from "./ZeriseLogo";
import { useTheme } from "./ThemeProvider";
import { TactileButton } from "./TactileButton";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="theme-transition sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Left: zérise logo */}
        <Link
          href="/"
          aria-label="zérise home"
          className="flex items-center focus:outline-none"
        >
          <ZeriseLogo height={26} />
        </Link>

        {/* Right: Sun/Moon Theme Toggle + Account Icon */}
        <div className="flex items-center gap-2 sm:gap-3">
          <TactileButton
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            }
            className="theme-transition flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[#D4AF37]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Sun className="h-4 w-4 text-[#D4AF37]" strokeWidth={1.75} />
            )}
          </TactileButton>

          <Link href="/account" aria-label="Customer Account">
            <TactileButton
              type="button"
              className="theme-transition flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[#D4AF37]"
            >
              <User className="h-4 w-4" strokeWidth={1.75} />
            </TactileButton>
          </Link>
        </div>
      </div>
    </header>
  );
}
