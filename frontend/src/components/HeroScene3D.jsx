import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { WebGLErrorBoundary, isWebGLAvailable } from "./WebGLErrorBoundary.jsx";

function createScreenCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 480;
  return canvas;
}

const CODE_LINES = [
  { text: "import express from 'express';", color: "#c084fc" },
  { text: "import mongoose from 'mongoose';", color: "#c084fc" },
  { text: "import { Portfolio3D } from './App';", color: "#67e8f9" },
  { text: "", color: "#e2e8f0" },
  { text: "const developer = {", color: "#e2e8f0" },
  { text: "  name: 'Anurag Nishad',", color: "#86efac" },
  { text: "  role: 'MERN Stack Developer',", color: "#86efac" },
  { text: "  stack: ['React', 'Node', 'Express', 'MongoDB'],", color: "#93c5fd" },
  { text: "  scalable: true,", color: "#fbbf24" },
  { text: "};", color: "#e2e8f0" },
  { text: "", color: "#e2e8f0" },
  { text: "app.use('/api/projects', projectRoutes);", color: "#67e8f9" },
  { text: "app.use('/api/contact', contactRoutes);", color: "#67e8f9" },
  { text: "", color: "#e2e8f0" },
  { text: "app.listen(PORT, () => {", color: "#f9a8d4" },
  { text: "  console.log('🚀 API Live & Ready');", color: "#34d399" },
  { text: "});", color: "#f9a8d4" }
];

