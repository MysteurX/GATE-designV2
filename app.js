/* ============================================================
   GATE V7 - BRAND ANIMATIONS
   Built on top of animate.css (https://animate.style/)
   Soul of the site: neon purple/pink, glassmorphism, premium feel
   ============================================================ */

/* === Animate.css Defaults Override (branded timing) === */
:root {
  --animate-duration: 0.6s;
  --animate-delay: 0.1s;
  --animate-repeat: 1;
  --gate-ease-elegant: cubic-bezier(0.22, 0.61, 0.36, 1);
  --gate-ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Slow down a bit for premium feel & easier eye */
.animate__animated {
  animation-fill-mode: both;
  animation-timing-function: var(--gate-ease-elegant);
  -webkit-animation-fill-mode: both;
  -webkit-animation-timing-function: var(--gate-ease-elegant);
}

.animate__faster { --animate-duration: 0.4s; }
.animate__fast   { --animate-duration: 0.5s; }
.animate__slow   { --animate-duration: 0.9s; }
.animate__slower { --animate-duration: 1.4s; }

/* === Reveal-on-scroll (used by gate-animations.js) === */
.gate-reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s var(--gate-ease-elegant), transform 0.7s var(--gate-ease-elegant);
  will-change: opacity, transform;
}
.gate-reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
.gate-reveal-left  { transform: translateX(-32px); }
.gate-reveal-right { transform: translateX(32px); }
.gate-reveal-zoom  { transform: scale(0.94); }
.gate-reveal-left.is-visible,
.gate-reveal-right.is-visible,
.gate-reveal-zoom.is-visible {
  transform: translate(0,0) scale(1);
}

/* === Stagger helper (auto-cascades children) === */
.gate-stagger > * { animation-fill-mode: both !important; }
.gate-stagger > *:nth-child(1)  { animation-delay: 0.05s; }
.gate-stagger > *:nth-child(2)  { animation-delay: 0.12s; }
.gate-stagger > *:nth-child(3)  { animation-delay: 0.19s; }
.gate-stagger > *:nth-child(4)  { animation-delay: 0.26s; }
.gate-stagger > *:nth-child(5)  { animation-delay: 0.33s; }
.gate-stagger > *:nth-child(6)  { animation-delay: 0.40s; }
.gate-stagger > *:nth-child(7)  { animation-delay: 0.47s; }
.gate-stagger > *:nth-child(8)  { animation-delay: 0.54s; }
.gate-stagger > *:nth-child(9)  { animation-delay: 0.61s; }
.gate-stagger > *:nth-child(10) { animation-delay: 0.68s; }
.gate-stagger > *:nth-child(n+11){ animation-delay: 0.75s; }

/* === Neon glow pulse (for CTAs & important badges) === */
@keyframes gateNeonPulse {
  0%, 100% {
    box-shadow:
      0 0 0 0 rgba(168, 85, 247, 0.55),
      0 0 22px rgba(168, 85, 247, 0.35),
      0 0 45px rgba(236, 72, 153, 0.20);
  }
  50% {
    box-shadow:
      0 0 0 12px rgba(168, 85, 247, 0),
      0 0 32px rgba(168, 85, 247, 0.55),
      0 0 65px rgba(236, 72, 153, 0.35);
  }
}
.gate-neon-pulse { animation: gateNeonPulse 2.4s ease-in-out infinite; }

/* === Shimmer skeleton (for loading states) === */
@keyframes gateShimmer {
  0%   { background-position: -468px 0; }
  100% { background-position: 468px 0; }
}
.gate-shimmer {
  background: linear-gradient(
    90deg,
    rgba(255,255,255,0.04) 0%,
    rgba(168, 85, 247, 0.18) 50%,
    rgba(255,255,255,0.04) 100%
  );
  background-size: 936px 100%;
  animation: gateShimmer 1.6s linear infinite;
}

