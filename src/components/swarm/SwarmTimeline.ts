import type { SwarmCursorMeta } from "./SwarmCursor";

export interface SwarmPoint {
  x: number;
  y: number;
}

export interface TargetRect {
  x: number;
  y: number;
  width: number;
  height: number;
  cx: number;
  cy: number;
}

export interface SwarmSegment {
  agentId: string;
  startTime: number;
  duration: number;
  from: SwarmPoint;
  to: SwarmPoint;
  ctrl1: SwarmPoint;
  ctrl2: SwarmPoint;
  targetKey?: string;
  action?: "hover" | "click" | "select" | "resize" | "type-sweep" | "align" | "exit";
  note?: string;
}

export const ALL_SWARM_AGENTS: SwarmCursorMeta[] = [
  { id: "architect", label: "Architect", color: "#FACC15", role: "Brand & Grid" },
  { id: "layout", label: "Layout", color: "#38BDF8", role: "Navigation" },
  { id: "typography", label: "Typography", color: "#FB7185", role: "Type System" },
  { id: "components", label: "Components", color: "#34D399", role: "Interactive UI" },
  { id: "media", label: "Media", color: "#F472B6", role: "Portrait Frame" },
  { id: "styles", label: "Styles", color: "#FB923C", role: "Tokens & Contrast" },
  { id: "motion", label: "Motion", color: "#A78BFA", role: "Choreography" },
  { id: "polish", label: "Polish", color: "#2DD4BF", role: "Spacing QA" },
];

export const MOBILE_SWARM_IDS = new Set(["architect", "typography", "components", "media"]);

export function getActiveAgents(isMobile: boolean): SwarmCursorMeta[] {
  return isMobile
    ? ALL_SWARM_AGENTS.filter((a) => MOBILE_SWARM_IDS.has(a.id))
    : ALL_SWARM_AGENTS;
}

/**
 * Evaluate point and tangent vector along a Cubic Bezier curve at progress t in [0, 1].
 */
export function evaluateCubicBezier(
  p0: SwarmPoint,
  p1: SwarmPoint,
  p2: SwarmPoint,
  p3: SwarmPoint,
  t: number
): { x: number; y: number; dx: number; dy: number } {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  const x = uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x;
  const y = uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y;

  // Derivative for velocity-aligned pointer banking angle
  const dx = 3 * uu * (p1.x - p0.x) + 6 * u * t * (p2.x - p1.x) + 3 * tt * (p3.x - p2.x);
  const dy = 3 * uu * (p1.y - p0.y) + 6 * u * t * (p2.y - p1.y) + 3 * tt * (p3.y - p2.y);

  return { x, y, dx, dy };
}

/**
 * Measure real rendered [data-swarm] DOM nodes so cursors snap to true UI coordinates.
 */
export function measureSwarmTargets(): Record<string, TargetRect> {
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 720;

  const defaults: Record<string, TargetRect> = {
    "nav-bar": rectOf(24, 14, vw - 48, 52),
    "nav-logo": rectOf(Math.max(24, vw * 0.08), 22, 110, 32),
    "nav-links": rectOf(vw * 0.42, 24, 240, 28),
    "hero-heading": rectOf(vw * 0.08, vh * 0.24, Math.min(540, vw * 0.5), 140),
    "hero-sub": rectOf(vw * 0.08, vh * 0.52, Math.min(460, vw * 0.44), 76),
    "hero-cta": rectOf(vw * 0.08, vh * 0.66, 300, 48),
    "hero-photo": rectOf(vw * 0.64, vh * 0.2, Math.min(340, vw * 0.34), Math.min(430, vh * 0.56)),
    "lower-band": rectOf(vw * 0.08, Math.min(vh - 96, vh * 0.85), vw * 0.84, 72),
  };

  const nodes = document.querySelectorAll<HTMLElement>("[data-swarm]");
  nodes.forEach((node) => {
    const key = node.getAttribute("data-swarm");
    if (!key) return;
    const r = node.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      defaults[key] = {
        x: r.left,
        y: r.top,
        width: r.width,
        height: r.height,
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2,
      };
    }
  });

  return defaults;
}

function rectOf(x: number, y: number, width: number, height: number): TargetRect {
  return { x, y, width, height, cx: x + width / 2, cy: y + height / 2 };
}

/**
 * Create natural organic Bezier control points between two points so cursors arc
 * smoothly like real human wrists rather than robotic straight vectors.
 */
function makeCurve(from: SwarmPoint, to: SwarmPoint, arcBias: number): {
  ctrl1: SwarmPoint;
  ctrl2: SwarmPoint;
} {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  return {
    ctrl1: {
      x: from.x + dx * 0.32 - dy * 0.14 * arcBias,
      y: from.y + dy * 0.25 + dx * 0.12 * arcBias,
    },
    ctrl2: {
      x: from.x + dx * 0.72 + dy * 0.1 * arcBias,
      y: from.y + dy * 0.78 - dx * 0.1 * arcBias,
    },
  };
}

