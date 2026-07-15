import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Sparkles } from "@react-three/drei";
import { useEffect, useRef, useState, type ComponentRef } from "react";
import type { Mesh, Group } from "three";

/**
 * Live 3D hero â€” pointer + touch responsive.
 * The whole scene tilts toward the pointer; the central knot distorts
 * more on press/tap. Falls back gracefully when WebGL is unavailable.
 */
export default function Hero3DScene() {
  const [webglOk, setWebglOk] = useState(true);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl2") || c.getContext("webgl");
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (!webglOk) {
    return (
      <div className="grid h-full w-full place-items-center p-6 text-center text-xs text-muted-foreground">
        WebGL isn't available on this device â€” the rest of the site still works.
      </div>
    );
  }

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "none" }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#38bdf8" />
      <directionalLight position={[-5, -3, 2]} intensity={0.8} color="#a3e635" />
      <Interactive>
        <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
          <Knot />
        </Float>
        <Sparkles
          count={80}
          scale={[6, 6, 4]}
          size={2.4}
          speed={0.35}
          color="#a3e635"
          opacity={0.7}
        />
        <Sparkles
          count={60}
          scale={[5, 5, 3]}
          size={1.6}
          speed={0.5}
          color="#38bdf8"
          opacity={0.6}
        />
      </Interactive>
      <Environment preset="city" />
    </Canvas>
  );
}

/** Wraps children in a group that tilts + zooms toward the pointer/touch. */
function Interactive({ children }: { children: React.ReactNode }) {
  const group = useRef<Group>(null!);
  const { size, gl } = useThree();
  const target = useRef({ x: 0, y: 0, press: 0 });

  useEffect(() => {
    const el = gl.domElement;
    const rect = () => el.getBoundingClientRect();

    const setFromClient = (cx: number, cy: number) => {
      const r = rect();
      target.current.x = ((cx - r.left) / r.width) * 2 - 1;
      target.current.y = -(((cy - r.top) / r.height) * 2 - 1);
    };

    const onMove = (e: PointerEvent) => setFromClient(e.clientX, e.clientY);
    const onDown = (e: PointerEvent) => {
      target.current.press = 1;
      setFromClient(e.clientX, e.clientY);
      (e.target as Element).setPointerCapture?.(e.pointerId);
    };
    const onUp = () => {
      target.current.press = 0;
    };
    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
      target.current.press = 0;
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [gl, size]);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const t = target.current;
    // Smooth ease toward pointer position.
    const k = 1 - Math.pow(0.001, dt);
    g.rotation.y += (t.x * 0.7 - g.rotation.y) * k;
    g.rotation.x += (-t.y * 0.5 - g.rotation.x) * k;
    const targetScale = 1 + t.press * 0.08;
    g.scale.x += (targetScale - g.scale.x) * k;
    g.scale.y = g.scale.z = g.scale.x;
  });

  return <group ref={group}>{children}</group>;
}

function Knot() {
  const mesh = useRef<Mesh>(null!);
  // Ref to the distort material so we can nudge distortion on press.
  const mat = useRef<ComponentRef<typeof MeshDistortMaterial>>(null);
  const pressed = useRef(0);

  useEffect(() => {
    const down = () => (pressed.current = 1);
    const up = () => (pressed.current = 0);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  useFrame((_, dt) => {
    if (mesh.current) mesh.current.rotation.z += dt * 0.15;
    if (mat.current) {
      const goal = 0.35 + pressed.current * 0.35;
      mat.current.distort += (goal - mat.current.distort) * (1 - Math.pow(0.001, dt));
    }
  });

  return (
    <mesh ref={mesh} castShadow receiveShadow>
      <torusKnotGeometry args={[1.05, 0.36, 220, 40]} />
      <MeshDistortMaterial
        ref={mat}
        color="#38bdf8"
        emissive="#0b3a5a"
        emissiveIntensity={0.4}
        metalness={0.6}
        roughness={0.15}
        distort={0.35}
        speed={2.2}
      />
    </mesh>
  );
}
