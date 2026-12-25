import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLErrorBoundary, isWebGLAvailable } from "./WebGLErrorBoundary.jsx";

function ParticleField({ count, isLight }) {
  const ref = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = isLight
      ? [new THREE.Color("#6366f1"), new THREE.Color("#0891b2"), new THREE.Color("#7c3aed")]
      : [new THREE.Color("#22d3ee"), new THREE.Color("#7c3aed"), new THREE.Color("#3b82f6"), new THREE.Color("#a855f7")];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 28;
      pos[i3 + 1] = (Math.random() - 0.5) * 18;
      pos[i3 + 2] = (Math.random() - 0.5) * 18 - 4;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i3] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count, isLight]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.018;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isLight ? 0.065 : 0.058}
        vertexColors
        transparent
        opacity={isLight ? 0.45 : 0.72}
        depthWrite={false}
        sizeAttenuation
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingShapes({ isMobile, isLight }) {
  const g1 = useRef();
  const g2 = useRef();
  const g3 = useRef();
  const g4 = useRef();

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (g1.current) {
      g1.current.rotation.x += delta * 0.14;
      g1.current.rotation.y += delta * 0.2;
      g1.current.position.y = 2.8 + Math.sin(t * 0.55) * 0.45;
    }
    if (g2.current) {
      g2.current.rotation.x -= delta * 0.12;
      g2.current.rotation.z += delta * 0.16;
      g2.current.position.y = -2.6 + Math.cos(t * 0.48) * 0.4;
    }
    if (g3.current) {
      g3.current.rotation.y -= delta * 0.18;
      g3.current.rotation.x += delta * 0.08;
      g3.current.position.y = 0.6 + Math.sin(t * 0.62 + 1.2) * 0.35;
    }
    if (g4.current) {
      g4.current.rotation.z += delta * 0.15;
      g4.current.rotation.y += delta * 0.12;
      g4.current.position.y = -1.2 + Math.cos(t * 0.5 + 2) * 0.35;
    }
  });

  const op = isLight ? 0.16 : 0.22;

  return (
    <group>
      <mesh ref={g1} position={[-6.8, 2.8, -6.5]}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={op} />
      </mesh>
      <mesh ref={g2} position={[7.2, -2.6, -7.2]}>
        <octahedronGeometry args={[1.2, 0]} />
        <meshBasicMaterial color="#7c3aed" wireframe transparent opacity={op} />
      </mesh>
      {!isMobile && (
        <>
          <mesh ref={g3} position={[6.5, 2.4, -9.5]}>
            <torusGeometry args={[0.9, 0.2, 12, 32]} />
            <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={op * 0.85} />
          </mesh>
          <mesh ref={g4} position={[-6.4, -2.1, -8.5]}>
            <boxGeometry args={[1.1, 1.1, 1.1]} />
            <meshBasicMaterial color="#a855f7" wireframe transparent opacity={op * 0.85} />
          </mesh>
        </>
      )}
    </group>
  );
}

function NeonGridFloor({ isLight }) {
  return (
    <group position={[0, -5.8, -7]} rotation={[0.08, 0, 0]}>
      <gridHelper
        args={[
          42,
          28,
          isLight ? "#6366f1" : "#22d3ee",
          isLight ? "#cbd5e1" : "#1e293b"
        ]}
      />
    </group>
  );
}

function CameraParallax({ pointerRef }) {
  const { camera } = useThree();
  useFrame(() => {
    const targetX = pointerRef.current.x * 0.55;
    const targetY = pointerRef.current.y * 0.35;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.035);
    camera.lookAt(0, 0, -4);
  });
  return null;
}

export default function ThreeBackground({ theme = "dark" }) {
  const [supported, setSupported] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const isLight = theme === "light";

  useEffect(() => {
    setSupported(isWebGLAvailable());
    const mqMobile = window.matchMedia("(max-width: 768px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMobile(mqMobile.matches);
    setReducedMotion(mqReduce.matches);

    const onMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onResize = () => setIsMobile(window.innerWidth <= 768);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  if (!supported || reducedMotion) {
    return <div className="bg-ambient" aria-hidden="true" />;
  }

  return (
    <div className="three-bg" aria-hidden="true">
      <div className="bg-ambient" />
      <WebGLErrorBoundary fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 7.5], fov: 50, near: 0.1, far: 60 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
          style={{ pointerEvents: "none" }}
        >
          <ParticleField count={isMobile ? 220 : 520} isLight={isLight} />
          <FloatingShapes isMobile={isMobile} isLight={isLight} />
          <NeonGridFloor isLight={isLight} />
          <CameraParallax pointerRef={pointerRef} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
