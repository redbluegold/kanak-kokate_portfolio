import { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  FileBadge,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';
import { JIGSAW_TILES, PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import JigsawCard from './JigsawCard';
import TileModal from './TileModal';
import { useOrbitTilt, WireframeOrbitLayer } from './WireframeOrbit';

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  substack: BookOpen,
  instagram: Instagram,
  duolingo: Globe,
  email: Mail,
};

function HeadlineMask({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function MagneticWrapper({ children, className = '' }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 300, damping: 20 });
  const sy = useSpring(my, { stiffness: 300, damping: 20 });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 8);
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 8);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ x: sx, y: sy }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* Full-width 6-node Knowledge Graph with animated light pulses */
function KnowledgeGraph({ smoothX, smoothY }) {
  const nx = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const ny = useTransform(smoothY, [-0.5, 0.5], [-4, 4]);

  const nodes = [
    { cx: 24, cy: 36, r: 4, fill: '#29C8FF', label: 'NOTES' },
    { cx: 74, cy: 16, r: 3.5, fill: '#FFFFFF' },
    { cx: 118, cy: 34, r: 4.5, fill: '#FFFFFF', label: 'GRAPH' },
    { cx: 162, cy: 18, r: 3.5, fill: '#29C8FF' },
    { cx: 196, cy: 40, r: 3.5, fill: '#FFFFFF' },
    { cx: 236, cy: 20, r: 4.5, fill: '#26E6A0', label: 'PLAN' },
  ];

  return (
    <svg viewBox="0 0 260 54" className="h-12 w-full overflow-visible" aria-hidden="true">
      {/* Edges */}
      <path
        d="M 24 36 L 74 16 L 118 34 L 162 18 L 236 20 M 118 34 L 196 40 L 236 20"
        fill="none"
        stroke="rgba(41,200,255,0.35)"
        strokeWidth="1.25"
      />
      {/* Traveling light pulses */}
      <circle r="2.2" fill="#29C8FF">
        <animateMotion
          dur="3.4s"
          repeatCount="indefinite"
          path="M 24 36 L 74 16 L 118 34 L 162 18 L 236 20"
        />
      </circle>
      <circle r="2" fill="#26E6A0">
        <animateMotion
          dur="4.2s"
          repeatCount="indefinite"
          path="M 24 36 L 118 34 L 196 40 L 236 20"
        />
      </circle>
      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <motion.circle cx={n.cx} cy={n.cy} r={n.r} fill={n.fill} style={{ x: nx, y: ny }} />
          {n.label && (
            <text
              x={n.cx}
              y={51}
              textAnchor="middle"
              fill="rgba(255,255,255,0.55)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="7"
              fontWeight="700"
            >
              {n.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

/* Wireframe Polyhedron / Icosahedron rotating with horizontal mouse movement */
function RotatingPolyhedron({ smoothX }) {
  const rotate = useTransform(smoothX, [-0.5, 0.5], [-45, 45]);
  return (
    <motion.svg
      viewBox="0 0 72 72"
      style={{ rotate }}
      className="pointer-events-none h-16 w-16 shrink-0 will-change-transform xl:h-20 xl:w-20"
      aria-hidden="true"
    >
      <polygon
        points="36,4 64,20 64,52 36,68 8,52 8,20"
        fill="none"
        stroke="rgba(6,6,9,0.55)"
        strokeWidth="1.75"
      />
      <polygon
        points="36,14 54,46 18,46"
        fill="none"
        stroke="rgba(6,6,9,0.45)"
        strokeWidth="1.4"
      />
      <line x1="36" y1="4" x2="36" y2="14" stroke="rgba(6,6,9,0.4)" strokeWidth="1.2" />
      <line x1="64" y1="20" x2="54" y2="46" stroke="rgba(6,6,9,0.4)" strokeWidth="1.2" />
      <line x1="8" y1="20" x2="18" y2="46" stroke="rgba(6,6,9,0.4)" strokeWidth="1.2" />
      <line x1="8" y1="52" x2="54" y2="46" stroke="rgba(6,6,9,0.3)" strokeWidth="1.1" />
      <line x1="64" y1="52" x2="18" y2="46" stroke="rgba(6,6,9,0.3)" strokeWidth="1.1" />
    </motion.svg>
  );
}

function SakalSpotlight({ pointerPx, pointerPy }) {
  const spotBg = useMotionTemplate`radial-gradient(260px circle at ${pointerPx}px ${pointerPy}px, rgba(255,255,255,0.22), transparent 70%)`;
  return (
    <motion.div
      aria-hidden="true"
      style={{ background: spotBg }}
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
    />
  );
}

function PuneClock() {
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeStr(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return <span>{timeStr} IST</span>;
}

export default function BentoHero({ onScrollToBeyond }) {
  const [selectedTile, setSelectedTile] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const topCountRef = useRef(null);
  const { rotateX: orbitRotateX, rotateY: orbitRotateY } = useOrbitTilt();

  useEffect(() => {
    const controls = animate(0, 10, {
      duration: 1.0,
      delay: 0.28,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (topCountRef.current) {
          topCountRef.current.textContent = String(Math.round(latest)).padStart(2, '0');
        }
      },
    });
    return () => controls.stop();
  }, []);

  const isDimmed = (id) => hoveredId !== null && hoveredId !== id;

  return (
    <section className="min-h-screen w-full bg-[#060609] p-3 lg:h-screen lg:overflow-hidden">
      <div className="grid h-full w-full grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-8">
        {/* 1. PROMPT WARS — col-span-3 row-span-3 (top-left) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.promptWars)}
          onHoverStart={() => setHoveredId('promptWars')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: -60, y: -40 }}
          delay={0.12}
          isDimmed={isDimmed('promptWars')}
          bracketColor="border-[#060609]/60"
          className="flex flex-col justify-between bg-[#29C8FF] p-4 text-left text-[#060609] lg:col-start-1 lg:col-span-3 lg:row-start-1 lg:row-span-3 lg:p-5"
        >
          {/* Architectural crosshair/target ring behind TOP 10 */}
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -left-4 h-36 w-36 opacity-[0.14]"
          >
            <circle cx="60" cy="60" r="46" fill="none" stroke="#060609" strokeWidth="1.5" />
            <circle cx="60" cy="60" r="28" fill="none" stroke="#060609" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="60" y1="4" x2="60" y2="116" stroke="#060609" strokeWidth="1" />
            <line x1="4" y1="60" x2="116" y2="60" stroke="#060609" strokeWidth="1" />
          </svg>

          <div className="relative z-20 flex w-full items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#060609]/80">
              <Zap className="h-3.5 w-3.5 fill-[#060609] text-[#060609]" />
              Tech • 2026
            </span>
            <span
              onClick={(e) => {
                e.stopPropagation();
                setSelectedTile(JIGSAW_TILES.promptWars);
              }}
              className="inline-flex items-center gap-1 rounded-full bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#29C8FF] transition-transform hover:scale-105"
            >
              <FileBadge className="h-3 w-3" />
              Cert
            </span>
          </div>

          <div className="relative z-20 my-auto flex items-center justify-between gap-2 pt-1">
            <div>
              <HeadlineMask delay={0.22}>
                <p
                  style={{ fontSize: 'clamp(4.2rem, 6.2vw, 6.8rem)' }}
                  className="font-anton uppercase leading-[0.86] tracking-[-0.02em] text-[#060609]"
                >
                  TOP <span ref={topCountRef}>10</span>
                </p>
              </HeadlineMask>
              <p className="mt-1.5 font-mono text-xs font-bold text-[#060609]/85">
                Prompt Wars • DYPCOEI
              </p>
            </div>

            {/* Interactive 4x4 geometric pixel-grid */}
            <div className="grid shrink-0 grid-cols-4 gap-1" aria-hidden="true">
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-2 w-2 rounded-[1px] bg-[#060609]/20 transition-colors duration-700 hover:bg-[#060609] hover:duration-75"
                />
              ))}
            </div>
          </div>

          <div className="relative z-20 flex w-full items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#060609]/70">
              Antigravity
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#060609]/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </JigsawCard>

        {/* 2. SUBSTACK AUTHOR — col-span-5 row-span-2 (top-center) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.substack)}
          onHoverStart={() => setHoveredId('substack')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 0, y: -60 }}
          delay={0.16}
          isDimmed={isDimmed('substack')}
          bracketColor="border-[#060609]/50"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent, transparent 19px, rgba(6,6,9,0.08) 19px, rgba(6,6,9,0.08) 20px)',
          }}
          className="flex items-center justify-between gap-3 bg-[#FFFFFF] px-4 py-4 text-left text-[#060609] lg:col-start-4 lg:col-span-5 lg:row-start-1 lg:row-span-2 lg:px-5"
        >
          <div className="relative z-20 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#060609]/65">
                Writing
              </span>
              <span className="rounded border border-[#060609]/25 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#060609]/70">
                VOL. 01
              </span>
            </div>
            <HeadlineMask delay={0.26}>
              <h2
                style={{ fontSize: 'clamp(2.1rem, 2.8vw, 3.2rem)' }}
                className="mt-1 truncate font-serif leading-[0.92] tracking-[-0.02em] text-[#060609]"
              >
                Substack Author
              </h2>
            </HeadlineMask>
          </div>

          <div className="relative z-20 flex shrink-0 items-center gap-2.5">
            {/* Geometric fountain-pen nib vector icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none h-6 w-6 text-[#060609]/75"
            >
              <path
                d="M12 2L17 12L14 21H10L7 12L12 2Z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <line x1="12" y1="2" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="13" r="1.5" fill="currentColor" />
            </svg>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#060609] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Essays
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </JigsawCard>

        {/* 3. SAKAL KARANDAK — col-span-4 row-span-3 (top-right) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.sakalKarandak)}
          onHoverStart={() => setHoveredId('sakalKarandak')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 60, y: -40 }}
          delay={0.2}
          isDimmed={isDimmed('sakalKarandak')}
          bracketColor="border-white/75"
          className="flex justify-between bg-[#FF3D68] p-4 text-left text-[#FFFFFF] lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-3 lg:p-5"
        >
          {({ pointerPx, pointerPy }) => (
            <>
              <SakalSpotlight pointerPx={pointerPx} pointerPy={pointerPy} />
              {/* Theatre-ticket semicircular side notches */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -left-2.5 z-20 h-5 w-5 -translate-y-1/2 rounded-full bg-[#060609]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -right-2.5 z-20 h-5 w-5 -translate-y-1/2 rounded-full bg-[#060609]"
              />

              {/* Main ticket area */}
              <div className="relative z-20 flex flex-1 flex-col justify-between pr-3">
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-white/90">
                    Theatre • 2026
                  </span>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedTile(JIGSAW_TILES.sakalKarandak);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform hover:scale-105"
                  >
                    <FileBadge className="h-3 w-3" />
                    Cert
                  </span>
                </div>

                <div className="my-auto pt-1">
                  <HeadlineMask delay={0.3}>
                    <h2
                      style={{ fontSize: 'clamp(2.8rem, 4vw, 4.4rem)' }}
                      className="font-serif italic leading-[0.88] tracking-[-0.02em] text-white"
                    >
                      Sakal Karandak
                    </h2>
                  </HeadlineMask>
                  <p className="mt-2 font-mono text-xs font-medium text-white/95">
                    Acting Credits &amp; Certificate
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-wider text-white/85">
                    Stage Playbill
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>

              {/* Perforated dashed stub divider + vertical barcode strip */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-20 hidden flex-col items-center justify-between border-l-2 border-dashed border-white/35 pl-3 sm:flex"
              >
                <span className="font-mono text-[10px] font-bold tracking-widest text-white/80 [writing-mode:vertical-rl]">
                  SKL-2026
                </span>
                <svg viewBox="0 0 18 54" className="h-12 w-4 text-white/85">
                  <rect x="2" y="2" width="14" height="3" fill="currentColor" />
                  <rect x="2" y="8" width="14" height="1.5" fill="currentColor" />
                  <rect x="2" y="12" width="14" height="4" fill="currentColor" />
                  <rect x="2" y="19" width="14" height="1.5" fill="currentColor" />
                  <rect x="2" y="23" width="14" height="3" fill="currentColor" />
                  <rect x="2" y="29" width="14" height="2" fill="currentColor" />
                  <rect x="2" y="34" width="14" height="4.5" fill="currentColor" />
                  <rect x="2" y="42" width="14" height="2" fill="currentColor" />
                  <rect x="2" y="47" width="14" height="4" fill="currentColor" />
                </svg>
              </div>
            </>
          )}
        </JigsawCard>

        {/* 4. THE INVISIBLE AI STUDY ENGINE — col-span-3 row-span-3 (mid-left) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.studyEngine)}
          onHoverStart={() => setHoveredId('studyEngine')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: -60, y: 0 }}
          delay={0.24}
          isDimmed={isDimmed('studyEngine')}
          bracketColor="border-[#29C8FF]/80"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px)',
            backgroundSize: '14px 14px',
          }}
          className="flex flex-col justify-between border border-[#2A2D3D] bg-[#161822] p-4 text-left text-[#FFFFFF] lg:col-start-1 lg:col-span-3 lg:row-start-4 lg:row-span-3 lg:p-5"
        >
          {({ smoothX, smoothY }) => (
            <>
              <div className="relative z-20 flex w-full items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
                  DTIL Lab
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2A2D3D] bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-white">
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0.35, 1], scale: [1, 1.25, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-1.5 w-1.5 rounded-full bg-[#26E6A0]"
                  />
                  <span>In Progress</span>
                </span>
              </div>

              <div className="relative z-20 my-auto pt-1">
                <HeadlineMask delay={0.34}>
                  <h2
                    style={{ fontSize: 'clamp(1.35rem, 1.8vw, 2.1rem)' }}
                    className="font-mono font-bold leading-[1.08] tracking-[-0.03em] text-white"
                  >
                    The Invisible AI Study Engine
                    <motion.span
                      aria-hidden="true"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
                      className="text-[#29C8FF]"
                    >
                      _
                    </motion.span>
                  </h2>
                </HeadlineMask>
              </div>

              <div className="relative z-20 w-full pt-1">
                <KnowledgeGraph smoothX={smoothX} smoothY={smoothY} />
              </div>
            </>
          )}
        </JigsawCard>

        {/* 5. CENTER HERO — col-span-5 row-span-5 (Decluttered + 3-Layer Over/Under Orbiting Globe) */}
        <JigsawCard
          asButton={false}
          isCenter
          onHoverStart={() => setHoveredId('center')}
          onHoverEnd={() => setHoveredId(null)}
          delay={0}
          isDimmed={isDimmed('center')}
          bracketColor="border-white/75"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
          className="flex flex-col justify-between bg-[#5B52FF] p-4 text-[#FFFFFF] lg:col-start-4 lg:col-span-5 lg:row-start-3 lg:row-span-5 lg:p-5"
        >
          {/* Layer 1 (z-10) & Layer 3 (z-30): Full-Card Landscape Wireframe Globe + Wide Orbits */}
          <WireframeOrbitLayer layer="back" rotateX={orbitRotateX} rotateY={orbitRotateY} />
          <WireframeOrbitLayer layer="front" rotateX={orbitRotateX} rotateY={orbitRotateY} />

          {/* Top Corners Row: AGE 19 • PUNE (left) + ONLINE • BUILDING | IST (right) */}
          <div className="relative z-40 flex w-full items-center justify-between gap-2">
            <span className="rounded-full bg-[#1E1B4B] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
              Age {PROFILE.age} • {PROFILE.location}
            </span>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1E1B4B]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white">
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0.35, 1], scale: [1, 1.2, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2 w-2 rounded-full bg-[#26E6A0]"
              />
              <span>ONLINE • BUILDING</span>
              <span className="text-white/45">|</span>
              <PuneClock />
            </div>
          </div>

          {/* Layer 2 (z-20): Centered Kanak Kokate Typography */}
          <div className="relative z-20 my-auto py-2 text-center">
            <HeadlineMask delay={0.1}>
              <h1
                style={{
                  fontSize: 'clamp(4rem, 6vw, 6.8rem)',
                  textShadow: '0 6px 24px rgba(20, 16, 90, 0.38)',
                }}
                className="font-bricolage font-extrabold leading-[0.84] tracking-[-0.045em] text-white"
              >
                Kanak
                <br />
                Kokate
              </h1>
            </HeadlineMask>
            <p
              style={{ fontSize: 'clamp(0.85rem, 1.05vw, 1.05rem)' }}
              className="mt-3 font-mono font-semibold uppercase tracking-[0.22em] text-indigo-100"
            >
              {PROFILE.degree}
            </p>
          </div>

          {/* Subtle coordinate readout tucked above bottom bar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-5 bottom-14 z-20 font-mono text-[10px] font-semibold tracking-widest text-white/60"
          >
            18.7°N 73.6°E
          </span>

          {/* Full-Width Bottom Anchor Bar */}
          <div className="relative z-40 flex w-full items-center justify-between gap-3 rounded-2xl bg-[#1E1B4B] px-3.5 py-2.5">
            <p className="text-xs font-medium leading-snug text-white sm:text-[13px]">
              {PROFILE.bio}
            </p>
            <span className="shrink-0 rounded-full border border-white/20 bg-[#5B52FF]/40 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
              DYPCOEI
            </span>
          </div>
        </JigsawCard>

        {/* 6. ASPIRE LEADERS — col-span-2 row-span-3 (mid-right A) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.aspire)}
          onHoverStart={() => setHoveredId('aspire')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 40, y: 0 }}
          delay={0.28}
          isDimmed={isDimmed('aspire')}
          bracketColor="border-[#060609]/60"
          className="flex flex-col justify-between bg-[#FFCB2B] text-left text-[#060609] lg:col-start-9 lg:col-span-2 lg:row-start-4 lg:row-span-3"
        >
          {/* Oversized rising-chevron / compass emblem watermark */}
          <svg
            viewBox="0 0 80 80"
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 bottom-3 h-24 w-24 opacity-[0.16]"
          >
            <polygon points="40,8 70,58 52,58 40,36 28,58 10,58" fill="#060609" />
            <circle cx="40" cy="64" r="6" fill="#060609" />
          </svg>

          <div className="relative z-20 flex flex-1 flex-col justify-between p-4 lg:p-5">
            <div className="flex w-full items-center justify-between">
              <span className="rounded-full bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFCB2B]">
                COHORT 4
              </span>
              <Award className="h-4 w-4 text-[#060609]" />
            </div>

            <div className="my-auto pt-2">
              <HeadlineMask delay={0.38}>
                <h2
                  style={{ fontSize: 'clamp(1.5rem, 2vw, 2.3rem)' }}
                  className="font-bricolage font-extrabold leading-[0.92] tracking-[-0.03em] text-[#060609]"
                >
                  Aspire Leaders
                </h2>
              </HeadlineMask>
              <p className="mt-1.5 font-mono text-xs font-semibold text-[#060609]/80">
                2026 Global
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="h-2.5 w-full shrink-0"
            style={{
              backgroundImage:
                'conic-gradient(#060609 90deg, transparent 90deg 180deg, #060609 180deg 270deg, transparent 270deg)',
              backgroundSize: '10px 10px',
            }}
          />
        </JigsawCard>

        {/* 7. SCHOOL CAPTAIN — col-span-2 row-span-3 (mid-right B) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.schoolCaptain)}
          onHoverStart={() => setHoveredId('schoolCaptain')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 60, y: 0 }}
          delay={0.32}
          isDimmed={isDimmed('schoolCaptain')}
          bracketColor="border-[#060609]/50"
          className="flex flex-col justify-between bg-[#FFFFFF] p-4 pl-5 text-left text-[#060609] lg:col-start-11 lg:col-span-2 lg:row-start-4 lg:row-span-3 lg:p-5 lg:pl-6"
        >
          {/* Thin vertical accent stripe along left edge */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-1.5 bg-[#060609]"
          />

          {/* Leadership crest / star-chevron badge in bottom-right */}
          <svg
            viewBox="0 0 64 64"
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-16 w-16 opacity-[0.14]"
          >
            <path d="M32 6 L54 18 V36 C54 48 32 58 32 58 C32 58 10 48 10 36 V18 Z" fill="none" stroke="#060609" strokeWidth="3" />
            <polygon points="32,16 36,26 46,26 38,32 41,42 32,36 23,42 26,32 18,26 28,26" fill="#060609" />
          </svg>

          <div className="relative z-20 flex w-full items-center justify-between">
            <span className="rounded-full bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              10TH
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#060609]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <div className="relative z-20 my-auto pt-2">
            <HeadlineMask delay={0.42}>
              <h2
                style={{ fontSize: 'clamp(1.5rem, 2vw, 2.3rem)' }}
                className="font-bricolage font-extrabold leading-[0.92] tracking-[-0.03em] text-[#060609]"
              >
                School Captain
              </h2>
            </HeadlineMask>
            <p className="mt-1.5 font-mono text-xs font-semibold text-[#060609]/75">
              MUN Finalist
            </p>
          </div>

          <span className="relative z-20 font-mono text-xs font-bold uppercase tracking-wider text-[#060609]/70">
            8TH–10TH
          </span>
        </JigsawCard>

        {/* 8. IMO GOLD MEDALIST — col-span-3 row-span-2 (bottom-left) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.imoMedal)}
          onHoverStart={() => setHoveredId('imoMedal')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: -60, y: 40 }}
          delay={0.36}
          isDimmed={isDimmed('imoMedal')}
          bracketColor="border-[#060609]/60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(6,6,9,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,6,9,0.08) 1px, transparent 1px)',
            backgroundSize: '16px 16px',
          }}
          className="flex flex-col justify-between bg-[#26E6A0] p-4 text-left text-[#060609] lg:col-start-1 lg:col-span-3 lg:row-start-7 lg:row-span-2 lg:p-5"
        >
          {({ smoothX }) => (
            <>
              <div className="relative z-20 flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#060609] px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-[#26E6A0]">
                  <Trophy className="h-3 w-3" />
                  DISTRICT #1
                </span>
              </div>

              <div className="relative z-20 my-auto flex items-center justify-between gap-2 pt-1">
                <div>
                  <HeadlineMask delay={0.46}>
                    <p
                      style={{ fontSize: 'clamp(2.9rem, 4.2vw, 4.6rem)' }}
                      className="font-anton uppercase leading-[0.86] tracking-[-0.02em] text-[#060609]"
                    >
                      IMO GOLD
                    </p>
                  </HeadlineMask>
                  <p className="mt-1 font-mono text-xs font-bold text-[#060609]/80">
                    Math Olympiad
                  </p>
                </div>
                <RotatingPolyhedron smoothX={smoothX} />
              </div>
            </>
          )}
        </JigsawCard>

        {/* 9. LINKS DOCK — col-span-5 row-span-1 (bottom-center) */}
        <JigsawCard
          asButton={false}
          onHoverStart={() => setHoveredId('linksDock')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 0, y: 50 }}
          delay={0.4}
          isDimmed={isDimmed('linksDock')}
          bracketColor="border-[#29C8FF]/70"
          className="flex items-center justify-between gap-2 border border-[#2A2D3D] bg-[#161822] px-3 py-2 lg:col-start-4 lg:col-span-5 lg:row-start-8 lg:row-span-1"
        >
          <div className="relative z-20 flex flex-1 items-center gap-1.5">
            {SOCIAL_LINKS.map((item) => {
              const Icon = SOCIAL_ICON_MAP[item.key] || Globe;
              return (
                <MagneticWrapper key={item.name} className="flex-1">
                  <a
                    href={item.href}
                    target={item.key === 'email' ? undefined : '_blank'}
                    rel={item.key === 'email' ? undefined : 'noreferrer'}
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-9 w-full items-center justify-center rounded-xl border border-[#2A2D3D] bg-[#060609] text-white transition-colors hover:border-[#29C8FF] hover:text-[#29C8FF]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </MagneticWrapper>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onScrollToBeyond}
            className="relative z-20 hidden shrink-0 rounded-full border border-[#2A2D3D] bg-[#060609] px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white/85 transition-colors hover:border-[#29C8FF] hover:text-[#29C8FF] xl:inline-block"
          >
            BEYOND THE GRID ↓
          </button>
        </JigsawCard>

        {/* 10. STACK & LANGUAGES — col-span-4 row-span-2 (bottom-right) */}
        <JigsawCard
          onClick={() => setSelectedTile(JIGSAW_TILES.toolkit)}
          onHoverStart={() => setHoveredId('toolkit')}
          onHoverEnd={() => setHoveredId(null)}
          entryOffset={{ x: 60, y: 40 }}
          delay={0.44}
          isDimmed={isDimmed('toolkit')}
          bracketColor="border-[#29C8FF]/80"
          className="flex flex-col justify-between border border-[#2A2D3D] bg-[#161822] p-4 text-left text-[#FFFFFF] lg:col-start-9 lg:col-span-4 lg:row-start-7 lg:row-span-2 lg:p-5"
        >
          {/* Minimal circuit-trace corner SVG */}
          <svg
            viewBox="0 0 80 80"
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-16 w-16 opacity-[0.18]"
          >
            <path d="M10 70 H42 V44 H68" fill="none" stroke="#29C8FF" strokeWidth="1.5" />
            <circle cx="68" cy="44" r="3" fill="#29C8FF" />
            <path d="M26 70 V56 H54 V24" fill="none" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="54" cy="24" r="2.5" fill="#FFFFFF" />
          </svg>

          <div className="relative z-20 flex w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#FF3D68]" />
                <span className="h-2 w-2 rounded-full bg-[#FFCB2B]" />
                <span className="h-2 w-2 rounded-full bg-[#26E6A0]" />
              </div>
              <span className="font-mono text-xs font-bold tracking-wider text-white/75">
                ~/stack
              </span>
            </div>
            <Terminal className="h-4 w-4 text-[#29C8FF]" />
          </div>

          <div className="relative z-20 my-auto flex flex-wrap gap-1.5 pt-2">
            {JIGSAW_TILES.toolkit.pills.map((pill) => (
              <MagneticWrapper key={pill}>
                <span className="inline-block rounded-full border border-[#2A2D3D] bg-[#060609] px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-white/95 transition-colors hover:border-[#29C8FF] hover:text-[#29C8FF]">
                  {pill}
                </span>
              </MagneticWrapper>
            ))}
          </div>
        </JigsawCard>
      </div>

      <TileModal tile={selectedTile} onClose={() => setSelectedTile(null)} />
    </section>
  );
}
