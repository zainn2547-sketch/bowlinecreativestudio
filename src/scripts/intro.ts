// Pure scroll-driven logo intro on /:
// Desktop: smooth scroll-linked draw & fade-out (unchanged).
// Mobile/touch: locks page scroll during the intro so a single upward swipe finishes the animation
// cleanly and lands at the very top of the homepage hero without bleeding scroll momentum onto the page.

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
  let lastAutoTime = 0;

  const lockIntroComplete = () => {
    if (introFinished) return;
    introFinished = true;
    autoCompleting = false;
    if (introRaf) {
      cancelAnimationFrame(introRaf);
      introRaf = 0;
    }

    const mobile = isMobileIntro();
    const offsetPastHero = mobile
      ? 0
      : Math.max(window.scrollY - (introStage.offsetHeight - window.innerHeight), 0);

    document.documentElement.classList.remove("intro-mobile-lock");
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
    window.removeEventListener("touchcancel", onTouchEnd);
    if (introCue) introCue.removeEventListener("click", onCueClick);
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

  const stepIntro = (now: number) => {
    if (introFinished) return;

    if (autoCompleting) {
      // Time-based smooth glide (~520ms for full 0->1) regardless of 60Hz/120Hz mobile refresh rate
      const dt = Math.min(Math.max(now - lastAutoTime, 0), 32);
      lastAutoTime = now;
      smoothP = Math.min(smoothP + dt / 520, 1);
      renderIntro(smoothP);
      if (smoothP >= 0.998) {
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

    smoothP += diff * (isMobileIntro() ? 0.24 : 0.13);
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
    lastAutoTime = performance.now();
    if (!introRaf) {
      introRaf = requestAnimationFrame(stepIntro);
    }
  };

  let totalScrollDist = Math.max(introStage.offsetHeight - window.innerHeight, 1);
  let lastViewportW = window.innerWidth;

  const onIntroResize = () => {
    if (introFinished) return;
    if (window.innerWidth !== lastViewportW) {
      lastViewportW = window.innerWidth;
      totalScrollDist = Math.max(introStage.offsetHeight - window.innerHeight, 1);
      document.documentElement.classList.toggle("intro-mobile-lock", isMobileIntro());
    }
    if (!isMobileIntro()) {
      onIntroScroll();
    }
  };

  const onIntroScroll = () => {
    if (introFinished || autoCompleting || isMobileIntro()) return;
    targetP = clamp01(window.scrollY / totalScrollDist);
    if (!introRaf) {
      introRaf = requestAnimationFrame(stepIntro);
    }
  };

  const onTouchStart = (e: TouchEvent) => {
    if (introFinished || autoCompleting || !isMobileIntro() || e.touches.length !== 1) return;
    touchStartY = e.touches[0].clientY;
    touchDeltaY = 0;
  };

  const onTouchMove = (e: TouchEvent) => {
    if (introFinished || !isMobileIntro() || e.touches.length !== 1) return;
    // Block native page scrolling while intro is active so zero scroll bleeds onto the homepage
    if (e.cancelable) e.preventDefault();
    if (autoCompleting) return;

    touchDeltaY = Math.max(touchStartY - e.touches[0].clientY, 0);
    // Live tactile feedback under the thumb, then auto-complete once dragged > 55px
    targetP = clamp01(touchDeltaY / 160);
    if (!introRaf) {
      introRaf = requestAnimationFrame(stepIntro);
    }
    if (touchDeltaY >= 55) {
      triggerMobileAutoComplete();
    }
  };

  const onTouchEnd = () => {
    if (introFinished || autoCompleting || !isMobileIntro()) return;
    if (touchDeltaY > 24 || targetP >= 0.14) {
      triggerMobileAutoComplete();
    } else {
      // Tiny accidental tap: spring cleanly back to 0
      targetP = 0;
      if (!introRaf) {
        introRaf = requestAnimationFrame(stepIntro);
      }
    }
  };

  const onCueClick = () => {
    if (introFinished) return;
    if (isMobileIntro()) {
      triggerMobileAutoComplete();
    } else {
      window.scrollTo({ top: totalScrollDist, behavior: "smooth" });
    }
  };

  // If landing via hash or already scrolled down, skip intro immediately
  if (window.scrollY > 10 || window.location.hash) {
    lockIntroComplete();
  } else {
    if (isMobileIntro()) {
      document.documentElement.classList.add("intro-mobile-lock");
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    window.addEventListener("scroll", onIntroScroll, { passive: true });
    window.addEventListener("resize", onIntroResize, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    if (introCue) introCue.addEventListener("click", onCueClick);

    targetP = isMobileIntro() ? 0 : clamp01(window.scrollY / totalScrollDist);
    smoothP = targetP;
    renderIntro(smoothP);
    if (!isMobileIntro() && targetP >= 0.99) {
      lockIntroComplete();
    }
  }
}
