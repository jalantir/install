import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { env } from "../env.js";

const still = env.reducedMotion;
const BASE_FOV = 30;
const CAM_Z = 10;

// 16:9보다 좁은 화면에서도 가로로 같은 범위가 보이게 화각을 맞춘다.
const fovFor = (aspect) => {
  const wide = 16 / 9;
  if (aspect >= wide) return BASE_FOV;
  return THREE.MathUtils.radToDeg(2 * Math.atan((Math.tan(THREE.MathUtils.degToRad(BASE_FOV / 2)) * wide) / aspect));
};

// ── 모양 ─────────────────────────────────────────────────────────
// 모서리가 둥근 원통(찰흙으로 빚은 느낌)
function puffyCylinder(r, h, bevel, seg = 48) {
  const pts = [new THREE.Vector2(0, -h / 2)];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const a = (-Math.PI / 2) + (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - bevel + Math.cos(a) * bevel, -h / 2 + bevel + Math.sin(a) * bevel));
  }
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    pts.push(new THREE.Vector2(r - bevel + Math.cos(a) * bevel, h / 2 - bevel + Math.sin(a) * bevel));
  }
  pts.push(new THREE.Vector2(0, h / 2));
  return new THREE.LatheGeometry(pts, seg);
}

// 가격표: 한쪽이 뾰족하고 구멍이 난 판
function tagGeometry() {
  const s = new THREE.Shape();
  const w = 0.62, h = 0.42, r = 0.14, tip = 0.42;
  s.moveTo(-w + tip, h);
  s.lineTo(w - r, h);
  s.quadraticCurveTo(w, h, w, h - r);
  s.lineTo(w, -h + r);
  s.quadraticCurveTo(w, -h, w - r, -h);
  s.lineTo(-w + tip, -h);
  s.quadraticCurveTo(-w + tip - 0.1, -h, -w + tip - 0.18, -h + 0.1);
  s.lineTo(-w - 0.08, -0.1);
  s.quadraticCurveTo(-w - 0.16, 0, -w - 0.08, 0.1);
  s.lineTo(-w + tip - 0.18, h - 0.1);
  s.quadraticCurveTo(-w + tip - 0.1, h, -w + tip, h);
  const hole = new THREE.Path();
  hole.absarc(-w + 0.3, 0, 0.09, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.09, bevelSegments: 8, curveSegments: 24 });
  g.center();
  return g;
}

function Clay({ color, ...rest }) {
  return <meshPhysicalMaterial color={color} roughness={0.42} clearcoat={0.35} clearcoatRoughness={0.45} {...rest} />;
}

const m = { castShadow: true, receiveShadow: true };

function Dumbbell({ color }) {
  return (
    <group rotation={[0, 0, 0.5]}>
      <mesh {...m} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.1, 0.9, 8, 24]} />
        <Clay color="#2b2b33" />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.52, 0, 0]}>
          <mesh {...m} scale={[0.2, 0.46, 0.46]}>
            <sphereGeometry args={[1, 40, 28]} />
            <Clay color={color} />
          </mesh>
          <mesh {...m} position={[s * 0.2, 0, 0]} scale={[0.14, 0.33, 0.33]}>
            <sphereGeometry args={[1, 40, 28]} />
            <Clay color={color} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Kettlebell({ color }) {
  return (
    <group>
      <mesh {...m} scale={[1, 0.92, 1]}>
        <sphereGeometry args={[0.52, 48, 32]} />
        <Clay color={color} />
      </mesh>
      <mesh {...m} position={[0, 0.5, 0]}>
        <torusGeometry args={[0.27, 0.085, 20, 48]} />
        <Clay color={color} />
      </mesh>
    </group>
  );
}

