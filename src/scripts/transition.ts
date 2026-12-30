// Silky 60fps Canvas2D dual-ribbon page transition (Bowline Gold #CD8F00 + Bowline Navy #003155)
// Arc-length parameterized bezier polyline on a resolution-capped canvas: <1ms/frame on desktop & mobile.

const STORAGE_KEY = "bowline_tx";
const GOLD = "#CD8F00";
const NAVY = "#003155";
const LEAVE_MS = 460;
const ENTER_MS = 500;
const STAGGER_MS = 80;
const MAX_DT_MS = 32;
const SAMPLES_PER_SEG = 36;

interface Pt {
  x: number;
  y: number;
}

type CubicSeg = [Pt, Pt, Pt, Pt];

const LANDSCAPE_SEGS: CubicSeg[] = [
  [{ x: -0.18, y: 1.06 }, { x: -0.02, y: 0.72 }, { x: 0.14, y: -0.06 }, { x: 0.30, y: 0.04 }],
  [{ x: 0.30, y: 0.04 }, { x: 0.46, y: 0.14 }, { x: 0.28, y: 1.04 }, { x: 0.52, y: 0.96 }],
  [{ x: 0.52, y: 0.96 }, { x: 0.76, y: 0.88 }, { x: 0.58, y: -0.06 }, { x: 0.80, y: 0.04 }],
  [{ x: 0.80, y: 0.04 }, { x: 1.02, y: 0.14 }, { x: 0.88, y: 0.98 }, { x: 1.18, y: 0.76 }],
];

const PORTRAIT_SEGS: CubicSeg[] = [
  [{ x: -0.16, y: -0.14 }, { x: 0.32, y: -0.04 }, { x: 1.14, y: 0.08 }, { x: 1.04, y: 0.28 }],
  [{ x: 1.04, y: 0.28 }, { x: 0.94, y: 0.48 }, { x: -0.10, y: 0.34 }, { x: -0.04, y: 0.54 }],
  [{ x: -0.04, y: 0.54 }, { x: 0.02, y: 0.74 }, { x: 1.12, y: 0.62 }, { x: 1.04, y: 0.82 }],
  [{ x: 1.04, y: 0.82 }, { x: 0.96, y: 1.02 }, { x: 0.22, y: 0.94 }, { x: -0.18, y: 1.14 }],
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

function evalCubic(seg: CubicSeg, t: number): Pt {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * seg[0].x + 3 * uu * t * seg[1].x + 3 * u * tt * seg[2].x + ttt * seg[3].x,
    y: uuu * seg[0].y + 3 * uu * t * seg[1].y + 3 * u * tt * seg[2].y + ttt * seg[3].y,
  };
}

function buildUniformPolyline(segs: CubicSeg[], w: number, h: number): Pt[] {
  const raw: Pt[] = [];
  const cumLen: number[] = [0];
  let total = 0;

  for (let s = 0; s < segs.length; s++) {
    const seg = segs[s];
    const startI = s === 0 ? 0 : 1;
    for (let i = startI; i <= SAMPLES_PER_SEG; i++) {
      const p = evalCubic(seg, i / SAMPLES_PER_SEG);
      const px = { x: p.x * w, y: p.y * h };
      if (raw.length > 0) {
        const prev = raw[raw.length - 1];
        total += Math.hypot(px.x - prev.x, px.y - prev.y);
        cumLen.push(total);
      }
      raw.push(px);
    }
  }

  // Resample to evenly spaced points along arc length so ribbon speed is silky & uniform
  const count = 136;
  const uniform: Pt[] = [];
  let j = 0;
  for (let k = 0; k <= count; k++) {
    const target = (k / count) * total;
    while (j < cumLen.length - 2 && cumLen[j + 1] < target) j++;
    const segLen = cumLen[j + 1] - cumLen[j] || 1;
    const f = (target - cumLen[j]) / segLen;
    uniform.push({
      x: raw[j].x + (raw[j + 1].x - raw[j].x) * f,
      y: raw[j].y + (raw[j + 1].y - raw[j].y) * f,
    });
  }
  return uniform;
}

