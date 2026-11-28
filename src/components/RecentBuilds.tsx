"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface RecentBuildsProps {
  accentColor: string;
  motionEnabled: boolean;
}

export default function RecentBuilds({
  accentColor,
  motionEnabled,
}: RecentBuildsProps) {
  const { projects } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !motionEnabled) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll(".build-card"), {
        y: 24,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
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

  return (
    <section
      id="builds"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-10 bg-[#0A0A0A] border-t border-[#F4EDE1]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Oversized Headline matching 14.5s-16.0s of reference video */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="relative">
            <h2 className="font-display-condensed font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[0.92] text-[#F4EDE1] uppercase">
              RECENT BUILDS
            </h2>
            <p className="text-sm sm:text-base text-[#EDEAE3]/75 mt-3 max-w-lg">
              Software prototypes, multi-agent systems, and WebGL interfaces built from first principles.
            </p>
          </div>
          <span className="font-editorial-mono text-xs uppercase tracking-[0.2em] text-[#898989]">
            Real Projects · Open Source
          </span>
        </div>

        {/* 3-Column Wireframe-to-UI Perspective Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const cardAccent = idx === 0 ? accentColor : project.accent;

            return (
              <article
                key={project.id}
                className="build-card group relative rounded-2xl bg-[#121212] border border-[#F4EDE1]/14 hover:border-[#FFD600]/65 transition-all duration-300 flex flex-col justify-between p-6 shadow-card-depth hover:-translate-y-1"
              >
                {/* Figma Corner Handles visible on Hover */}
                <span className="figma-corner-tl opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="figma-corner-tr opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="figma-corner-bl opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="figma-corner-br opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Custom Geometric Wireframe Diagram Header (matches f_16.0s.jpg & f_18.5s.jpg) */}
                  <div className="relative w-full aspect-[16/10] rounded-xl bg-[#050505] border border-[#F4EDE1]/10 mb-6 overflow-hidden flex items-center justify-center p-4">
                    <span className="absolute top-2.5 left-3 font-editorial-mono text-[10px] text-[#898989]">
                      0{idx + 1} {"//"} {project.year}
                    </span>
                    <span
                      className="absolute top-2.5 right-3 w-2 h-2 rounded-full"
                      style={{ backgroundColor: cardAccent }}
                    />

                    {project.diagramType === "sandbox" && (
                      <svg viewBox="0 0 280 140" className="w-full h-28">
                        <rect
                          x="28"
                          y="24"
                          width="224"
                          height="92"
                          rx="8"
                          fill="none"
                          stroke="rgba(244,237,225,0.18)"
                          strokeWidth="1.5"
                        />
                        <line x1="70" y1="70" x2="140" y2="70" stroke={cardAccent} strokeWidth="2" />
                        <line x1="140" y1="70" x2="210" y2="45" stroke="rgba(244,237,225,0.4)" strokeWidth="1.5" />
                        <line x1="140" y1="70" x2="210" y2="95" stroke="#A78BFA" strokeWidth="1.5" />
                        <circle cx="70" cy="70" r="14" fill="#121212" stroke="#F4EDE1" strokeWidth="1.5" />
                        <circle cx="140" cy="70" r="20" fill={cardAccent} />
                        <circle cx="210" cy="45" r="11" fill="#121212" stroke={cardAccent} strokeWidth="1.5" />
                        <circle cx="210" cy="95" r="11" fill="#121212" stroke="#A78BFA" strokeWidth="1.5" />
                      </svg>
                    )}

                    {project.diagramType === "spatial" && (
                      <svg viewBox="0 0 280 140" className="w-full h-28">
                        <rect
                          x="65"
                          y="20"
                          width="150"
                          height="100"
                          rx="8"
                          fill="none"
                          stroke="rgba(244,237,225,0.22)"
                        />
                        <circle cx="140" cy="70" r="40" fill="none" stroke={cardAccent} strokeWidth="1.8" strokeDasharray="6 6" />
                        <rect
                          x="118"
                          y="48"
                          width="44"
                          height="44"
                          fill="none"
                          stroke="#F4EDE1"
                          strokeWidth="1.6"
                          className="origin-center transition-transform duration-500 group-hover:rotate-12"
                        />
                        <circle cx="140" cy="70" r="7" fill={cardAccent} />
                        {/* Corner camera reticles */}
                        <path d="M55 32 V20 H67 M213 20 H225 V32 M55 108 V120 H67 M213 120 H225 V108" fill="none" stroke={cardAccent} strokeWidth="2" />
                      </svg>
                    )}

                    {project.diagramType === "automation" && (
                      <svg viewBox="0 0 280 140" className="w-full h-28">
                        <rect x="26" y="46" width="58" height="48" rx="6" fill="#121212" stroke="#F4EDE1" strokeOpacity="0.45" />
                        <rect x="111" y="38" width="58" height="64" rx="8" fill={cardAccent} />
                        <rect x="196" y="46" width="58" height="48" rx="6" fill="#121212" stroke="#E9A2C6" />
                        <path d="M84 70 H111 M169 70 H196" stroke="#F4EDE1" strokeWidth="1.5" strokeDasharray="3 3" />
                        <text x="140" y="74" textAnchor="middle" fill="#050505" fontSize="11" fontWeight="700" fontFamily="monospace">
                          RUN
                        </text>
                      </svg>
                    )}
                  </div>

                  {/* Yellow Category Tag */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-2.5 py-0.5 rounded font-editorial-mono text-[10px] font-bold uppercase text-[#050505]"
                      style={{ backgroundColor: cardAccent }}
                    >
                      {project.category}
                    </span>
                    <span className="font-editorial-mono text-[10px] text-[#898989] uppercase">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display-condensed text-3xl sm:text-4xl font-extrabold text-[#F4EDE1] tracking-tight leading-none uppercase">
                    {project.shortTitle}
                  </h3>

                  <p className="mt-2 font-editorial-serif italic text-sm text-[#EDEAE3]/70">
                    {project.tagline}
                  </p>

                  <p className="mt-3 text-xs sm:text-sm text-[#EDEAE3]/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Stack Pills & Architecture Expand */}
                <div className="mt-6 pt-4 border-t border-[#F4EDE1]/10 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded bg-[#050505] border border-[#F4EDE1]/14 font-editorial-mono text-[11px] text-[#EDEAE3]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div className="p-3.5 rounded-lg bg-[#050505] border border-[#F4EDE1]/12 text-xs font-editorial-mono text-[#EDEAE3]/80 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#898989]">FOCUS</span>
                        <span style={{ color: cardAccent }}>{project.highlight}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#898989]">FULL TITLE</span>
                        <span className="text-right ml-2">{project.title}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-editorial-mono uppercase tracking-wider text-[#F4EDE1] hover:text-[#FFD600] transition-colors"
                    >
                      <span>{isExpanded ? "Hide Specs" : "Inspect Specs"}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} GitHub repository`}
                        className="p-2 rounded-lg bg-[#050505] border border-[#F4EDE1]/15 text-[#EDEAE3] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live preview`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#050505] border border-[#F4EDE1]/15 text-[11px] font-editorial-mono text-[#EDEAE3] hover:border-[#FFD600] hover:text-[#FFD600] transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