function Bubble({ color }) {
  const box = useMemo(() => new RoundedBoxGeometry(1.25, 0.86, 0.42, 10, 0.21), []);
  return (
    <group>
      <mesh {...m} geometry={box}>
        <Clay color={color} />
      </mesh>
      <mesh {...m} position={[-0.36, -0.46, 0]} rotation={[0, 0, 0.5]} scale={[0.2, 0.26, 0.16]}>
        <sphereGeometry args={[1, 24, 16]} />
        <Clay color={color} />
      </mesh>
      {[-0.3, 0, 0.3].map((x) => (
        <mesh key={x} position={[x, 0, 0.2]} scale={[1, 1, 0.5]}>
          <sphereGeometry args={[0.085, 24, 16]} />
          <Clay color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

function Mug({ color }) {
  const body = useMemo(() => puffyCylinder(0.42, 0.78, 0.12), []);
  return (
    <group rotation={[0.3, 0, -0.15]}>
      <mesh {...m} geometry={body}>
        <Clay color={color} />
      </mesh>
      <mesh position={[0, 0.375, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.31, 40]} />
        <Clay color="#3a2416" roughness={0.25} />
      </mesh>
      <mesh {...m} position={[0.47, 0, 0]}>
        <torusGeometry args={[0.2, 0.07, 18, 40]} />
        <Clay color={color} />
      </mesh>
    </group>
  );
}

function Tag({ color }) {
  const geo = useMemo(tagGeometry, []);
  return (
    <group rotation={[0, 0, -0.3]}>
      <mesh {...m} geometry={geo}>
        <Clay color={color} />
      </mesh>
    </group>
  );
}

function Calendar({ color }) {
  const body = useMemo(() => new RoundedBoxGeometry(0.95, 0.98, 0.34, 10, 0.16), []);
  const band = useMemo(() => new RoundedBoxGeometry(0.97, 0.34, 0.36, 10, 0.16), []);
  return (
    <group rotation={[0, 0, 0.16]}>
      <mesh {...m} geometry={body}>
        <Clay color="#ffffff" />
      </mesh>
      <mesh {...m} geometry={band} position={[0, 0.33, 0]}>
        <Clay color={color} />
      </mesh>
      {[-0.22, 0.22].map((x) => (
        <mesh key={x} {...m} position={[x, 0.5, 0]}>
          <capsuleGeometry args={[0.05, 0.14, 6, 16]} />
          <Clay color="#2b2b33" />
        </mesh>
      ))}
      {[[-0.24, 0.02], [0, 0.02], [0.24, 0.02], [-0.24, -0.24], [0, -0.24]].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.17]} scale={[1, 1, 0.4]}>
          <sphereGeometry args={[0.065, 20, 14]} />
          <Clay color={i === 3 ? color : "#d9d9de"} />
        </mesh>
      ))}
    </group>
  );
}

function Coin({ color }) {
  const body = useMemo(() => puffyCylinder(0.4, 0.16, 0.075), []);
  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh {...m} geometry={body}>
        <Clay color={color} />
      </mesh>
      <mesh position={[0, 0.082, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.24, 0.03, 12, 40]} />
        <Clay color={color} />
      </mesh>
    </group>
  );
}

// 물체들: [모양, 색, 제자리 x, y, z, 크기]
// 가운데 창(가로 약 ±2.3)의 양옆에 놓고, 일부는 창 뒤로 살짝 들어가게 둔다.
const PAGE_ITEMS = [
  { C: Dumbbell, color: "#ff3d8b", home: [-3.45, -1.75, 0.6], scale: 1.2, pose: [0.15, -0.25, 0] },
  { C: Kettlebell, color: "#17cf62", home: [-2.3, -0.4, -0.8], scale: 1.35, pose: [0.1, 0.4, -0.2] },
  { C: Bubble, color: "#2aa5ff", home: [-3.9, 0.55, -0.4], scale: 1.0, pose: [0.12, 0.5, -0.12] },
  { C: Coin, color: "#ff7a1a", home: [-4.45, -0.6, -0.2], scale: 0.75, pose: [0.1, 0.6, 0] },
  { C: Tag, color: "#f2e1ae", home: [3.0, -0.75, -0.3], scale: 1.1, pose: [0.15, -0.4, 0] },
  { C: Mug, color: "#ffd21f", home: [3.85, 0.45, -0.5], scale: 1.1, pose: [0.05, -0.5, 0.08] },
  { C: Calendar, color: "#8a6bff", home: [3.95, -1.95, 0.6], scale: 0.95, pose: [0.1, -0.45, 0.05] },
];

