"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useSmoothScroll } from "./SmoothScroll";
import MagneticButton from "./MagneticButton";

interface NavbarProps {
  onMotionToggle?: () => void;
  motionEnabled?: boolean;
  accentColor: string;
  onAccentChange: (color: string) => void;
}

const SWATCH_COLORS = [
  { color: "#FFD600", name: "Solar Yellow" },
  { color: "#EABF35", name: "Golden Amber" },
  { color: "#A78BFA", name: "Muted Purple" },
  { color: "#E9A2C6", name: "Soft Pink" },
];

export default function Navbar({
  onMotionToggle,
  motionEnabled = true,
  accentColor,
  onAccentChange,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const sections = ["hero", "about", "interests", "builds", "stack", "showcase3d", "contact"];
    let lastScrolled = false;
    let lastActive = "hero";

    const handleScroll = () => {
      const scrolledNow = window.scrollY > 40;
      if (scrolledNow !== lastScrolled) {
        lastScrolled = scrolledNow;
        setIsScrolled(scrolledNow);
      }

      const scrollPos = window.scrollY + 260;
      let detected = "hero";
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          detected = sections[i];
          break;
        }
      }
      if (detected !== lastActive) {
        lastActive = detected;
        setActiveSection(detected);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateTo = (id: string) => {
    setMobileMenuOpen(false);
    scrollTo(`#${id}`);
  };

  const navItems = [
    { label: "About", id: "about" },
    { label: "Interests", id: "interests" },
    { label: "Builds", id: "builds" },
    { label: "Stack", id: "stack" },
    { label: "3D Lab", id: "showcase3d" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-5 pt-3 sm:pt-5 pointer-events-none">
        <nav
          className={`pointer-events-auto flex items-center justify-between transition-all duration-300 ease-out rounded-full ${
            isScrolled
              ? "py-2 px-4 sm:px-6 bg-[#0A0A0A]/90 backdrop-blur-xl border border-[#F4EDE1]/15 shadow-card-depth w-full max-w-5xl"
              : "py-2.5 px-5 sm:px-7 bg-[#050505]/75 backdrop-blur-md border border-[#F4EDE1]/10 w-full max-w-6xl"
          }`}
          aria-label="Primary navigation"
        >
          {/* Left: Monogram & Name */}
          <button
            onClick={() => scrollTo(0)}
            className="group flex items-center gap-2.5 text-left focus:outline-none rounded-full pr-2"
            aria-label="Scroll to top"
          >
            <span
              className="w-7 h-7 rounded-md font-display-condensed font-extrabold text-sm tracking-tight flex items-center justify-center text-[#050505] transition-transform group-hover:scale-105"
              style={{ backgroundColor: accentColor }}
            >
              G
            </span>
            <span className="font-display-condensed text-lg sm:text-xl font-bold tracking-[0.12em] text-[#F4EDE1]">
              GAURAV
            </span>
          </button>

          {/* Center Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => navigateTo(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-editorial-mono uppercase tracking-[0.15em] transition-colors ${
                    isActive
                      ? "text-[#050505] font-semibold"
                      : "text-[#EDEAE3]/70 hover:text-[#F4EDE1]"
                  }`}
                  style={isActive ? { backgroundColor: accentColor } : undefined}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right Controls: Palette Swatch + FX Toggle + Connect CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Reference-inspired Collaborative Color Swatch Switcher */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#121212] border border-[#F4EDE1]/12"
              title="Switch Accent Hue"
            >
              {SWATCH_COLORS.map((swatch) => {
                const active = accentColor === swatch.color;
                return (
                  <button
                    key={swatch.color}
                    onClick={() => onAccentChange(swatch.color)}
                    aria-label={`Select ${swatch.name} accent`}
                    className={`w-3 h-3 rounded-full transition-transform ${
                      active ? "scale-125 ring-2 ring-[#F4EDE1]" : "opacity-65 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: swatch.color }}
                  />
                );
              })}
            </div>

            {onMotionToggle && (
              <button
                onClick={onMotionToggle}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-editorial-mono uppercase tracking-wider border border-[#F4EDE1]/12 hover:border-[#F4EDE1]/35 text-[#898989] hover:text-[#F4EDE1] bg-[#121212] transition-colors"
                aria-label={`Toggle visual effects, currently ${motionEnabled ? "ON" : "OFF"}`}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: motionEnabled ? accentColor : "#525252",
                  }}
                />
                <span>FX {motionEnabled ? "ON" : "OFF"}</span>
              </button>
            )}

            <MagneticButton
              onClick={() => navigateTo("contact")}
              className="group inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[#050505] text-xs font-editorial-mono uppercase tracking-[0.14em] font-semibold transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: accentColor }}
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#121212] border border-[#F4EDE1]/10">
              {SWATCH_COLORS.slice(0, 3).map((swatch) => (
                <button
                  key={swatch.color}
                  onClick={() => onAccentChange(swatch.color)}
                  aria-label={`Select ${swatch.name}`}
                  className={`w-2.5 h-2.5 rounded-full ${
                    accentColor === swatch.color ? "ring-1 ring-[#F4EDE1]" : "opacity-60"
                  }`}
                  style={{ backgroundColor: swatch.color }}
                />
              ))}
            </div>

            <button
              onClick={() => setMobileMenuOpen((p) => !p)}
              className="p-1.5 rounded-full text-[#F4EDE1] hover:bg-white/10"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-[#050505]/98 backdrop-blur-2xl flex flex-col justify-center px-7">
          <div className="flex flex-col gap-5 max-w-sm mx-auto w-full">
            <span className="text-xs font-editorial-mono uppercase tracking-[0.2em] text-[#898989] border-b border-[#F4EDE1]/10 pb-3">
              Navigation
            </span>
            {[
              { label: "Top Stage", id: "hero" },
              { label: "How I Got Here", id: "about" },
              { label: "Interests & Exploration", id: "interests" },
              { label: "Recent Builds", id: "builds" },
              { label: "Tech Stack", id: "stack" },
              { label: "Interactive 3D Lab", id: "showcase3d" },
              { label: "Get In Touch", id: "contact" },
            ].map((item, idx) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className="flex items-center justify-between py-2 text-left group"
              >
                <span className="font-display-condensed text-3xl tracking-wide text-[#F4EDE1] group-hover:text-[#FFD600] transition-colors">
                  {item.label}
                </span>
                <span className="text-xs font-editorial-mono text-[#898989]">
                  0{idx + 1}
                </span>
              </button>
            ))}

            {onMotionToggle && (
              <button
                onClick={() => {
                  onMotionToggle();
                  setMobileMenuOpen(false);
                }}
                className="mt-4 py-2.5 px-4 rounded-xl bg-[#121212] border border-[#F4EDE1]/15 text-xs font-editorial-mono text-[#F4EDE1] flex items-center justify-between"
              >
                <span>Motion &amp; 3D FX</span>
                <span style={{ color: accentColor }}>{motionEnabled ? "ENABLED" : "REDUCED"}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
