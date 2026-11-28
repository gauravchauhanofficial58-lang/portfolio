"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "../SmoothScroll";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="w-full bg-[#09090B] py-12 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="font-display font-bold text-xl text-[#FAFAFA] block">
            Gaurav.
          </span>
          <p className="mt-1 text-xs font-mono-code text-[#A1A1AA]">
            &copy; {currentYear} Gaurav · Built with Next.js, TypeScript, GSAP &amp; Motion
          </p>
        </div>

        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/12 bg-[#111114] hover:border-[#FACC15]/50 text-xs font-mono-code text-[#FAFAFA] transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