function drawCodeScreen(ctx, width, height, elapsed) {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#050918");
  bg.addColorStop(1, "#0b1433");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Top tab bar
  ctx.fillStyle = "#0a1026";
  ctx.fillRect(0, 0, width, 42);
  ctx.fillStyle = "rgba(34,211,238,0.22)";
  ctx.fillRect(0, 41, width, 1);

  // Window dots
  ["#fb7185", "#fbbf24", "#34d399"].forEach((c, i) => {
    ctx.beginPath();
    ctx.fillStyle = c;
    ctx.arc(24 + i * 20, 21, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = "rgba(124, 58, 237, 0.28)";
  ctx.fillRect(96, 8, 165, 33);
  ctx.fillStyle = "#22d3ee";
  ctx.fillRect(96, 39, 165, 2);
  ctx.font = "600 15px 'JetBrains Mono', monospace";
  ctx.fillStyle = "#e2e8f0";
  ctx.fillText("server.js", 122, 29);
  ctx.fillStyle = "#64748b";
  ctx.fillText("Portfolio.jsx", 288, 29);
  ctx.fillText("routes.js", 435, 29);

  // Line numbers + animated typing cursor
  const totalLines = CODE_LINES.length;
  const activeLine = Math.floor(elapsed * 1.45) % totalLines;
  const lineGlowY = 74 + activeLine * 22;

  ctx.fillStyle = "rgba(34, 211, 238, 0.08)";
  ctx.fillRect(0, lineGlowY - 16, width, 22);

  CODE_LINES.forEach((line, idx) => {
    const y = 74 + idx * 22;
    ctx.fillStyle = idx === activeLine ? "#22d3ee" : "#475569";
    ctx.font = "500 14px 'JetBrains Mono', monospace";
    ctx.fillText(String(idx + 1).padStart(2, "0"), 18, y);

    ctx.fillStyle = line.color;
    ctx.font = "500 15px 'JetBrains Mono', monospace";
    if (idx === activeLine) {
      const reveal = Math.floor(((elapsed * 1.45) % 1) * (line.text.length + 1));
      const shown = line.text.slice(0, reveal);
      ctx.fillText(shown, 56, y);
      if (Math.sin(elapsed * 10) > -0.1) {
        const cw = ctx.measureText(shown).width;
        ctx.fillStyle = "#22d3ee";
        ctx.fillRect(58 + cw, y - 13, 8, 16);
      }
    } else {
      ctx.fillText(line.text, 56, y);
    }
  });

  // Bottom status bar
  ctx.fillStyle = "#0b1a36";
  ctx.fillRect(0, height - 30, width, 30);
  ctx.fillStyle = "#22d3ee";
  ctx.font = "600 13px 'JetBrains Mono', monospace";
  ctx.fillText("● MERN Stack  |  UTF-8  |  MongoDB Connected", 18, height - 10);

  // Subtle scan glow
  const scanY = ((elapsed * 55) % (height + 80)) - 40;
  const scanGrad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
  scanGrad.addColorStop(0, "rgba(34,211,238,0)");
  scanGrad.addColorStop(0.5, "rgba(34,211,238,0.06)");
  scanGrad.addColorStop(1, "rgba(34,211,238,0)");
  ctx.fillStyle = scanGrad;
  ctx.fillRect(0, scanY - 30, width, 60);
}

function makeBadgeTexture(label, bgStart, bgEnd, accent, subLabel = "") {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, bgStart);
  grad.addColorStop(1, bgEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 232, 232);

  ctx.fillStyle = accent;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = label.length > 2 ? "700 68px 'Space Grotesk', sans-serif" : "800 104px 'Space Grotesk', sans-serif";
  ctx.fillText(label, 128, subLabel ? 114 : 132);

  if (subLabel) {
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 28px 'JetBrains Mono', monospace";
    ctx.fillText(subLabel, 128, 186);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeSymbolTexture(symbol, color) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 256, 128);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = color;
  ctx.shadowBlur = 24;
  ctx.fillStyle = color;
  ctx.font = "700 72px 'JetBrains Mono', monospace";
  ctx.fillText(symbol, 128, 66);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloatingEditorTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 240;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(8, 14, 34, 0.96)";
  ctx.fillRect(0, 0, 384, 240);
  ctx.strokeStyle = "#7c3aed";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 378, 234);

  ctx.fillStyle = "rgba(124,58,237,0.22)";
  ctx.fillRect(6, 6, 372, 34);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 15px 'JetBrains Mono', monospace";
  ctx.fillText("API // REST", 20, 28);

  const lines = [
    ["GET  /api/projects", "#34d399"],
    ["POST /api/contact", "#22d3ee"],
    ["POST /api/auth/login", "#c084fc"],
    ["STATUS: 200 OK", "#86efac"],
    ["DB: MongoDB Atlas", "#60a5fa"]
  ];
  lines.forEach(([txt, col], idx) => {
    ctx.fillStyle = col;
    ctx.font = "600 18px 'JetBrains Mono', monospace";
    ctx.fillText(txt, 22, 80 + idx * 32);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function LaptopModel() {
  const { screenCanvas, screenTex } = useMemo(() => {
    const c = createScreenCanvas();
    const ctx = c.getContext("2d");
    drawCodeScreen(ctx, c.width, c.height, 1.5);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return { screenCanvas: c, screenTex: t };
  }, []);

  const lastDrawRef = useRef(0);

  useEffect(() => {
    return () => {
      screenTex.dispose();
    };
  }, [screenTex]);

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (now - lastDrawRef.current > 0.08) {
      lastDrawRef.current = now;
      const ctx = screenCanvas.getContext("2d");
      drawCodeScreen(ctx, screenCanvas.width, screenCanvas.height, now);
      screenTex.needsUpdate = true;
    }
  });

  const keys = useMemo(() => {
    const arr = [];
    for (let r = 0; r < 4; r++) {
      const cols = r === 3 ? 9 : 11;
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * 0.21;
        const z = -0.35 + r * 0.21;
        arr.push([x, z, r === 3 && c === 4 ? 0.56 : 0.16]);
      }
    }
    return arr;
  }, []);

  return (
    <group position={[0, -0.32, 0]} rotation={[0.14, -0.26, 0]}>
      {/* Base Chassis */}
      <mesh position={[0, -0.05, 0.42]}>
        <boxGeometry args={[2.86, 0.11, 1.88]} />
        <meshStandardMaterial color="#1a2238" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Neon Base Trim */}
      <mesh position={[0, -0.108, 0.42]}>
        <boxGeometry args={[2.88, 0.018, 1.9]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.25}
          toneMapped={false}
        />
      </mesh>
      {/* Keyboard Recess */}
      <mesh position={[0, 0.01, 0.22]}>
        <boxGeometry args={[2.52, 0.014, 1.02]} />
        <meshStandardMaterial color="#0b1022" metalness={0.4} roughness={0.7} />
      </mesh>
      {/* Glowing Keys */}
      {keys.map(([kx, kz, kw], i) => (
        <mesh key={i} position={[kx, 0.025, kz + 0.2]}>
          <boxGeometry args={[kw, 0.022, 0.15]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive={i % 7 === 0 ? "#7c3aed" : "#22d3ee"}
            emissiveIntensity={0.22}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>
      ))}
      {/* Trackpad */}
      <mesh position={[0, 0.012, 1.02]}>
        <boxGeometry args={[0.92, 0.01, 0.48]} />
        <meshStandardMaterial color="#11182c" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Hinge */}
      <mesh position={[0, 0.04, -0.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 2.38, 16]} />
        <meshStandardMaterial color="#2c3a5e" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Lid Assembly */}
      <group position={[0, 0.05, -0.5]} rotation={[-0.22, 0, 0]}>
        {/* Outer Aluminum Lid */}
        <mesh position={[0, 0.92, -0.05]}>
          <boxGeometry args={[2.86, 1.84, 0.09]} />
          <meshStandardMaterial color="#161f38" metalness={0.86} roughness={0.24} />
        </mesh>
        {/* Inner Bezel */}
        <mesh position={[0, 0.92, 0.002]}>
          <boxGeometry args={[2.76, 1.74, 0.015]} />
          <meshStandardMaterial color="#060a16" metalness={0.5} roughness={0.5} />
        </mesh>
        {/* Animated Coding Screen */}
        <mesh position={[0, 0.93, 0.015]}>
          <planeGeometry args={[2.58, 1.56]} />
          <meshBasicMaterial map={screenTex} toneMapped={false} />
        </mesh>
        {/* Neon Edge Glow */}
        <mesh position={[0, 0.92, -0.098]}>
          <planeGeometry args={[2.88, 1.86]} />
          <meshBasicMaterial color="#7c3aed" transparent opacity={0.14} />
        </mesh>
        {/* Webcam LED */}
        <mesh position={[0, 1.74, 0.016]}>
          <circleGeometry args={[0.022, 12]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
      </group>
    </group>
  );
}

