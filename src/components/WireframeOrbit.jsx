import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Synced 3D-tilting Wireframe Orbit rendered in two landscape layers (back z-10, front z-30)
 * spanning the Center Hero card so wide elliptical orbits sweep past both sides of Kanak Kokate.
 */
export function useOrbitTilt() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const handlePointerMove = (e) => {
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [pointerX, pointerY]);

  return { rotateX, rotateY };
}

export function WireframeOrbitLayer({ layer, rotateX, rotateY }) {
  const isBack = layer === 'back';

  return (
    <motion.div
      style={{
        transformPerspective: 950,
        rotateX,
        rotateY,
      }}
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 left-1/2 flex h-[115%] w-[105%] -translate-x-1/2 -translate-y-1/2 items-center justify-center will-change-transform ${
        isBack ? 'z-10' : 'z-30'
      }`}
    >
      <svg
        viewBox="0 0 640 420"
        className="h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        {isBack ? (
          <>
            {/* Outer Dotted Compass Ring */}
            <circle
              cx="320"
              cy="205"
              r="195"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.3"
              strokeDasharray="3 8"
            />
            <line x1="320" y1="4" x2="320" y2="18" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <line x1="320" y1="392" x2="320" y2="406" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <line x1="119" y1="205" x2="133" y2="205" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
            <line x1="507" y1="205" x2="521" y2="205" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />

            {/* Core Wireframe Sphere (r=145) */}
            <circle cx="320" cy="205" r="145" fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="1.4" />
            <ellipse cx="320" cy="205" rx="68" ry="145" fill="none" stroke="rgba(255,255,255,0.24)" strokeWidth="1.25" />
            <ellipse cx="320" cy="205" rx="116" ry="145" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.1" />
            <line x1="175" y1="205" x2="465" y2="205" stroke="rgba(255,255,255,0.24)" strokeWidth="1.25" />
            <path d="M192 134 C 258 154, 382 154, 448 134" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.15" />
            <path d="M192 276 C 258 256, 382 256, 448 276" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.15" />

            {/* Orbit 1 Back/Upper Arc (tilted -18deg, rx=265 ry=86) */}
            <g transform="rotate(-18 320 205)">
              <path
                d="M 55 205 A 265 86 0 0 1 585 205"
                fill="none"
                stroke="rgba(255,255,255,0.42)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <circle r="5.5" fill="#FFFFFF">
                <animateMotion
                  dur="7s"
                  repeatCount="indefinite"
                  path="M 55 205 A 265 86 0 1 1 585 205 A 265 86 0 1 1 55 205"
                />
                <animate
                  attributeName="opacity"
                  dur="7s"
                  repeatCount="indefinite"
                  keyTimes="0;0.49;0.5;0.99;1"
                  values="1;1;0;0;1"
                />
              </circle>
            </g>

            {/* Orbit 2 Back/Upper Arc (tilted +16deg, rx=265 ry=86) */}
            <g transform="rotate(16 320 205)">
              <path
                d="M 55 205 A 265 86 0 0 1 585 205"
                fill="none"
                stroke="rgba(41,200,255,0.42)"
                strokeWidth="2"
              />
              <circle r="5.5" fill="#29C8FF">
                <animateMotion
                  dur="9s"
                  repeatCount="indefinite"
                  path="M 55 205 A 265 86 0 0 1 585 205 A 265 86 0 0 1 55 205"
                />
                <animate
                  attributeName="opacity"
                  dur="9s"
                  repeatCount="indefinite"
                  keyTimes="0;0.49;0.5;0.99;1"
                  values="1;1;0;0;1"
                />
              </circle>
            </g>
          </>
        ) : (
          <>
            {/* Orbit 1 Front/Lower Arc (sweeps OVER the lower letters) */}
            <g transform="rotate(-18 320 205)">
              <path
                d="M 585 205 A 265 86 0 0 1 55 205"
                fill="none"
                stroke="rgba(255,255,255,0.92)"
                strokeWidth="1.8"
                strokeDasharray="6 6"
              />
              <circle r="6" fill="#FFFFFF">
                <animateMotion
                  dur="7s"
                  repeatCount="indefinite"
                  path="M 55 205 A 265 86 0 1 1 585 205 A 265 86 0 1 1 55 205"
                />
                <animate
                  attributeName="opacity"
                  dur="7s"
                  repeatCount="indefinite"
                  keyTimes="0;0.49;0.5;0.99;1"
                  values="0;0;1;1;0"
                />
              </circle>
            </g>

            {/* Orbit 2 Front/Lower Arc (crisp #29C8FF cyan arc sweeping OVER) */}
            <g transform="rotate(16 320 205)">
              <path
                d="M 585 205 A 265 86 0 0 1 55 205"
                fill="none"
                stroke="#29C8FF"
                strokeWidth="2.5"
              />
              <circle r="6" fill="#29C8FF">
                <animateMotion
                  dur="9s"
                  repeatCount="indefinite"
                  path="M 55 205 A 265 86 0 0 1 585 205 A 265 86 0 0 1 55 205"
                />
                <animate
                  attributeName="opacity"
                  dur="9s"
                  repeatCount="indefinite"
                  keyTimes="0;0.49;0.5;0.99;1"
                  values="0;0;1;1;0"
                />
              </circle>
            </g>
          </>
        )}
      </svg>
    </motion.div>
  );
}
