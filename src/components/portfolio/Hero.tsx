"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { useSmoothScroll } from "../SmoothScroll";
import { swarmAudio } from "../swarm/swarmAudio";

export default function Hero() {
  const { scrollTo } = useSmoothScroll();
  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      className="relative w-full min-h-[calc(100svh-4rem)] drafting-grid border-b border-white/10 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-6 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div data-swarm="hero-heading" className="w-full">
              <h1 className="font-display font-extrabold text-[clamp(2.5rem,6.5vw,5.25rem)] leading-[0.96] tracking-[-0.035em] text-[#FAFAFA]">
                {personal.headline}
              </h1>
              <p className="mt-3 sm:mt-4 font-display font-semibold text-[clamp(1.15rem,2.4vw,1.85rem)] leading-snug tracking-[-0.02em] text-[#E4E4E7] max-w-2xl">
                {personal.roleStatement}
              </p>
            </div>

            <div data-swarm="hero-sub" className="mt-4 sm:mt-6 w-full max-w-xl">
              <p className="text-sm sm:text-lg text-[#A1A1AA] leading-relaxed">
                {personal.intro}
              </p>

              {/* Focus Domains */}
              <div className="mt-4 sm:mt-5 flex flex-wrap gap-2">
                {personal.interests.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 sm:px-3 py-1 rounded-md border border-white/10 bg-[#111114] text-xs font-mono-code text-[#E4E4E7]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Dual Action CTAs */}
            <div
              data-swarm="hero-cta"
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => {
                  swarmAudio.playTick(640);
                  scrollTo("#projects");
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] font-medium text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  swarmAudio.playTick(540);
                  scrollTo("#contact");
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 bg-[#111114] hover:border-white/35 text-[#FAFAFA] font-medium text-sm transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
              </button>
            </div>
          </div>

          {/* RIGHT AUTHENTIC STUDIO PORTRAIT COLUMN */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              data-swarm="hero-photo"
              className="relative w-full max-w-[265px] sm:max-w-[350px] lg:max-w-[370px] rounded-2xl border border-white/12 bg-[#111114] overflow-hidden shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]"
            >
              {/* Subtle studio fill inside dark frame (never harsh sticker box) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, rgba(250, 204, 21, 0.12), rgba(24, 24, 27, 0.4) 62%, transparent 100%)",
                }}
              />

              {/* Architectural frame ticks */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src="/images/portrait_color.webp"
                  alt="Gaurav — Independent Developer and AI Explorer"
                  fill
                  priority
                  sizes="(max-width: 640px) 330px, 370px"
                  className="object-cover object-top portrait-bottom-fade scale-[1.03]"
                />
              </div>

              {/* Clean bottom identity bar inside frame */}
              <div className="px-4 py-3 border-t border-white/10 bg-[#09090B]/90 flex items-center justify-between text-xs font-mono-code">
                <span className="text-[#E4E4E7]">{personal.location} · Independent Developer</span>
                <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  <span>Building</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Fold Preview Anchor for Phase 4 Swarm Cursors */}
        <div
          data-swarm="lower-preview"
          className="mt-10 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-code text-[#A1A1AA]"
        >
          <span>Swarm-assembled interactive React interface</span>
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="inline-flex items-center gap-1.5 text-[#FAFAFA] hover:text-[#FACC15] transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
