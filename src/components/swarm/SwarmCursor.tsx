"use client";

import React, { forwardRef } from "react";

export interface SwarmCursorMeta {
  id: string;
  label: string;
  color: string;
  role: string;
}

interface SwarmCursorProps {
  agent: SwarmCursorMeta;
}

/**
 * High-precision multiplayer cursor actor driven imperatively via DOM transforms.
 * Contains pointer vector graphic, click ripple ring, and contrast-safe role badge.
 */
const SwarmCursor = forwardRef<HTMLDivElement, SwarmCursorProps>(function SwarmCursor(
  { agent },
  ref
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none select-none will-change-transform opacity-0"
      style={{ zIndex: 62 }}
    >
      {/* Expanding click/selection ring */}
      <span
        data-click-ring
        className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full border-2 opacity-0 scale-50"
        style={{ borderColor: agent.color }}
      />

      {/* Classic multiplayer pointer SVG */}
      <svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        fill="none"
        className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.65)]"
      >
        <path
          d="M2.2 1.8L17.4 10.6L10.3 12.6L6.7 19.3L2.2 1.8Z"
          fill={agent.color}
          stroke="#09090B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>

      {/* Role tag badge */}
      <div
        className="ml-3.5 -mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono-code font-semibold tracking-tight whitespace-nowrap shadow-md border border-black/25"
        style={{
          backgroundColor: agent.color,
          color: "#09090B",
        }}
      >
        <span>{agent.label}</span>
        <span
          data-working-dot
          className="w-1.5 h-1.5 rounded-full bg-[#09090B]/70 transition-transform"
        />
      </div>
    </div>
  );
});

export default SwarmCursor;
