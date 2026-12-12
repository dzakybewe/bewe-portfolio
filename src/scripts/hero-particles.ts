import * as THREE from 'three';

/**
 * Particle morph hero: points assemble into a phone, flow into a browser window
 * as the visitor scrolls, then into the initials "DW". Everything is generated
 * in code (2D canvas sampling), no external 3D assets.
 */

export type HeroTier = 'full' | 'lite' | 'still';

interface Options {
  /** The tall scroll stage; its scroll progress drives the morph. */
  stage: HTMLElement;
  /** Element the canvas is appended to (position: absolute; inset: 0). */
  container: HTMLElement;
  tier: HeroTier;
}

const COUNTS: Record<HeroTier, number> = { full: 11000, lite: 4200, still: 4200 };

const VERT = /* glsl */ `
  attribute vec3 aPhone;
  attribute vec3 aBrowser;
  attribute vec3 aText;
  attribute vec3 aRand;
  attribute float aSeed;
  attribute float aAccent;
  uniform float uP;
  uniform float uIntro;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uColor;
  uniform vec3 uAccentColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float p1 = clamp(uP, 0.0, 1.0);
    float p2 = clamp(uP - 1.0, 0.0, 1.0);
    float t1 = smoothstep(aSeed * 0.35, 0.65 + aSeed * 0.35, p1);
    float t2 = smoothstep(aSeed * 0.35, 0.65 + aSeed * 0.35, p2);
    vec3 target = mix(mix(aPhone, aBrowser, t1), aText, t2);

    float ti = smoothstep(aSeed * 0.45, 0.55 + aSeed * 0.45, uIntro);
    vec3 pos = mix(aRand, target, ti);

    // Idle drift, stronger while particles are in flight.
    float flight = (1.0 - ti) + sin(t1 * 3.14159) * 0.6 + sin(t2 * 3.14159) * 0.6;
    pos += vec3(
      sin(uTime * 0.7 + aSeed * 40.0),
      cos(uTime * 0.6 + aSeed * 31.0),
      sin(uTime * 0.5 + aSeed * 23.0)
    ) * (0.012 + 0.06 * flight);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio * (9.0 / -mv.z);

    vColor = mix(uColor, uAccentColor, aAccent);
    vAlpha = mix(0.55, 0.95, aAccent) * mix(0.3, 1.0, ti);
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.35, d) * vAlpha;
    gl_FragColor = vec4(vColor, a);
  }
`;

const S = 1000; // sampling canvas size (px)
const WORLD = 7; // world units the sampling canvas maps to

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
}

/** Draws a shape on a canvas and returns `count` random filled pixels as world positions. */
function sample(draw: (g: CanvasRenderingContext2D) => void, count: number, depth: number) {
  const c = document.createElement('canvas');
  c.width = S;
  c.height = S;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.fillStyle = '#fff';
  g.strokeStyle = '#fff';
  draw(g);
  const data = g.getImageData(0, 0, S, S).data;
  const hits: number[] = [];
  for (let y = 0; y < S; y += 2) {
    for (let x = 0; x < S; x += 2) {
      if (data[(y * S + x) * 4 + 3] > 128) hits.push(x, y);
    }
  }
  const out = new Float32Array(count * 3);
  const n = hits.length / 2;
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * n) * 2;
    out[i * 3] = ((hits[k] - S / 2) / S) * WORLD;
    out[i * 3 + 1] = (-(hits[k + 1] - S / 2) / S) * WORLD;
    out[i * 3 + 2] = (Math.random() - 0.5) * depth;
  }
  return out;
}

function buildTargets(count: number) {
  const phone = sample(
    (g) => {
      g.lineWidth = 7;
      const w = 250;
      const h = 500;
      rr(g, S / 2 - w / 2, S / 2 - h / 2, w, h, 44);
      g.stroke();
      rr(g, S / 2 - 40, S / 2 - h / 2 + 18, 80, 18, 9);
      g.fill();
      g.globalAlpha = 0.9;
      for (let i = 0; i < 4; i++) {
        rr(g, S / 2 - w / 2 + 30, S / 2 - h / 2 + 80 + i * 90, w - 60, 60, 12);
        g.fill();
      }
    },
    count,
    0.12
  );
  const browser = sample(
    (g) => {
      g.lineWidth = 7;
      const w = 640;
      const h = 410;
      rr(g, S / 2 - w / 2, S / 2 - h / 2, w, h, 18);
      g.stroke();
      g.fillRect(S / 2 - w / 2, S / 2 - h / 2 + 52, w, 6);
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(S / 2 - w / 2 + 30 + i * 26, S / 2 - h / 2 + 26, 7, 0, Math.PI * 2);
        g.fill();
      }
      rr(g, S / 2 - w / 2 + 36, S / 2 - h / 2 + 90, w * 0.5, 40, 8);
      g.fill();
      for (let i = 0; i < 3; i++) {
        rr(g, S / 2 - w / 2 + 36 + (i * (w - 72)) / 3, S / 2 + 10, (w - 72) / 3 - 18, 120, 12);
        g.fill();
      }
    },
    count,
    0.12
  );
  const text = sample(
    (g) => {
      g.font = '700 380px "Bricolage Grotesque", system-ui, sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText('DW', S / 2, S / 2 + 10);
    },
    count,
    0.5
  );
  return { phone, browser, text };
}

