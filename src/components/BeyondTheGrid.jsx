import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUp, ArrowUpRight, Paperclip, ShieldCheck } from 'lucide-react';
import { DOSSIERS } from '../data/dossierData';

const STACK_SPRING = {
  type: 'spring',
  stiffness: 240,
  damping: 28,
  mass: 0.85,
};

const HOVER_SPRING = {
  type: 'spring',
  stiffness: 320,
  damping: 26,
};

const PAGE_HOVER_SPRING = {
  type: 'spring',
  stiffness: 300,
  damping: 24,
};

function CardstockNoise({ opacity = 0.035 }) {
  const filterId = useId();
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
    >
      <filter id={filterId}>
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${filterId})`} />
    </svg>
  );
}

function TuckedPaperSheet({ page, index, accentBg, isFront, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false);
  const fanAngles = [-2.5, 0, 2.5];
  const baseRotate = fanAngles[index % 3];
  const leftPositions = ['left-[4%]', 'left-[34%]', 'left-[64%]'];

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (isFront) onSelect(page);
      }}
      initial={false}
      animate={{
        y: 0,
        rotate: baseRotate,
      }}
      whileHover={
        isFront
          ? {
              y: -32,
              rotate: 0,
              boxShadow: '0 -14px 28px rgba(0,0,0,0.34)',
              transition: PAGE_HOVER_SPRING,
            }
          : undefined
      }
      style={{
        boxShadow: '0 -6px 20px rgba(0,0,0,0.22)',
      }}
      className={`group/page absolute top-5 ${leftPositions[index]} z-20 flex h-[285px] w-[32%] flex-col justify-between overflow-hidden rounded-t-xl border border-[#D8D2C5] bg-[#FAF7F0] p-3 text-left text-[#0F1115] will-change-transform sm:p-4`}
    >
      <CardstockNoise opacity={0.04} />

      {/* Dog-ear fold in top-right */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-4 w-4 bg-[#E6E0D3]"
        style={{ clipPath: 'polygon(0 0, 100% 100%, 0 100%)' }}
      />

      <div className="relative z-10 flex w-full flex-col gap-1.5">
        <div className="flex items-center justify-between gap-1 pr-3">
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-[#060609]"
            style={{ backgroundColor: accentBg }}
          >
            {page.docId}
          </span>
          <Paperclip className="h-3 w-3 text-[#0F1115]/45" />
        </div>

        <h4 className="line-clamp-2 font-bricolage text-xs font-extrabold leading-tight text-[#0F1115] sm:text-sm md:text-base">
          {page.title}
        </h4>

        <p className="hidden line-clamp-2 text-[11px] leading-snug text-[#0F1115]/70 sm:block">
          {page.summary}
        </p>

        {/* Miniature proof print preview for Folder 04 */}
        {page.imageSrc && (
          <div className="mt-1 h-14 w-full overflow-hidden rounded-lg border border-[#D8D2C5] bg-[#EAE5D9] sm:h-16">
            {!imgFailed ? (
              <img
                src={page.imageSrc}
                alt={page.title}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[#0F1115]/50">
                <ShieldCheck className="h-4 w-4" />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Hover hint */}
      <span className="relative z-10 font-mono text-[9px] font-bold uppercase tracking-wider text-[#0F1115]/55 opacity-0 transition-opacity duration-200 group-hover/page:opacity-100">
        PULL OUT ↑
      </span>
    </motion.button>
  );
}

export default function BeyondTheGrid({ onBackToTop }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pulledPage, setPulledPage] = useState(null);
  const [sheetImgFailed, setSheetImgFailed] = useState(false);

  useEffect(() => {
    setSheetImgFailed(false);
  }, [pulledPage]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (pulledPage) {
        if (e.key === 'Escape') setPulledPage(null);
        return;
      }
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

      if (e.key >= '1' && e.key <= '4') {
        setActiveIndex(Number(e.key) - 1);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % DOSSIERS.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + DOSSIERS.length) % DOSSIERS.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pulledPage]);

  const total = DOSSIERS.length;

  return (
    <section
      id="beyond-the-grid"
      className="w-full border-t border-[#2A2D3D] bg-[#060609] px-3 pt-14 pb-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#29C8FF]">
              Physical Dossiers • Pull Out Any Page
            </span>
            <h2 className="mt-1 font-bricolage text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              BEYOND THE GRID
            </h2>
          </div>

          <p className="font-mono text-xs text-white/55">
            Keys 1–4 or ← / → to switch • Click page to pull out
          </p>
        </div>

        {/* Fixed-Height Physical Folder Stage (600px desktop, 490px mobile) */}
        <div className="relative h-[490px] w-full md:h-[600px]">
          {DOSSIERS.map((dossier, idx) => {
            const stackPos = (idx - activeIndex + total) % total;
            const isFront = stackPos === 0;
            const isHovered = !isFront && hoveredIndex === idx;

            const stepY = 44;
            const baseY = -(stackPos * stepY);
            const targetY = isHovered ? baseY - 18 : baseY;
            const baseScale = 1 - stackPos * 0.018;
            const targetScale = isHovered ? baseScale + 0.01 : baseScale;
            const zIndex = (total - stackPos) * 10;

            return (
              <motion.div
                key={dossier.id}
                style={{
                  zIndex,
                  transformOrigin: 'bottom center',
                }}
                initial={false}
                animate={{
                  y: targetY,
                  scale: targetScale,
                  opacity: 1, // Never dim or wash out inactive tabs!
                }}
                transition={isHovered ? HOVER_SPRING : STACK_SPRING}
                className="absolute inset-x-0 bottom-0 will-change-transform"
              >
                {/* LAYER 1: Hanging-File Staggered Top Tab (0%, 25%, 50%, 75%, w-[24%]) */}
                <div className="pointer-events-none relative h-12 w-full">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{
                      left: `${idx * 25}%`,
                      backgroundColor: dossier.bg,
                      color: dossier.text,
                    }}
                    className="pointer-events-auto absolute top-0 flex h-12 w-[24%] items-center justify-center gap-1.5 rounded-t-2xl border-[2.5px] border-b-0 border-[#060609] px-2 font-mono text-[11px] font-bold uppercase tracking-wider shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] focus:outline-none sm:justify-start sm:gap-2 sm:px-3.5 sm:text-[13px] md:text-[14px]"
                  >
                    <span
                      className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: dossier.pillBg,
                        color: dossier.pillText,
                      }}
                    >
                      {dossier.id}
                    </span>
                    <span className="truncate">{dossier.tabLabel}</span>
                  </button>
                </div>

                {/* Folder Jacket Container */}
                <div
                  onClick={() => {
                    if (!isFront) setActiveIndex(idx);
                  }}
                  style={{
                    backgroundColor: dossier.backBg,
                  }}
                  className={`relative h-[320px] overflow-hidden rounded-3xl border-[2.5px] border-[#060609] md:h-[410px] ${
                    !isFront ? 'cursor-pointer' : ''
                  }`}
                >
                  {/* LAYER 2: 3 Tucked Paper Pages (#FAF7F0) inside the pocket */}
                  <div className="relative h-full w-full">
                    {dossier.pages.map((page, pIdx) => (
                      <TuckedPaperSheet
                        key={page.docId}
                        page={{ ...page, dossier }}
                        index={pIdx}
                        accentBg={dossier.bg}
                        isFront={isFront}
                        onSelect={setPulledPage}
                      />
                    ))}
                  </div>

                  {/* LAYER 3: Front Pocket Flap (lower ~58% with curved thumb-notch cutout) */}
                  <div
                    style={{
                      backgroundColor: dossier.bg,
                      color: dossier.text,
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex h-[58%] flex-col justify-between overflow-hidden rounded-b-[21px] border-t-[2px] border-[#060609]/20 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] sm:p-7"
                  >
                    <CardstockNoise opacity={0.035} />

                    {/* Curved Thumb-Notch Cutout along top rim */}
                    <svg
                      viewBox="0 0 120 22"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute -top-px left-1/2 h-5 w-28 -translate-x-1/2 sm:h-6 sm:w-36"
                    >
                      <path
                        d="M 0 0 C 24 0, 28 20, 60 20 C 92 20, 96 0, 120 0 Z"
                        fill={dossier.backBg}
                      />
                    </svg>

                    <div className="relative z-10 mt-auto flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-widest opacity-85 sm:text-sm">
                          {dossier.stampTitle}
                        </p>
                        <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider opacity-65">
                          CLICK ANY PAGE ABOVE TO PULL OUT
                        </p>
                      </div>

                      <span
                        className="w-fit rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider"
                        style={{
                          backgroundColor: dossier.pillBg,
                          color: dossier.pillText,
                        }}
                      >
                        3 DOCUMENTS
                      </span>
                    </div>

                    {/* Fold-crease line near bottom edge */}
                    <div
                      aria-hidden="true"
                      className="relative z-10 mt-3 h-px w-full bg-[#060609]/15"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Minimal Editorial Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#2A2D3D] pt-6 sm:flex-row">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-white/60">
            KANAK KOKATE • PUNE, INDIA • 2026
          </p>
          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2A2D3D] bg-[#161822] px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#29C8FF] hover:text-[#29C8FF]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </footer>
      </div>

      {/* Pulled-Out Editorial Reading Sheet */}
      <AnimatePresence>
        {pulledPage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPulledPage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pulled-sheet-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 80, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(220,38,38,0.12) 1px, transparent 1px)',
                backgroundPosition: '32px 0',
                backgroundSize: '100% 100%',
                backgroundRepeat: 'no-repeat',
              }}
              className="no-scrollbar relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D8D2C5] bg-[#FAF7F0] text-[#0F1115] shadow-2xl"
            >
              <CardstockNoise opacity={0.04} />

              {/* Colored Folder Accent Header Bar */}
              <div
                className="relative z-10 flex items-center justify-between gap-3 border-b-2 border-[#060609] px-5 py-3"
                style={{
                  backgroundColor: pulledPage.dossier.bg,
                  color: pulledPage.dossier.text,
                }}
              >
                <span className="font-mono text-xs font-bold uppercase tracking-wider">
                  {pulledPage.docId} • {pulledPage.dossier.tabLabel}
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider"
                  style={{
                    backgroundColor: pulledPage.dossier.pillBg,
                    color: pulledPage.dossier.pillText,
                  }}
                >
                  {pulledPage.date}
                </span>
              </div>

              <div className="relative z-10 p-5 pl-10 sm:p-6 sm:pl-11">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0F1115]/60">
                  {pulledPage.tag}
                </span>

                <h3
                  id="pulled-sheet-title"
                  className="mt-1 font-bricolage text-2xl font-extrabold leading-tight tracking-tight text-[#0F1115] sm:text-3xl"
                >
                  {pulledPage.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#0F1115]/85 sm:text-[15px]">
                  {pulledPage.body}
                </p>

                {pulledPage.imageSrc && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[#D8D2C5] bg-[#EAE5D9] shadow-md">
                    {!sheetImgFailed ? (
                      <img
                        src={pulledPage.imageSrc}
                        alt={pulledPage.title}
                        onError={() => setSheetImgFailed(true)}
                        className="max-h-64 w-full object-contain"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-1.5 py-10 text-[#0F1115]/60">
                        <ShieldCheck className="h-6 w-6" />
                        <span className="font-mono text-xs">{pulledPage.imageSrc}</span>
                      </div>
                    )}
                  </div>
                )}

                {pulledPage.highlights && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pulledPage.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded-full border border-[#0F1115]/20 bg-white/75 px-3 py-1 font-mono text-xs font-semibold text-[#0F1115]"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D2C5] pt-3.5">
                  <button
                    type="button"
                    onClick={() => setPulledPage(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#060609] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FAF7F0] transition-transform hover:scale-105"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>TUCK BACK INTO FOLDER</span>
                  </button>

                  {pulledPage.linkHref && (
                    <a
                      href={pulledPage.linkHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#0F1115] underline underline-offset-4 hover:opacity-75"
                    >
                      <span>{pulledPage.linkLabel || 'Open Link'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