// 링크 미리보기 그림(1200x630)용 배치: 가운데 제목을 둘러싸고, 가장자리에서 살짝 잘리게 크게 둔다.
const OG_ITEMS = [
  { C: Dumbbell, color: "#ff3d8b", home: [-3.7, -1.55, 0.6], scale: 1.55, pose: [0.15, -0.25, 0] },
  { C: Kettlebell, color: "#17cf62", home: [-2.35, 1.75, -0.4], scale: 1.25, pose: [0.1, 0.4, -0.2] },
  { C: Bubble, color: "#2aa5ff", home: [-4.25, 0.75, -0.2], scale: 1.15, pose: [0.12, 0.5, -0.12] },
  { C: Coin, color: "#ff7a1a", home: [-1.1, -2.1, 0], scale: 0.85, pose: [0.1, 0.6, 0] },
  { C: Tag, color: "#f2e1ae", home: [2.2, -2.0, -0.2], scale: 1.05, pose: [0.15, -0.4, 0] },
  { C: Mug, color: "#ffd21f", home: [3.95, 1.0, -0.3], scale: 1.35, pose: [0.05, -0.5, 0.08] },
  { C: Calendar, color: "#8a6bff", home: [4.05, -1.45, 0.5], scale: 1.2, pose: [0.1, -0.45, 0.05] },
];
const ITEMS = env.og ? OG_ITEMS : PAGE_ITEMS;

/** 무중력으로 떠 있는 물체들. 마우스가 가까이 오면 밀려나고, 누르면 튕기며 돈다. */
function Floaters() {
  const refs = useRef([]);
  const { viewport } = useThree();
  const sim = useMemo(
    () =>
      ITEMS.map((it, i) => ({
        home: new THREE.Vector3(...it.home),
        // 가운데 창 뒤에서 튀어나오며 등장한다.
        pos: still ? new THREE.Vector3(...it.home) : new THREE.Vector3(it.home[0] * 0.15, -1.2, -2),
        vel: new THREE.Vector3(),
        spin: new THREE.Vector3(),
        turn: new THREE.Vector3(), // 잘 보이는 각도(pose)에서 벗어난 만큼
        grow: still ? 1 : 0,
        phase: i * 1.7,
        delay: 0.25 + i * 0.07,
      })),
    [],
  );
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.033);
    const t = state.clock.elapsedTime;
    const px = (state.pointer.x * viewport.width) / 2;
    const py = (state.pointer.y * viewport.height) / 2;
    sim.forEach((s, i) => {
      const g = refs.current[i];
      if (!g) return;
      const pose = ITEMS[i].pose;
      if (still) {
        g.position.copy(s.home);
        g.rotation.set(pose[0], pose[1], pose[2]);
        g.scale.setScalar(ITEMS[i].scale);
        return;
      }
      if (t < s.delay) return void g.scale.setScalar(0.0001);
      // 떠 있는 자리: 제자리 둘레를 천천히 맴돈다
      // 마우스 쪽으로 전체가 살짝 쏠린다. 앞에 있는 물체일수록 더 많이 움직여 깊이가 느껴진다.
      const depth = 0.1 + (s.home.z + 1) * 0.09;
      tmp.set(
        s.home.x + Math.sin(t * 0.5 + s.phase) * 0.09 + state.pointer.x * depth,
        s.home.y + Math.sin(t * 0.7 + s.phase * 1.3) * 0.14 + state.pointer.y * depth * 0.7,
        s.home.z,
      );
      // 제자리로 당기는 힘과 감쇠
      s.vel.x += ((tmp.x - s.pos.x) * 16 - s.vel.x * 4.2) * dt;
      s.vel.y += ((tmp.y - s.pos.y) * 16 - s.vel.y * 4.2) * dt;
      s.vel.z += ((tmp.z - s.pos.z) * 16 - s.vel.z * 4.2) * dt;
      // 마우스가 가까우면 밀어낸다
      const dx = s.pos.x - px, dy = s.pos.y - py;
      const d = Math.hypot(dx, dy);
      const R = 1.5;
      if (d < R && d > 0.001) {
        const f = (1 - d / R) ** 2 * 46;
        s.vel.x += (dx / d) * f * dt;
        s.vel.y += (dy / d) * f * dt;
        s.spin.z += (dx / d) * f * 0.25 * dt;
        s.spin.x += (dy / d) * f * 0.2 * dt;
      }
      s.pos.addScaledVector(s.vel, dt);
      s.grow += (1 - s.grow) * (1 - Math.exp(-7 * dt));
      // 회전: 잘 보이는 각도에서 천천히 흔들린다. 밀리거나 눌리면 돌았다가 그 각도로 돌아온다.
      s.spin.multiplyScalar(Math.exp(-1.8 * dt));
      s.turn.addScaledVector(s.spin, dt);
      s.turn.multiplyScalar(Math.exp(-1.3 * dt));
      g.rotation.set(
        pose[0] + s.turn.x + Math.sin(t * 0.55 + s.phase) * 0.14,
        pose[1] + s.turn.y + Math.sin(t * 0.4 + s.phase * 0.7) * 0.28,
        pose[2] + s.turn.z + Math.sin(t * 0.47 + s.phase * 1.9) * 0.08,
      );
      g.position.copy(s.pos);
      g.scale.setScalar(ITEMS[i].scale * s.grow);
    });
  });

  const kick = (i) => (e) => {
    e.stopPropagation();
    if (still) return;
    const s = sim[i];
    const dx = s.pos.x - e.point.x, dy = s.pos.y - e.point.y;
    const d = Math.hypot(dx, dy) || 1;
    s.vel.x += (dx / d) * 3 + (Math.random() - 0.5) * 2;
    s.vel.y += (dy / d) * 3 + 2.5;
    s.vel.z += 3.5;
    s.spin.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10);
  };
  const cursor = (v) => () => (document.body.style.cursor = v);

  return ITEMS.map(({ C, color, home, scale, pose }, i) => (
    <group
      key={i}
      ref={(g) => (refs.current[i] = g)}
      position={home}
      scale={scale}
      rotation={pose}
      onClick={kick(i)}
      onPointerOver={cursor("pointer")}
      onPointerOut={cursor("")}
    >
      <C color={color} />
    </group>
  ));
}