/**
 * Build the 6-Phase coordinated Swarm Rebuild timeline calibrated to viewport geometry.
 */
export function buildSwarmSchedule(
  targets: Record<string, TargetRect>,
  vw: number,
  vh: number,
  isMobile: boolean
): {
  segments: SwarmSegment[];
  totalDuration: number;
} {
  const navBar = targets["nav-bar"];
  const navLogo = targets["nav-logo"];
  const navLinks = targets["nav-links"];
  const heroHeading = targets["hero-heading"];
  const heroSub = targets["hero-sub"];
  const heroCta = targets["hero-cta"];
  const heroPhoto = targets["hero-photo"];

  const segments: SwarmSegment[] = [];

  const pushArc = (
    agentId: string,
    startTime: number,
    duration: number,
    from: SwarmPoint,
    to: SwarmPoint,
    arcBias: number,
    opts?: {
      targetKey?: string;
      action?: SwarmSegment["action"];
      note?: string;
    }
  ) => {
    const { ctrl1, ctrl2 } = makeCurve(from, to, arcBias);
    segments.push({
      agentId,
      startTime,
      duration,
      from,
      to,
      ctrl1,
      ctrl2,
      ...opts,
    });
  };

  if (isMobile) {
    // Portrait-calibrated 4-cursor build sequence (Architect, Typography, Components, Media)
    const archStart = { x: -30, y: 90 };
    const archNav = { x: navLogo.cx - 8, y: navLogo.cy };
    const archGrid = { x: vw * 0.8, y: heroHeading.y + 12 };
    const archPolish = { x: vw * 0.5, y: vh * 0.52 };
    const archExit = { x: -45, y: vh * 0.2 };

    pushArc("architect", 0.05, 0.75, archStart, archNav, 0.9, {
      targetKey: "nav-logo",
      action: "click",
      note: "Nav Identity",
    });
    pushArc("architect", 1.15, 0.8, archNav, archGrid, -0.7, {
      targetKey: "nav-bar",
      action: "align",
      note: "Header Frame",
    });
    pushArc("architect", 3.6, 0.65, archGrid, archPolish, 0.6, {
      action: "align",
      note: "Grid Sync",
    });
    pushArc("architect", 4.5, 0.65, archPolish, archExit, -0.8, {
      action: "exit",
    });

    const typoStart = { x: vw + 30, y: 180 };
    const typoHeadStart = { x: heroHeading.x + 24, y: heroHeading.y + 28 };
    const typoHeadEnd = { x: heroHeading.x + Math.min(heroHeading.width - 16, 220), y: heroHeading.y + 42 };
    const typoSub = { x: heroSub.cx, y: heroSub.cy };
    const typoExit = { x: vw + 45, y: 120 };

    pushArc("typography", 0.35, 0.78, typoStart, typoHeadStart, -0.8, {
      targetKey: "hero-heading",
      action: "select",
      note: "Display Heading",
    });
    pushArc("typography", 1.45, 0.75, typoHeadStart, typoHeadEnd, 0.2, {
      targetKey: "hero-heading",
      action: "type-sweep",
      note: "Type Lock",
    });
    pushArc("typography", 2.55, 0.75, typoHeadEnd, typoSub, 0.9, {
      targetKey: "hero-sub",
      action: "select",
      note: "Editorial Copy",
    });
    pushArc("typography", 4.45, 0.68, typoSub, typoExit, -0.5, {
      action: "exit",
    });

    const compStart = { x: -35, y: vh * 0.72 };
    const compCta = { x: heroCta.x + 70, y: heroCta.cy };
    const compFold = { x: vw * 0.35, y: vh - 60 };
    const compExit = { x: -45, y: vh + 35 };

    pushArc("components", 1.0, 0.85, compStart, compCta, 1.0, {
      targetKey: "hero-cta",
      action: "click",
      note: "Action Buttons",
    });
    pushArc("components", 2.7, 0.9, compCta, compFold, -0.7, {
      targetKey: "lower-preview",
      action: "hover",
      note: "Section Deck",
    });
    pushArc("components", 4.55, 0.65, compFold, compExit, 0.5, {
      action: "exit",
    });

    const mediaStart = { x: vw + 35, y: vh * 0.84 };
    const mediaBox = { x: heroPhoto.cx, y: Math.min(vh - 95, heroPhoto.cy) };
    const mediaResize = { x: heroPhoto.x + heroPhoto.width - 14, y: Math.min(vh - 50, heroPhoto.y + heroPhoto.height - 20) };
    const mediaExit = { x: vw + 45, y: vh + 20 };

    pushArc("media", 0.6, 0.95, mediaStart, mediaBox, -0.9, {
      targetKey: "hero-photo",
      action: "resize",
      note: "Portrait Mount",
    });
    pushArc("media", 2.1, 0.85, mediaBox, mediaResize, 0.4, {
      targetKey: "hero-photo",
      action: "align",
      note: "Edge Matte",
    });
    pushArc("media", 4.5, 0.7, mediaResize, mediaExit, 0.7, {
      action: "exit",
    });

    return { segments, totalDuration: 5.3 };
  }

  // DESKTOP 8-CURSOR COLLABORATIVE SWARM SEQUENCE (~7.0s)
  // 1. ARCHITECT (Amber) -> Top-left arrival -> Nav Logo -> Hero Anchor -> Final Align Check -> Exit Top-Left
  const arch0 = { x: -35, y: 110 };
  const arch1 = { x: navLogo.cx, y: navLogo.cy };
  const arch2 = { x: heroHeading.x + 42, y: heroHeading.y + 18 };
  const arch3 = { x: vw * 0.52, y: vh * 0.5 };
  const arch4 = { x: -45, y: -35 };

  pushArc("architect", 0.0, 0.88, arch0, arch1, 0.8, {
    targetKey: "nav-logo",
    action: "click",
    note: "Brand Mark",
  });
  pushArc("architect", 1.5, 0.9, arch1, arch2, -0.7, {
    targetKey: "hero-heading",
    action: "align",
    note: "Baseline Snap",
  });
  pushArc("architect", 5.3, 0.8, arch2, arch3, 0.6, {
    action: "align",
    note: "Grid Audit",
  });
  pushArc("architect", 6.25, 0.72, arch3, arch4, -0.9, { action: "exit" });

  // 2. LAYOUT (Sky) -> Top arrival -> Header Left Rail -> Hero Split Grid -> Lower Sections -> Exit Top
  const lay0 = { x: vw * 0.24, y: -35 };
  const lay1 = { x: vw * 0.24, y: navBar.cy };
  const lay2 = { x: vw * 0.55, y: heroHeading.y + 60 };
  const lay3 = { x: vw * 0.25, y: Math.min(vh - 75, vh * 0.86) };
  const lay4 = { x: vw * 0.45, y: -45 };

  pushArc("layout", 0.14, 0.82, lay0, lay1, 0.5, {
    targetKey: "nav-bar",
    action: "select",
    note: "Header Rail",
  });
  pushArc("layout", 1.75, 0.95, lay1, lay2, 0.9, {
    action: "align",
    note: "12-Col Grid",
  });
  pushArc("layout", 4.1, 0.95, lay2, lay3, -0.6, {
    targetKey: "lower-preview",
    action: "select",
    note: "About Frame",
  });
  pushArc("layout", 6.2, 0.72, lay3, lay4, 0.7, { action: "exit" });

  // 3. COMPONENTS (Emerald) -> Top-Right arrival -> Nav Links -> Hero CTA Buttons -> Card Check -> Exit Right
  const comp0 = { x: vw + 35, y: 70 };
  const comp1 = { x: navLinks.cx, y: navLinks.cy };
  const comp2 = { x: heroCta.x + 84, y: heroCta.cy };
  const comp3 = { x: vw * 0.68, y: Math.min(vh - 80, vh * 0.88) };
  const comp4 = { x: vw + 45, y: vh * 0.62 };

  pushArc("components", 0.24, 0.88, comp0, comp1, -0.8, {
    targetKey: "nav-links",
    action: "click",
    note: "Nav Links",
  });
  pushArc("components", 2.25, 1.05, comp1, comp2, 0.8, {
    targetKey: "hero-cta",
    action: "click",
    note: "Primary CTA",
  });
  pushArc("components", 4.2, 0.9, comp2, comp3, -0.5, {
    targetKey: "lower-preview",
    action: "click",
    note: "Project Cards",
  });
  pushArc("components", 6.3, 0.68, comp3, comp4, 0.6, { action: "exit" });

  // 4. TYPOGRAPHY (Rose) -> Left arrival -> Hero Heading Typing & Resize -> Editorial Subcopy -> Exit Left
  const typ0 = { x: -40, y: vh * 0.38 };
  const typ1 = { x: heroHeading.x + 28, y: heroHeading.y + 42 };
  const typ2 = { x: heroHeading.x + heroHeading.width - 28, y: heroHeading.y + 68 };
  const typ3 = { x: heroHeading.x + 120, y: heroSub.cy };
  const typ4 = { x: -45, y: vh * 0.56 };

  pushArc("typography", 0.3, 0.9, typ0, typ1, 0.7, {
    targetKey: "hero-heading",
    action: "select",
    note: "Display H1",
  });
  pushArc("typography", 1.9, 0.95, typ1, typ2, 0.25, {
    targetKey: "hero-heading",
    action: "type-sweep",
    note: "Archivo Bold",
  });
  pushArc("typography", 3.1, 0.78, typ2, typ3, 0.6, {
    targetKey: "hero-sub",
    action: "hover",
    note: "Measure 65ch",
  });
  pushArc("typography", 6.28, 0.7, typ3, typ4, -0.5, { action: "exit" });

  // 5. STYLES (Orange) -> Bottom-Left arrival -> Interest Tags -> Nav Controls -> Color Contrast Pass -> Exit Bottom-Left
  const sty0 = { x: -35, y: vh * 0.8 };
  const sty1 = { x: heroSub.cx, y: heroSub.cy };
  const sty2 = { x: vw - 140, y: navBar.cy };
  const sty3 = { x: heroCta.x + 240, y: heroCta.cy };
  const sty4 = { x: -45, y: vh + 35 };

  pushArc("styles", 0.42, 0.88, sty0, sty1, -0.9, {
    targetKey: "hero-sub",
    action: "select",
    note: "Interest Tags",
  });
  pushArc("styles", 2.0, 0.95, sty1, sty2, 0.7, {
    targetKey: "nav-controls",
    action: "click",
    note: "Audio & Controls",
  });
  pushArc("styles", 4.5, 0.85, sty2, sty3, -0.6, {
    action: "hover",
    note: "Contrast Check",
  });
  pushArc("styles", 6.32, 0.65, sty3, sty4, 0.4, { action: "exit" });

  // 6. MEDIA (Pink) -> Bottom-Right arrival -> Portrait Frame Drag & Resize -> Baseline Match -> Exit Right
  const med0 = { x: vw + 40, y: vh * 0.82 };
  const med1 = { x: heroPhoto.cx + 28, y: heroPhoto.cy + 18 };
  const med2 = { x: heroPhoto.cx, y: heroPhoto.cy };
  const med3 = { x: heroPhoto.x + heroPhoto.width - 14, y: heroPhoto.y + heroPhoto.height - 18 };
  const med4 = { x: vw + 45, y: vh * 0.25 };

  pushArc("media", 0.18, 0.95, med0, med1, -0.85, {
    targetKey: "hero-photo",
    action: "select",
    note: "Portrait Layer",
  });
  pushArc("media", 2.1, 0.9, med1, med2, 0.5, {
    targetKey: "hero-photo",
    action: "resize",
    note: "Studio Crop",
  });
  pushArc("media", 3.5, 0.75, med2, med3, -0.35, {
    targetKey: "hero-photo",
    action: "align",
    note: "Soft Edge Mask",
  });
  pushArc("media", 6.22, 0.72, med3, med4, 0.8, { action: "exit" });

  // 7. MOTION (Violet) -> Right arrival -> SmoothScroll Curve -> Skills Section Fold -> Exit Bottom-Right
  const mot0 = { x: vw * 0.56, y: -35 };
  const mot1 = { x: vw * 0.54, y: heroCta.y + 18 };
  const mot2 = { x: vw * 0.48, y: Math.min(vh - 70, vh * 0.86) };
  const mot3 = { x: vw + 45, y: vh + 35 };

  pushArc("motion", 0.5, 0.85, mot0, mot1, 0.75, {
    action: "hover",
    note: "Easing Curves",
  });
  pushArc("motion", 4.35, 0.9, mot1, mot2, 0.85, {
    targetKey: "lower-preview",
    action: "hover",
    note: "Scroll Choreography",
  });
  pushArc("motion", 6.35, 0.65, mot2, mot3, -0.6, { action: "exit" });

  // 8. POLISH (Teal) -> Bottom center arrival -> Hero Spacing Check -> Nav Edge Check -> Exit Bottom
  const pol0 = { x: vw * 0.52, y: vh + 35 };
  const pol1 = { x: vw * 0.44, y: heroCta.y + 72 };
  const pol2 = { x: heroHeading.x + 260, y: heroHeading.y + 110 };
  const pol3 = { x: vw * 0.76, y: vh * 0.14 };
  const pol4 = { x: vw * 0.58, y: vh + 40 };

  pushArc("polish", 0.55, 0.88, pol0, pol1, -0.7, {
    action: "hover",
    note: "Optical Spacing",
  });
  pushArc("polish", 5.2, 0.68, pol1, pol2, 0.5, {
    targetKey: "hero-heading",
    action: "align",
    note: "Subpixel Pass",
  });
  pushArc("polish", 5.9, 0.4, pol2, pol3, -0.4, {
    action: "click",
    note: "Ready",
  });
  pushArc("polish", 6.35, 0.65, pol3, pol4, 0.5, { action: "exit" });

  return { segments, totalDuration: 7.05 };
}
