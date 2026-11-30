/**
 * LiquidWebGL.js — Custom GLSL Simplex/FBM Liquid Shader Field,
 * SVG liquid filter definitions, liquid text/panel reveals,
 * scroll-reactive fluid waves, and magnetic liquid CTA interactions.
 */

export const LIQUID_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform vec2 uPointer;
  uniform float uIntensity;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float distToPointer = distance(uv, uPointer * 0.5 + 0.5);
    float ripple = sin(distToPointer * 10.0 - uTime * 2.2) * exp(-distToPointer * 2.4);
    float scrollWave = sin(pos.x * 0.75 + uScrollProgress * 8.0 + uTime * 0.85);

    pos.z += (scrollWave * 0.16 + ripple * 0.24) * uIntensity * (1.0 + clamp(abs(uScrollVelocity) * 0.08, 0.0, 0.6));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const LIQUID_FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  varying vec2 vUv;

  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollVelocity;
  uniform vec2 uPointer;
  uniform float uIntensity;
  uniform float uOpacity;
  uniform vec3 uColorViolet;
  uniform vec3 uColorBlue;

  // Compact 2D Simplex-style hash & value noise for smooth mobile-friendly FBM
  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
          dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
          dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 3; i++) {
      v += amp * noise(p);
      p = p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    vec2 centered = uv - 0.5;
    float radialMask = smoothstep(0.66, 0.14, length(centered));

    vec2 pOffset = uPointer * 0.25;
    float velBoost = clamp(abs(uScrollVelocity) * 0.035, 0.0, 0.45);
    float t = uTime * 0.16 + uScrollProgress * 2.1;

    vec2 q = vec2(
      fbm(uv * 2.6 + vec2(t * 0.7, -t * 0.4) + pOffset),
      fbm(uv * 2.6 + vec2(-t * 0.5, t * 0.6) - pOffset)
    );

    float flow = fbm(uv * 3.1 + q * (1.25 * uIntensity + velBoost) + vec2(0.0, t * 0.35));
    float caustic = smoothstep(0.08, 0.58, abs(flow));

    float pointerDist = length(uv - (uPointer * 0.5 + 0.5));
    float pointerGlow = exp(-pointerDist * 4.5) * 0.45 * uIntensity;

    vec3 col = mix(uColorViolet, uColorBlue, clamp(q.x * 0.6 + 0.5, 0.0, 1.0));
    float alpha = (caustic * 0.22 + pointerGlow) * radialMask * uOpacity;

    // Subtle iridescent edge shimmer without overpowering foreground text
    col += vec3(0.18, 0.24, 0.36) * pointerGlow;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.42));
  }
