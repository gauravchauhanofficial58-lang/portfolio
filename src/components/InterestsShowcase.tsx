"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Code2, Layers, Workflow, Compass } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface InterestsShowcaseProps {
  accentColor: string;
  motionEnabled: boolean;
}

export default function InterestsShowcase({
  accentColor,
  motionEnabled,
}: InterestsShowcaseProps) {
  const { interests } = PORTFOLIO_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const activeItem = interests[activeIdx];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !motionEnabled) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".interest-row"), {
        y: 16,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  const icons = [Cpu, Code2, Layers, Workflow, Compass];

  return (
    <section
      id="interests"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 md:py-32 px-4 sm:px-6 md:px-10 bg-[#050505] border-t border-[#F4EDE1]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display-condensed font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[0.92] text-[#F4EDE1] uppercase">
              AREAS OF CURIOSITY
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#EDEAE3]/75 leading-relaxed">
            Interactive focus areas where artificial intelligence, software architecture, and creative 3D engineering intersect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Interest Selector Rows */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {interests.map((item, idx) => {
              const isSelected = idx === activeIdx;
              const Icon = icons[idx % icons.length];
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`interest-row w-full text-left p-5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-[#121212] border-[#F4EDE1]/35 shadow-card-depth"
                      : "bg-[#0A0A0A] border-[#F4EDE1]/10 hover:border-[#F4EDE1]/25"
                  }`}
                  style={isSelected ? { borderColor: accentColor } : undefined}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="font-display-condensed text-2xl sm:text-3xl font-extrabold flex-shrink-0"
                      style={{ color: isSelected ? accentColor : "#898989" }}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-base sm:text-lg font-semibold text-[#F4EDE1] truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs font-editorial-mono text-[#898989] truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div
                    className="w-9 h-9 rounded-lg bg-[#050505] border border-[#F4EDE1]/12 flex items-center justify-center flex-shrink-0"
                    style={isSelected ? { color: accentColor, borderColor: accentColor } : { color: "#898989" }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Schematic Storytelling Canvas */}
          <div className="lg:col-span-6 figma-frame bg-[#121212] p-6 sm:p-8 md:p-10 flex flex-col justify-between min-h-[380px]">
            <span className="figma-corner-tl" />
            <span className="figma-corner-tr" />
            <span className="figma-corner-bl" />
            <span className="figma-corner-br" />

            <div className="flex items-center justify-between border-b border-[#F4EDE1]/12 pb-4">
              <span className="font-editorial-mono text-xs uppercase tracking-widest text-[#898989]">
                DOMAIN // {activeItem.number}
              </span>
              <span
                className="px-2.5 py-0.5 rounded font-editorial-mono text-[10px] font-bold uppercase text-[#050505]"
                style={{ backgroundColor: accentColor }}
              >
                {activeItem.focus}
              </span>
            </div>

            {/* Interactive SVG Architecture Schematic matching active domain */}
            <div className="my-6 py-6 px-4 rounded-xl bg-[#050505] border border-[#F4EDE1]/10 flex items-center justify-center">
              {activeItem.id === "ai-ml" && (
                <svg viewBox="0 0 360 140" className="w-full max-w-sm h-32">
                  <g stroke="rgba(244,237,225,0.22)" strokeWidth="1.5">
                    <line x1="60" y1="35" x2="180" y2="70" />
                    <line x1="60" y1="70" x2="180" y2="70" />
                    <line x1="60" y1="105" x2="180" y2="70" />
                    <line x1="180" y1="70" x2="300" y2="45" />
                    <line x1="180" y1="70" x2="300" y2="95" />
                  </g>
                  {[35, 70, 105].map((y) => (
                    <circle key={y} cx="60" cy={y} r="10" fill="#121212" stroke="#F4EDE1" strokeWidth="1.5" />
                  ))}
                  <circle cx="180" cy="70" r="18" fill={accentColor} />
                  <circle cx="300" cy="45" r="12" fill="#121212" stroke="#A78BFA" strokeWidth="2" />
                  <circle cx="300" cy="95" r="12" fill="#121212" stroke="#E9A2C6" strokeWidth="2" />
                </svg>
              )}
              {activeItem.id === "software-dev" && (
                <svg viewBox="0 0 360 140" className="w-full max-w-sm h-32">
                  <rect x="30" y="25" width="90" height="90" rx="8" fill="#121212" stroke="#F4EDE1" strokeOpacity="0.4" />
                  <rect x="135" y="25" width="90" height="90" rx="8" fill="#121212" stroke={accentColor} strokeWidth="2" />
                  <rect x="240" y="25" width="90" height="90" rx="8" fill="#121212" stroke="#A78BFA" />
                  <line x1="120" y1="70" x2="135" y2="70" stroke={accentColor} strokeWidth="2" />
                  <line x1="225" y1="70" x2="240" y2="70" stroke="#A78BFA" strokeWidth="2" />
                  <circle cx="180" cy="70" r="14" fill={accentColor} />
                </svg>
              )}
              {activeItem.id === "creative-coding" && (
                <svg viewBox="0 0 360 140" className="w-full max-w-sm h-32">
                  <circle cx="180" cy="70" r="52" fill="none" stroke="rgba(244,237,225,0.22)" strokeDasharray="5 5" />
                  <circle cx="180" cy="70" r="36" fill="none" stroke={accentColor} strokeWidth="2" />
                  <rect x="158" y="48" width="44" height="44" fill="none" stroke="#E9A2C6" strokeWidth="1.5" transform="rotate(20 180 70)" />
                  <circle cx="180" cy="70" r="7" fill="#F4EDE1" />
                </svg>
              )}
              {activeItem.id === "ai-automation" && (
                <svg viewBox="0 0 360 140" className="w-full max-w-sm h-32">
                  <path d="M40 70 H130 M230 70 H320" stroke={accentColor} strokeWidth="2" />
                  <rect x="30" y="50" width="70" height="40" rx="6" fill="#121212" stroke="#F4EDE1" />
                  <rect x="140" y="42" width="80" height="56" rx="8" fill={accentColor} />
                  <rect x="260" y="50" width="70" height="40" rx="6" fill="#121212" stroke="#A78BFA" />
                </svg>
              )}
              {activeItem.id === "math-cs" && (
                <svg viewBox="0 0 360 140" className="w-full max-w-sm h-32">
                  <polygon points="180,20 250,115 110,115" fill="none" stroke={accentColor} strokeWidth="2" />
                  <polygon points="180,38 228,104 132,104" fill="none" stroke="#A78BFA" strokeWidth="1.5" />
                  <circle cx="180" cy="78" r="10" fill="#F4EDE1" />
                </svg>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="font-display-condensed text-3xl sm:text-4xl font-bold text-[#F4EDE1] uppercase">
                {activeItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#EDEAE3]/80 leading-relaxed">
                {activeItem.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {activeItem.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded bg-[#0A0A0A] border border-[#F4EDE1]/15 font-editorial-mono text-xs text-[#F4EDE1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