function Rig() {
  const { camera, size } = useThree();
  useEffect(() => {
    camera.fov = fovFor(size.width / size.height);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

/** 프레임이 떨어지면 해상도, 그다음 그림자 순서로 줄인다. 문구는 HTML이라 영향이 없다. */
function PerfGuard({ lightRef }) {
  const { setDpr } = useThree();
  const acc = useRef({ t: 0, n: 0, level: 0, warm: 0 });
  useFrame((_, dt) => {
    const a = acc.current;
    if (a.warm < 2) return void (a.warm += dt);
    a.t += dt;
    a.n += 1;
    if (a.n < 90) return;
    const avg = a.t / a.n;
    a.t = 0;
    a.n = 0;
    if (avg < 1 / 38 || a.level >= 2) return;
    a.level += 1;
    if (a.level === 1) setDpr(1);
    if (a.level === 2 && lightRef.current) lightRef.current.castShadow = false;
  });
  return null;
}

export default function Scene() {
  const lightRef = useRef();
  return (
    <div className="scene">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: BASE_FOV, near: 0.1, far: 40, position: [0, 0, CAM_Z] }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        // 글자와 버튼이 캔버스 위에 있으므로 마우스는 페이지 전체에서 받는다.
        eventSource={document.getElementById("root")}
        eventPrefix="client"
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.25;
        }}
      >
        <hemisphereLight args={["#ffffff", "#e9e4f2", 1.5]} />
        <ambientLight intensity={0.55} />
        <directionalLight
          ref={lightRef}
          position={[3.5, 6, 8]}
          intensity={2.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0005}
          shadow-normalBias={0.04}
          shadow-radius={6}
        >
          <orthographicCamera attach="shadow-camera" args={[-7, 7, 5, -5, 0.1, 30]} />
        </directionalLight>
        <directionalLight position={[-6, 2, -3]} intensity={1.1} color="#dfe8ff" />
        <Floaters />
        <Rig />
        <PerfGuard lightRef={lightRef} />
      </Canvas>
    </div>
  );
}
