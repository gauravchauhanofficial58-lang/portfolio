"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export default function Journey() {
  const { journey } = PORTFOLIO_DATA;

  return (
    <section
      id="journey"
      className="w-full bg-[#111114] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#FAFAFA]">
            {journey.heading}
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
            {journey.subheading}
          </p>
        </div>

        {/* Chronological Progression Rail */}
        <div
          data-swarm="journey-rail"
          className="relative border-l border-white/15 pl-6 sm:pl-10 space-y-10"
        >
          {journey.steps.map((step, index) => {
            const isCurrent = index === 2;
            const isHorizon = index === 3;
            return (
              <article
                key={step.phase}
                className="relative rounded-xl border border-white/10 bg-[#09090B] p-6 transition-colors hover:border-white/25"
              >
                {/* Node marker on rail */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] sm:-left-[47px] top-7 w-3 h-3 rounded-full border-2 border-[#09090B] ${
                    isCurrent
                      ? "bg-[#FACC15]"
                      : isHorizon
                        ? "bg-[#38BDF8]"
                        : "bg-[#E4E4E7]"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono-code uppercase tracking-wider text-[#FACC15]">
                    {step.phase}
                  </span>
                  <span className="text-xs font-mono-code text-[#A1A1AA]">
                    {step.context}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                  {step.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {step.focusAreas.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md border border-white/10 bg-[#111114] text-xs font-mono-code text-[#E4E4E7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
