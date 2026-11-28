"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface Laptop3DCanvasProps {
  progressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  accentColor: string;
  motionEnabled: boolean;
  isMobile: boolean;
  isTablet?: boolean;
  inView: boolean;
}

interface FloatingCursor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  color: string;
}

const KEY_ROWS = [
  ["esc", "F1", "F2", "F3", "F4", "F5", "F6", "F7", "F8", "F9", "F10", "F11", "F12", "pwr"],
  ["~", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "del"],
  ["tab", "Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P", "[", "]", "\\"],
  ["caps", "A", "S", "D", "F", "G", "H", "J", "K", "L", ";", "'", "return"],
  ["shift", "Z", "X", "C", "V", "B", "N", "M", ",", ".", "/", "shift"],
  ["fn", "ctrl", "opt", "cmd", "space", "cmd", "opt", "◀", "▲", "▶"],
];

function createKeyboardTexture(accentColor: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#080809";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const padX = 28;
  const padY = 24;
  const wellW = canvas.width - padX * 2;
  const rowH = 66;
  const gap = 8;

  KEY_ROWS.forEach((row, rIdx) => {
    let cursorX = padX;
    const totalUnits = row.reduce((acc, k) => {
      if (k === "space") return acc + 4.8;
      if (k === "return" || k === "shift" || k === "caps" || k === "del" || k === "tab")
        return acc + 1.65;
      if (k === "cmd") return acc + 1.25;
      return acc + 1;
    }, 0);

    const unitW = (wellW - gap * (row.length - 1)) / totalUnits;
    const y = padY + rIdx * (rowH + gap);

    row.forEach((key) => {
      let mult = 1;
      if (key === "space") mult = 4.8;
      else if (key === "return" || key === "shift" || key === "caps" || key === "del" || key === "tab")
        mult = 1.65;
      else if (key === "cmd") mult = 1.25;

      const w = unitW * mult;
      const h = rowH;

      // Keycap bevel
      ctx.fillStyle = "#161619";
      ctx.beginPath();
      ctx.roundRect(cursorX, y, w, h, 8);
      ctx.fill();

      ctx.strokeStyle = "rgba(244, 237, 225, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Keycap highlight on G / Spacebar accent hint
      const isHighlight = key === "G" || key === "cmd";
      ctx.fillStyle = isHighlight ? accentColor : "rgba(244, 237, 225, 0.72)";
      ctx.font =
        key.length > 1
          ? "500 13px monospace"
          : "600 17px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (key !== "space") {
        ctx.fillText(key, cursorX + w / 2, y + h / 2);
      } else {
        ctx.strokeStyle = "rgba(255, 214, 0, 0.25)";
        ctx.beginPath();
        ctx.moveTo(cursorX + w * 0.35, y + h * 0.55);
        ctx.lineTo(cursorX + w * 0.65, y + h * 0.55);
        ctx.stroke();
      }

      cursorX += w + gap;
    });
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function drawRoundedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawFigmaHandles(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  tag?: string
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);

  const hs = 6;
  ctx.fillStyle = "#F4EDE1";
  const corners = [
    [x - hs / 2, y - hs / 2],
    [x + w - hs / 2, y - hs / 2],
    [x - hs / 2, y + h - hs / 2],
    [x + w - hs / 2, y + h - hs / 2],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.fillRect(cx, cy, hs, hs);
    ctx.strokeRect(cx, cy, hs, hs);
  });

  if (tag) {
    ctx.fillStyle = color;
    ctx.font = "600 12px monospace";
    const tw = ctx.measureText(tag).width + 12;
    ctx.fillRect(x, y + h + 4, tw, 18);
    ctx.fillStyle = "#050505";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(tag, x + 6, y + h + 13);
  }
}

