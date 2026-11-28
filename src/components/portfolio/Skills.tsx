"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { swarmAudio } from "../swarm/swarmAudio";

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [selectedGroupId, setSelectedGroupId] = useState(skills[0].id);
  const [activeSkillName, setActiveSkillName] = useState(skills[0].items[0].name);

  const activeGroup = skills.find((g) => g.id === selectedGroupId) ?? skills[0];
  const activeSkill =
    activeGroup.items.find((item) => item.name === activeSkillName) ?? activeGroup.items[0];

  return (
    <section
      id="skills"
      className="w-full bg-[#111114] py-20 sm:py-28 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.025em] text-[#FAFAFA]">
              Skills &amp; Technologies
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
              Select a domain or individual technology to inspect how I apply it across AI systems, web engineering, and interactive motion.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Skill categories">
          {skills.map((group) => {
            const isSelected = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  swarmAudio.playTick(620);
                  setSelectedGroupId(group.id);
                  setActiveSkillName(group.items[0].name);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#FACC15] text-[#09090B]"
                    : "bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA] border border-white/10"
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        {/* Interactive Skill Grid + Detail Inspector */}
        <div
          data-swarm="skills-matrix"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {activeGroup.items.map((item) => {
              const isItemActive = item.name === activeSkill.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onMouseEnter={() => setActiveSkillName(item.name)}
                  onClick={() => {
                    swarmAudio.playSelect();
                    setActiveSkillName(item.name);
                  }}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isItemActive
                      ? "bg-[#18181B] border-[#FACC15]/70 shadow-sm"
                      : "bg-[#09090B]/70 border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display font-semibold text-base text-[#FAFAFA]">
                      {item.name}
                    </span>
                    <span className="text-[11px] font-mono-code text-[#FACC15]">
                      {item.focus}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#A1A1AA] line-clamp-2 leading-relaxed">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Focused Contextual Readout */}
          <div className="lg:col-span-5 rounded-xl border border-white/12 bg-[#09090B] p-6">
            <span className="text-xs font-mono-code uppercase tracking-wider text-[#A1A1AA]">
              {activeGroup.title}
            </span>
            <h3 className="mt-2 font-display font-bold text-2xl text-[#FAFAFA]">
              {activeSkill.name}
            </h3>
            <p className="mt-1 text-xs font-mono-code text-[#FACC15]">
              {activeSkill.focus}
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#E4E4E7] leading-relaxed">
              {activeSkill.detail}
            </p>
            <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A1A1AA]">
              {activeGroup.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
