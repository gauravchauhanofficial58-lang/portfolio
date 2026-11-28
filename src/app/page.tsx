"use client";

import React, { useState, useSyncExternalStore } from "react";
import Navbar from "@/components/Navbar";
import HeroLaptopStage from "@/components/HeroLaptopStage";
import AboutParticleReveal from "@/components/AboutParticleReveal";
import InterestsShowcase from "@/components/InterestsShowcase";
import RecentBuilds from "@/components/RecentBuilds";
import TechStackMatrix from "@/components/TechStackMatrix";
import InteractiveShowcase3D from "@/components/InteractiveShowcase3D";
import ContactFinale from "@/components/ContactFinale";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

export default function Home() {
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const motionEnabled = motionOverride ?? !prefersReduced;
  const [accentColor, setAccentColor] = useState("#FFD600");

  const handleAccentChange = (color: string) => {
    setAccentColor(color);
    if (typeof document !== "undefined") {
      document.documentElement.style.setProperty("--accent-active", color);
    }
  };

  return (
    <SmoothScroll enabled={motionEnabled}>
      <CustomCursor enabled={motionEnabled} />
      <div className="grain-overlay" aria-hidden="true" />

      <div className="relative min-h-screen flex flex-col bg-[#050505] text-[#F4EDE1] overflow-x-clip">
        <Navbar
          onMotionToggle={() => setMotionOverride(!motionEnabled)}
          motionEnabled={motionEnabled}
          accentColor={accentColor}
          onAccentChange={handleAccentChange}
        />

        <main className="flex-1 w-full flex flex-col">
          <HeroLaptopStage
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <AboutParticleReveal
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <InterestsShowcase
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <RecentBuilds
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <TechStackMatrix
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <InteractiveShowcase3D
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
          <ContactFinale
            accentColor={accentColor}
            motionEnabled={motionEnabled}
          />
        </main>

        <Footer accentColor={accentColor} />
      </div>
    </SmoothScroll>
  );
}
