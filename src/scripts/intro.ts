// Pure scroll-driven logo intro on /:
// Plays fresh on each page reload, then locks permanently once scrolled past (never rewinds on scroll up).
// On mobile/touch viewports, a single natural upward swipe smoothly completes the reveal.

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.getElementById("siteHeader");
const introStage = document.querySelector<HTMLElement>(".intro-stage");
const introLogoLayer = document.getElementById("introLogoLayer");
const introHeroLayer = document.getElementById("introHeroLayer");
const introCue = document.getElementById("introCue");
const introDrawPaths = document.querySelectorAll<SVGPathElement>(".intro-draw");

if (introStage && introLogoLayer && introHeroLayer && !prefersReducedMotion) {
  const drawLengths = Array.from(introDrawPaths).map((path) => {
    const len = typeof path.getTotalLength === "function" ? path.getTotalLength() : 4200;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    return len;
  });

  const isMobileIntro = () =>
    window.matchMedia("(max-width: 640px), (pointer: coarse)").matches;

  const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
  let introFinished = false;
  let autoCompleting = false;
  let smoothP = 0;
  let targetP = 0;
  let introRaf = 0;
  let touchStartY = 0;
  let touchDeltaY = 0;

  const lockIntroComplete = () => {
    if (introFinished) return;
    introFinished = true;
    autoCompleting = false;
    if (introRaf) {
      cancelAnimationFrame(introRaf);
      introRaf = 0;
    }

    // Keep exact scroll position visually locked onto the settled hero (zero jump when collapsing spacer)
    const offsetPastHero = Math.max(window.scrollY - (introStage.offsetHeight - window.innerHeight), 0);
    document.documentElement.classList.add("intro-complete");
    introLogoLayer.style.cssText = "";
    introHeroLayer.style.cssText = "";
    if (header && header.classList.contains("site-header--intro")) {
      header.classList.add("is-revealed");
    }
    window.scrollTo({ top: offsetPastHero, behavior: "instant" });
    window.removeEventListener("scroll", onIntroScroll);
    window.removeEventListener("resize", onIntroResize);
    window.removeEventListener("touchstart", onTouchStart);
    window.removeEventListener("touchmove", onTouchMove);
    window.removeEventListener("touchend", onTouchEnd);
  };

  const renderIntro = (p: number) => {
    // Phase 1 (0 -> 0.52): smooth scroll-drawn B curves behind the wordmark
    const drawP = clamp01(p / 0.52);
    introDrawPaths.forEach((path, i) => {
      path.style.strokeDashoffset = `${drawLengths[i] * (1 - drawP)}`;
    });

    if (introCue) {
      introCue.style.opacity = `${clamp01(1 - p / 0.16)}`;
    }

    // Phase 2 (0.50 -> 0.98): eased logo expansion & fade-out as homepage hero glides in
    const openP = easeOutCubic(clamp01((p - 0.5) / 0.44));
    introLogoLayer.style.transform = `scale(${1 + openP * 0.2})`;
    introLogoLayer.style.opacity = `${1 - openP}`;
    introLogoLayer.style.pointerEvents = openP > 0.45 ? "none" : "auto";

    const heroOpacity = easeOutCubic(clamp01((p - 0.54) / 0.4));
    const heroY = (1 - heroOpacity) * 26;
    introHeroLayer.style.opacity = `${heroOpacity}`;
    introHeroLayer.style.transform = `translate3d(0, ${heroY}px, 0)`;
    introHeroLayer.classList.toggle("is-interactive", heroOpacity > 0.6);

    if (header && header.classList.contains("site-header--intro")) {
      header.classList.toggle("is-revealed", p >= 0.58);
    }
  };

  const stepIntro = () => {
    if (introFinished) return;
    const mobile = isMobileIntro();

    if (autoCompleting) {
      // Smooth single-swipe completion glide (~420ms) on mobile
      smoothP = Math.min(smoothP + 0.045, 1);
      renderIntro(smoothP);
      if (smoothP >= 0.995) {
        lockIntroComplete();
        return;
      }
      introRaf = requestAnimationFrame(stepIntro);
      return;
    }

    const diff = targetP - smoothP;
    if (Math.abs(diff) < 0.0012) {
      smoothP = targetP;
      renderIntro(smoothP);
      introRaf = 0;
      if (smoothP >= 0.985 && targetP >= 0.99) {
        lockIntroComplete();
      }
      return;
    }

    // Desktop keeps gentle 0.13 inertia for wheel notches; mobile uses snappier 0.22 thumb tracking
    smoothP += diff * (mobile ? 0.22 : 0.13);
    renderIntro(smoothP);
    if (smoothP >= 0.985 && targetP >= 0.99) {
      lockIntroComplete();
      return;
    }
    introRaf = requestAnimationFrame(stepIntro);
  };

  const triggerMobileAutoComplete = () => {
    if (introFinished || autoCompleting || !isMobileIntro()) return;
    autoCompleting = true;
    targetP = 1;
    if (!introRaf) {
      introRaf = requestAnimationFrame(stepIntro);
    }
  };

  // Lock total scroll distance from initial height so mobile URL-bar collapse doesn't jump progress
  let totalScrollDist = Math.max(introStage.offsetHeight - window.innerHeight, 1);
  let lastViewportW = window.innerWidth;

  const onIntroResize = () => {
    if (introFinished) return;
    if (window.innerWidth !== lastViewportW) {
      lastViewportW = window.innerWidth;
      totalScrollDist = Math.max(introStage.offsetHeight - window.innerHeight, 1);
    }
    onIntroScroll();
  };

  const onIntroScroll = () => {
    if (introFinished || autoCompleting) return;
    targetP = clamp01(window.scrollY / totalScrollDist);
    // On mobile, once a swipe crosses 38% of the short track, glide cleanly to completion
    if (isMobileIntro() && targetP >= 0.38) {
      triggerMobileAutoComplete();
      return;
    }
    if (!introRaf) {
      introRaf = requestAnimationFrame(stepIntro);
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    if (introFinished || autoCompleting || e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchDeltaY = 0;
  };

  const onTouchMove = (e: TouchEvent) => {
    if (introFinished || autoCompleting || e.touches.length !== 1) return;
    touchDeltaY = touchStartY - e.touches[0].clientY;
  };

  const onTouchEnd = () => {
    if (introFinished || autoCompleting || !isMobileIntro()) return;
    // Any deliberate upward swipe (> 32px) or partial scroll (> 18%) completes in one smooth motion
    if (touchDeltaY > 32 || targetP >= 0.18) {
      triggerMobileAutoComplete();
    }
  };

  window.addEventListener("scroll", onIntroScroll, { passive: true });
  window.addEventListener("resize", onIntroResize, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: true });
  window.addEventListener("touchend", onTouchEnd, { passive: true });

  targetP = clamp01(window.scrollY / totalScrollDist);
  smoothP = targetP;
  renderIntro(smoothP);
  if (targetP >= 0.99) {
    lockIntroComplete();
  }
}
