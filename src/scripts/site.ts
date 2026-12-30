// Shared UI behaviors across all pages (header scroll, nav dialog, scroll-rise reveals)

const header = document.getElementById("siteHeader");
const siteMenu = document.getElementById("siteMenu") as HTMLDialogElement | null;
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");

// 1. Header rule on scroll
if (header) {
  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
}

// 2. Native <dialog> navigation menu
if (menuToggle && siteMenu) {
  menuToggle.addEventListener("click", () => {
    siteMenu.showModal();
    menuToggle.setAttribute("aria-expanded", "true");
  });

  siteMenu.addEventListener("close", () => {
    menuToggle.setAttribute("aria-expanded", "false");
  });
}

if (menuClose && siteMenu) {
  menuClose.addEventListener("click", () => siteMenu.close());
}

// Light-dismiss fallback for browsers without native dialog closedby="any"
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e: PointerEvent, dialog: Element) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// 3. Scroll-triggered subtle text reveals (honors prefers-reduced-motion)
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const riseEls = document.querySelectorAll<HTMLElement>(".scroll-rise");

if (riseEls.length > 0) {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    riseEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const riseObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            riseObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    riseEls.forEach((el) => riseObserver.observe(el));
  }
}

// 4. Mobile-only "Learn more" disclosures: open by default on desktop (> 640px), collapsed on mobile (<= 640px)
const mobileMores = document.querySelectorAll<HTMLDetailsElement>("details.mobile-more");
if (mobileMores.length > 0) {
  const mobileMq = window.matchMedia("(max-width: 640px)");
  const syncMobileMores = () => {
    mobileMores.forEach((det) => {
      det.open = !mobileMq.matches;
    });
  };
  syncMobileMores();
  mobileMq.addEventListener("change", syncMobileMores);
}

// 5. Reliable ambient video autoplay (iOS Safari + Chrome) with play fallback
const ambientVideos = document.querySelectorAll<HTMLVideoElement>("video[data-ambient-video]");
if (ambientVideos.length > 0 && !prefersReducedMotion) {
  const tryPlay = (video: HTMLVideoElement) => {
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const fallback = video.parentElement?.querySelector<HTMLButtonElement>(".video-play-fallback");
    const promise = video.play();
    if (promise && typeof promise.then === "function") {
      promise
        .then(() => {
          if (fallback) fallback.hidden = true;
        })
        .catch((err: DOMException) => {
          if (err && err.name === "AbortError") return;
          if (fallback) fallback.hidden = false;
        });
    }
  };

  ambientVideos.forEach((video) => {
    const fallback = video.parentElement?.querySelector<HTMLButtonElement>(".video-play-fallback");
    if (fallback) {
      fallback.addEventListener("click", () => {
        video.muted = true;
        video.playsInline = true;
        video.play().then(() => {
          fallback.hidden = true;
        }).catch(() => {});
      });
    }
  });

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            if (video.paused) {
              tryPlay(video);
            }
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );
    ambientVideos.forEach((video) => videoObserver.observe(video));
  } else {
    ambientVideos.forEach((video) => tryPlay(video));
  }
}
