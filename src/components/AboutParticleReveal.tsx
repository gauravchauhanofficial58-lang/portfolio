"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RefreshCw, GraduationCap, Target } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  textX: number;
  textY: number;
  color: string;
  size: number;
}

interface AboutParticleRevealProps {
  accentColor: string;
  motionEnabled: boolean;
}

export default function AboutParticleReveal({
  accentColor,
  motionEnabled,
}: AboutParticleRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -999, y: -999, active: false });
  const phaseRef = useRef<"text" | "portrait" | "settled">("text");
  const photoAlphaRef = useRef(0);
  const seqStartRef = useRef<number | null>(null);
  const hasTriggeredRef = useRef(false);

  const [phaseLabel, setPhaseLabel] = useState("01 // PARTICLE TEXT");
  const timelineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const buildParticles = useCallback(
    (img: HTMLImageElement, w: number, h: number) => {
      const sampleCanvas = document.createElement("canvas");
      const size = 240;
      sampleCanvas.width = size;
      sampleCanvas.height = size;
      const sctx = sampleCanvas.getContext("2d")!;

      const cx = size / 2;
      const cy = size / 2;
      const rad = size * 0.44;
      sctx.clearRect(0, 0, size, size);
      sctx.save();
      sctx.beginPath();
      sctx.arc(cx, cy, rad, 0, Math.PI * 2);
      sctx.fillStyle = accentColor;
      sctx.fill();
      sctx.clip();
      sctx.drawImage(img, cx - rad * 0.92, cy - rad * 0.88, rad * 1.84, rad * 2.45);
      sctx.restore();

      const imgData = sctx.getImageData(0, 0, size, size).data;

      const textCanvas = document.createElement("canvas");
      textCanvas.width = size;
      textCanvas.height = size;
      const tctx = textCanvas.getContext("2d")!;
      tctx.fillStyle = "#F4EDE1";
      tctx.font = "800 44px sans-serif";
      tctx.textAlign = "center";
      tctx.textBaseline = "middle";
      tctx.fillText("GAURAV", cx, cy);
      const textData = tctx.getImageData(0, 0, size, size).data;

      const textTargets: { x: number; y: number }[] = [];
      for (let py = 0; py < size; py += 4) {
        for (let px = 0; px < size; px += 4) {
          const a = textData[(py * size + px) * 4 + 3];
          if (a > 128) {
            textTargets.push({ x: (px / size) * w, y: (py / size) * h });
          }
        }
      }

      const nextParticles: Particle[] = [];
      const step = 5;
      let tIdx = 0;
      for (let py = 0; py < size; py += step) {
        for (let px = 0; px < size; px += step) {
          const i = (py * size + px) * 4;
          const a = imgData[i + 3];
          if (a < 80) continue;

          const tt =
            textTargets.length > 0
              ? textTargets[tIdx % textTargets.length]
              : { x: w / 2, y: h / 2 };
          tIdx++;

          nextParticles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            tx: (px / size) * w,
            ty: (py / size) * h,
            textX: tt.x,
            textY: tt.y,
            color: `rgb(${imgData[i]},${imgData[i + 1]},${imgData[i + 2]})`,
            size: step * (w / size) * 0.44,
          });
        }
      }

      particlesRef.current = nextParticles;
    },
    [accentColor]
  );

  const triggerParticleSequence = useCallback(() => {
    if (!motionEnabled) {
      seqStartRef.current = null;
      phaseRef.current = "settled";
      photoAlphaRef.current = 1;
      setPhaseLabel("03 // AUTHENTIC IDENTITY");
      return;
    }

    seqStartRef.current = performance.now();
    photoAlphaRef.current = 0;
    phaseRef.current = "text";
    setPhaseLabel("01 // PARTICLE TEXT");

    particlesRef.current.forEach((p) => {
      p.vx = (Math.random() - 0.5) * 14;
      p.vy = (Math.random() - 0.5) * 14;
    });
  }, [motionEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displaySize = canvas.clientWidth || 320;
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const img = new window.Image();
    img.src = "/images/portrait_color.webp";
    img.onload = () => {
      imgRef.current = img;
      buildParticles(img, displaySize, displaySize);
      if (!motionEnabled) {
        phaseRef.current = "settled";
        photoAlphaRef.current = 1;
      }
    };

    let rafId: number;
    const loop = () => {
      rafId = requestAnimationFrame(loop);
      ctx.clearRect(0, 0, displaySize, displaySize);

      // Advance phase deterministically by wall-clock elapsed ms (independent of FPS)
      if (seqStartRef.current !== null && motionEnabled) {
        const elapsed = performance.now() - seqStartRef.current;
        if (elapsed >= 1050) {
          if (phaseRef.current !== "settled") {
            phaseRef.current = "settled";
            setPhaseLabel("03 // AUTHENTIC IDENTITY");
          }
          photoAlphaRef.current = Math.min(1, (elapsed - 1050) / 380);
        } else if (elapsed >= 420) {
          if (phaseRef.current !== "portrait") {
            phaseRef.current = "portrait";
            setPhaseLabel("02 // PORTRAIT SYNTHESIS");
          }
          photoAlphaRef.current = 0;
        } else {
          photoAlphaRef.current = 0;
        }
      } else if (!motionEnabled) {
        photoAlphaRef.current = 1;
      }

      const phase = phaseRef.current;
      const m = mouseRef.current;
      const pts = particlesRef.current;

      // Draw particles underneath while crossfading
      if (photoAlphaRef.current < 0.99) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - photoAlphaRef.current * 1.35);
        for (let i = 0; i < pts.length; i++) {
          const pt = pts[i];
          const targetX = phase === "text" ? pt.textX : pt.tx;
          const targetY = phase === "text" ? pt.textY : pt.ty;

          if (motionEnabled) {
            pt.vx += (targetX - pt.x) * 0.1;
            pt.vy += (targetY - pt.y) * 0.1;

            if (m.active) {
              const dx = pt.x - m.x;
              const dy = pt.y - m.y;
              const distSq = dx * dx + dy * dy;
              if (distSq < 3600 && distSq > 1) {
                const force = (60 - Math.sqrt(distSq)) * 0.18;
                const angle = Math.atan2(dy, dx);
                pt.vx += Math.cos(angle) * force;
                pt.vy += Math.sin(angle) * force;
              }
            }

            pt.vx *= 0.8;
            pt.vy *= 0.8;
            pt.x += pt.vx;
            pt.y += pt.vy;
          } else {
            pt.x = pt.tx;
            pt.y = pt.ty;
          }

          ctx.fillStyle = phase === "text" ? (i % 4 === 0 ? accentColor : "#F4EDE1") : pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Draw crisp retina-sharp authentic portrait inside accent circle once settled
      if (photoAlphaRef.current > 0.01 && imgRef.current && imgRef.current.complete) {
        const cx = displaySize / 2;
        const cy = displaySize / 2;
        const rad = displaySize * 0.44;
        ctx.save();
        ctx.globalAlpha = photoAlphaRef.current;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.clip();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(
          imgRef.current,
          cx - rad * 0.92,
          cy - rad * 0.88,
          rad * 1.84,
          rad * 2.45
        );
        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [accentColor, buildParticles, motionEnabled]);

  // Observe the 320px portrait circle itself (100% deterministic intersection regardless of tall section height)
  useEffect(() => {
    const circle = circleRef.current;
    const section = sectionRef.current;
    if (!circle || !section) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          triggerParticleSequence();
        }
      },
      { threshold: 0.05, rootMargin: "120px" }
    );
    obs.observe(circle);

    // Fallback check when anchor-jumping directly onto #about
    const checkInitialVisibility = () => {
      if (hasTriggeredRef.current) return;
      const rect = circle.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        hasTriggeredRef.current = true;
        triggerParticleSequence();
      }
    };
    window.addEventListener("scroll", checkInitialVisibility, { passive: true });
    checkInitialVisibility();

    const ctx = gsap.context(() => {
      if (motionEnabled && headingRef.current) {
        gsap.from(headingRef.current.querySelectorAll(".word-token"), {
          yPercent: 75,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }

      timelineRefs.current.forEach((el, idx) => {
        if (!el || !motionEnabled) return;
        gsap.from(el, {
          x: 20,
          duration: 0.55,
          delay: idx * 0.06,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", checkInitialVisibility);
      ctx.revert();
    };
  }, [motionEnabled, triggerParticleSequence]);

  const { personal, journey } = PORTFOLIO_DATA;
  const headingWords = personal.aboutHeadline.split(" ");

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-10 bg-[#0A0A0A] border-t border-[#F4EDE1]/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Interactive Particle-to-Portrait Reveal & Editorial Bio */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <h2
              ref={headingRef}
              className="font-display-condensed font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[0.95] text-[#F4EDE1] uppercase overflow-hidden"
            >
              {headingWords.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden mr-3">
                  <span className="word-token inline-block">{word}</span>
                </span>
              ))}
            </h2>
          </div>

          {/* Interactive Particle Portrait Disc */}
          <div className="relative flex flex-col items-center sm:items-start gap-4">
            <div
              ref={circleRef}
              className="relative w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] rounded-full flex items-center justify-center cursor-crosshair select-none"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                mouseRef.current = {
                  x: e.clientX - r.left,
                  y: e.clientY - r.top,
                  active: true,
                };
              }}
              onMouseLeave={() => {
                mouseRef.current.active = false;
              }}
            >
              {/* Outer Wireframe Orbit Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#F4EDE1]/20 animate-[spin_28s_linear_infinite]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#F4EDE1]/25"
              />

              {/* Unified Particle + Sharp Portrait Canvas */}
              <canvas
                ref={canvasRef}
                className="w-full h-full rounded-full relative z-10"
                aria-label="Particle reveal animation of Gaurav's portrait"
              />

              {/* Accessible Hidden Image Element for SEO / Assistive Readers */}
              <Image
                src="/images/portrait_color.webp"
                alt="Authentic Portrait of Gaurav"
                width={1086}
                height={1448}
                priority
                className="sr-only"
              />

              {/* Floating Identity Chip at Bottom of Circle */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1 rounded-full bg-[#050505] border border-[#F4EDE1]/25 text-[10px] font-editorial-mono uppercase tracking-wider text-[#F4EDE1] whitespace-nowrap">
                {phaseLabel}
              </div>
            </div>

            <button
              onClick={triggerParticleSequence}
              className="mt-2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#121212] border border-[#F4EDE1]/15 hover:border-[#FFD600] text-xs font-editorial-mono text-[#EDEAE3] hover:text-[#FFD600] transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Replay Particle Reveal</span>
            </button>
          </div>

          {/* Personal Bio Narrative + Authentic Quote */}
          <div className="space-y-4 text-sm sm:text-base text-[#EDEAE3]/85 leading-relaxed max-w-prose">
            {personal.aboutParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <blockquote className="pl-4 border-l border-[#FFD600] font-editorial-serif italic text-xl sm:text-2xl text-[#F4EDE1] leading-snug">
            &ldquo;{personal.pullQuote}&rdquo;
          </blockquote>
        </div>

        {/* RIGHT COLUMN: Animated Era Timeline & Education Snapshot */}
        <div className="lg:col-span-7 flex flex-col gap-6 pt-2 lg:pt-8">
          <div className="flex items-center justify-between border-b border-[#F4EDE1]/12 pb-3">
            <span className="font-editorial-mono text-xs uppercase tracking-[0.2em] text-[#898989]">
              Chronological Progression &amp; Milestones
            </span>
            <span className="font-editorial-mono text-xs" style={{ color: accentColor }}>
              Class 8 &rarr; IIT Bombay
            </span>
          </div>

          <div className="space-y-4">
            {journey.timeline.map((item, idx) => (
              <div
                key={item.title}
                ref={(el) => {
                  timelineRefs.current[idx] = el;
                }}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-4 items-center p-5 rounded-xl bg-[#121212] border border-[#F4EDE1]/10 hover:border-[#FFD600]/50 transition-colors"
              >
                <div className="sm:col-span-4 flex flex-col">
                  <span
                    className="font-display-condensed text-3xl sm:text-4xl font-extrabold leading-none tracking-tight"
                    style={{ color: item.isCurrent || item.isAspiration ? accentColor : "#F4EDE1" }}
                  >
                    {item.era}
                  </span>
                  <span className="font-editorial-mono text-[11px] text-[#898989] uppercase mt-1">
                    {item.organization}
                  </span>
                </div>

                <div className="sm:col-span-8 flex flex-col gap-1.5 border-t sm:border-t-0 sm:border-l border-[#F4EDE1]/10 pt-3 sm:pt-0 sm:pl-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-sans text-base sm:text-lg font-semibold text-[#F4EDE1]">
                      {item.title}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded font-editorial-mono text-[10px] uppercase ${
                        item.isCurrent
                          ? "text-[#050505] font-bold"
                          : "bg-[#0A0A0A] text-[#A78BFA] border border-[#A78BFA]/30"
                      }`}
                      style={item.isCurrent ? { backgroundColor: accentColor } : undefined}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#EDEAE3]/75 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-[#0A0A0A] border border-[#F4EDE1]/10 font-editorial-mono text-[10px] text-[#898989]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-xl bg-[#050505] border border-[#F4EDE1]/15 flex items-start gap-4">
              <GraduationCap className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
              <div>
                <span className="font-editorial-mono text-[10px] uppercase text-[#898989] block">
                  Current Education
                </span>
                <p className="font-sans font-semibold text-[#F4EDE1] text-base mt-0.5">
                  {journey.current.stage} · {journey.current.board}
                </p>
                <p className="text-xs text-[#898989] mt-1">{journey.current.institution}</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#050505] border border-[#F4EDE1]/15 flex items-start gap-4">
              <Target className="w-6 h-6 flex-shrink-0 mt-0.5 text-[#A78BFA]" />
              <div>
                <span className="font-editorial-mono text-[10px] uppercase text-[#898989] block">
                  Target Horizon
                </span>
                <p className="font-sans font-semibold text-[#F4EDE1] text-base mt-0.5">
                  {journey.futureAspiration.target}
                </p>
                <p className="text-xs text-[#898989] mt-1">
                  {journey.futureAspiration.program}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
