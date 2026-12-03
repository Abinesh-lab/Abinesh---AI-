import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CODE_LINES = [
  { tokens: [{ text: '// abinesh.dev — production stack', color: '#64748B' }] },
  {
    tokens: [
      { text: 'const ', color: '#C084FC' },
      { text: 'engineer ', color: '#93C5FD' },
      { text: '= ', color: '#E2E8F0' },
      { text: '{', color: '#FDE047' },
    ],
  },
  {
    tokens: [
      { text: '  name', color: '#7DD3FC' },
      { text: ': ', color: '#E2E8F0' },
      { text: "'Abinesh R'", color: '#86EFAC' },
      { text: ',', color: '#E2E8F0' },
    ],
  },
  {
    tokens: [
      { text: '  roles', color: '#7DD3FC' },
      { text: ': [', color: '#E2E8F0' },
      { text: "'Full Stack'", color: '#86EFAC' },
      { text: ', ', color: '#E2E8F0' },
      { text: "'Java'", color: '#86EFAC' },
      { text: '],', color: '#E2E8F0' },
    ],
  },
  {
    tokens: [
      { text: '  stack', color: '#7DD3FC' },
      { text: ': [', color: '#E2E8F0' },
      { text: "'React'", color: '#38BDF8' },
      { text: ', ', color: '#E2E8F0' },
      { text: "'Node'", color: '#34D399' },
      { text: ', ', color: '#E2E8F0' },
      { text: "'MongoDB'", color: '#4ADE80' },
      { text: '],', color: '#E2E8F0' },
    ],
  },
  {
    tokens: [
      { text: '  dataAI', color: '#7DD3FC' },
      { text: ': [', color: '#E2E8F0' },
      { text: "'OpenAI'", color: '#F472B6' },
      { text: ', ', color: '#E2E8F0' },
      { text: "'Power BI'", color: '#FBBF24' },
      { text: '],', color: '#E2E8F0' },
    ],
  },
  { tokens: [{ text: '};', color: '#FDE047' }] },
  { tokens: [{ text: '', color: '#E2E8F0' }] },
  {
    tokens: [
      { text: 'export async function ', color: '#C084FC' },
      { text: 'ship', color: '#60A5FA' },
      { text: '(vision) {', color: '#E2E8F0' },
    ],
  },
  {
    tokens: [
      { text: '  const ', color: '#C084FC' },
      { text: 'system ', color: '#93C5FD' },
      { text: '= ', color: '#E2E8F0' },
      { text: 'await ', color: '#C084FC' },
      { text: 'MERN.build(vision);', color: '#FDE68A' },
    ],
  },
  {
    tokens: [
      { text: '  return ', color: '#C084FC' },
      { text: 'AI.amplify(system);', color: '#86EFAC' },
    ],
  },
  { tokens: [{ text: '}', color: '#E2E8F0' }] },
];

