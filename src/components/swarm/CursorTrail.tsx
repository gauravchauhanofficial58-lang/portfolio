"use client";

import React, { forwardRef } from "react";
import type { SwarmCursorMeta } from "./SwarmCursor";

interface CursorTrailProps {
  agents: SwarmCursorMeta[];
}

/**
 * Full-viewport non-blocking SVG path layer holding lightweight curved motion trails
 * updated directly via SVG DOM points inside the animation ticker (zero React re-renders).
 */
const CursorTrail = forwardRef<SVGSVGElement, CursorTrailProps>(function CursorTrail(
  { agents },
  ref
) {
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 60 }}
    >
      <defs>
        {agents.map((agent) => (
          <linearGradient
            key={`grad-${agent.id}`}
            id={`trail-grad-${agent.id}`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor={agent.color} stopOpacity="0" />
            <stop offset="100%" stopColor={agent.color} stopOpacity="0.42" />
          </linearGradient>
        ))}
      </defs>

      {agents.map((agent) => (
        <polyline
          key={agent.id}
          data-trail-id={agent.id}
          fill="none"
          stroke={`url(#trail-grad-${agent.id})`}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          points=""
        />
      ))}
    </svg>
  );
});

export default CursorTrail;
