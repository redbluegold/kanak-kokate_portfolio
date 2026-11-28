import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

export default function JigsawCard({
  children,
  className = '',
  style = {},
  entryOffset = { x: 0, y: 0 },
  isCenter = false,
  delay = 0,
  isDimmed = false,
  bracketColor = 'border-white/70',
  onClick,
  onHoverStart,
  onHoverEnd,
  asButton = true,
}) {
  const cardRef = useRef(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerPx = useMotionValue(160);
  const pointerPy = useMotionValue(120);

  const springConfig = { stiffness: 220, damping: 26 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  const specularBg = useMotionTemplate`radial-gradient(280px circle at ${pointerPx}px ${pointerPy}px, rgba(255, 255, 255, 0.14), transparent 65%)`;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerPx.set(x);
    pointerPy.set(y);
    rawX.set(x / rect.width - 0.5);
    rawY.set(y / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    onHoverEnd?.();
  };

  const Component = asButton ? motion.button : motion.div;

  const initialAnim = isCenter
    ? { opacity: 0, scale: 0.9 }
    : { opacity: 0, x: entryOffset.x, y: entryOffset.y };

  const targetAnim = isCenter
    ? { opacity: isDimmed ? 0.88 : 1, scale: 1 }
    : { opacity: isDimmed ? 0.88 : 1, x: 0, y: 0 };

  const transitionAnim = isCenter
    ? { type: 'spring', stiffness: 280, damping: 24, delay: 0 }
    : { type: 'spring', stiffness: 260, damping: 23, mass: 0.9, delay };

  return (
    <Component
      ref={cardRef}
      type={asButton ? 'button' : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHoverStart}
      onMouseLeave={handleMouseLeave}
      initial={initialAnim}
      animate={targetAnim}
      transition={transitionAnim}
      whileTap={asButton ? { scale: 0.985 } : undefined}
      style={{
        ...style,
        transformPerspective: 900,
        rotateX,
        rotateY,
      }}
      className={`group relative overflow-hidden rounded-3xl will-change-transform ${className}`}
    >
      {/* Subtle specular cursor sheen (zero React re-renders) */}
      <motion.div
        aria-hidden="true"
        style={{ background: specularBg }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />

      {/* Architectural corner registration brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 z-20 h-2.5 w-2.5 border-t-2 border-l-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 z-20 h-2.5 w-2.5 border-t-2 border-r-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 z-20 h-2.5 w-2.5 border-b-2 border-l-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-2.5 bottom-2.5 z-20 h-2.5 w-2.5 border-r-2 border-b-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 ${bracketColor}`}
      />

      {typeof children === 'function' ? children({ smoothX, smoothY, pointerPx, pointerPy }) : children}
    </Component>
  );
}
