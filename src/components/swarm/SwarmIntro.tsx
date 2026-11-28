"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { FastForward, Volume2, VolumeX, Sparkles } from "lucide-react";
import SwarmCursor from "./SwarmCursor";
import CursorTrail from "./CursorTrail";
import SelectionBox from "./SelectionBox";
import AlignmentGuide from "./AlignmentGuide";
import {
  buildSwarmSchedule,
  evaluateCubicBezier,
  getActiveAgents,
  measureSwarmTargets,
  type TargetRect,
} from "./SwarmTimeline";
import { swarmAudio } from "./swarmAudio";

interface SwarmIntroProps {
  active: boolean;
  motionEnabled: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onComplete: () => void;
}

const PHASE_LABELS = [
  { at: 0.0, text: "PHASE 01 · SWARM ARRIVAL" },
  { at: 0.14, text: "PHASE 02 · NAVIGATION ASSEMBLY" },
  { at: 0.3, text: "PHASE 03 · HERO CONSTRUCTION" },
  { at: 0.58, text: "PHASE 04 · CONTENT & CARDS" },
  { at: 0.78, text: "PHASE 05 · FINAL POLISH" },
  { at: 0.9, text: "PHASE 06 · LAUNCH REVEAL" },
];

function subscribeViewport(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}

