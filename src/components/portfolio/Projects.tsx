"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolioData";
import { GithubIcon } from "../Icons";
import { swarmAudio } from "../swarm/swarmAudio";

function ProjectSchematic({ type, accent }: { type: ProjectItem["diagramType"]; accent: string }) {
  if (type === "sandbox") {
    return (
      <svg viewBox="0 0 280 110" className="w-full h-full" aria-hidden="true">
        <line x1="56" y1="55" x2="140" y2="30" stroke="rgba(250,250,250,0.22)" strokeWidth="1.2" />
        <line x1="56" y1="55" x2="140" y2="80" stroke="rgba(250,250,250,0.22)" strokeWidth="1.2" />
        <line x1="140" y1="30" x2="224" y2="55" stroke={accent} strokeWidth="1.4" strokeDasharray="3 3" />
        <line x1="140" y1="80" x2="224" y2="55" stroke="rgba(250,250,250,0.22)" strokeWidth="1.2" />

        <circle cx="56" cy="55" r="16" fill="#09090B" stroke="rgba(250,250,250,0.35)" strokeWidth="1.2" />
        <text x="56" y="58" textAnchor="middle" fill="#E4E4E7" fontSize="8" fontFamily="monospace">PLAN</text>

        <circle cx="140" cy="30" r="15" fill={accent} />
        <text x="140" y="33" textAnchor="middle" fill="#09090B" fontSize="8" fontWeight="700" fontFamily="monospace">EXEC</text>

        <circle cx="140" cy="80" r="14" fill="#18181B" stroke="#38BDF8" strokeWidth="1.2" />
        <text x="140" y="83" textAnchor="middle" fill="#38BDF8" fontSize="7.5" fontFamily="monospace">JSON</text>

        <circle cx="224" cy="55" r="16" fill="#09090B" stroke={accent} strokeWidth="1.2" />
        <text x="224" y="58" textAnchor="middle" fill="#FAFAFA" fontSize="8" fontFamily="monospace">VERIFY</text>
      </svg>
    );
  }

  if (type === "swarm") {
    return (
      <svg viewBox="0 0 280 110" className="w-full h-full" aria-hidden="true">
        <path
          d="M 38 82 C 85 18, 170 22, 234 52"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M 48 28 C 110 78, 185 88, 232 34"
          fill="none"
          stroke="#FB7185"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <rect x="172" y="28" width="76" height="44" rx="4" fill="#09090B" stroke="rgba(250,250,250,0.28)" strokeWidth="1" />
        <circle cx="172" cy="28" r="2.5" fill="#FAFAFA" />
        <circle cx="248" cy="28" r="2.5" fill="#FAFAFA" />
        <circle cx="172" cy="72" r="2.5" fill="#FAFAFA" />
        <circle cx="248" cy="72" r="2.5" fill="#FAFAFA" />
        <path d="M 102 36 L 114 44 L 108 46 L 105 52 Z" fill="#FACC15" />
        <path d="M 190 78 L 202 86 L 196 88 L 193 94 Z" fill={accent} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 110" className="w-full h-full" aria-hidden="true">
      <line x1="72" y1="55" x2="208" y2="55" stroke="rgba(250,250,250,0.25)" strokeWidth="1.2" />
      <rect x="34" y="38" width="44" height="34" rx="5" fill="#09090B" stroke="rgba(250,250,250,0.3)" strokeWidth="1.2" />
      <text x="56" y="58" textAnchor="middle" fill="#A1A1AA" fontSize="8" fontFamily="monospace">INPUT</text>

      <rect x="116" y="34" width="48" height="42" rx="6" fill={accent} />
      <text x="140" y="58" textAnchor="middle" fill="#09090B" fontSize="8.5" fontWeight="700" fontFamily="monospace">RUNNER</text>

      <rect x="202" y="38" width="44" height="34" rx="5" fill="#09090B" stroke={accent} strokeWidth="1.2" />
      <text x="224" y="58" textAnchor="middle" fill="#FAFAFA" fontSize="8" fontFamily="monospace">OUTPUT</text>
    </svg>
  );
}

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    swarmAudio.playSelect();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="projects"
      className="w-full bg-[#09090B] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#FAFAFA]">
            Selected Projects
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
            Real architectural studies and software prototypes I am actively building across artificial intelligence, collaborative interfaces, and automation tooling.
          </p>
        </div>

        <div
          data-swarm="projects-grid"
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
        >
          {projects.map((project) => {
            const isOpen = expandedId === project.id;
            return (
              <article
                key={project.id}
                className="rounded-2xl border border-white/12 bg-[#111114] p-6 flex flex-col justify-between transition-all hover:border-white/30 hover:-translate-y-0.5"
              >
                <div>
                  {/* Wireframe Architecture Preview */}
                  <div className="h-32 w-full rounded-xl border border-white/10 bg-[#09090B] px-3 py-2 mb-5">
                    <ProjectSchematic type={project.diagramType} accent={project.accent} />
                  </div>

                  {/* Category + Status */}
                  <div className="flex items-center justify-between gap-2 mb-3 text-xs font-mono-code">
                    <span style={{ color: project.accent }}>{project.category}</span>
                    <span className="text-[#A1A1AA]">{project.status}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FAFAFA] tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono-code text-[#A1A1AA]">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm text-[#E4E4E7]/90 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border border-white/10 bg-[#09090B] text-xs font-mono-code text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Inline Expandable Architecture Inspector */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.26, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 pt-4 border-t border-white/10">
                        <span className="text-[11px] font-mono-code uppercase tracking-wider text-[#FACC15] block mb-2">
                          Architecture Breakdown
                        </span>
                        <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                          {project.architectureNotes.map((note) => (
                            <li key={note} className="flex items-start gap-2">
                              <span
                                className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                                style={{ backgroundColor: project.accent }}
                              />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleExpand(project.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono-code text-[#FAFAFA] hover:text-[#FACC15] transition-colors cursor-pointer"
                  >
                    <span>{isOpen ? "Hide Details" : "Inspect Architecture"}</span>
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source on GitHub`}
                      className="p-2 rounded-lg border border-white/10 bg-[#09090B] text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/30 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live preview`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/10 bg-[#09090B] text-xs font-mono-code text-[#FAFAFA] hover:border-[#FACC15]/50 hover:text-[#FACC15] transition-colors"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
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
