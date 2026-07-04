'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import type { Group, Mesh } from 'three';
import { useLenis } from '@/lib/lenisContext';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

/**
 * DriftingRobot — a small 3D character that floats across the viewport as
 * the user scrolls. X oscillates as a sine wave so he drifts left↔right,
 * Y glides top→bottom with scroll progress. Non-blocking (pointer-events:
 * none on the wrapper). Fades out over the Progress section to avoid
 * competing with that section's own 3D robot.
 *
 * Component proximity: any element marked [data-robot-target] gets a
 * `.robot-near` class when the robot's viewport-Y overlaps it (see globals.css).
 */

// --- The robot mesh (low-poly, brand palette) --------------------------------
function RobotMesh({
  headLookRef,
}: {
  headLookRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const headRef = useRef<Group>(null);
  const leftArmRef = useRef<Mesh>(null);
  const rightArmRef = useRef<Mesh>(null);

  useFrame((state) => {
    // Head turns toward cursor
    if (headRef.current) {
      const targetY = headLookRef.current.x * 0.6;
      const targetX = -headLookRef.current.y * 0.35;
      headRef.current.rotation.y += (targetY - headRef.current.rotation.y) * 0.12;
      headRef.current.rotation.x += (targetX - headRef.current.rotation.x) * 0.12;
    }
    // Idle arm sway
    const t = state.clock.elapsedTime;
    if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 1.2) * 0.12;
    if (rightArmRef.current) rightArmRef.current.rotation.x = Math.cos(t * 1.2) * 0.12;
  });

  return (
    <group>
      {/* Body */}
      <mesh castShadow receiveShadow position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.45, 0.55, 0.7, 32]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.4} metalness={0.35} />
      </mesh>
      {/* Waist band */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.47, 0.47, 0.05, 32]} />
        <meshStandardMaterial color="#EDEAE3" roughness={0.6} metalness={0.1} />
      </mesh>
      {/* Head */}
      <group ref={headRef} position={[0, 0.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.55, 0.42, 0.5]} />
          <meshStandardMaterial color="#151515" roughness={0.3} metalness={0.45} />
        </mesh>
        {/* Eye panel */}
        <mesh position={[0, 0.02, 0.26]}>
          <boxGeometry args={[0.38, 0.14, 0.02]} />
          <meshStandardMaterial
            color="#EDEAE3"
            emissive="#EDEAE3"
            emissiveIntensity={0.3}
            roughness={0.25}
          />
        </mesh>
        <mesh position={[-0.08, 0.02, 0.275]}>
          <circleGeometry args={[0.025, 16]} />
          <meshStandardMaterial color="#0b0b0b" />
        </mesh>
        <mesh position={[0.08, 0.02, 0.275]}>
          <circleGeometry args={[0.025, 16]} />
          <meshStandardMaterial color="#0b0b0b" />
        </mesh>
        {/* Antenna */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.24, 8]} />
          <meshStandardMaterial color="#0b0b0b" />
        </mesh>
        <mesh position={[0, 0.46, 0]} castShadow>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color="#EDEAE3"
            emissive="#EDEAE3"
            emissiveIntensity={0.6}
            roughness={0.3}
          />
        </mesh>
      </group>
      {/* Arms */}
      <mesh ref={leftArmRef} position={[-0.5, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.5, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.5, 16]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.45} metalness={0.3} />
      </mesh>
    </group>
  );
}

// --- The wrapper that drifts the canvas across the viewport ------------------
export function SidebarRobot() {
  const lenis = useLenis();
  const reduced = usePrefersReducedMotion();
  const [isTouch, setIsTouch] = useState(false);
  const [progressActive, setProgressActive] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const currentPos = useRef({ x: 0, y: 0 }); // smoothed viewport pixel position
  const targetPos = useRef({ x: 0, y: 0 });  // scroll-derived target
  const headLookRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setIsTouch(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  // Cursor → head tracking
  useEffect(() => {
    if (reduced || isTouch) return;
    const onMove = (e: MouseEvent) => {
      headLookRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      headLookRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced, isTouch]);

  // Scroll drives the target X/Y; a rAF loop smooths currentPos toward it and
  // writes it to the wrapper's transform.
  useEffect(() => {
    if (reduced || isTouch) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const ROBOT_SIZE = 200; // must match the canvas size below
    const EDGE_PAD = 48;    // min distance from viewport edges

    const computeTargets = () => {
      const doc = document.documentElement;
      const scrollableHeight = doc.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;

      // S-curve X: oscillate across viewport width as scroll progresses.
      // 2.5 waves across the full page gives 5 "crossings" (left→right→left…)
      const waves = 2.5;
      const amplitude = (window.innerWidth - ROBOT_SIZE - EDGE_PAD * 2) / 2;
      const centerX = window.innerWidth / 2 - ROBOT_SIZE / 2;
      const xOffset = Math.sin(progress * Math.PI * 2 * waves) * amplitude;
      targetPos.current.x = centerX + xOffset;

      // Y: glide from top band to bottom band as scroll progresses
      const topY = 96;
      const bottomY = window.innerHeight - ROBOT_SIZE - 48;
      targetPos.current.y = topY + (bottomY - topY) * progress;

      // Viewport-Y for proximity detection (robot vertical center)
      const robotVpY = targetPos.current.y + ROBOT_SIZE / 2;

      // Proximity reveal — tag elements that overlap robot's Y band
      const targets = document.querySelectorAll<HTMLElement>('[data-robot-target]');
      const band = 160;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        if (Math.abs(elCenter - robotVpY) < band) el.classList.add('robot-near');
        else el.classList.remove('robot-near');
      });

      // Fade out when the Progress section (its own 3D robot) is center-stage
      const progSection = document.getElementById('progress-section');
      if (progSection) {
        const r = progSection.getBoundingClientRect();
        const active = r.top < window.innerHeight * 0.35 && r.bottom > window.innerHeight * 0.65;
        setProgressActive(active);
      }
    };

    // Smoothing rAF: lerp currentPos toward targetPos and write transform
    let rafId = 0;
    const tick = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.08;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.08;
      wrap.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    // Seed on mount (before first scroll event)
    computeTargets();
    currentPos.current = { ...targetPos.current };
    rafId = requestAnimationFrame(tick);

    // Recompute targets on scroll + resize
    if (lenis) lenis.on('scroll', computeTargets);
    else window.addEventListener('scroll', computeTargets, { passive: true });
    const onResize = () => computeTargets();
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (lenis) lenis.off('scroll', computeTargets);
      else window.removeEventListener('scroll', computeTargets);
      window.removeEventListener('resize', onResize);
    };
  }, [lenis, reduced, isTouch]);

  if (reduced || isTouch) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[45] transition-opacity duration-[800ms] ease-expo"
      style={{
        width: '200px',
        height: '200px',
        opacity: progressActive ? 0 : 1,
        willChange: 'transform, opacity',
      }}
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 3.4], fov: 32 }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3, 3, 3]} intensity={1.1} castShadow />
        <directionalLight position={[-2, 1, -2]} intensity={0.25} color="#ffffff" />
        <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.5}>
          <RobotMesh headLookRef={headLookRef} />
        </Float>
      </Canvas>
    </div>
  );
}
