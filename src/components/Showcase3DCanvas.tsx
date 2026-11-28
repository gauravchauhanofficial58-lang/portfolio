"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, RoundedBox, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

interface Showcase3DCanvasProps {
  preset: "overview" | "core" | "layers";
  accentColor: string;
  motionEnabled: boolean;
  inView: boolean;
}

function createSlateTexture(label: string, code: string, color: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#101013";
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, c.width - 4, c.height - 4);

  ctx.fillStyle = color;
  ctx.font = "700 18px monospace";
  ctx.fillText(label, 28, 48);

  ctx.fillStyle = "#F4EDE1";
  ctx.font = "400 20px monospace";
  const lines = code.split("\n");
  lines.forEach((ln, idx) => {
    ctx.fillText(ln, 28, 108 + idx * 36);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function LabScene({ preset, accentColor, motionEnabled }: Showcase3DCanvasProps) {
  const coreRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  const slateTextures = useMemo(() => {
    return [
      createSlateTexture("01 // AI AGENT KERNEL", "agent = AutonomousLoop(\n  memory=True,\n  tools=['python', 'search']\n)", accentColor),
      createSlateTexture("02 // THREE.JS CAMERA", "camera.position.lerp(\n  targetViewportPos,\n  0.08\n)", "#A78BFA"),
      createSlateTexture("03 // NEXT.JS APP ROUTER", "export default async function Page() {\n  return <SpatialCanvas />\n}", "#E9A2C6"),
    ];
  }, [accentColor]);

  React.useEffect(() => {
    return () => {
      slateTextures.forEach((t) => t.dispose());
    };
  }, [slateTextures]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (motionEnabled && coreRef.current) {
      coreRef.current.rotation.y = t * 0.28;
      coreRef.current.rotation.x = t * 0.14;
    }
    if (motionEnabled && ringARef.current && ringBRef.current) {
      ringARef.current.rotation.z = t * 0.35;
      ringBRef.current.rotation.z = -t * 0.25;
    }

    // Smooth camera transitions across presets without fighting OrbitControls
    if (preset === "core") {
      camera.position.lerp(new THREE.Vector3(0, 0.3, 4.1), 0.05);
    } else if (preset === "layers") {
      camera.position.lerp(new THREE.Vector3(3.4, 1.5, 4.9), 0.05);
    } else {
      camera.position.lerp(new THREE.Vector3(0, 0.8, 6.2), 0.05);
    }
  });

  return (
    <>
      <color attach="background" args={["#070709"]} />
      <ambientLight intensity={0.45} color="#F4EDE1" />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#F4EDE1" />
      <pointLight position={[-3, 2, 2]} intensity={2.2} color={accentColor} />
      <pointLight position={[3, -2, 3]} intensity={1.8} color="#A78BFA" />

      {motionEnabled && (
        <Sparkles count={70} scale={[8, 5, 6]} size={2} speed={0.25} color={accentColor} />
      )}

      {/* Center Geodesic Wireframe Sculpture */}
      <group ref={coreRef}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial
            color={accentColor}
            wireframe
            emissive={accentColor}
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color="#16161A" metalness={0.88} roughness={0.2} />
        </mesh>
      </group>

      {/* Orbiting Reticle Rings */}
      <mesh ref={ringARef} rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.05, 0.022, 16, 80]} />
        <meshStandardMaterial color="#F4EDE1" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={ringBRef} rotation={[-Math.PI / 4, -0.35, 0]}>
        <torusGeometry args={[2.45, 0.018, 16, 80]} />
        <meshStandardMaterial color="#A78BFA" metalness={0.7} roughness={0.25} />
      </mesh>

      {/* Floating Interface Slates in 3D */}
      <Float speed={motionEnabled ? 1.5 : 0} rotationIntensity={0.25} floatIntensity={0.4}>
        <group position={[-2.35, 0.75, 0.35]} rotation={[0, 0.4, 0]}>
          <RoundedBox args={[1.75, 1.1, 0.04]} radius={0.03}>
            <meshStandardMaterial color="#18181C" metalness={0.75} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[1.68, 1.04]} />
            <meshBasicMaterial map={slateTextures[0]} toneMapped={false} />
          </mesh>
        </group>
      </Float>

      <Float speed={motionEnabled ? 1.7 : 0} rotationIntensity={0.2} floatIntensity={0.35}>
        <group position={[2.4, -0.4, 0.5]} rotation={[0, -0.42, 0]}>
          <RoundedBox args={[1.75, 1.1, 0.04]} radius={0.03}>
            <meshStandardMaterial color="#18181C" metalness={0.75} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[1.68, 1.04]} />
            <meshBasicMaterial map={slateTextures[1]} toneMapped={false} />
          </mesh>
        </group>
      </Float>

      <Float speed={motionEnabled ? 1.3 : 0} rotationIntensity={0.18} floatIntensity={0.45}>
        <group position={[0.15, -1.35, 1.25]} rotation={[-0.2, 0, 0]}>
          <RoundedBox args={[1.65, 1.02, 0.04]} radius={0.03}>
            <meshStandardMaterial color="#18181C" metalness={0.75} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[1.58, 0.96]} />
            <meshBasicMaterial map={slateTextures[2]} toneMapped={false} />
          </mesh>
        </group>
      </Float>

      {/* Safe OrbitControls with enableZoom={false} so browser scroll never traps! */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.6}
        autoRotate={false}
      />
    </>
  );
}

export default function Showcase3DCanvas(props: Showcase3DCanvasProps) {
  return (
    <Canvas
      frameloop={props.inView ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{ position: [0, 0.8, 6.2], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-label="Interactive Three.js 3D sculpture and code panels. Drag to orbit."
      role="img"
    >
      <LabScene {...props} />
    </Canvas>
  );
}
