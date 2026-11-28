"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "./SmoothScroll";

interface FooterProps {
  accentColor?: string;
}

const emptySubscribe = () => () => {};

export default function Footer({ accentColor = "#FFD600" }: FooterProps) {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative w-full py-14 px-4 sm:px-6 md:px-10 border-t border-[#F4EDE1]/10 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="font-display-condensed text-3xl sm:text-4xl font-extrabold tracking-[0.06em] text-[#F4EDE1] block uppercase">
              GAURAV.
            </span>
            <span
              className="text-xs font-editorial-mono tracking-[0.18em] uppercase mt-1 block"
              style={{ color: accentColor }}
            >
              Technology Enthusiast · Aspiring AI/ML Engineer · Builder
            </span>
          </div>

          <button
            onClick={() => scrollTo(0)}
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#121212] border border-[#F4EDE1]/15 hover:border-[#FFD600] text-xs font-editorial-mono uppercase tracking-[0.16em] text-[#F4EDE1] transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Monumental Embossed Backdrop Watermark */}
        <div className="w-full select-none pointer-events-none py-4 border-y border-[#F4EDE1]/8 overflow-hidden">
          <p className="font-display-condensed font-extrabold text-[15vw] sm:text-[11vw] tracking-[-0.03em] text-[#F4EDE1]/[0.04] leading-none text-center whitespace-nowrap uppercase">
            GAURAV // INDIA // FUTURE
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-editorial-mono text-[#898989]">
          <span>&copy; {currentYear} Gaurav. Built with Three.js, GSAP &amp; Next.js.</span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
            India · Continuous Learning
          </span>
        </div>
      </div>
    </footer>
  );
}