function createPanelTexture(
  title: string,
  tag: string,
  subtitle: string,
  accent: string,
  kind: "agent" | "portrait" | "spatial" | "stack",
  portraitImg: HTMLImageElement | null
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0D0D0F";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grid
  ctx.strokeStyle = "rgba(244,237,225,0.04)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx < canvas.width; gx += 32) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, canvas.height);
    ctx.stroke();
  }
  for (let gy = 0; gy < canvas.height; gy += 32) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(canvas.width, gy);
    ctx.stroke();
  }

  // Top bar
  ctx.fillStyle = "#16161A";
  ctx.fillRect(0, 0, canvas.width, 44);
  ctx.fillStyle = accent;
  ctx.fillRect(20, 14, 16, 16);
  ctx.fillStyle = "#EDEAE3";
  ctx.font = "600 14px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(tag, 48, 22);

  // Content area by kind
  if (kind === "portrait" && portraitImg && portraitImg.complete) {
    // Yellow circle with real portrait
    const cx = 320;
    const cy = 185;
    const rad = 95;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.clip();
    ctx.drawImage(portraitImg, cx - 95, cy - 90, 190, 250);
    ctx.restore();

    ctx.strokeStyle = "#F4EDE1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, rad + 8, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === "agent") {
    // Node graph
    const nodes = [
      [140, 180],
      [320, 130],
      [320, 230],
      [500, 180],
    ];
    ctx.strokeStyle = "rgba(244,237,225,0.28)";
    ctx.lineWidth = 2;
    [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[a][0], nodes[a][1]);
      ctx.lineTo(nodes[b][0], nodes[b][1]);
      ctx.stroke();
    });
    nodes.forEach(([nx, ny], idx) => {
      ctx.fillStyle = idx === 1 ? accent : "#18181C";
      ctx.beginPath();
      ctx.arc(nx, ny, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.stroke();
    });
  } else if (kind === "spatial") {
    // Wireframe cubes / rings
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(240, 105, 160, 160);
    ctx.strokeStyle = "#A78BFA";
    ctx.strokeRect(270, 135, 100, 100);
    ctx.strokeStyle = "#E9A2C6";
    ctx.beginPath();
    ctx.arc(320, 185, 105, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    // Stack blocks
    const tags = ["PYTHON", "NEXT.JS", "THREE.JS", "REACT", "GSAP", "AI/ML"];
    tags.forEach((t, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const bx = 64 + col * 176;
      const by = 115 + row * 68;
      ctx.fillStyle = idx < 3 ? accent : "#1A1A1E";
      drawRoundedBox(ctx, bx, by, 158, 48, 8);
      ctx.fill();
      ctx.strokeStyle = "rgba(244,237,225,0.2)";
      ctx.stroke();
      ctx.fillStyle = idx < 3 ? "#050505" : "#F4EDE1";
      ctx.font = "700 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(t, bx + 79, by + 24);
    });
  }

  // Title bottom
  ctx.textAlign = "left";
  ctx.fillStyle = "#F4EDE1";
  ctx.font = "800 32px sans-serif";
  ctx.fillText(title, 28, 345);
  ctx.fillStyle = "#9E9A93";
  ctx.font = "400 16px sans-serif";
  ctx.fillText(subtitle, 28, 382);

  // Border frame
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, canvas.width - 3, canvas.height - 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function LaptopScene({
  progressRef,
  mouseRef,
  accentColor,
  motionEnabled,
  isMobile,
  isTablet = false,
}: Laptop3DCanvasProps) {
  const laptopGroupRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const panelsGroupRef = useRef<THREE.Group>(null);
  const screenMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const screenCanvasRef = useRef<{
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    texture: THREE.CanvasTexture;
  } | null>(null);
  const [portraitImg, setPortraitImg] = React.useState<HTMLImageElement | null>(null);
  const { camera } = useThree();

  const keyboardTex = useMemo(() => createKeyboardTexture(accentColor), [accentColor]);

  // Initialize HTML5 Screen CanvasTexture in effect (strict React 19 purity)
  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 1280;
    c.height = 800;
    const context = c.getContext("2d")!;
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    tex.colorSpace = THREE.SRGBColorSpace;
    screenCanvasRef.current = { canvas: c, ctx: context, texture: tex };
    if (screenMatRef.current) {
      screenMatRef.current.map = tex;
      screenMatRef.current.needsUpdate = true;
    }
    return () => {
      screenCanvasRef.current = null;
      tex.dispose();
    };
  }, []);

  // Preload Gaurav's authentic cutout portrait cleanly into state
  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.src = "/images/portrait_color.webp";
    img.onload = () => {
      if (active) setPortraitImg(img);
    };
    return () => {
      active = false;
    };
  }, []);

  // Build Floating Interface Panel textures for Stages 5 & 6
  const panelTextures = useMemo(() => {
    return [
      createPanelTexture(
        "GAURAV // PORTRAIT",
        "IDENTITY · CLASS 8 CBSE",
        "Authentic identity with spatial 3D aura",
        accentColor,
        "portrait",
        portraitImg
      ),
      createPanelTexture(
        "AUTONOMOUS SANDBOX",
        "AI & AGENTS · PYTHON",
        "Multi-agent orchestration & tool graphs",
        accentColor,
        "agent",
        null
      ),
      createPanelTexture(
        "SPATIAL WEBGL ENGINE",
        "THREE.JS · GSAP SCROLL",
        "Real-time 3D shaders & camera choreography",
        "#A78BFA",
        "spatial",
        null
      ),
      createPanelTexture(
        "WHAT I BUILD WITH",
        "FULL STACK · AI/ML",
        "Python, Next.js, TypeScript & Three.js",
        "#E9A2C6",
        "stack",
        null
      ),
    ];
  }, [accentColor, portraitImg]);

  // Multiplayer Cursors state (zero React re-renders!)
  const cursorsRef = useRef<FloatingCursor[]>([
    { x: 240, y: 260, vx: 65, vy: 32, label: "lead", color: "#E9A2C6" },
    { x: 520, y: 420, vx: -48, vy: 52, label: "copy", color: "#A78BFA" },
    { x: 860, y: 310, vx: 40, vy: -45, label: "motion", color: "#FFD600" },
    { x: 640, y: 580, vx: -58, vy: -30, label: "layout", color: "#EABF35" },
  ]);

  const lastPaintRef = useRef(0);

  useEffect(() => {
    return () => {
      keyboardTex.dispose();
      panelTextures.forEach((t) => t.dispose());
    };
  }, [keyboardTex, panelTextures]);

  useFrame((state, delta) => {
    const p = progressRef.current; // 0..1 across pinned sequence
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;
    const t = state.clock.elapsedTime;

    // 1. Update animated screen texture (~30fps max for butter performance)
    const sc = screenCanvasRef.current;
    if (sc && t - lastPaintRef.current > 0.032) {
      lastPaintRef.current = t;
      paintScreenContent(
        sc.ctx,
        sc.canvas.width,
        sc.canvas.height,
        p,
        t,
        accentColor,
        portraitImg,
        cursorsRef.current,
        delta,
        motionEnabled
      );
      sc.texture.needsUpdate = true;
    }

    // 2. Scroll-driven 7-Stage Camera & 3D Transform Choreography
    if (laptopGroupRef.current && lidGroupRef.current && panelsGroupRef.current) {
      // Base desktop vs tablet vs mobile framing distances
      const isCompact = isMobile || isTablet;
      const mobileScale = isMobile ? 1.48 : isTablet ? 1.24 : 1.0;

      // Smooth eased segments across scroll 0 -> 1
      // Stage 1 (0 - 0.16): Angled 3/4 entrance on right side (or lower center on compact screens)
      // Stage 2 (0.16 - 0.35): Approaches center & rotates forward
      // Stage 3 (0.35 - 0.55): Screen morphs through timeline & builds
      // Stage 4 (0.55 - 0.72): Camera moves right toward/into screen
      // Stage 5-7 (0.72 - 1.00): Panels burst forward & fan out into 3D constellation

      const approachT = THREE.MathUtils.clamp((p - 0.1) / 0.32, 0, 1);
      const diveT = THREE.MathUtils.clamp((p - 0.5) / 0.25, 0, 1);
      const splitT = THREE.MathUtils.clamp((p - 0.68) / 0.32, 0, 1);

      // Laptop Position & Rotation (Dramatic 3/4 diagonal entry, facing viewer)
      const startX = isCompact ? 0 : 1.08;
      const startY = isMobile ? -1.42 : isTablet ? -1.32 : -0.78;
      const targetPosX = THREE.MathUtils.lerp(startX, 0, approachT);
      const targetPosY = THREE.MathUtils.lerp(startY, isCompact ? -0.68 : -0.72, diveT);
      const targetPosZ = THREE.MathUtils.lerp(0, -1.5, splitT);

      const startRotY = -0.44;
      const startRotX = 0.22;
      const targetRotY =
        THREE.MathUtils.lerp(startRotY, -0.02, Math.min(1, approachT * 1.15)) +
        (motionEnabled ? mx * 0.08 * (1 - diveT * 0.6) : 0);
      const targetRotX =
        THREE.MathUtils.lerp(startRotX, 0.05, Math.min(1, approachT * 1.2)) +
        (motionEnabled ? my * 0.05 * (1 - diveT * 0.6) : 0);

      laptopGroupRef.current.position.lerp(
        new THREE.Vector3(targetPosX, targetPosY, targetPosZ),
        0.12
      );
      laptopGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        laptopGroupRef.current.rotation.y,
        targetRotY,
        0.12
      );
      laptopGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        laptopGroupRef.current.rotation.x,
        targetRotX,
        0.12
      );

      // Laptop Lid Opening angle: 0 = vertical upright, negative = tilted slightly back (-14 deg => ~104 deg MacBook open angle!)
      const openAngle = -0.18 - Math.sin(Math.min(p * 3, 1) * Math.PI * 0.5) * 0.09;
      lidGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        lidGroupRef.current.rotation.x,
        openAngle,
        0.12
      );

      // Laptop scale shrink gently as floating panels take over in Stages 5-7
      const laptopScale = THREE.MathUtils.lerp(
        isMobile ? 0.88 : isTablet ? 0.96 : 1.0,
        0.65,
        splitT
      );
      laptopGroupRef.current.scale.setScalar(laptopScale);

      // Camera Zoom Choreography centered cleanly on open screen + keyboard deck
      const camZBase = THREE.MathUtils.lerp(
        isMobile ? 6.95 : isTablet ? 7.05 : 5.85,
        isCompact ? 4.95 : 4.35,
        approachT
      );
      const camZ = THREE.MathUtils.lerp(camZBase, 2.75 * mobileScale, diveT) + splitT * 2.25;
      const camY = THREE.MathUtils.lerp(isMobile ? 1.12 : isTablet ? 1.14 : 0.85, 0.72, approachT) - diveT * 0.12;
      const camX = (motionEnabled ? mx * 0.22 : 0) * (1 - splitT * 0.4);

      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.12);
      camera.lookAt(
        THREE.MathUtils.lerp(isCompact ? 0 : 0.45, 0, approachT),
        isCompact ? THREE.MathUtils.lerp(0.68, 0.36, approachT) : 0.42 - diveT * 0.08,
        -0.1
      );

      // Stages 5-7: Floating 3D Interface Panels emerge cleanly with zero overlap!
      panelsGroupRef.current.visible = splitT > 0.02;
      const children = panelsGroupRef.current.children;
      const targets: [number, number, number, number, number][] = isCompact
        ? [
            [-0.78, 1.15, 0.65, 0.04, 0.14],
            [0.78, 1.12, 0.5, -0.04, -0.14],
            [-0.75, -0.18, 0.85, 0.03, 0.12],
            [0.78, -0.2, 0.7, -0.03, -0.12],
          ]
        : [
            [-1.82, 1.08, 0.85, 0.03, 0.22],
            [1.82, 1.08, 0.72, -0.03, -0.22],
            [-1.88, -0.48, 1.05, 0.05, 0.18],
            [1.85, -0.48, 0.92, -0.04, -0.18],
          ];

      for (let i = 0; i < children.length && i < 4; i++) {
        const panel = children[i];
        const [tx, ty, tz, rx, ry] = targets[i];
        const easeSplit = THREE.MathUtils.smoothstep(splitT, 0.05 + i * 0.06, 0.95);
        panel.position.set(
          tx * easeSplit,
          ty * easeSplit + Math.sin(t * 1.1 + i * 1.4) * 0.04 * easeSplit,
          THREE.MathUtils.lerp(-0.15, tz, easeSplit)
        );
        panel.rotation.set(
          rx * easeSplit + (motionEnabled ? my * 0.08 : 0),
          ry * easeSplit + (motionEnabled ? mx * 0.12 : 0),
          0
        );
        panel.scale.setScalar(
          THREE.MathUtils.lerp(0.15, isMobile ? 0.72 : isTablet ? 0.86 : 1.0, easeSplit)
        );
      }
    }
  });

  return (
    <>
      {/* Controlled Editorial Studio Lighting */}
      <ambientLight intensity={0.65} color="#F4EDE1" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#F4EDE1" />
      <spotLight
        position={[-4.5, 4.5, 4]}
        angle={0.5}
        penumbra={0.85}
        intensity={4.0}
        color={accentColor}
      />
      <pointLight position={[2.2, 1.8, -2.5]} intensity={2.8} color="#A78BFA" />
      <pointLight position={[-2.2, 0.4, 3.8]} intensity={2.0} color="#E9A2C6" />

      {/* Atmospheric Particles */}
      {motionEnabled && (
        <Sparkles
          count={isMobile ? 35 : 75}
          scale={[10, 6, 8]}
          size={isMobile ? 1.8 : 2.3}
          speed={0.25}
          opacity={0.45}
          color={accentColor}
        />
      )}

      {/* 3D Procedural Laptop Mesh */}
      <group
        ref={laptopGroupRef}
        position={[
          isMobile || isTablet ? 0 : 1.05,
          isMobile ? -1.42 : isTablet ? -1.32 : -0.78,
          0,
        ]}
      >
        {/* LOWER BASE UNIBODY CHASSIS */}
        <group position={[0, 0, 0]}>
          <RoundedBox args={[3.56, 0.085, 2.42]} radius={0.035} smoothness={4}>
            <meshStandardMaterial
              color="#25252A"
              metalness={0.82}
              roughness={0.28}
            />
          </RoundedBox>

          {/* Keyboard Well + Canvas Texture */}
          <mesh position={[0, 0.044, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.16, 1.32]} />
            <meshStandardMaterial
              map={keyboardTex}
              emissiveMap={keyboardTex}
              emissive="#F4EDE1"
              emissiveIntensity={0.22}
              roughness={0.45}
              metalness={0.3}
            />
          </mesh>

          {/* Subtle Raised Keycap Strip Accents */}
          {Array.from({ length: 5 }).map((_, idx) => (
            <mesh key={idx} position={[0, 0.049, -0.68 + idx * 0.23]}>
              <boxGeometry args={[3.04, 0.012, 0.16]} />
              <meshStandardMaterial color="#121215" roughness={0.5} metalness={0.4} transparent opacity={0.35} />
            </mesh>
          ))}

          {/* Glass Force Touch Trackpad */}
          <RoundedBox args={[1.28, 0.01, 0.78]} radius={0.01} position={[0, 0.042, 0.68]}>
            <meshStandardMaterial color="#121215" metalness={0.65} roughness={0.22} />
          </RoundedBox>

          {/* Front Thumb Notch */}
          <mesh position={[0, 0.044, 1.18]}>
            <boxGeometry args={[0.56, 0.018, 0.06]} />
            <meshStandardMaterial color="#0A0A0C" metalness={0.7} roughness={0.4} />
          </mesh>

          {/* Metallic Aluminum Hinge Assembly */}
          <mesh position={[0, 0.048, -1.19]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.042, 0.042, 3.02, 20]} />
            <meshStandardMaterial color="#0D0D0F" metalness={0.92} roughness={0.2} />
          </mesh>
        </group>

        {/* UPPER DISPLAY LID & ILLUMINATED LIVE SCREEN */}
        <group ref={lidGroupRef} position={[0, 0.045, -1.19]} rotation={[-0.18, 0, 0]}>
          {/* Outer Aluminum Lid Shell (pivoted from hinge bottom at y=1.18) */}
          <RoundedBox args={[3.56, 2.34, 0.048]} radius={0.03} smoothness={4} position={[0, 1.17, 0]}>
            <meshStandardMaterial
              color="#25252A"
              metalness={0.84}
              roughness={0.26}
            />
          </RoundedBox>

          {/* Dark Glass Display Bezel */}
          <mesh position={[0, 1.17, 0.025]}>
            <planeGeometry args={[3.46, 2.24]} />
            <meshStandardMaterial color="#060607" roughness={0.18} metalness={0.5} />
          </mesh>

          {/* Crisp Webcam Dot */}
          <mesh position={[0, 2.24, 0.027]}>
            <circleGeometry args={[0.018, 16]} />
            <meshBasicMaterial color={accentColor} />
          </mesh>

          {/* Live Illuminated CanvasTexture Display (3.32 x 2.08) */}
          <mesh position={[0, 1.15, 0.028]}>
            <planeGeometry args={[3.32, 2.08]} />
            <meshBasicMaterial ref={screenMatRef} toneMapped={false} />
          </mesh>

          {/* Subtle Glass Reflection Sheen Layer */}
          <mesh position={[0, 1.15, 0.031]}>
            <planeGeometry args={[3.32, 2.08]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transparent
              opacity={0.055}
              roughness={0.08}
              metalness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>
        </group>
      </group>

      {/* STAGES 5-7: FLOATING 3D LAYERED INTERFACE PANELS */}
      <group ref={panelsGroupRef} visible={false}>
        {panelTextures.map((tex, idx) => (
          <group key={idx}>
            <RoundedBox args={[2.0, 1.3, 0.05]} radius={0.04} smoothness={4}>
              <meshStandardMaterial color="#121215" metalness={0.7} roughness={0.25} />
            </RoundedBox>
            <mesh position={[0, 0, 0.027]}>
              <planeGeometry args={[1.92, 1.24]} />
              <meshBasicMaterial map={tex} toneMapped={false} />
            </mesh>
          </group>
        ))}
      </group>
    </>
  );
}

