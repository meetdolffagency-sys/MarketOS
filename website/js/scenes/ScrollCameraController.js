/**
 * ScrollCameraController.js — Scroll-synchronized 3D Camera Flythrough + Lenis/GSAP bridge
 * Drives smooth camera travel through MarketOS's 3D zones without erratic jumps.
 */

export const CAMERA_KEYFRAMES = [
  // t: normalized scroll progress [0..1], pos: [x, y, z], look: [x, y, z]
  { t: 0.0, pos: [0, 0.22, 7.6], look: [0, 0.1, 0] },          // Hero Core approach
  { t: 0.16, pos: [-0.65, 0.18, 1.8], look: [0, 0.0, -7.2] },   // Entering Problem Zone
  { t: 0.32, pos: [0.45, 0.28, -5.2], look: [0, 0.05, -13.5] }, // Sweeping into Solution Lattice
  { t: 0.50, pos: [0.0, 0.15, -11.4], look: [0, 0.0, -19.5] },  // Product Showcase approach
  { t: 0.72, pos: [-0.3, 0.22, -16.2], look: [0, 0.0, -24.0] }, // Workflow & Pricing horizon
  { t: 1.0, pos: [0, 0.3, -18.5], look: [0, 0.1, -26.0] }       // Final CTA serene close
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Computes interpolated 3D camera position & lookAt target along the flythrough spline.
 */
export function evaluateCameraFlythrough(scrollProgress = 0, isMobile = false) {
  const p = Math.max(0, Math.min(1, scrollProgress));
  let k0 = CAMERA_KEYFRAMES[0];
  let k1 = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    if (p >= CAMERA_KEYFRAMES[i].t && p <= CAMERA_KEYFRAMES[i + 1].t) {
      k0 = CAMERA_KEYFRAMES[i];
      k1 = CAMERA_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, k1.t - k0.t);
  const localT = smoothstep((p - k0.t) / span);
  const zOffset = isMobile ? 1.8 : 0;

  return {
    position: [
      lerp(k0.pos[0], k1.pos[0], localT),
      lerp(k0.pos[1], k1.pos[1], localT),
      lerp(k0.pos[2], k1.pos[2], localT) + zOffset
    ],
    lookAt: [
      lerp(k0.look[0], k1.look[0], localT),
      lerp(k0.look[1], k1.look[1], localT),
      lerp(k0.look[2], k1.look[2], localT)
    ]
  };
}

/**
 * Updates Three.js camera smoothly toward the flythrough keyframe + subtle pointer parallax.
 */
export function applyCameraFlythrough(
  camera,
  { scrollProgress = 0, pointerX = 0, pointerY = 0, isMobile = false }
) {
  if (!camera) return;
  const target = evaluateCameraFlythrough(scrollProgress, isMobile);
  const px = isMobile ? 0 : pointerX * 0.34;
  const py = isMobile ? 0 : pointerY * 0.22;

  camera.position.x += (target.position[0] + px - camera.position.x) * 0.06;
  camera.position.y += (target.position[1] - py - camera.position.y) * 0.06;
  camera.position.z += (target.position[2] - camera.position.z) * 0.06;

  camera.lookAt(
    target.lookAt[0] + px * 0.3,
    target.lookAt[1] - py * 0.25,
    target.lookAt[2]
  );
}

/**
 * Optionally initializes Lenis smooth scroll on desktop browsers when reduced-motion is off,
 * synced cleanly with GSAP ScrollTrigger.
 */
export async function mountSmoothScroll({ ScrollTrigger = null, isMobile = false, reduced = false } = {}) {
  if (typeof window === "undefined" || reduced || isMobile) {
    return {
      getVelocity: () => 0,
      scrollToTarget: (el) => el?.scrollIntoView?.({ behavior: reduced ? "auto" : "smooth", block: "start" }),
      cleanup: () => {}
    };
  }

  let lenis = null;
  let rafId = 0;
  let disposed = false;

  try {
    const lenisMod = await import("https://cdn.jsdelivr.net/npm/lenis@1.1.18/+esm");
    if (disposed) {
      return { getVelocity: () => 0, scrollToTarget: () => {}, cleanup: () => {} };
    }
    const LenisCtor = lenisMod.default || lenisMod.Lenis;
    if (typeof LenisCtor === "function") {
      lenis = new LenisCtor({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2
      });

      if (ScrollTrigger && typeof lenis.on === "function") {
        lenis.on("scroll", () => ScrollTrigger.update());
      }

      const loop = (time) => {
        if (disposed || !lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }
  } catch {
    // Graceful native scroll fallback if CDN unavailable
  }

  return {
    getVelocity: () => (lenis && typeof lenis.velocity === "number" ? lenis.velocity : 0),
    scrollToTarget: (el) => {
      if (!el) return;
      if (lenis && typeof lenis.scrollTo === "function") {
        lenis.scrollTo(el, { offset: -24 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    cleanup: () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      if (lenis && typeof lenis.destroy === "function") {
        try {
          lenis.destroy();
        } catch {
          // Ignore Lenis teardown errors
        }
      }
      lenis = null;
    }
  };
}