/* === Neon flicker (subtle, for hero titles & live indicators) === */
@keyframes gateFlicker {
  0%, 19.9%, 22%, 62.9%, 64%, 64.9%, 70%, 100% {
    opacity: 1;
    text-shadow:
      0 0 6px rgba(168, 85, 247, 0.55),
      0 0 18px rgba(168, 85, 247, 0.45),
      0 0 36px rgba(236, 72, 153, 0.35);
  }
  20%, 21.9%, 63%, 63.9%, 65%, 69.9% {
    opacity: 0.85;
    text-shadow: none;
  }
}
.gate-flicker { animation: gateFlicker 6s linear infinite; }

/* === Aurora gradient drift (background layer) === */
@keyframes gateAurora {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.gate-aurora {
  background: linear-gradient(
    115deg,
    rgba(168, 85, 247, 0.20),
    rgba(236, 72, 153, 0.15),
    rgba(59, 130, 246, 0.18),
    rgba(168, 85, 247, 0.20)
  );
  background-size: 300% 300%;
  animation: gateAurora 14s ease-in-out infinite;
}

/* === Card hover lift === */
.gate-hover-lift {
  transition:
    transform 0.35s var(--gate-ease-elegant),
    box-shadow 0.35s var(--gate-ease-elegant),
    border-color 0.35s var(--gate-ease-elegant);
  will-change: transform, box-shadow;
}
.gate-hover-lift:hover {
  transform: translateY(-6px);
  box-shadow:
    0 18px 40px -12px rgba(168, 85, 247, 0.35),
    0 8px 20px -8px rgba(236, 72, 153, 0.25);
}

/* === Tilt for cards (no JS) === */
.gate-tilt {
  transition: transform 0.4s var(--gate-ease-elegant);
}
.gate-tilt:hover {
  transform: perspective(900px) rotateX(2deg) rotateY(-2deg) translateY(-4px);
}

/* === Button shine on hover === */
.gate-shine {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.gate-shine::before {
  content: '';
  position: absolute;
  top: 0; left: -150%;
  width: 60%; height: 100%;
  background: linear-gradient(120deg,
    transparent 0%,
    rgba(255,255,255,0.18) 50%,
    transparent 100%);
  transform: skewX(-20deg);
  transition: left 0.7s var(--gate-ease-elegant);
  z-index: 1;
  pointer-events: none;
}
.gate-shine:hover::before { left: 130%; }

/* === Gradient border (animated) === */
@keyframes gateBorderRotate {
  to { --gate-angle: 360deg; }
}
@property --gate-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
.gate-border-anim {
  position: relative;
  z-index: 0;
}
.gate-border-anim::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: conic-gradient(from var(--gate-angle, 0deg),
    rgba(168, 85, 247, 0.85),
    rgba(236, 72, 153, 0.85),
    rgba(59, 130, 246, 0.65),
    rgba(168, 85, 247, 0.85));
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  animation: gateBorderRotate 6s linear infinite;
  pointer-events: none;
  z-index: -1;
}

/* === Modal entrance (animate.css friendly) === */
.gate-modal-backdrop {
  animation: fadeIn 0.25s ease both;
  -webkit-animation: fadeIn 0.25s ease both;
}
.gate-modal-content {
  animation: zoomIn 0.35s var(--gate-ease-bounce) both;
  -webkit-animation: zoomIn 0.35s var(--gate-ease-bounce) both;
}

/* === Toast entrance/exit (used by Toast in app.js) === */
.gate-toast-in  { animation: slideInRight 0.45s var(--gate-ease-elegant) both; }
.gate-toast-out { animation: fadeOutRight 0.35s var(--gate-ease-elegant) both; }

/* === Tab switch === */
.gate-tab-enter { animation: fadeIn 0.35s ease both; }

/* === Live dot (for "live now" labels) === */
@keyframes gateLiveDot {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
  70%      { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
}
.gate-live-dot {
  display: inline-block;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #ef4444;
  margin-right: 6px;
  animation: gateLiveDot 1.6s infinite;
  vertical-align: middle;
}

/* === Skip animations if user prefers reduced motion === */
@media (prefers-reduced-motion: reduce) {
  .animate__animated,
  .gate-neon-pulse,
  .gate-flicker,
  .gate-aurora,
  .gate-shimmer,
  .gate-border-anim::before,
  .gate-live-dot {
    animation: none !important;
  }
  .gate-reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
  .gate-hover-lift:hover,
  .gate-tilt:hover {
    transform: none;
  }
}
