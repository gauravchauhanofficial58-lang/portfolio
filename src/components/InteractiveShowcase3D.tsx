"use client";

import React, { useState, useSyncExternalStore } from "react";
import { Move3d } from "lucide-react";
import Showcase3DCanvas from "./Showcase3DCanvas";

const emptySubscribe = () => () => {};

interface InteractiveShowcase3DProps {
  accentColor: string;
  motionEnabled: boolean;
}

export default function InteractiveShowcase3D({
  accentColor,
  motionEnabled,
}: InteractiveShowcase3DProps) {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [preset, setPreset] = useState<"overview" | "core" | "layers">("overview");
  const [inView, setInView] = useState(false);
  const frameRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "200px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="showcase3d"
      className="relative w-full py-20 sm:py-28 md:py-32 px-4 sm:px-6 md:px-10 bg-[#0A0A0A] border-t border-[#F4EDE1]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display-condensed font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-[-0.02em] leading-[0.92] text-[#F4EDE1] uppercase">
              SPATIAL 3D PLAYGROUND
            </h2>
            <p className="text-sm text-[#EDEAE3]/75 mt-3 max-w-lg">
              Drag directly inside the viewport to orbit floating architectural panels and neural geometry in real-time Three.js.
            </p>
          </div>

          {/* Camera Preset Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "overview", label: "Orbit Overview" },
              { id: "core", label: "Neural Core Focus" },
              { id: "layers", label: "Angled Slates" },
            ].map((p) => {
              const active = preset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPreset(p.id as "overview" | "core" | "layers")}
                  className={`px-3.5 py-1.5 rounded-lg font-editorial-mono text-xs uppercase tracking-wider border transition-all ${
                    active
                      ? "text-[#050505] font-bold border-transparent"
                      : "bg-[#121212] text-[#EDEAE3]/80 border-[#F4EDE1]/15 hover:border-[#FFD600]"
                  }`}
                  style={active ? { backgroundColor: accentColor } : undefined}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Three.js Canvas Frame */}
        <div
          ref={frameRef}
          className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] rounded-2xl bg-[#070709] border border-[#F4EDE1]/15 overflow-hidden shadow-card-depth"
          data-cursor="3d"
        >
          {mounted && (
            <Showcase3DCanvas
              preset={preset}
              accentColor={accentColor}
              motionEnabled={motionEnabled}
              inView={inView}
            />
          )}

          <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-editorial-mono text-[#898989]">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#050505]/85 border border-[#F4EDE1]/15 text-[#F4EDE1]">
              <Move3d className="w-3.5 h-3.5" style={{ color: accentColor }} />
              Drag to orbit 3D geometry
            </span>
            <span className="hidden sm:inline px-3 py-1 rounded bg-[#050505]/85 border border-[#F4EDE1]/10">
              WebGL · Real-Time Shaders
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
