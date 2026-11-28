"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribePointer(cb: () => void) {
  const m1 = window.matchMedia("(pointer: coarse)");
  const m2 = window.matchMedia("(prefers-reduced-motion: reduce)");
  m1.addEventListener("change", cb);
  m2.addEventListener("change", cb);
  return () => {
    m1.removeEventListener("change", cb);
    m2.removeEventListener("change", cb);
  };
}

export default function CustomCursor({ enabled = true }: { enabled?: boolean }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -120, y: -120, tx: -120, ty: -120 });
  const visibleRef = useRef(false);
  const hoverStateRef = useRef<"default" | "interactive" | "canvas3d">("default");
  const clickingRef = useRef(false);

  const isTouchOrReduced = useSyncExternalStore(
    subscribePointer,
    () =>
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  );
  const isTouchOrDisabled = isTouchOrReduced || !enabled;
  const [cursorMode, setCursorMode] = useState<"default" | "interactive" | "canvas3d">("default");

  useEffect(() => {
    if (isTouchOrDisabled) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      visibleRef.current = true;

      const el = e.target as HTMLElement | null;
      let nextMode: "default" | "interactive" | "canvas3d" = "default";
      if (el) {
        if (el.closest("[data-cursor='3d']")) {
          nextMode = "canvas3d";
        } else if (
          el.tagName === "BUTTON" ||
          el.tagName === "A" ||
          el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.closest("button") ||
          el.closest("a") ||
          el.dataset.cursor === "interactive"
        ) {
          nextMode = "interactive";
        }
      }

      if (hoverStateRef.current !== nextMode) {
        hoverStateRef.current = nextMode;
        setCursorMode(nextMode);
      }
    };

    const onMouseDown = () => {
      clickingRef.current = true;
    };
    const onMouseUp = () => {
      clickingRef.current = false;
    };
    const onLeave = () => {
      visibleRef.current = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onLeave);

    let rafId: number;
    const render = () => {
      const p = posRef.current;
      p.x += (p.tx - p.x) * 0.2;
      p.y += (p.ty - p.y) * 0.2;

      const scale = clickingRef.current
        ? 0.8
        : hoverStateRef.current === "interactive"
        ? 1.65
        : hoverStateRef.current === "canvas3d"
        ? 1.9
        : 1;

      if (ringRef.current) {
        ringRef.current.style.opacity = visibleRef.current ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity =
          visibleRef.current && hoverStateRef.current === "default" ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${p.tx}px, ${p.ty}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouchOrDisabled]);

  if (isTouchOrDisabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 w-9 h-9 rounded-full flex items-center justify-center transition-[border-color,background-color] duration-150 will-change-transform opacity-0"
        style={{
          border:
            cursorMode === "default"
              ? "1px solid rgba(244, 237, 225, 0.32)"
              : cursorMode === "canvas3d"
              ? "1.5px solid #A78BFA"
              : "1.5px solid #FFD600",
          backgroundColor:
            cursorMode === "interactive"
              ? "rgba(255, 214, 0, 0.08)"
              : cursorMode === "canvas3d"
              ? "rgba(167, 139, 250, 0.1)"
              : "transparent",
        }}
      >
        {cursorMode === "canvas3d" && (
          <span className="text-[7px] font-editorial-mono uppercase tracking-wider text-[#F4EDE1]">
            3D
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 w-1.5 h-1.5 rounded-full bg-[#FFD600] will-change-transform opacity-0"
      />
    </>
  );
}