function ReactAtomNode({ position }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.7;
    ref.current.rotation.x += delta * 0.25;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={ref} position={position} scale={0.42}>
        <mesh>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshStandardMaterial
            color="#61dafb"
            emissive="#61dafb"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
        {[0, Math.PI / 3, -Math.PI / 3].map((rot, idx) => (
          <mesh key={idx} rotation={[Math.PI / 2.2, rot, 0]}>
            <torusGeometry args={[0.78, 0.048, 12, 48]} />
            <meshStandardMaterial
              color="#61dafb"
              emissive="#22d3ee"
              emissiveIntensity={1.1}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function TechBadgeCube({ position, texture, color, size = 0.56, spin = 0.45 }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * spin;
    ref.current.rotation.x = Math.sin(performance.now() * 0.0008 + position[0]) * 0.2;
  });

  return (
    <Float speed={1.9} rotationIntensity={0.3} floatIntensity={0.55}>
      <group ref={ref} position={position}>
        <mesh>
          <boxGeometry args={[size, size, size]} />
          <meshStandardMaterial
            map={texture}
            metalness={0.35}
            roughness={0.28}
            emissive={color}
            emissiveIntensity={0.18}
          />
        </mesh>
        <mesh>
          <boxGeometry args={[size + 0.06, size + 0.06, size + 0.06]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.42} />
        </mesh>
      </group>
    </Float>
  );
}

function MongoLeafNode({ position, texture }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y -= delta * 0.55;
  });

  return (
    <Float speed={2.1} floatIntensity={0.5} rotationIntensity={0.25}>
      <group ref={ref} position={position}>
        <mesh>
          <octahedronGeometry args={[0.38, 0]} />
          <meshStandardMaterial
            map={texture}
            color="#4ade80"
            emissive="#16a34a"
            emissiveIntensity={0.65}
            metalness={0.45}
            roughness={0.25}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.52, 0.02, 10, 32]} />
          <meshBasicMaterial color="#4ade80" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function OrbitParticles({ count = 130 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.1 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.0;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.14;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#22d3ee"
        size={0.045}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function WorkspaceContent({ pointerRef, isCompact }) {
  const groupRef = useRef();

  const textures = useMemo(() => {
    const js = makeBadgeTexture("JS", "#1c1917", "#422006", "#facc15", "ES6+");
    const node = makeBadgeTexture("NODE", "#052e16", "#064e3b", "#4ade80", "JS");
    const express = makeBadgeTexture("EX", "#0f172a", "#1e1b4b", "#a78bfa", "API");
    const mongo = makeBadgeTexture("DB", "#052e16", "#14532d", "#22c55e", "MONGO");
    const editor = makeFloatingEditorTexture();
    const sym1 = makeSymbolTexture("</>", "#22d3ee");
    const sym2 = makeSymbolTexture("{ }", "#a855f7");
    const sym3 = makeSymbolTexture("=>", "#38bdf8");
    return { js, node, express, mongo, editor, sym1, sym2, sym3 };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetY = pointerRef.current.x * 0.28;
    const targetX = -pointerRef.current.y * 0.16;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, delta * 3.5);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, delta * 3.5);
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.09;
  });

  const baseScale = isCompact ? 0.72 : 0.88;

  return (
    <group ref={groupRef} scale={baseScale}>
      <LaptopModel />

      {/* Holographic Pedestal Rings */}
      <mesh position={[0, -0.78, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.95, 2.08, 64]} />
        <meshBasicMaterial color="#22d3ee" side={THREE.DoubleSide} transparent opacity={0.45} />
      </mesh>
      <mesh position={[0, -0.82, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.32, 2.38, 64]} />
        <meshBasicMaterial color="#7c3aed" side={THREE.DoubleSide} transparent opacity={0.35} />
      </mesh>

      {/* Floating 3D Code/API Editor Panel */}
      <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.35}>
        <mesh position={[2.25, 0.55, -0.55]} rotation={[0.05, -0.45, 0]}>
          <planeGeometry args={[1.45, 0.92]} />
          <meshBasicMaterial map={textures.editor} transparent opacity={0.94} />
        </mesh>
      </Float>

      {/* Orbiting MERN + JS 3D Nodes */}
      <ReactAtomNode position={[-2.2, 1.15, 0.35]} />
      <TechBadgeCube position={[2.25, -0.5, 0.65]} texture={textures.node} color="#4ade80" size={0.54} spin={0.45} />
      <MongoLeafNode position={[-2.25, -0.45, 0.5]} texture={textures.mongo} />
      <TechBadgeCube position={[1.4, 1.72, -0.65]} texture={textures.express} color="#a78bfa" size={0.5} spin={-0.38} />
      <TechBadgeCube position={[-1.05, 1.78, -0.5]} texture={textures.js} color="#facc15" size={0.48} spin={0.5} />

      {/* Rotating Accent Cubes */}
      <Float speed={1.8} rotationIntensity={0.9} floatIntensity={0.5}>
        <mesh position={[2.55, 1.35, -1.2]}>
          <boxGeometry args={[0.32, 0.32, 0.32]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.65} />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.4}>
        <mesh position={[-2.5, 0.4, -1.25]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.65} />
        </mesh>
      </Float>

      {/* Glowing Programming Symbols */}
      <sprite position={[-1.85, 1.65, 0.85]} scale={[0.72, 0.36, 1]}>
        <spriteMaterial map={textures.sym1} transparent opacity={0.92} depthWrite={false} />
      </sprite>
      <sprite position={[1.95, 1.25, 0.9]} scale={[0.66, 0.33, 1]}>
        <spriteMaterial map={textures.sym2} transparent opacity={0.88} depthWrite={false} />
      </sprite>
      <sprite position={[0.15, 2.08, -0.15]} scale={[0.62, 0.31, 1]}>
        <spriteMaterial map={textures.sym3} transparent opacity={0.9} depthWrite={false} />
      </sprite>

      <OrbitParticles count={isCompact ? 70 : 140} />
    </group>
  );
}

