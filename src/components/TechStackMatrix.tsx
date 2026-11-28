"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface TechStackMatrixProps {
  accentColor: string;
  motionEnabled: boolean;
}

const MANIFESTO_TOKENS = [
  { text: "I build intelligent", highlight: false },
  { text: "AI SYSTEMS,", highlight: true, color: "#FFD600" },
  { text: "sculpt interactive", highlight: false },
  { text: "3D WEB WORLDS,", highlight: true, color: "#A78BFA" },
  { text: "and engineer software designed to", highlight: false },
  { text: "SHAPE THE FUTURE.", highlight: true, color: "#E9A2C6" },
];

export default function TechStackMatrix({
  accentColor,
  motionEnabled,
}: TechStackMatrixProps) {
  const { stackLanes } = PORTFOLIO_DATA;
  const [selectedSkill, setSelectedSkill] = useState(stackLanes[0].items[0]);
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !motionEnabled) return;

    const ctx = gsap.context(() => {
      if (statementRef.current) {
        gsap.from(statementRef.current.querySelectorAll(".manifesto-token"), {
          y: 22,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: statementRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }

      gsap.from(el.querySelectorAll(".stack-pill"), {
        scale: 0.94,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: el.querySelector(".lanes-container"),
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [motionEnabled]);

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-10 bg-[#050505] border-t border-[#F4EDE1]/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
        {/* Part 1: Full-Width Typographic Manifesto with Yellow/Purple/Pink Highlights */}
        <div className="border-b border-[#F4EDE1]/12 pb-14">
          <p
            ref={statementRef}
            className="font-display-condensed font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.06] tracking-[-0.02em] text-[#F4EDE1]"
          >
            {MANIFESTO_TOKENS.map((tok, i) => {
              if (!tok.highlight) {
                return (
                  <span key={i} className="manifesto-token inline-block mr-3 sm:mr-4">
                    {tok.text}
                  </span>
                );
              }
              const bg = tok.color === "#FFD600" ? accentColor : tok.color;
              return (
                <span
                  key={i}
                  className="manifesto-token inline-block mr-3 sm:mr-4 px-2.5 sm:px-3.5 py-0.5 text-[#050505] rounded-sm my-1"
                  style={{ backgroundColor: bg }}
                >
                  {tok.text}
                </span>
              );
            })}
          </p>
        </div>

        {/* Part 2: Reference-Style "WHAT I BUILD WITH" Swimlanes */}
        <div className="lanes-container flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display-condensed font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[0.92] text-[#F4EDE1] uppercase">
              WHAT I BUILD WITH
            </h2>

            {/* Active Skill Readout Pill */}
            <div className="px-4 py-2 rounded-lg bg-[#121212] border border-[#F4EDE1]/15 font-editorial-mono text-xs flex items-center gap-3">
              <span className="font-bold" style={{ color: accentColor }}>
                {selectedSkill.name}
              </span>
              <span className="text-[#898989]">—</span>
              <span className="text-[#EDEAE3]">{selectedSkill.context}</span>
            </div>
          </div>

          {/* 3 Horizontal Swimlanes matching f_22.0s.jpg */}
          <div className="space-y-6">
            {stackLanes.map((lane) => (
              <div
                key={lane.lane}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start md:items-center py-4 border-b border-[#F4EDE1]/10"
              >
                <div className="md:col-span-2">
                  <span className="font-editorial-mono text-xs uppercase tracking-[0.16em] text-[#898989]">
                    {lane.lane}
                  </span>
                </div>

                <div className="md:col-span-10 flex flex-wrap gap-2.5 sm:gap-3">
                  {lane.items.map((item) => {
                    const isSelected = selectedSkill.name === item.name;
                    return (
                      <button
                        key={item.name}
                        onClick={() => setSelectedSkill(item)}
                        onMouseEnter={() => setSelectedSkill(item)}
                        className={`stack-pill px-4 sm:px-5 py-2 sm:py-2.5 rounded-md font-display-condensed text-lg sm:text-xl md:text-2xl font-bold uppercase tracking-wide transition-all duration-200 border ${
                          item.highlighted
                            ? "text-[#050505] border-transparent hover:scale-[1.03]"
                            : "bg-[#121212] text-[#F4EDE1] border-[#F4EDE1]/20 hover:border-[#FFD600]"
                        } ${isSelected ? "ring-2 ring-[#F4EDE1]" : ""}`}
                        style={item.highlighted ? { backgroundColor: accentColor } : undefined}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