function useAnimatedCodeTexture(reducedMotion) {
  const canvas = useMemo(() => {
    const el = document.createElement('canvas');
    el.width = 1024;
    el.height = 640;
    return el;
  }, []);

  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [canvas]);

  const stateRef = useRef({ charProgress: reducedMotion ? 999 : 0, lastRender: 0 });

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  const drawFrame = (elapsedTime) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#090B12');
    bgGrad.addColorStop(1, '#0F1322');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Ambient violet screen glow
    const glow = ctx.createRadialGradient(w * 0.72, h * 0.25, 24, w * 0.72, h * 0.25, 450);
    glow.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
    glow.addColorStop(0.5, 'rgba(56, 189, 248, 0.08)');
    glow.addColorStop(1, 'rgba(9, 11, 18, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = '#141827';
    ctx.fillRect(0, 0, w, 46);

    const dots = ['#FB7185', '#FBBF24', '#34D399'];
    dots.forEach((c, idx) => {
      ctx.beginPath();
      ctx.arc(28 + idx * 22, 23, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });

    ctx.fillStyle = '#0B0E17';
    ctx.beginPath();
    ctx.roundRect(115, 8, 225, 30, 8);
    ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.fillText('abinesh.profile.ts', 132, 28);

    ctx.fillStyle = 'rgba(139, 92, 246, 0.22)';
    ctx.beginPath();
    ctx.roundRect(w - 200, 10, 175, 26, 13);
    ctx.fill();
    ctx.fillStyle = '#C4B5FD';
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.fillText('MERN • JAVA • AI', w - 175, 28);

    // Left gutter
    ctx.fillStyle = '#070910';
    ctx.fillRect(0, 46, 56, h - 46);
    for (let i = 0; i < 4; i += 1) {
      ctx.fillStyle = i === 0 ? '#8B5CF6' : '#262C40';
      ctx.beginPath();
      ctx.roundRect(16, 72 + i * 44, 24, 24, 6);
      ctx.fill();
    }

    const totalChars = CODE_LINES.reduce(
      (sum, line) => sum + line.tokens.reduce((s, t) => s + t.text.length, 0),
      0
    );

    if (!reducedMotion) {
      const cycle = (elapsedTime * 22) % (totalChars + 55);
      stateRef.current.charProgress = Math.min(totalChars, Math.floor(cycle));
    }

    let remaining = stateRef.current.charProgress;
    const startX = 112;
    const startY = 92;
    const lineHeight = 32;
    ctx.font = '500 19px "JetBrains Mono", monospace';

    let cursorX = startX;
    let cursorY = startY;

    CODE_LINES.forEach((line, lineIdx) => {
      const y = startY + lineIdx * lineHeight;
      ctx.fillStyle = '#475569';
      ctx.fillText(String(lineIdx + 1).padStart(2, '0'), 72, y);

      let x = startX;
      line.tokens.forEach((token) => {
        if (remaining <= 0) return;
        const sliceLen = Math.min(token.text.length, remaining);
        const visibleText = token.text.slice(0, sliceLen);
        ctx.fillStyle = token.color;
        ctx.fillText(visibleText, x, y);
        x += ctx.measureText(visibleText).width;
        remaining -= sliceLen;
        cursorX = x;
        cursorY = y;
      });
    });

    if (reducedMotion || Math.floor(elapsedTime * 2.4) % 2 === 0) {
      ctx.fillStyle = '#A78BFA';
      ctx.fillRect(cursorX + 3, cursorY - 17, 10, 22);
    }

    // Bottom Terminal
    ctx.fillStyle = '#06080E';
    ctx.fillRect(56, h - 122, w - 56, 122);
    ctx.fillStyle = '#1E2438';
    ctx.fillRect(56, h - 122, w - 56, 2);

    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';
    ctx.fillText('TERMINAL', 80, h - 94);

    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillStyle = '#34D399';
    ctx.fillText('✓ MongoDB + Express API ready', 80, h - 62);
    ctx.fillStyle = '#C4B5FD';
    ctx.fillText('▸ Interactive 3D Developer Portfolio Active', 80, h - 32);

    texture.needsUpdate = true;
  };

  useEffect(() => {
    drawFrame(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const now = clock.getElapsedTime();
    if (now - stateRef.current.lastRender > 0.07) {
      stateRef.current.lastRender = now;
      drawFrame(now);
    }
  });

  return texture;
}

const FLOATING_TECH_BADGES = [
  { label: 'React', short: '⚛', color: '#38BDF8', border: 'rgba(56, 189, 248, 0.45)', pos: [-2.45, 1.35, 0.35], speed: 1.1 },
  { label: 'JavaScript', short: 'JS', color: '#FBBF24', border: 'rgba(251, 191, 36, 0.45)', pos: [2.45, 1.45, 0.2], speed: 1.3 },
  { label: 'Java', short: 'JV', color: '#FB923C', border: 'rgba(251, 146, 60, 0.45)', pos: [-2.65, -0.05, 0.75], speed: 0.95 },
  { label: 'Node.js', short: 'N', color: '#34D399', border: 'rgba(52, 211, 153, 0.45)', pos: [2.6, 0.1, 0.65], speed: 1.2 },
  { label: 'MongoDB', short: 'DB', color: '#4ADE80', border: 'rgba(74, 222, 128, 0.45)', pos: [-1.85, -1.2, 0.95], speed: 1.05 },
  { label: 'Python', short: 'PY', color: '#60A5FA', border: 'rgba(96, 165, 250, 0.45)', pos: [1.95, -1.1, 0.9], speed: 1.15 },
  { label: 'GitHub', short: 'GH', color: '#E2E8F0', border: 'rgba(226, 232, 240, 0.35)', pos: [0.05, 1.95, -0.35], speed: 0.9 },
];

function TechBadge3D({ item, reducedMotion }) {
  const groupRef = useRef();

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 96;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, 256, 96);

      // Dark smoked glass badge
      ctx.fillStyle = 'rgba(15, 18, 30, 0.94)';
      ctx.beginPath();
      ctx.roundRect(6, 6, 244, 84, 22);
      ctx.fill();

      ctx.strokeStyle = item.border;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Inner accent tile
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.roundRect(18, 18, 60, 60, 14);
      ctx.fill();

      ctx.fillStyle = item.color;
      ctx.font = '800 26px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.short, 48, 49);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '700 24px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.label, 92, 50);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [item]);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime() * item.speed;
    groupRef.current.position.y = item.pos[1] + Math.sin(t + item.pos[0]) * 0.14;
    groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.14;
  });

  return (
    <group ref={groupRef} position={item.pos}>
      <mesh>
        <planeGeometry args={[1.08, 0.41]} />
        <meshBasicMaterial map={texture} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function LaptopModel({ mouseRef, reducedMotion }) {
  const rootRef = useRef();
  const { viewport } = useThree();
  const screenTexture = useAnimatedCodeTexture(reducedMotion);

  const responsiveScale = useMemo(() => {
    if (viewport.width < 4.5) return 0.72;
    if (viewport.width < 6.5) return 0.86;
    return 1;
  }, [viewport.width]);

  const keys = useMemo(() => {
    const result = [];
    const rows = 5;
    const cols = 14;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        if (r === 4 && c >= 4 && c <= 9) {
          if (c === 4) {
            result.push({ x: -0.98 + 6.5 * 0.15, z: -0.45 + r * 0.14, w: 0.84 });
          }
          continue;
        }
        result.push({ x: -0.98 + c * 0.15, z: -0.45 + r * 0.14, w: 0.125 });
      }
    }
    return result;
  }, []);

  useFrame(({ clock }) => {
    if (!rootRef.current) return;
    const t = clock.getElapsedTime();

    const baseRotY = reducedMotion ? -0.22 : -0.22 + Math.sin(t * 0.55) * 0.12;
    const baseRotX = reducedMotion ? 0.18 : 0.18 + Math.cos(t * 0.45) * 0.04;

    const targetY = baseRotY + mouseRef.current.x * 0.36;
    const targetX = baseRotX - mouseRef.current.y * 0.22;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetY, 0.08);
    rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetX, 0.08);

    if (!reducedMotion) {
      rootRef.current.position.y = Math.sin(t * 1.15) * 0.09 - 0.18;
    }
  });

  // Space-black anodized aluminum
  const chassisProps = {
    color: '#222738',
    metalness: 0.82,
    roughness: 0.25,
  };

  return (
    <group scale={responsiveScale}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.08}
        floatIntensity={reducedMotion ? 0 : 0.22}
      >
        <group ref={rootRef} position={[0, -0.18, 0]}>
          {/* Base Chassis */}
          <RoundedBox args={[2.6, 0.09, 1.75]} radius={0.04} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial {...chassisProps} />
          </RoundedBox>

          {/* Subtle Backlit Keyboard Well */}
          <RoundedBox args={[2.22, 0.02, 0.82]} radius={0.01} position={[0, 0.042, -0.22]}>
            <meshStandardMaterial
              color="#0D101B"
              emissive="#6D28D9"
              emissiveIntensity={0.28}
              roughness={0.5}
              metalness={0.3}
            />
          </RoundedBox>

          {/* Keycaps */}
          <group position={[0, 0.056, -0.04]}>
            {keys.map((k, idx) => (
              <mesh key={idx} position={[k.x, 0, k.z]}>
                <boxGeometry args={[k.w, 0.018, 0.11]} />
                <meshStandardMaterial color="#171B29" roughness={0.4} metalness={0.25} />
              </mesh>
            ))}
          </group>

          {/* Glass Trackpad */}
          <RoundedBox args={[0.88, 0.012, 0.52]} radius={0.015} position={[0, 0.044, 0.5]}>
            <meshStandardMaterial color="#1B2030" metalness={0.65} roughness={0.18} />
          </RoundedBox>

          {/* Front Notch */}
          <mesh position={[0, 0.032, 0.865]}>
            <boxGeometry args={[0.42, 0.025, 0.04]} />
            <meshStandardMaterial color="#383F56" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Hinge */}
          <mesh position={[0, 0.055, -0.84]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.036, 0.036, 2.05, 20]} />
            <meshStandardMaterial color="#11141F" metalness={0.6} roughness={0.35} />
          </mesh>

          {/* Display Lid */}
          <group position={[0, 0.06, -0.85]} rotation={[-0.26, 0, 0]}>
            <RoundedBox
              args={[2.6, 1.66, 0.055]}
              radius={0.035}
              smoothness={4}
              position={[0, 0.83, 0]}
              castShadow
            >
              <meshStandardMaterial {...chassisProps} />
            </RoundedBox>

            {/* Luminous Lid Emblem */}
            <mesh position={[0, 0.84, -0.03]}>
              <circleGeometry args={[0.12, 32]} />
              <meshStandardMaterial
                color="#8B5CF6"
                emissive="#8B5CF6"
                emissiveIntensity={0.65}
                metalness={0.4}
                roughness={0.2}
              />
            </mesh>

            {/* Dark Bezel */}
            <RoundedBox args={[2.48, 1.54, 0.012]} radius={0.02} position={[0, 0.83, 0.028]}>
              <meshStandardMaterial color="#05070C" roughness={0.2} metalness={0.3} />
            </RoundedBox>

            {/* Live Code Screen */}
            <mesh position={[0, 0.83, 0.036]}>
              <planeGeometry args={[2.38, 1.44]} />
              <meshBasicMaterial map={screenTexture} toneMapped={false} />
            </mesh>

            {/* Webcam LED */}
            <mesh position={[0, 1.56, 0.036]}>
              <circleGeometry args={[0.015, 16]} />
              <meshBasicMaterial color="#38BDF8" />
            </mesh>
          </group>
        </group>
      </Float>

      {FLOATING_TECH_BADGES.map((badge) => (
        <TechBadge3D key={badge.label} item={badge} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function LaptopFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center p-6">
      <div className="dark-surface rounded-2xl p-6 max-w-md w-full border border-white/10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-xs font-mono text-slate-400">abinesh.profile.ts</span>
        </div>
        <pre className="font-mono text-xs sm:text-sm leading-relaxed text-violet-200 overflow-x-auto">
{`const engineer = {
  name: 'Abinesh R',
  roles: ['Full Stack', 'Java'],
  stack: ['React', 'Node', 'MongoDB'],
  dataAI: ['OpenAI', 'Power BI'],
};`}
        </pre>
      </div>
    </div>
  );
}

export default function Laptop3D() {
  const prefersReduced = usePrefersReducedMotion();
  const mouseRef = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handlePointerLeave = () => {
    mouseRef.current.x = 0;
    mouseRef.current.y = 0;
  };

  if (!webglSupported) {
    return <LaptopFallback />;
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] select-none"
      aria-label="Interactive 3D developer laptop displaying live code and floating technology badges"
    >
      {/* Ambient studio violet/cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-violet-600/25 via-indigo-500/15 to-sky-500/20 blur-3xl"
      />

      <WebGLErrorBoundary fallback={<LaptopFallback />}>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.85, 5.4], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight position={[4, 6, 5]} intensity={1.5} color="#E2E8F0" castShadow shadow-mapSize={512} />
          <pointLight position={[-4, 2, 3]} intensity={1.2} color="#8B5CF6" />
          <pointLight position={[3, -1, 4]} intensity={0.8} color="#38BDF8" />

          <Environment resolution={128}>
            <group rotation={[-Math.PI / 3, 0, 1]}>
              <Lightformer form="rect" intensity={2.2} position={[0, 5, -9]} scale={[10, 5, 1]} color="#F8FAFC" />
              <Lightformer form="rect" intensity={1.9} position={[-5, 2, 4]} scale={[6, 4, 1]} color="#8B5CF6" />
              <Lightformer form="rect" intensity={1.6} position={[5, 3, 3]} scale={[6, 4, 1]} color="#38BDF8" />
            </group>
          </Environment>

          <Suspense fallback={null}>
            <LaptopModel mouseRef={mouseRef} reducedMotion={prefersReduced} />
            <ContactShadows
              position={[0, -1.35, 0]}
              opacity={0.55}
              scale={9}
              blur={2.4}
              far={4}
              color="#4C1D95"
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
