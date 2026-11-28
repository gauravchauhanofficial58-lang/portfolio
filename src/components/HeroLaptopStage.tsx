"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import Laptop3DCanvas from "./Laptop3DCanvas";
import MagneticButton from "./MagneticButton";
import { useSmoothScroll } from "./SmoothScroll";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const emptySubscribe = () => () => {};

interface HeroLaptopStageProps {
  accentColor: string;
  motionEnabled: boolean;
}

const STAGES = [
  { num: "01", title: "3D Workstation Entrance" },
  { num: "02", title: "Camera Approach & Orbit" },
  { num: "03", title: "Interactive Interface Morph" },
  { num: "04", title: "Spatial Screen Dive" },
  { num: "05", title: "Layered Panel Separation" },
  { num: "06", title: "3D Constellation Orbit" },
  { num: "07", title: "Editorial Story Handoff" },
];

export default function HeroLaptopStage({
  accentColor,
  motionEnabled,
}: HeroLaptopStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const stageIdxRef = useRef(0);
  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const stageBarRef = useRef<HTMLDivElement>(null);

  const isMobile = useSyncExternalStore(
    subscribeViewport,
    () => window.innerWidth < 768,
    () => false
  );
  const isTablet = useSyncExternalStore(
    subscribeViewport,
    () => window.innerWidth >= 768 && window.innerWidth < 1024,
    () => false
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeStage, setActiveStage] = useState(0);
  const [inView, setInView] = useState(true);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "250px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Mouse & Touch Parallax without React state thrashing
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      mouseRef.current.x = (e.clientX / w - 0.5) * 2;
      mouseRef.current.y = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // GSAP ScrollTrigger Pinned 7-Stage Sequence
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !motionEnabled) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=1500" : "+=2100"),
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          // Fade out left Hero intro cleanly after Stage 1 -> 2
          if (heroOverlayRef.current) {
            const fadeOut = Math.max(0, 1 - p * 4.2);
            heroOverlayRef.current.style.opacity = String(fadeOut);
            heroOverlayRef.current.style.transform = `translate3d(0, ${-p * 90}px, 0)`;
            heroOverlayRef.current.style.pointerEvents = fadeOut > 0.25 ? "auto" : "none";
          }

          if (stageBarRef.current) {
            stageBarRef.current.style.width = `${Math.round(p * 100)}%`;
          }

          const nextStage = Math.min(6, Math.floor(p * 7));
          if (nextStage !== stageIdxRef.current) {
            stageIdxRef.current = nextStage;
            setActiveStage(nextStage);
          }
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [motionEnabled]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [isMobile, isTablet]);

  const { personal } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-[100svh] bg-[#050505] wireframe-grid-bg overflow-hidden flex flex-col justify-between"
      data-cursor="3d"
    >
      {/* Top Oversized Condensed Background Watermark ("DEVELOPER") visible subtly on initial frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 sm:top-16 inset-x-0 flex justify-center z-0 overflow-hidden"
        style={{
          opacity: activeStage === 0 ? 0.14 : 0.04,
          transition: "opacity 0.5s ease",
        }}
      >
        <span className="font-display-condensed font-extrabold uppercase text-[20vw] sm:text-[17vw] leading-[0.82] tracking-[-0.03em] text-[#F4EDE1] whitespace-nowrap">
          DEVELOPER
        </span>
      </div>

      {/* Subtle studio backlight halo behind 3D laptop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 md:left-[62%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[150px] opacity-20 z-0"
        style={{ background: `radial-gradient(circle, ${accentColor}, #A78BFA 45%, transparent 72%)` }}
      />

      {/* Fullscreen Three.js / React Three Fiber 3D Laptop Scene (SSR-safe via mounted gate) */}
      <div className="absolute inset-0 z-10">
        {mounted ? (
          <Laptop3DCanvas
            progressRef={progressRef}
            mouseRef={mouseRef}
            accentColor={accentColor}
            motionEnabled={motionEnabled}
            isMobile={isMobile}
            isTablet={isTablet}
            inView={inView}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border-2 border-[#FFD600]/25 border-t-[#FFD600] animate-spin" />
          </div>
        )}
      </div>

      {/* Foreground Left Editorial Hero Overlay (Fades gracefully as camera dives into laptop) */}
      <div
        ref={heroOverlayRef}
        className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-16 sm:pt-20 md:pt-24 pointer-events-auto flex-1 flex flex-col justify-start lg:justify-center"
      >
        <div
          className={`max-w-sm lg:max-w-lg transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Figma Coordinate Tag */}
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 sm:py-1 rounded bg-[#121212]/90 border border-[#F4EDE1]/15 mb-2 sm:mb-3">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
            <span className="text-[10px] font-editorial-mono uppercase tracking-[0.18em] text-[#EDEAE3]">
              Interactive 3D Portfolio · India
            </span>
          </div>

          <p className="font-sans text-sm sm:text-base lg:text-xl font-medium text-[#EDEAE3] mb-1.5 sm:mb-2">
            {personal.greeting}
          </p>

          {/* Yellow Highlight Name Plate with Figma Corner Handles */}
          <div className="relative inline-block mb-3 sm:mb-5">
            <div
              className="figma-frame px-4 py-1.5 sm:px-6 sm:py-2 lg:px-7 lg:py-2.5 shadow-yellow-soft"
              style={{ backgroundColor: accentColor }}
            >
              <span className="figma-corner-tl" />
              <span className="figma-corner-tr" />
              <span className="figma-corner-bl" />
              <span className="figma-corner-br" />
              <h1 className="font-display-condensed font-extrabold text-4xl sm:text-5xl lg:text-7xl tracking-[-0.02em] leading-none text-[#050505]">
                GAURAV.
              </h1>
            </div>
            {/* Collaborative cursor tag mimicking reference video */}
            <span className="hidden sm:inline-block absolute -bottom-3 -right-12 px-2 py-0.5 rounded bg-[#E9A2C6] text-[#050505] font-editorial-mono text-[10px] font-bold shadow">
              builder.
            </span>
          </div>

          <p className="text-xs sm:text-sm lg:text-base text-[#EDEAE3]/90 leading-snug sm:leading-relaxed max-w-md bg-[#050505]/70 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-2 sm:p-0 rounded-lg">
            {personal.heroHeadline}
          </p>

          {/* Dual Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-3 sm:mt-5 lg:mt-6">
            <MagneticButton
              onClick={() => scrollTo("#builds")}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg font-editorial-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] font-semibold text-[#050505] shadow-yellow-soft cursor-pointer"
              style={{ backgroundColor: accentColor }}
            >
              <span>See the work</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#121212]/90 border border-[#F4EDE1]/25 hover:border-[#FFD600] text-[#F4EDE1] font-editorial-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>

          {/* Authentic Personal Facts Row */}
          <div className="hidden lg:grid grid-cols-3 gap-5 mt-8 pt-5 border-t border-[#F4EDE1]/12 max-w-md">
            {personal.identityHighlights.map((item) => (
              <div key={item.value}>
                <span
                  className="font-display-condensed text-2xl sm:text-3xl font-extrabold block leading-none"
                  style={{ color: accentColor }}
                >
                  {item.value}
                </span>
                <span className="text-[11px] text-[#898989] mt-1 block leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom 7-Stage Pinned Progress HUD */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pb-4 sm:pb-6 pointer-events-auto">
        <div className="flex items-center justify-between gap-4 py-2.5 px-4 rounded-xl bg-[#0A0A0A]/85 backdrop-blur-md border border-[#F4EDE1]/12">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="px-2 py-0.5 rounded font-editorial-mono text-[10px] font-bold text-[#050505] flex-shrink-0"
              style={{ backgroundColor: accentColor }}
            >
              {STAGES[activeStage].num} / 07
            </span>
            <span className="font-editorial-mono text-xs text-[#F4EDE1] truncate">
              {STAGES[activeStage].title}
            </span>
          </div>

          {/* Progress Track */}
          <div className="hidden sm:block flex-1 max-w-xs h-1 rounded-full bg-[#F4EDE1]/12 overflow-hidden">
            <div
              ref={stageBarRef}
              className="h-full rounded-full transition-[width] duration-75"
              style={{ width: "0%", backgroundColor: accentColor }}
            />
          </div>

          <button
            onClick={() => scrollTo("#about")}
            className="text-[11px] font-editorial-mono uppercase tracking-wider text-[#898989] hover:text-[#F4EDE1] flex items-center gap-1.5 flex-shrink-0 transition-colors"
          >
            <Sparkles className="w-3 h-3" style={{ color: accentColor }} />
            <span className="hidden xs:inline">Scroll 3D Story</span>
            <span>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
