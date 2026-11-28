"use client";

import React, { forwardRef } from "react";

interface SelectionBoxProps {
  slotId: string;
}

/**
 * Figma/CAD selection bounding box rendered imperatively around real DOM targets
 * as Swarm cursors resize, align, and commit components.
 */
const SelectionBox = forwardRef<HTMLDivElement, SelectionBoxProps>(function SelectionBox(
  { slotId },
  ref
) {
  return (
    <div
      ref={ref}
      data-selection-slot={slotId}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none opacity-0 border border-[#38BDF8]"
      style={{ zIndex: 61 }}
    >
      {/* 8 Resize handles */}
      <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#FAFAFA] border border-[#09090B]" />
      <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FAFAFA] border border-[#09090B]" />
      <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#FAFAFA] border border-[#09090B]" />
      <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#FAFAFA] border border-[#09090B]" />
      <span className="hidden sm:block absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FAFAFA] border border-[#09090B]" />
      <span className="hidden sm:block absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FAFAFA] border border-[#09090B]" />

      {/* Top badge showing actor + pixel dimensions */}
      <div
        data-selection-label
        className="absolute -top-5 left-0 px-1.5 py-0.5 rounded-t text-[9px] font-mono-code font-medium bg-[#38BDF8] text-[#09090B] whitespace-nowrap"
      >
        frame
      </div>
    </div>
  );
});

export default SelectionBox;
