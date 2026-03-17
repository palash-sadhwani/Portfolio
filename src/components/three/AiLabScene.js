"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useMemo, useRef, useState } from "react";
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

function GlassPanels({ tier }) {
  const group = useRef(null);
  const hover = useRef(false);

  const mat = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0b1020"),
      roughness: 0.18,
      metalness: 0.12,
      transmission: 0.82,
      thickness: 0.6,
      transparent: true,
      opacity: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.22,
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    g.position.y = Math.sin(t * 0.55) * (tier === "low" ? 0.03 : 0.06);
    g.rotation.y = t * 0.08;
    mat.opacity = THREE.MathUtils.lerp(mat.opacity, hover.current ? 0.48 : 0.35, 0.12);
  });

  return (
    <group ref={group} position={[0, 0.05, 0.2]}>
      <mesh
        position={[-0.85, 0.22, 0.35]}
        rotation={[0.0, 0.35, 0]}
        material={mat}
        onPointerOver={() => (hover.current = true)}
        onPointerOut={() => (hover.current = false)}
      >
        <planeGeometry args={[1.15, 0.72]} />
      </mesh>
      <mesh
        position={[0.78, 0.05, 0.15]}
        rotation={[0.02, -0.35, 0]}
        material={mat}
        onPointerOver={() => (hover.current = true)}
        onPointerOut={() => (hover.current = false)}
      >
        <planeGeometry args={[1.05, 0.64]} />
      </mesh>
      <mesh
        position={[0.0, -0.25, -0.2]}
        rotation={[-0.04, 0.0, 0]}
        material={mat}
        onPointerOver={() => (hover.current = true)}
        onPointerOut={() => (hover.current = false)}
      >
        <planeGeometry args={[1.45, 0.5]} />
      </mesh>
    </group>
  );
}

function AiNodeNetwork({ tier }) {
  const group = useRef(null);
  const nodes = useMemo(() => {
    const n = tier === "low" ? 8 : tier === "mobile" ? 12 : 18;
    const rand = mulberry32(1337 + n * 17);
    const pts = [];
    for (let i = 0; i < n; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 2.3,
          (rand() - 0.5) * 1.4,
          (rand() - 0.5) * 1.3,
        ),
      );
    }
    return pts;
  }, [tier]);

  const edges = useMemo(() => {
    const pairs = [];
    for (let i = 0; i < nodes.length; i++) {
      // connect to 2 nearest neighbors
      const d = nodes
        .map((p, j) => ({ j, dist: nodes[i].distanceToSquared(p) }))
        .filter((x) => x.j !== i)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);
      for (const x of d) pairs.push([i, x.j]);
    }
    return pairs;
  }, [nodes]);

  const lineGeom = useMemo(() => {
    const positions = new Float32Array(edges.length * 2 * 3);
    let k = 0;
    for (const [a, b] of edges) {
      const pa = nodes[a];
      const pb = nodes[b];
      positions[k++] = pa.x;
      positions[k++] = pa.y;
      positions[k++] = pa.z;
      positions[k++] = pb.x;
      positions[k++] = pb.y;
      positions[k++] = pb.z;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return g;
  }, [edges, nodes]);

  const lineMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#67e8f9"),
        transparent: true,
        opacity: tier === "low" ? 0.18 : 0.24,
      }),
    [tier],
  );

  const nodeMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#05060a"),
        emissive: new THREE.Color("#a78bfa"),
        emissiveIntensity: tier === "low" ? 0.35 : 0.55,
        metalness: 0.4,
        roughness: 0.25,
      }),
    [tier],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const g = group.current;
    if (!g) return;
    g.rotation.y = t * 0.1;
    g.rotation.x = Math.sin(t * 0.25) * 0.06;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <lineSegments geometry={lineGeom} material={lineMat} />
      {nodes.map((p, i) => (
        <mesh key={i} position={p} material={nodeMat}>
          <sphereGeometry args={[tier === "low" ? 0.03 : 0.04, 18, 18]} />
        </mesh>
      ))}
    </group>
  );
}

function CoreSystem({ tier }) {
  const ref = useRef(null);
  const hover = useRef(false);
  const pulse = useRef(0);

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#0b1020"),
        roughness: 0.22,
        metalness: 0.6,
        transmission: 0.55,
        thickness: 0.8,
        clearcoat: 1,
        clearcoatRoughness: 0.2,
        emissive: new THREE.Color("#22d3ee"),
        emissiveIntensity: tier === "low" ? 0.25 : 0.42,
      }),
    [tier],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const m = ref.current;
    if (!m) return;
    m.rotation.y = t * 0.35;
    m.rotation.x = Math.sin(t * 0.3) * 0.12;
    m.position.y = Math.sin(t * 0.65) * (tier === "low" ? 0.03 : 0.06);

    pulse.current = Math.max(0, pulse.current - 0.02);
    const e = (tier === "low" ? 0.25 : 0.42) + (hover.current ? 0.18 : 0) + pulse.current * 0.35;
    mat.emissiveIntensity = THREE.MathUtils.lerp(mat.emissiveIntensity, e, 0.12);
    m.scale.setScalar(THREE.MathUtils.lerp(m.scale.x, 1 + pulse.current * 0.06, 0.2));
  });

  return (
    <mesh
      ref={ref}
      position={[0, 0.05, 0]}
      material={mat}
      onPointerOver={() => (hover.current = true)}
      onPointerOut={() => (hover.current = false)}
      onPointerDown={() => {
        pulse.current = Math.min(1, pulse.current + 0.9);
      }}
    >
      <icosahedronGeometry args={[0.42, tier === "low" ? 0 : 1]} />
    </mesh>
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
      <fog attach="fog" args={["#05060a", 2.8, low ? 9 : 12]} />

      <ambientLight intensity={low ? 0.32 : 0.42} />
      <pointLight position={[2.2, 1.3, 2.6]} intensity={low ? 10 : 16} color="#22d3ee" />
      <pointLight position={[-2.0, -1.0, 2.4]} intensity={low ? 9 : 14} color="#a78bfa" />
      <directionalLight position={[0.3, 2.6, 1.0]} intensity={low ? 0.28 : 0.42} />

      <AiNodeNetwork tier={tier} />
      <GlassPanels tier={tier} />
      <CoreSystem tier={tier} />
      <LabScanWow enabled={!mobile && !low} />
      <CameraRig tier={tier} />

      {!low && (
        <EffectComposer multisampling={mobile ? 0 : 2}>
          <Bloom
            intensity={mobile ? 0.45 : 0.65}
            luminanceThreshold={0.3}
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