const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const rawColor = (hex: string) => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);

export async function mountParticleHero({ stage, container, tier }: Options) {
  const count = COUNTS[tier];
  const animate = tier !== 'still';

  // The initials sample needs the display font; wait for it (or time out).
  try {
    await Promise.race([
      document.fonts.load('700 120px "Bricolage Grotesque"'),
      new Promise((r) => setTimeout(r, 1500)),
    ]);
  } catch {
    /* fall through with the fallback face */
  }

  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'low-power' });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, tier === 'full' ? 2 : 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.set(0, 0, 9);

  const { phone, browser, text } = buildTargets(count);
  const rand = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const accent = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 3 + Math.random() * 5;
    rand[i * 3] = Math.cos(a) * r;
    rand[i * 3 + 1] = (Math.random() - 0.5) * 8;
    rand[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    seed[i] = Math.random();
    accent[i] = Math.random() < 0.16 ? 1 : 0;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(phone, 3));
  geometry.setAttribute('aPhone', new THREE.BufferAttribute(phone, 3));
  geometry.setAttribute('aBrowser', new THREE.BufferAttribute(browser, 3));
  geometry.setAttribute('aText', new THREE.BufferAttribute(text, 3));
  geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geometry.setAttribute('aAccent', new THREE.BufferAttribute(accent, 1));

  const uniforms = {
    uP: { value: 0 },
    uIntro: { value: animate ? 0 : 1 },
    uTime: { value: 0 },
    uSize: { value: 7 },
    uPixelRatio: { value: pixelRatio },
    uColor: { value: rawColor(css('--color-text')) },
    uAccentColor: { value: rawColor(css('--color-accent')) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  // Layout: object sits right of the copy on wide screens, above it on phones.
  function layout() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const visH = 2 * 9 * Math.tan(THREE.MathUtils.degToRad(17.5));
    const visW = visH * camera.aspect;
    if (w >= 768) {
      group.scale.setScalar(1);
      group.position.set(visW * 0.2, 0.3, 0);
    } else {
      // Fit the widest shape (the browser window, ~4.5 units) inside the screen width.
      group.scale.setScalar(Math.min(0.8, (visW * 0.88) / 4.5));
      group.position.set(0, visH * 0.2, 0);
    }
    uniforms.uSize.value = w >= 768 ? 7 : 6;
  }
  layout();
  window.addEventListener('resize', layout);

  // Pointer parallax (desktop, full tier only).
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  if (tier === 'full') {
    window.addEventListener('pointermove', (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    });
  }

  function scrollProgress() {
    const rect = stage.getBoundingClientRect();
    const max = stage.offsetHeight - window.innerHeight;
    if (max <= 0) return 0;
    return THREE.MathUtils.clamp(-rect.top / max, 0, 1) * 2;
  }

  let visible = true;
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
  }).observe(stage);

  let last = performance.now();
  const startedAt = performance.now();
  let intro = animate ? 0 : 1;
  let progress = animate ? 0 : 0;

  function frame() {
    if (visible) {
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (animate) {
        // Wall-clock based, so a slow first frame never stretches the intro.
        intro = Math.min(1, (now - startedAt) / 1800);
        // ease-out for the intro assembly
        uniforms.uIntro.value = 1 - Math.pow(1 - intro, 3);
        progress += (scrollProgress() - progress) * Math.min(1, dt * 7);
        uniforms.uP.value = progress;
        uniforms.uTime.value += dt;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        group.rotation.y = pointer.x * 0.28 + Math.sin(uniforms.uTime.value * 0.3) * 0.05;
        group.rotation.x = pointer.y * 0.12;
      }
      renderer.render(scene, camera);
    } else {
      last = performance.now();
    }
    if (animate) requestAnimationFrame(frame);
  }

  if (animate) {
    requestAnimationFrame(frame);
  } else {
    renderer.render(scene, camera);
    window.addEventListener('resize', () => renderer.render(scene, camera));
  }

  return renderer;
}