`;

/**
 * Creates a Three.js ShaderMaterial & background liquid membrane mesh
 * synchronized with scroll progression, scroll velocity, and pointer position.
 */
export function buildLiquidWebGLField(THREE, { isMobile = false } = {}) {
  const uniforms = {
    uTime: { value: 0 },
    uScrollProgress: { value: 0 },
    uScrollVelocity: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uIntensity: { value: isMobile ? 0.62 : 1.0 },
    uOpacity: { value: 0.72 },
    uColorViolet: { value: new THREE.Color(0x7c3aed) },
    uColorBlue: { value: new THREE.Color(0x3b82f6) }
  };

  const segments = isMobile ? 24 : 44;
  const geometry = new THREE.PlaneGeometry(18, 11, segments, Math.floor(segments * 0.65));
  const material = new THREE.ShaderMaterial({
    vertexShader: LIQUID_VERTEX_SHADER,
    fragmentShader: LIQUID_FRAGMENT_SHADER,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "MarketOSLiquidShaderField";
  mesh.position.set(0, 0.1, -3.8);

  return { mesh, uniforms, geometry, material };
}

export function updateLiquidWebGLField(
  field,
  { elapsed = 0, scrollProgress = 0, scrollVelocity = 0, pointerX = 0, pointerY = 0, activeIndex = 0 }
) {
  if (!field || !field.uniforms) return;
  const { mesh, uniforms } = field;

  uniforms.uTime.value = elapsed;
  uniforms.uScrollProgress.value = scrollProgress;
  uniforms.uScrollVelocity.value += (scrollVelocity - uniforms.uScrollVelocity.value) * 0.12;
  uniforms.uPointer.value.x += (pointerX - uniforms.uPointer.value.x) * 0.08;
  uniforms.uPointer.value.y += (-pointerY - uniforms.uPointer.value.y) * 0.08;

  // Attenuate shader opacity behind dense UI sections (Pricing, Trust, FAQ) for crisp contrast
  const targetOpacity =
    activeIndex === 0 ? 0.85 : activeIndex <= 3 ? 0.62 : activeIndex === 9 ? 0.72 : 0.18;
  uniforms.uOpacity.value += (targetOpacity - uniforms.uOpacity.value) * 0.08;

  // Gently tilt the liquid horizon with scroll progression
  mesh.rotation.x = -0.18 + Math.sin(scrollProgress * Math.PI) * 0.12;
  mesh.rotation.z = Math.sin(scrollProgress * Math.PI * 2) * 0.05;
}

/**
 * Renders lightweight SVG turbulence & displacement filters for liquid text and panel reveals
 * when WebGL or desktop pointer interactions are active.
 */
export function renderLiquidFiltersSvg() {
  return `
    <svg class="mos-svg-filters" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="mos-liquid-displacement" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            id="mos-liquid-turb"
            type="fractalNoise"
            baseFrequency="0.014 0.022"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            id="mos-liquid-disp"
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  `;
}

/**
 * Mounts DOM liquid interactions:
 * - Liquid text reveal settling cleanly to sharp legibility
 * - Liquid image/interface reveals on viewport entry
 * - Magnetic & pointer-tracked liquid glow on CTA buttons
 * - Subtle 3D tilt cards on desktop hover
 * - Scroll-reactive wave dividers
 */
export function mountLiquidEffects(root, { gsap = null, isMobile = false, reduced = false } = {}) {
  if (!root || typeof window === "undefined") {
    return { updateScroll: () => {}, cleanup: () => {} };
  }

  const cleanupFns = [];

  // 1. Liquid Text & Interface Reveals (IntersectionObserver + optional GSAP displacement settle)
  const liquidEls = Array.from(
    root.querySelectorAll("[data-mos-liquid-text], [data-mos-liquid-reveal]")
  );

  if (reduced) {
    liquidEls.forEach((el) => el.classList.add("is-liquid-settled"));
  } else if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("is-liquid-settled");

          if (gsap && !isMobile && el.hasAttribute("data-mos-liquid-text")) {
            gsap.fromTo(
              el,
              { letterSpacing: "0.025em", filter: "blur(5px)", y: 18, opacity: 0 },
              {
                letterSpacing: "normal",
                filter: "blur(0px)",
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "filter,letterSpacing"
              }
            );
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.14 }
    );
    liquidEls.forEach((el) => observer.observe(el));
    cleanupFns.push(() => observer.disconnect());
  } else {
    liquidEls.forEach((el) => el.classList.add("is-liquid-settled"));
  }

  // 2. Magnetic & Liquid Pointer-Wave CTA Buttons (Desktop only)
  if (!reduced && !isMobile) {
    const ctas = Array.from(root.querySelectorAll(".mos-btn-liquid, [data-mos-magnetic]"));
    ctas.forEach((btn) => {
      const onMove = (e) => {
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        btn.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
        btn.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);

        const pullX = (relX - 0.5) * 9;
        const pullY = (relY - 0.5) * 6;
        btn.style.transform = `translate3d(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px, 0)`;
      };
      const onLeave = () => {
        btn.style.transform = "";
      };
      btn.addEventListener("pointermove", onMove, { passive: true });
      btn.addEventListener("pointerleave", onLeave, { passive: true });
      cleanupFns.push(() => {
        btn.removeEventListener("pointermove", onMove);
        btn.removeEventListener("pointerleave", onLeave);
      });
    });

    // 3. Subtle 3D Tilt on marked product/pricing cards (delegated-safe per current nodes)
    const tiltCards = Array.from(root.querySelectorAll("[data-tilt-card]"));
    tiltCards.forEach((card) => {
      const onCardMove = (e) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg) translateY(-4px)`;
      };
      const onCardLeave = () => {
        card.style.transform = "";
      };
      card.addEventListener("pointermove", onCardMove, { passive: true });
      card.addEventListener("pointerleave", onCardLeave, { passive: true });
      cleanupFns.push(() => {
        card.removeEventListener("pointermove", onCardMove);
        card.removeEventListener("pointerleave", onCardLeave);
      });
    });
  }

  // 4. Scroll-reactive liquid seam dividers between storyboard chapters
  const wavePaths = Array.from(root.querySelectorAll("[data-liquid-wave]"));
  const updateScroll = (progress = 0, velocity = 0) => {
    if (reduced || wavePaths.length === 0) return;
    const clampedVel = Math.max(-18, Math.min(18, velocity));
    wavePaths.forEach((pathEl, idx) => {
      const phase = progress * 6.28 + idx * 1.1;
      const amp = 14 + Math.sin(phase) * 7 + Math.abs(clampedVel) * 0.7;
      const c1y = (28 + Math.sin(phase) * amp).toFixed(1);
      const c2y = (28 - Math.cos(phase) * amp).toFixed(1);
      pathEl.setAttribute("d", `M0,28 C360,${c1y} 1080,${c2y} 1440,28 L1440,56 L0,56 Z`);
    });
  };

  return {
    updateScroll,
    cleanup: () => {
      cleanupFns.forEach((fn) => fn());
      cleanupFns.length = 0;
    }
  };
}