function strokeSubPath(
  ctx: CanvasRenderingContext2D,
  pts: Pt[],
  fromFrac: number,
  toFrac: number,
  color: string,
  lineWidth: number
) {
  const f0 = clamp01(fromFrac);
  const f1 = clamp01(toFrac);
  if (f1 - f0 <= 0.001) return;

  const maxIdx = pts.length - 1;
  const exactStart = f0 * maxIdx;
  const exactEnd = f1 * maxIdx;
  const i0 = Math.floor(exactStart);
  const i1 = Math.floor(exactEnd);

  const startFrac = exactStart - i0;
  const sx = pts[i0].x + (pts[Math.min(i0 + 1, maxIdx)].x - pts[i0].x) * startFrac;
  const sy = pts[i0].y + (pts[Math.min(i0 + 1, maxIdx)].y - pts[i0].y) * startFrac;

  const endFrac = exactEnd - i1;
  const ex = pts[i1].x + (pts[Math.min(i1 + 1, maxIdx)].x - pts[i1].x) * endFrac;
  const ey = pts[i1].y + (pts[Math.min(i1 + 1, maxIdx)].y - pts[i1].y) * endFrac;

  ctx.beginPath();
  ctx.moveTo(sx, sy);
  for (let i = i0 + 1; i <= i1; i++) {
    ctx.lineTo(pts[i].x, pts[i].y);
  }
  ctx.lineTo(ex, ey);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();
}

const root = document.documentElement;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const overlay = document.getElementById("pageTransition");
const cover = document.getElementById("pageTransitionCover");
const canvas = document.getElementById("pageTransitionCanvas") as HTMLCanvasElement | null;

