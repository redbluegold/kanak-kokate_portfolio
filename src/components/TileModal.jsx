import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react';

export default function TileModal({ tile, onClose }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [tile]);

  useEffect(() => {
    if (!tile) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tile, onClose]);

  return (
    <AnimatePresence>
      {tile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060609]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`no-scrollbar relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-2xl ${tile.theme.bg} ${tile.theme.text} ${tile.theme.border}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${tile.theme.pill}`}
                >
                  {tile.category}
                </span>
                <span className={`font-mono text-[11px] font-medium ${tile.theme.muted}`}>
                  {tile.period}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close details"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/15 text-current transition-transform hover:scale-105 hover:bg-black/25"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3
              id="modal-title"
              className="mt-4 font-bricolage text-2xl font-extrabold leading-tight tracking-tight"
            >
              {tile.title}
            </h3>

            <p className={`mt-2.5 text-sm leading-relaxed ${tile.theme.muted}`}>
              {tile.fullDetails}
            </p>

            {tile.certificateUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-black/15 bg-black/10">
                {!imgFailed ? (
                  <img
                    src={tile.certificateUrl}
                    alt={`${tile.title} preview`}
                    onError={() => setImgFailed(true)}
                    className="max-h-64 w-full bg-black/5 object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 px-4 py-8 text-center">
                    <ShieldCheck className="h-7 w-7 opacity-60" />
                    <p className="font-mono text-xs font-semibold opacity-80">
                      Add {tile.certificateUrl} to public/ to display photo
                    </p>
                  </div>
                )}
              </div>
            )}

            {tile.pills && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {tile.pills.map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-[#2A2D3D] bg-[#060609] px-2.5 py-1 font-mono text-[11px] font-medium text-white"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            {tile.actionLabel && (
              <div className="mt-5">
                <a
                  href={tile.actionHref}
                  target={
                    tile.actionHref.startsWith('http') || tile.certificateUrl
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    tile.actionHref.startsWith('http') || tile.certificateUrl
                      ? 'noreferrer'
                      : undefined
                  }
                  onClick={(e) => {
                    if (tile.actionHref.startsWith('#')) e.preventDefault();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-transform hover:scale-105 ${tile.theme.ctaBg}`}
                >
                  <span>{tile.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
