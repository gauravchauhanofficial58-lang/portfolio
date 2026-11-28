"use client";

import React, { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import SwarmIntro from "@/components/swarm/SwarmIntro";
import { swarmAudio } from "@/components/swarm/swarmAudio";

// Lazy-load below-the-fold sections for crisp initial payload while keeping SSR layout ready
const About = dynamic(() => import("@/components/portfolio/About"));
const Skills = dynamic(() => import("@/components/portfolio/Skills"));
const Projects = dynamic(() => import("@/components/portfolio/Projects"));
const Journey = dynamic(() => import("@/components/portfolio/Journey"));
const Contact = dynamic(() => import("@/components/portfolio/Contact"));
const Footer = dynamic(() => import("@/components/portfolio/Footer"));

function subscribeReducedMotion(cb: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

const emptySubscribe = () => () => {};

export default function Home() {
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [swarmActive, setSwarmActive] = useState(true);
  const [replayNonce, setReplayNonce] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const motionEnabled = !prefersReduced;
  const isSwarmVisible = mounted && motionEnabled && swarmActive;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    swarmAudio.setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      swarmAudio.playSelect();
    }
  };

  const handleReplaySwarm = () => {
    if (!motionEnabled) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    setReplayNonce((n) => n + 1);
    setSwarmActive(true);
    swarmAudio.playTick(680);
  };

  return (
    <SmoothScroll enabled={motionEnabled}>
      <SwarmIntro
        key={replayNonce}
        active={isSwarmVisible}
        motionEnabled={motionEnabled}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onComplete={() => setSwarmActive(false)}
      />

      <div
        className={`relative min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-x-clip ${
          isSwarmVisible ? "swarm-active" : ""
        }`}
      >
        <Navbar
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onReplaySwarm={handleReplaySwarm}
          motionEnabled={motionEnabled}
        />

        <main className="flex-1 w-full flex flex-col">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
