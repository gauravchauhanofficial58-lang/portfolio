"use client";

import React, { forwardRef } from "react";

/**
 * Dashed cross-viewport snapping guides & spacing readout rendered during Phases 2, 3, and 5.
 */
const AlignmentGuide = forwardRef<HTMLDivElement, object>(function AlignmentGuide(_, ref) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none opacity-0"
      style={{ zIndex: 60 }}
    >
      {/* Horizontal snap line */}
      <div
        data-guide-h
        className="fixed left-0 right-0 h-px border-t border-dashed border-[#FB7185]/80"
        style={{ top: "120px" }}
      />
      {/* Vertical snap line */}
      <div
        data-guide-v
        className="fixed top-0 bottom-0 w-px border-l border-dashed border-[#38BDF8]/80"
        style={{ left: "50%" }}
      />
      {/* Intersection measurement badge */}
      <div
        data-guide-badge
        className="fixed px-1.5 py-0.5 rounded bg-[#FB7185] text-[#09090B] text-[9px] font-mono-code font-semibold whitespace-nowrap"
        style={{ top: "110px", left: "50%" }}
      >
        aligned · 0px
      </div>
    </div>
  );
});

export default AlignmentGuide;