function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <div className="hf-ring hf-r1" />
      <div className="hf-ring hf-r2" />
      <div className="hf-laptop">
        <div className="hf-screen">
          <span>&lt;MERN /&gt;</span>
          <small>React • Node • Express • MongoDB</small>
        </div>
        <div className="hf-base" />
      </div>
      <div className="hf-chip hf-react">React</div>
      <div className="hf-chip hf-node">Node.js</div>
      <div className="hf-chip hf-mongo">MongoDB</div>
      <div className="hf-chip hf-js">JS</div>
    </div>
  );
}

export default function HeroScene3D() {
  const [supported, setSupported] = useState(true);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    setSupported(isWebGLAvailable());
    setIsCompact(window.innerWidth < 960);
    setReducedMotion(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);

    const onResize = () => setIsCompact(window.innerWidth < 960);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  if (!supported || reducedMotion) {
    return (
      <div className="hero-3d-wrap">
        <HeroFallback />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="hero-3d-wrap"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D developer workspace featuring a laptop and MERN stack logos"
    >
      <div className="hero-3d-glow" aria-hidden="true" />
      <WebGLErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          camera={{ position: [0, 0.9, 6.2], fov: 44 }}
          dpr={isCompact ? [1, 1.35] : [1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={0.62} />
          <directionalLight position={[4, 6, 6]} intensity={1.45} color="#f8fafc" />
          <pointLight position={[-4, 2, 3]} intensity={1.8} color="#22d3ee" distance={14} />
          <pointLight position={[4, -1, 2]} intensity={1.8} color="#7c3aed" distance={14} />
          <pointLight position={[0, 3, -3]} intensity={1.2} color="#3b82f6" distance={12} />
          <WorkspaceContent pointerRef={pointerRef} isCompact={isCompact} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
