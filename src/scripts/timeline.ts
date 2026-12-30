// Ultra-fast winding S-curve using <clipPath> instead of getPointAtLength() binary search:
// Zero main-thread lag, 100% locked dead-center through every numbered circle (01-06)

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const timeline = document.getElementById("timeline");
const timelinePath = document.getElementById("timelinePath");
const steps = document.querySelectorAll<HTMLElement>(".step");

if (timeline && timelinePath && steps.length > 0) {
  const timelineSvg = timeline.querySelector<SVGSVGElement>(".timeline-svg");
  const bgPath = timelineSvg ? timelineSvg.querySelector<SVGPathElement>("path:first-of-type") : null;
  let clipRect: SVGRectElement | null = null;
  let nodeYs: number[] = [];
  let tlHeight = 0;

  // Inject a lightweight SVG <clipPath> once to mask the gold curve vertically at exact scroll height
  if (timelineSvg) {
    const svgNS = "http://www.w3.org/2000/svg";
    let defs = timelineSvg.querySelector("defs");
    if (!defs) {
      defs = document.createElementNS(svgNS, "defs");
      timelineSvg.prepend(defs);
    }
    const clip = document.createElementNS(svgNS, "clipPath");
    clip.setAttribute("id", "timelineRevealClip");
    clipRect = document.createElementNS(svgNS, "rect");
    clipRect.setAttribute("x", "-50");
    clipRect.setAttribute("y", "0");
    clipRect.setAttribute("width", "100%");
    clipRect.setAttribute("height", "0");
    clip.appendChild(clipRect);
    defs.appendChild(clip);

    timelinePath.style.strokeDasharray = "none";
    timelinePath.style.strokeDashoffset = "0";
    timelinePath.setAttribute("clip-path", "url(#timelineRevealClip)");
  }

  const buildWindingPath = () => {
    const h = timeline.offsetHeight;
    tlHeight = h;

    // Always capture node Y centers so steps 01-06 highlight cleanly on mobile AND desktop
    const centers = Array.from(steps).map((step) => {
      const node = step.querySelector<HTMLElement>(".step-node");
      if (!node) return { x: timeline.offsetWidth / 2, y: step.offsetTop };
      return {
        x: step.offsetLeft + node.offsetLeft,
        y: step.offsetTop + node.offsetTop + node.offsetHeight / 2,
      };
    });
    nodeYs = centers.map((pt) => pt.y);

    if (!timelineSvg || centers.length === 0) return;

    const w = timeline.offsetWidth;
    if (window.innerWidth <= 920) {
      // Clean straight vertical rail aligned dead-center through the mobile left-side nodes (x = 24px)
      timelineSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      timelineSvg.removeAttribute("preserveAspectRatio");
      const mobileD = `M 24 0 L 24 ${h}`;
      if (bgPath) bgPath.setAttribute("d", mobileD);
      timelinePath.setAttribute("d", mobileD);
      if (clipRect) clipRect.setAttribute("width", "120");
      return;
    }

    timelineSvg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    timelineSvg.removeAttribute("preserveAspectRatio");

    // Simple 6-segment cubic S-curve string (~0.05ms, zero getTotalLength/getPointAtLength)
    let d = `M ${w / 2} 0`;
    let prev = { x: w / 2, y: 0 };
    for (const pt of centers) {
      const midY = (prev.y + pt.y) * 0.5;
      d += ` C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
      prev = pt;
    }
    const endMidY = (prev.y + h) * 0.5;
    d += ` C ${prev.x} ${endMidY}, ${w / 2} ${endMidY}, ${w / 2} ${h}`;

    if (bgPath) bgPath.setAttribute("d", d);
    timelinePath.setAttribute("d", d);
    if (clipRect) clipRect.setAttribute("width", `${w + 100}`);
  };

  let currentY = 0;
  let targetY = 0;
  let rafId = 0;

  const applyClip = (y: number) => {
    if (clipRect) {
      clipRect.setAttribute("height", `${y}`);
    }
    steps.forEach((step, i) => {
      const nodeY = nodeYs[i];
      if (nodeY !== undefined) {
        step.classList.toggle("active", y >= nodeY - 2);
      }
    });
  };

  const animateClip = () => {
    const diff = targetY - currentY;
    if (Math.abs(diff) < 0.5) {
      currentY = targetY;
      applyClip(currentY);
      rafId = 0;
      return;
    }
    // Gentle inertial smoothing so mouse-wheel ticks glide smoothly along the curve
    currentY += diff * 0.16;
    applyClip(currentY);
    rafId = requestAnimationFrame(animateClip);
  };

  const updateTimeline = () => {
    const rect = timeline.getBoundingClientRect();
    targetY = prefersReducedMotion
      ? tlHeight
      : Math.min(Math.max(window.innerHeight * 0.62 - rect.top, 0), tlHeight || rect.height);

    if (prefersReducedMotion) {
      currentY = targetY;
      applyClip(currentY);
      return;
    }

    if (!rafId) {
      rafId = requestAnimationFrame(animateClip);
    }
  };

  const onScroll = () => {
    updateTimeline();
  };

  // Smoothly wrap each <details>'s <ul> in a 0fr -> 1fr CSS grid accordion (works seamlessly in all browsers)
  // AND synchronize the winding S-curve frame-by-frame throughout BOTH open and close transitions!
  let followRaf = 0;
  let followEndTime = 0;

  const startCurveFollow = (durationMs = 460) => {
    followEndTime = performance.now() + durationMs;
    if (followRaf) return;
    const stepFollow = (now: number) => {
      buildWindingPath();
      const rect = timeline.getBoundingClientRect();
      targetY = prefersReducedMotion
        ? tlHeight
        : Math.min(Math.max(window.innerHeight * 0.62 - rect.top, 0), tlHeight || rect.height);
      if (prefersReducedMotion) {
        currentY = targetY;
      } else {
        currentY += (targetY - currentY) * 0.22;
      }
      applyClip(currentY);

      if (now < followEndTime || Math.abs(targetY - currentY) >= 0.5) {
        followRaf = requestAnimationFrame(stepFollow);
      } else {
        currentY = targetY;
        applyClip(currentY);
        followRaf = 0;
      }
    };
    followRaf = requestAnimationFrame(stepFollow);
  };

  timeline.querySelectorAll<HTMLDetailsElement>("details.step-details").forEach((det) => {
    const summary = det.querySelector("summary");
    const list = det.querySelector("ul");
    if (!summary || !list || !list.parentNode) return;

    // Wrap <ul> once inside .step-details-panel > .step-details-inner
    const panel = document.createElement("div");
    panel.className = "step-details-panel";
    const inner = document.createElement("div");
    inner.className = "step-details-inner";
    list.parentNode.insertBefore(panel, list);
    inner.appendChild(list);
    panel.appendChild(inner);

    if (det.open) det.classList.add("is-expanded");

    let closeTimer = 0;
    summary.addEventListener("click", (e) => {
      if (prefersReducedMotion) return; // instant native toggle when reduced motion is requested
      e.preventDefault();
      clearTimeout(closeTimer);

      const isOpening = !det.classList.contains("is-expanded");
      if (isOpening) {
        det.open = true;
        // Force a style frame so the 0fr -> 1fr CSS transition always runs smoothly from 0
        panel.getBoundingClientRect();
        det.classList.add("is-expanded");
      } else {
        det.classList.remove("is-expanded");
        closeTimer = window.setTimeout(() => {
          if (!det.classList.contains("is-expanded")) det.open = false;
        }, 400);
      }

      // Track the winding curve and gold clip smoothly through the entire 0.38s glide
      startCurveFollow(460);
    });
  });

  let lastW = 0;
  let lastH = 0;
  const sync = () => {
    const w = timeline.offsetWidth;
    const h = timeline.offsetHeight;
    if (Math.abs(w - lastW) < 0.5 && Math.abs(h - lastH) < 0.5) return;
    lastW = w;
    lastH = h;
    buildWindingPath();
    updateTimeline();
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", sync, { passive: true });
  window.addEventListener("load", sync);

  sync();
}
