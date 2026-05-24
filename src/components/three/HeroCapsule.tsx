"use client";
import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ─── Two-tone capsule mesh ─── */
function CapsuleMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const rotTarget = useRef({ x: 0, y: 0 });

  /* Build geometry once with vertex colours baked in.
     CapsuleGeometry is vertical; we rotate the mesh -90° on Z
     so the pill lies horizontal. After the rotation bake, local
     position.x runs along the pill's long axis:
       x > 0  →  right cap (white)
       x < 0  →  left cap  (brand green #237A3B) */
  const geometry = useMemo(() => {
    const geo = new THREE.CapsuleGeometry(0.52, 1.3, 10, 48);

    const pos = geo.attributes.position.array as Float32Array;
    const colors = new Float32Array(pos.length);

    /* Green: #237A3B → (0.137, 0.478, 0.231)
       White: #FFFFFF  → (1.000, 1.000, 1.000) */
    for (let i = 0; i < pos.length; i += 3) {
      /* pos.y is the long axis on the un-rotated vertical capsule.
         We'll bake colors here then rotate the mesh via JSX. */
      const y = pos[i + 1];
      /* 0 = green end (bottom), 1 = white end (top) */
      const t = THREE.MathUtils.smoothstep(y, -0.08, 0.08);
      colors[i]     = t * 1.0 + (1 - t) * 0.137; // R
      colors[i + 1] = t * 1.0 + (1 - t) * 0.478; // G
      colors[i + 2] = t * 1.0 + (1 - t) * 0.231; // B
    }

    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  /* Mouse parallax */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();

    /* Float */
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.06;
    /* Slow spin */
    groupRef.current.rotation.y += 0.004;

    /* Mouse tilt — very subtle */
    rotTarget.current.x += (mouse.current.y * 0.25 - rotTarget.current.x) * 0.04;
    rotTarget.current.y += (mouse.current.x * 0.25 - rotTarget.current.y) * 0.04;
    groupRef.current.rotation.x = rotTarget.current.x;
  });

  return (
    <group ref={groupRef}>
      {/* Rotate so pill is horizontal; Z:-90deg tilts the top toward –X */}
      <mesh geometry={geometry} rotation={[0, 0, -Math.PI / 2]}>
        <meshPhysicalMaterial
          vertexColors
          roughness={0.08}
          metalness={0.04}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.6}
        />
      </mesh>
    </group>
  );
}

/* ─── Canvas wrapper ─── */
export default function HeroCapsule() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ width: "100%", height: "100%", pointerEvents: "none" }}
    >
      <ambientLight intensity={0.55} />
      {/* Warm key light from top-right */}
      <directionalLight position={[4, 5, 3]} intensity={1.6} color="#FFFCF0" />
      {/* Soft green fill from bottom-left */}
      <pointLight position={[-3, -2, 2]} intensity={1.0} color="#237A3B" />
      {/* Subtle rim from behind */}
      <pointLight position={[0, 2, -3]} intensity={0.4} color="#C8F0D5" />
      <CapsuleMesh />
    </Canvas>
  );
}
