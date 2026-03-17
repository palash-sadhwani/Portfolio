"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { getDeviceTier } from "@/lib/device";

function mulberry32(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count = 700, radius = 8, depth = 10, mobile = false }) {
  const points = useRef(null);

  const geom = useMemo(() => {
    const rand = mulberry32(
      Math.floor(count * 97 + radius * 31 + depth * 13 + (mobile ? 7 : 3)),
    );
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.25 + rand() * 0.75);
      const theta = rand() * Math.PI * 2;
      const y = (rand() - 0.5) * depth;
      positions[i * 3 + 0] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [count, depth, radius, mobile]);

  const mat = useMemo(() => {
    return new THREE.PointsMaterial({
      size: mobile ? 0.018 : 0.022,
      color: new THREE.Color("#c7d2fe"),
      transparent: true,
      opacity: mobile ? 0.4 : 0.55,
      depthWrite: false,
    });
  }, [mobile]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (points.current) {
      points.current.rotation.y = t * 0.04;
      points.current.rotation.x = Math.sin(t * 0.2) * 0.05;
    }
  });

  return <points ref={points} geometry={geom} material={mat} />;
}

function FloatingLabObjects({ mobile = false }) {
  const group = useRef(null);
  const cyan = useMemo(() => new THREE.Color("#22d3ee"), []);
  const violet = useMemo(() => new THREE.Color("#a78bfa"), []);

  const matA = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#0b1020"),
        metalness: 0.75,
        roughness: 0.22,
        emissive: cyan,
        emissiveIntensity: mobile ? 0.35 : 0.55,
      }),
    [cyan, mobile],
  );

  const matB = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#090a14"),
        metalness: 0.75,
        roughness: 0.25,
        emissive: violet,
        emissiveIntensity: mobile ? 0.32 : 0.52,
      }),
    [mobile, violet],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    g.rotation.y = t * 0.18;
    g.position.y = Math.sin(t * 0.7) * (mobile ? 0.06 : 0.09);
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <mesh position={[-0.9, 0.1, 0]} material={matA} castShadow>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
      </mesh>
      <mesh position={[0.85, -0.05, -0.15]} material={matB} castShadow>
        <sphereGeometry args={[0.36, 40, 40]} />
      </mesh>
      <mesh position={[0.0, 0.15, 0.55]} material={matA} castShadow>
        <torusGeometry args={[0.42, 0.13, 20, 60]} />
      </mesh>
    </group>
  );
}

function CameraRig({ tier }) {
  const { camera, viewport } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const scrollY = useRef(0);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY.current = window.scrollY || 0;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame(() => {
    const m = mouse.current;
    const scroll = scrollY.current;
    const parallax = tier === "low" ? 0.06 : 0.12;
    const scrollDepth = tier === "low" ? 0.6 : 1.15;

    const targetX = m.x * parallax;
    const targetY = -m.y * parallax * 0.6;
    const z = 3.25 + Math.min(scroll / 900, 1) * scrollDepth;

    // eslint-disable-next-line react-hooks/immutability
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.06);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.06);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, z, 0.06);
    camera.lookAt(0, 0, 0);

    // subtle fov response to viewport
    // eslint-disable-next-line react-hooks/immutability
    camera.fov = THREE.MathUtils.lerp(
      camera.fov,
      viewport.width < 8 ? 52 : 48,
      0.05,
    );
    camera.updateProjectionMatrix();
  });

  return null;
}

function LabScanWow({ enabled }) {
  // Unique “wow” interaction: clicking triggers a neon “scan pulse”
  const group = useRef(null);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const onClick = () => setPulse((p) => Math.min(1, p + 1));
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, [enabled]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.getElapsedTime();
    const decay = Math.exp(-t * 0.0); // keep stable
    if (pulse > 0) setPulse((p) => Math.max(0, p - 0.02));
    const s = 1 + pulse * 0.25 * decay;
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, s, 0.15));
  });

  if (!enabled) return null;

  return (
    <group ref={group}>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.12, 1.2, 96]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.18}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.52, 1.62, 96]} />
        <meshBasicMaterial
          color="#a78bfa"
          transparent
          opacity={0.12}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Scene({ tier }) {
  const mobile = tier === "mobile";
  const low = tier === "low";

  return (
    <>
      <fog attach="fog" args={["#05060a", 2.4, low ? 10 : 13]} />

      <ambientLight intensity={low ? 0.35 : 0.45} />
      <pointLight position={[2.2, 1.4, 2.6]} intensity={low ? 12 : 18} color="#22d3ee" />
      <pointLight position={[-2.2, -1.0, 2.4]} intensity={low ? 10 : 16} color="#a78bfa" />
      <directionalLight position={[0, 2.6, 1.0]} intensity={low ? 0.35 : 0.5} />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <Particles
        mobile={mobile || low}
        count={low ? 420 : mobile ? 520 : 780}
        radius={low ? 6.2 : 8}
        depth={low ? 7 : 10}
      />

      <FloatingLabObjects mobile={mobile || low} />
      <LabScanWow enabled={!mobile && !low} />
      <CameraRig tier={tier} />

      {!low && (
        <EffectComposer multisampling={mobile ? 0 : 2}>
          <Bloom
            intensity={mobile ? 0.55 : 0.8}
            luminanceThreshold={0.22}
            luminanceSmoothing={0.9}
          />
          <Vignette eskil={false} offset={0.2} darkness={0.7} />
        </EffectComposer>
      )}
    </>
  );
}

export default function AiLabScene() {
  const [tier] = useState(() => getDeviceTier());

  const dpr = tier === "low" ? [1, 1.25] : tier === "mobile" ? [1, 1.5] : [1, 2];

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 3.25], fov: 48, near: 0.1, far: 40 }}
      gl={{
        antialias: tier !== "low",
        powerPreference: "high-performance",
        alpha: true,
      }}
      frameloop="always"
    >
      <color attach="background" args={["#05060a"]} />
      <Scene tier={tier} />
    </Canvas>
  );
}

