"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Volume2, VolumeX, RotateCcw } from "lucide-react";
import { useSmoothScroll } from "../SmoothScroll";
import { swarmAudio } from "../swarm/swarmAudio";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplaySwarm: () => void;
  motionEnabled: boolean;
}

const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  soundEnabled,
  onToggleSound,
  onReplaySwarm,
  motionEnabled,
}: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero");
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    const targets = heroEl ? [heroEl, ...sections] : sections;
    if (targets.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );
    targets.forEach((sec) => obs.observe(sec));
    return () => obs.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    swarmAudio.playTick(600);
    scrollTo(`#${id}`);
  };

  return (
    <header
      data-swarm="nav-bar"
      className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#09090B]/90 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#hero"
          data-swarm="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            swarmAudio.playTick(540);
            scrollTo(0);
          }}
          className="inline-flex items-center gap-2.5 text-[#FAFAFA] hover:text-[#FACC15] transition-colors cursor-pointer"
        >
          <span className="w-2.5 h-2.5 rounded-xs bg-[#FACC15]" aria-hidden="true" />
          <span className="font-display font-bold text-lg tracking-tight">
            Gaurav.
          </span>
        </a>

        {/* Desktop Links */}
        <nav
          data-swarm="nav-links"
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "text-[#09090B] bg-[#FACC15]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/[0.06]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div
          data-swarm="nav-controls"
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute UI sounds" : "Enable subtle UI sounds"}
            title={soundEnabled ? "Audio On" : "Audio Muted (Default)"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-[#111114] text-xs font-mono-code text-[#A1A1AA] hover:text-[#FAFAFA] hover:border-white/25 transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#FACC15]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">{soundEnabled ? "Sound" : "Muted"}</span>
          </button>

          {motionEnabled && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplaySwarm();
              }}
              title="Replay collaborative Swarm Rebuild sequence"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/10 bg-[#111114] hover:border-[#FACC15]/50 text-xs font-mono-code text-[#FAFAFA] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#FACC15]" />
              <span>Replay Swarm</span>
            </button>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
            className="md:hidden p-2 rounded-md border border-white/10 bg-[#111114] text-[#FAFAFA] hover:border-white/25 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#09090B] px-4 py-4 flex flex-col gap-1.5">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-medium text-[#FAFAFA] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          {motionEnabled && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplaySwarm();
              }}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-[#FACC15]/30 bg-[#111114] text-xs font-mono-code text-[#FACC15] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Swarm Rebuild</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
}