/**
 * Paint Live Animated UI onto Laptop Display CanvasTexture
 */
function paintScreenContent(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  progress: number,
  time: number,
  accentColor: string,
  portraitImg: HTMLImageElement | null,
  cursors: FloatingCursor[],
  dt: number,
  motionEnabled: boolean
) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);

  // Subtle blueprint grid
  ctx.strokeStyle = "rgba(244, 237, 225, 0.045)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx < w; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }
  for (let gy = 0; gy < h; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
  }

  // Minimal Browser Header inside Laptop
  ctx.fillStyle = "#0C0C0E";
  ctx.fillRect(0, 0, w, 48);
  ctx.fillStyle = "#FF5F56";
  ctx.beginPath();
  ctx.arc(28, 24, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFBD2E";
  ctx.beginPath();
  ctx.arc(48, 24, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#27C93F";
  ctx.beginPath();
  ctx.arc(68, 24, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#18181C";
  drawRoundedBox(ctx, 290, 10, 700, 28, 8);
  ctx.fill();
  ctx.fillStyle = "#9E9A93";
  ctx.font = "500 13px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("https://gauravportfolioai.vercel.app  —  3D Workspace", 640, 24);

  // Determine Screen Page based on scroll progress:
  // p < 0.30 -> Hero Composition
  // 0.30 <= p < 0.56 -> How I Got Here Timeline
  // p >= 0.56 -> Recent Builds & Stack Matrix
  if (progress < 0.3) {
    // --- SCREEN COMPOSITION 1: DEVELOPER / GAURAV HERO ---
    // Monumental DEVELOPER text
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "800 164px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DEVELOPER", 640, 165);

    // Figma Frame around DEVELOPER
    drawFigmaHandles(ctx, 130, 72, 1020, 166, "rgba(244,237,225,0.22)", "1020 × 166");

    // Left intro block
    ctx.textAlign = "left";
    ctx.fillStyle = "#EDEAE3";
    ctx.font = "500 26px sans-serif";
    ctx.fillText("Hello, I'm", 96, 305);

    // Yellow Highlight Block: GAURAV.
    ctx.fillStyle = accentColor;
    ctx.fillRect(92, 332, 378, 96);
    drawFigmaHandles(ctx, 92, 332, 378, 96, "#EDEAE3", "bigger.");
    ctx.fillStyle = "#050505";
    ctx.font = "800 72px sans-serif";
    ctx.fillText("GAURAV.", 114, 384);

    // Sub role & copy
    ctx.fillStyle = accentColor;
    ctx.fillRect(94, 464, 10, 10);
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "600 20px sans-serif";
    ctx.fillText("Aspiring AI/ML Engineer & Developer", 116, 468);

    ctx.fillStyle = "#A39F97";
    ctx.font = "400 20px sans-serif";
    ctx.fillText("I build digital experiences, explore AI systems,", 94, 515);
    ctx.fillText("and design interactive 3D software for the web.", 94, 545);

    // Dual buttons
    ctx.fillStyle = accentColor;
    drawRoundedBox(ctx, 94, 595, 195, 48, 8);
    ctx.fill();
    ctx.fillStyle = "#050505";
    ctx.font = "700 17px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("See the work", 191, 620);

    ctx.strokeStyle = "rgba(244,237,225,0.4)";
    ctx.lineWidth = 2;
    drawRoundedBox(ctx, 306, 595, 200, 48, 8);
    ctx.stroke();
    ctx.fillStyle = "#F4EDE1";
    ctx.fillText("Let's Connect", 406, 620);

    // Bottom Authentic Facts
    ctx.textAlign = "left";
    const facts = [
      ["Class 8", "CBSE Student"],
      ["AI & Web", "Python · Next.js · 3D"],
      ["IIT Bombay", "CSE & AI/ML Goal"],
    ];
    facts.forEach(([v, l], idx) => {
      const fx = 96 + idx * 215;
      ctx.fillStyle = accentColor;
      ctx.font = "800 30px sans-serif";
      ctx.fillText(v, fx, 705);
      ctx.fillStyle = "#898989";
      ctx.font = "400 14px monospace";
      ctx.fillText(l, fx, 738);
    });

    // Right side: Gaurav's Authentic Portrait inside Bright Circular Aura
    const pcx = 960;
    const pcy = 485;
    const prad = 175;

    ctx.save();
    ctx.beginPath();
    ctx.arc(pcx, pcy, prad, 0, Math.PI * 2);
    ctx.fillStyle = accentColor;
    ctx.fill();
    ctx.clip();

    if (portraitImg && portraitImg.complete) {
      ctx.drawImage(portraitImg, pcx - 165, pcy - 170, 330, 440);
    }
    ctx.restore();

    // Wireframe rotating circle rings around portrait
    ctx.strokeStyle = "rgba(244,237,225,0.42)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pcx, pcy, prad + 16, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(pcx, pcy);
    ctx.rotate(time * 0.25);
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = accentColor;
    ctx.beginPath();
    ctx.arc(0, 0, prad + 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.setLineDash([]);

    // Small pill at bottom of circle
    ctx.fillStyle = "#050505";
    drawRoundedBox(ctx, pcx - 95, pcy + prad - 18, 190, 32, 16);
    ctx.fill();
    ctx.strokeStyle = "#F4EDE1";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "600 12px monospace";
    ctx.textAlign = "center";
    ctx.fillText("INDEPENDENT BUILDER", pcx, pcy + prad - 1);
  } else if (progress < 0.56) {
    // --- SCREEN COMPOSITION 2: HOW I GOT HERE TIMELINE ---
    ctx.textAlign = "left";
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "800 84px sans-serif";
    ctx.fillText("HOW I GOT HERE", 86, 155);
    drawFigmaHandles(ctx, 82, 92, 540, 88, accentColor, "motion");

    ctx.fillStyle = "#EDEAE3";
    ctx.font = "400 22px sans-serif";
    ctx.fillText("I'm Gaurav — studying in Class 8 (CBSE) at", 86, 250);
    ctx.fillText("Awan Educational Academy while building Python,", 86, 286);
    ctx.fillText("React, Next.js, and 3D software systems.", 86, 322);

    ctx.fillStyle = accentColor;
    ctx.fillRect(86, 405, 5, 86);
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "italic 24px serif";
    ctx.fillText('"Technology is the medium through which curiosity', 110, 434);
    ctx.fillText('becomes something real you can explore."', 110, 470);

    // Right Timeline Rows matching f_11.5s.jpg
    const rows = [
      ["GENESIS", "First lines of HTML, CSS & algorithmic curiosity"],
      ["FOUNDATION", "Python scripts, Git, React & Next.js systems"],
      ["CLASS 8", "Awan Educational Academy · Building in AI & 3D"],
      ["HORIZON", "Target: IIT Bombay CSE & AI/ML Research"],
    ];
    rows.forEach(([year, desc], idx) => {
      const ry = 225 + idx * 125;
      ctx.fillStyle = accentColor;
      ctx.font = "800 34px sans-serif";
      ctx.fillText(year, 680, ry);

      drawFigmaHandles(ctx, 916, ry - 32, 294, 66, "rgba(244,237,225,0.22)");
      ctx.fillStyle = "#EDEAE3";
      ctx.font = "400 15px sans-serif";
      ctx.fillText(desc.slice(0, 32), 930, ry - 5);
      ctx.fillStyle = "#898989";
      ctx.fillText(desc.slice(32), 930, ry + 17);
    });
  } else {
    // --- SCREEN COMPOSITION 3: RECENT BUILDS & TECH STACK ---
    ctx.textAlign = "left";
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "800 74px sans-serif";
    ctx.fillText("RECENT BUILDS", 86, 138);

    const cards = [
      ["AGENT SANDBOX", "AI SYSTEMS", accentColor],
      ["SPATIAL 3D UI", "3D WEBGL", "#A78BFA"],
      ["AUTOMATION", "TOOLING", "#E9A2C6"],
    ];
    cards.forEach(([title, cat, col], idx) => {
      const cx = 86 + idx * 380;
      const cy = 195;
      ctx.fillStyle = "#121214";
      drawRoundedBox(ctx, cx, cy, 350, 260, 14);
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Schematic inside card
      ctx.strokeStyle = "rgba(244,237,225,0.25)";
      ctx.strokeRect(cx + 32, cy + 28, 286, 105);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(cx + 175, cy + 80, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = col;
      ctx.font = "600 12px monospace";
      ctx.fillText(cat, cx + 28, cy + 166);
      ctx.fillStyle = "#F4EDE1";
      ctx.font = "800 28px sans-serif";
      ctx.fillText(title, cx + 28, cy + 210);
    });

    // Stack Strip below
    ctx.fillStyle = "#F4EDE1";
    ctx.font = "800 50px sans-serif";
    ctx.fillText("WHAT I BUILD WITH", 86, 540);
    const pills = ["PYTHON", "NEXT.JS", "THREE.JS", "REACT", "TYPESCRIPT", "GSAP", "AI/ML"];
    let px = 86;
    pills.forEach((pill, i) => {
      const pw = pill.length * 14 + 44;
      ctx.fillStyle = i < 3 ? accentColor : "#16161A";
      drawRoundedBox(ctx, px, 590, pw, 48, 8);
      ctx.fill();
      ctx.strokeStyle = "rgba(244,237,225,0.2)";
      ctx.stroke();
      ctx.fillStyle = i < 3 ? "#050505" : "#F4EDE1";
      ctx.font = "700 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(pill, px + pw / 2, 616);
      px += pw + 16;
    });
  }

  // Animated Figma Collaborative Cursors swarming softly over UI!
  cursors.forEach((cur) => {
    if (motionEnabled) {
      cur.x += cur.vx * Math.min(dt, 0.05);
      cur.y += cur.vy * Math.min(dt, 0.05);
      if (cur.x < 80 || cur.x > w - 120) cur.vx *= -1;
      if (cur.y < 80 || cur.y > h - 80) cur.vy *= -1;
    }
    // Cursor arrow triangle
    ctx.save();
    ctx.translate(cur.x, cur.y);
    ctx.fillStyle = cur.color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 18);
    ctx.lineTo(6, 14);
    ctx.lineTo(13, 15);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#050505";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Label pill next to arrow
    ctx.fillStyle = cur.color;
    drawRoundedBox(ctx, 12, 14, 56, 20, 6);
    ctx.fill();
    ctx.fillStyle = "#050505";
    ctx.font = "700 11px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(cur.label, 40, 24);
    ctx.restore();
  });
}

export default function Laptop3DCanvas(props: Laptop3DCanvasProps) {
  return (
    <Canvas
      frameloop={props.inView ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{
        position: [
          0,
          props.isMobile || props.isTablet ? 1.14 : 0.85,
          props.isMobile ? 6.95 : props.isTablet ? 7.05 : 5.85,
        ],
        fov: props.isMobile ? 48 : props.isTablet ? 44 : 38,
      }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      aria-label="Interactive 3D laptop displaying Gaurav's portfolio across scroll stages"
      role="img"
    >
      <LaptopScene {...props} />
    </Canvas>
  );
}