if (overlay && cover && canvas && !prefersReducedMotion) {
  const ctx = canvas.getContext("2d", { alpha: true });

  let bufW = 0;
  let bufH = 0;
  let polyline: Pt[] = [];
  let minStroke = 90;
  let maxStroke = 400;
  let activeRaf = 0;
  let isLeaving = false;

  const setupCanvas = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    // Cap longest side at 960px for crisp edges with <1ms raster cost on both desktop and high-DPI phones
    const maxDim = 960;
    const scale = Math.min(window.devicePixelRatio || 1, 1.25, maxDim / Math.max(vw, vh, 1));
    bufW = Math.max(1, Math.round(vw * scale));
    bufH = Math.max(1, Math.round(vh * scale));
    canvas.width = bufW;
    canvas.height = bufH;

    const isPortrait = vh > vw;
    polyline = buildUniformPolyline(isPortrait ? PORTRAIT_SEGS : LANDSCAPE_SEGS, bufW, bufH);
    const shortSide = Math.min(bufW, bufH);
    const longSide = Math.max(bufW, bufH);
    minStroke = shortSide * (isPortrait ? 0.17 : 0.15);
    // Wide enough to overlap neighboring passes completely with zero gaps on any aspect ratio
    maxStroke = longSide * (isPortrait ? 0.42 : 0.37);
  };

  const resetOverlay = () => {
    if (activeRaf) {
      cancelAnimationFrame(activeRaf);
      activeRaf = 0;
    }
    isLeaving = false;
    root.classList.remove("tx-entering", "tx-active");
    overlay.style.pointerEvents = "";
    cover.style.opacity = "";
    if (ctx) ctx.clearRect(0, 0, bufW, bufH);
  };

  // Smooth width ramp: stays sleek & sculptural for the first ~55% of the sweep, then swells to seal
  const widthCurve = (p: number) => {
    const swell = Math.pow(clamp01(p), 2.1);
    return minStroke + (maxStroke - minStroke) * swell;
  };

  const runEnterReveal = () => {
    if (!ctx) {
      resetOverlay();
      return;
    }
    setupCanvas();

    // Paint initial fully-covered Navy frame on canvas before lifting the static CSS cover (zero flicker)
    ctx.fillStyle = NAVY;
    ctx.fillRect(0, 0, bufW, bufH);
    root.classList.add("tx-active");
    overlay.style.pointerEvents = "none";
    cover.style.opacity = "0";

    let elapsed = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      // Clamp frame delta so a slow paint during page load never causes a visual jump
      elapsed += Math.min(Math.max(now - lastTime, 0), MAX_DT_MS);
      lastTime = now;

      const navyRaw = clamp01(elapsed / (ENTER_MS - STAGGER_MS));
      const goldRaw = clamp01((elapsed - STAGGER_MS) / (ENTER_MS - STAGGER_MS));

      const navyStart = easeInOutCubic(navyRaw);
      const goldStart = easeInOutCubic(goldRaw);

      ctx.clearRect(0, 0, bufW, bufH);

      // Gentle solid fade-out during the first 14% so corners never pop when ribbons begin peeling
      if (navyRaw < 0.14) {
        ctx.save();
        ctx.globalAlpha = 1 - easeOutCubic(navyRaw / 0.14);
        ctx.fillStyle = NAVY;
        ctx.fillRect(0, 0, bufW, bufH);
        ctx.restore();
      }

      // Draw Gold underneath first, then Navy peeling off on top so Gold flashes cleanly behind Navy
      if (goldStart < 0.999) {
        strokeSubPath(ctx, polyline, goldStart, 1, GOLD, widthCurve(1 - goldStart));
      }
      if (navyStart < 0.999) {
        strokeSubPath(ctx, polyline, navyStart, 1, NAVY, widthCurve(1 - navyStart));
      }

      if (elapsed < ENTER_MS) {
        activeRaf = requestAnimationFrame(frame);
      } else {
        resetOverlay();
      }
    };

    activeRaf = requestAnimationFrame(frame);
  };

  const runLeaveSweep = (destHref: string) => {
    if (!ctx) {
      window.location.href = destHref;
      return;
    }
    setupCanvas();
    root.classList.add("tx-active");
    overlay.style.pointerEvents = "auto";
    cover.style.opacity = "0";

    let elapsed = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      elapsed += Math.min(Math.max(now - lastTime, 0), MAX_DT_MS);
      lastTime = now;

      const goldRaw = clamp01(elapsed / (LEAVE_MS - STAGGER_MS));
      const navyRaw = clamp01((elapsed - STAGGER_MS) / (LEAVE_MS - STAGGER_MS));

      const goldEnd = easeInOutCubic(goldRaw);
      const navyEnd = easeInOutCubic(navyRaw);

      ctx.clearRect(0, 0, bufW, bufH);

      // Smoothly seal corners into solid Bowline Navy in the final 18% right before navigation
      if (navyRaw > 0.82) {
        ctx.save();
        ctx.globalAlpha = easeOutCubic((navyRaw - 0.82) / 0.18);
        ctx.fillStyle = NAVY;
        ctx.fillRect(0, 0, bufW, bufH);
        ctx.restore();
      }

      // Gold whips across first; Bowline Navy chases 80ms behind
      if (goldEnd > 0.001) {
        strokeSubPath(ctx, polyline, 0, goldEnd, GOLD, widthCurve(goldEnd));
      }
      if (navyEnd > 0.001) {
        strokeSubPath(ctx, polyline, 0, navyEnd, NAVY, widthCurve(navyEnd));
      }

      if (elapsed < LEAVE_MS) {
        activeRaf = requestAnimationFrame(frame);
      } else {
        ctx.fillStyle = NAVY;
        ctx.fillRect(0, 0, bufW, bufH);
        window.location.href = destHref;
      }
    };

    activeRaf = requestAnimationFrame(frame);
  };

  // Always clean up if returning via browser Back/Forward cache (bfcache)
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      resetOverlay();
    }
  });

  // If arriving from an internal link click, give layout/fonts 40ms to settle before peeling off
  if (root.classList.contains("tx-entering")) {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }

    window.setTimeout(() => {
      requestAnimationFrame(() => {
        runEnterReveal();
      });
    }, 40);
  }

  document.addEventListener("click", (e) => {
    if (isLeaving || e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const target = e.target as Element | null;
    const link = target?.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    const rawHref = link.getAttribute("href") || "";
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
      return;
    }

    let nextUrl: URL;
    try {
      nextUrl = new URL(link.href, window.location.href);
    } catch {
      return;
    }

    if (nextUrl.origin !== window.location.origin) return;

    const currPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const nextPath = nextUrl.pathname.replace(/\/+$/, "") || "/";
    if (currPath === nextPath && nextUrl.search === window.location.search) return;

    e.preventDefault();
    isLeaving = true;

    // Close open modal <dialog> so it never covers the transition in the browser top layer
    const siteMenu = document.getElementById("siteMenu") as HTMLDialogElement | null;
    if (siteMenu?.open) siteMenu.close();

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }

    runLeaveSweep(nextUrl.href);
  });
}
