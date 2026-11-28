"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function About() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section
      id="about"
      className="w-full bg-[#09090B] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          data-swarm="about-card"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left Column: Heading + Lead */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#FAFAFA]">
              {about.heading}
            </h2>
            <p className="mt-5 text-lg sm:text-xl text-[#E4E4E7] font-medium leading-snug">
              {about.lead}
            </p>
          </div>

          {/* Right Column: Editorial Copy + Operating Principles */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-[#A1A1AA] leading-relaxed max-w-prose"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-4 border-t border-white/10">
              {about.principles.map((item) => (
                <div
                  key={item.title}
                  className="py-4 border-b border-white/10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-8"
                >
                  <h3 className="font-display font-semibold text-base text-[#FAFAFA] shrink-0">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] sm:text-right max-w-md">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