export default function SwarmIntro({
  active,
  motionEnabled,
  soundEnabled,
  onToggleSound,
  onComplete,
}: SwarmIntroProps) {
  const isMobile = useSyncExternalStore(
    subscribeViewport,
    () => window.innerWidth < 768,
    () => false
  );
  const agents = useMemo(() => getActiveAgents(isMobile), [isMobile]);

  const cursorRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const trailSvgRef = useRef<SVGSVGElement | null>(null);
  const selectBoxRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const guideRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const [phaseLabel, setPhaseLabel] = useState(PHASE_LABELS[0].text);

  const revealAllTargets = useCallback(() => {
    if (typeof document === "undefined") return;
    document.querySelectorAll<HTMLElement>("[data-swarm]").forEach((el) => {
      el.setAttribute("data-swarm-built", "true");
    });
  }, []);

  const handleSkip = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    revealAllTargets();
    onCompleteRef.current();
  }, [revealAllTargets]);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!motionEnabled || prefersReduced) {
      revealAllTargets();
      onCompleteRef.current();
      return;
    }

    // Reset all targets to blueprint scaffold state at start of playback
    document.querySelectorAll<HTMLElement>("[data-swarm]").forEach((el) => {
      el.removeAttribute("data-swarm-built");
    });

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const targets = measureSwarmTargets();
    const { segments, totalDuration } = buildSwarmSchedule(targets, vw, vh, isMobile);

    const trailHistory: Record<string, { x: number; y: number }[]> = {};
    agents.forEach((a) => {
      trailHistory[a.id] = [];
    });

    const firedActions = new Set<number>();
    let lastPhaseIdx = 0;

    // Helpers to drive SelectionBox & AlignmentGuide without triggering React re-renders
    const flashSelection = (slotKey: string, rect: TargetRect | undefined, label: string, color: string) => {
      const box = selectBoxRefs.current[slotKey];
      if (!box || !rect) return;
      box.style.left = `${rect.x - 4}px`;
      box.style.top = `${rect.y - 4}px`;
      box.style.width = `${rect.width + 8}px`;
      box.style.height = `${rect.height + 8}px`;
      box.style.borderColor = color;
      const badge = box.querySelector<HTMLElement>("[data-selection-label]");
      if (badge) {
        badge.textContent = `${label} · ${Math.round(rect.width)}×${Math.round(rect.height)}`;
        badge.style.backgroundColor = color;
      }

      gsap.killTweensOf(box);
      gsap.fromTo(
        box,
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.22,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(box, { opacity: 0, duration: 0.35, delay: 0.38, ease: "power2.in" });
          },
        }
      );
    };

    const flashGuide = (x: number, y: number, label: string) => {
      const g = guideRef.current;
      if (!g) return;
      const h = g.querySelector<HTMLElement>("[data-guide-h]");
      const v = g.querySelector<HTMLElement>("[data-guide-v]");
      const b = g.querySelector<HTMLElement>("[data-guide-badge]");
      if (h) h.style.top = `${y}px`;
      if (v) v.style.left = `${x}px`;
      if (b) {
        b.style.top = `${Math.max(12, y - 22)}px`;
        b.style.left = `${Math.min(vw - 95, Math.max(12, x + 8))}px`;
        b.textContent = label;
      }

      gsap.killTweensOf(g);
      gsap.fromTo(
        g,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.16,
          onComplete: () => {
            gsap.to(g, { opacity: 0, duration: 0.3, delay: 0.45 });
          },
        }
      );
    };

    const pulseCursorClick = (agentId: string) => {
      const el = cursorRefs.current[agentId];
      if (!el) return;
      const ring = el.querySelector<HTMLElement>("[data-click-ring]");
      if (!ring) return;
      gsap.killTweensOf(ring);
      gsap.fromTo(
        ring,
        { opacity: 0.95, scale: 0.4 },
        { opacity: 0, scale: 2.1, duration: 0.42, ease: "power2.out" }
      );
    };

    const markBuilt = (key?: string) => {
      if (!key) return;
      document.querySelectorAll<HTMLElement>(`[data-swarm="${key}"]`).forEach((el) => {
        el.setAttribute("data-swarm-built", "true");
      });
    };

    const stateProxy = { time: 0 };
    const tl = gsap.timeline({
      onUpdate: () => {
        const now = stateProxy.time;
        const p = Math.min(1, now / totalDuration);

        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${Math.round(p * 100)}%`;
        }

        // Update phase label only when crossing milestone boundaries
        let nextIdx = 0;
        for (let i = PHASE_LABELS.length - 1; i >= 0; i--) {
          if (p >= PHASE_LABELS[i].at) {
            nextIdx = i;
            break;
          }
        }
        if (nextIdx !== lastPhaseIdx) {
          lastPhaseIdx = nextIdx;
          setPhaseLabel(PHASE_LABELS[nextIdx].text);
          if (nextIdx === 3) {
            // Ensure hero & nav elements reveal cleanly together by Phase 4
            markBuilt("nav-bar");
            markBuilt("nav-logo");
            markBuilt("nav-links");
            markBuilt("nav-controls");
          }
          if (nextIdx === 4) {
            // Reveal all remaining document targets so scroll is ready immediately
            revealAllTargets();
          }
        }

        // Compute current cursor coordinates along scheduled cubic Bezier arcs
        agents.forEach((agent) => {
          const el = cursorRefs.current[agent.id];
          if (!el) return;

          const agentSegs = segments.filter((s) => s.agentId === agent.id);
          if (agentSegs.length === 0) return;

          // Find current or most recent finished segment
          let activeSeg = agentSegs[0];
          let localT = 0;
          let isIdlePause = true;

          for (let i = 0; i < agentSegs.length; i++) {
            const seg = agentSegs[i];
            if (now >= seg.startTime && now <= seg.startTime + seg.duration) {
              activeSeg = seg;
              const rawT = (now - seg.startTime) / seg.duration;
              // Human easeInOutCubic curve for organic acceleration + deceleration
              localT = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
              isIdlePause = false;

              // Fire arrival callback near segment completion (~82%)
              const segIdx = segments.indexOf(seg);
              if (rawT >= 0.82 && !firedActions.has(segIdx)) {
                firedActions.add(segIdx);
                pulseCursorClick(agent.id);
                if (seg.targetKey) {
                  markBuilt(seg.targetKey);
                  const rect = targets[seg.targetKey];
                  if (seg.action === "select" || seg.action === "resize" || seg.action === "type-sweep") {
                    const slot = seg.targetKey.startsWith("nav")
                      ? "slot-a"
                      : seg.targetKey === "hero-photo"
                        ? "slot-b"
                        : "slot-c";
                    flashSelection(slot, rect, seg.note || agent.label, agent.color);
                    swarmAudio.playSelect();
                  } else if (seg.action === "align" && rect) {
                    flashGuide(rect.x, rect.cy, seg.note || "aligned");
                    swarmAudio.playTick(760);
                  } else if (seg.action === "click") {
                    swarmAudio.playTick(620);
                  }
                }
              }
              break;
            } else if (now > seg.startTime + seg.duration) {
              activeSeg = seg;
              localT = 1;
              isIdlePause = true;
            }
          }

          if (now < agentSegs[0].startTime) {
            el.style.opacity = "0";
            return;
          }

          const { x, y, dx } = evaluateCubicBezier(
            activeSeg.from,
            activeSeg.ctrl1,
            activeSeg.ctrl2,
            activeSeg.to,
            localT
          );

          // Gentle idle hover breathing when paused on an element
          const hoverY = isIdlePause && activeSeg.action !== "exit" ? Math.sin(now * 4 + x * 0.01) * 1.5 : 0;
          const bank = Math.max(-7, Math.min(7, dx * 0.014));

          el.style.opacity = activeSeg.action === "exit" && localT > 0.85 ? String(Math.max(0, 1 - (localT - 0.85) * 6.5)) : "1";
          el.style.transform = `translate3d(${x.toFixed(1)}px, ${(y + hoverY).toFixed(1)}px, 0) rotate(${bank.toFixed(1)}deg)`;

          // Update trail polyline points
          const hist = trailHistory[agent.id];
          if (hist) {
            hist.push({ x: x + 4, y: y + 4 });
            if (hist.length > 14) hist.shift();
            if (trailSvgRef.current) {
              const poly = trailSvgRef.current.querySelector<SVGPolylineElement>(
                `[data-trail-id="${agent.id}"]`
              );
              if (poly) {
                poly.setAttribute(
                  "points",
                  hist.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ")
                );
              }
            }
          }
        });
      },
      onComplete: () => {
        revealAllTargets();
        swarmAudio.playComplete();
        onCompleteRef.current();
      },
    });

    tl.to(stateProxy, {
      time: totalDuration,
      duration: totalDuration,
      ease: "none",
    });

    timelineRef.current = tl;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      tl.kill();
      timelineRef.current = null;
    };
  }, [active, agents, handleSkip, isMobile, motionEnabled, revealAllTargets]);

  if (!active) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none"
      style={{ zIndex: 55 }}
      aria-live="polite"
      aria-label="Collaborative Swarm Rebuild introduction sequence"
    >
      {/* Curved motion trails */}
      <CursorTrail ref={trailSvgRef} agents={agents} />

      {/* Snap guides */}
      <AlignmentGuide ref={guideRef} />

      {/* 3 active selection frames */}
      <SelectionBox
        slotId="slot-a"
        ref={(el) => {
          selectBoxRefs.current["slot-a"] = el;
        }}
      />
      <SelectionBox
        slotId="slot-b"
        ref={(el) => {
          selectBoxRefs.current["slot-b"] = el;
        }}
      />
      <SelectionBox
        slotId="slot-c"
        ref={(el) => {
          selectBoxRefs.current["slot-c"] = el;
        }}
      />

      {/* Multi-agent animated cursors */}
      {agents.map((agent) => (
        <SwarmCursor
          key={agent.id}
          agent={agent}
          ref={(el) => {
            cursorRefs.current[agent.id] = el;
          }}
        />
      ))}

      {/* Accessible Non-Blocking Control Dock (Bottom-Right) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 pointer-events-auto flex items-center gap-2 rounded-full bg-[#111114]/95 border border-white/15 px-3 py-1.5 shadow-2xl">
        <div className="hidden sm:flex items-center gap-2 pr-2 border-r border-white/10">
          <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
          <span className="text-[11px] font-mono-code text-[#FAFAFA] tracking-wide">
            {phaseLabel}
          </span>
        </div>

        <div className="w-16 sm:w-24 h-1 rounded-full bg-white/10 overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-[#FACC15] transition-[width] duration-75"
            style={{ width: "0%" }}
          />
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? "Mute swarm audio" : "Enable subtle swarm audio"}
          className="p-1.5 rounded-full text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/10 transition-colors cursor-pointer"
          title={soundEnabled ? "Sound On" : "Sound Muted"}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#FACC15]" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-[11px] font-mono-code font-semibold tracking-wide transition-colors cursor-pointer"
        >
          <span>Skip Intro</span>
          <FastForward className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
