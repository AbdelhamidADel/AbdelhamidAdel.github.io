// @ts-check
/* Portfolio interactions — navigation, reveal, counters, pipeline stages, form. */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /** @type {HTMLElement | null} */
  const header = /** @type {HTMLElement | null} */ (
    document.querySelector("#site-header")
  );
  /** @type {HTMLElement | null} */
  const navPanel = /** @type {HTMLElement | null} */ (
    document.querySelector("#nav-panel")
  );
  /** @type {HTMLButtonElement | null} */
  const navToggle = /** @type {HTMLButtonElement | null} */ (
    document.querySelector("#nav-toggle")
  );
  /** @type {HTMLElement | null} */
  const navBackdrop = /** @type {HTMLElement | null} */ (
    document.querySelector("#nav-backdrop")
  );
  /** @type {NodeListOf<HTMLAnchorElement>} */
  const navLinks = /** @type {NodeListOf<HTMLAnchorElement>} */ (
    document.querySelectorAll(".nav-link[data-nav]")
  );

  /** @type {HTMLElement | null} */
  let lastFocused = null;

  /**
   * Open or close the mobile navigation panel.
   * @param {boolean} open
   * @param {boolean} [restoreFocus]
   */
  function setMenuOpen(open, restoreFocus = true) {
    if (!navPanel || !navToggle) return;

    navPanel.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);

    if (open) {
      lastFocused =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      // Wait for the panel to become visible before moving focus into it.
      let focusTimer = 0;

      const focusFirstLink = () => {
        window.clearTimeout(focusTimer);
        navPanel.removeEventListener("transitionend", handleTransition);
        if (!navPanel.classList.contains("is-open")) return;
        const firstLink = navPanel.querySelector("a");
        if (firstLink instanceof HTMLElement) firstLink.focus();
      };

      /** @param {TransitionEvent} event */
      const handleTransition = (event) => {
        if (event.target === navPanel && event.propertyName === "opacity") {
          focusFirstLink();
        }
      };

      navPanel.addEventListener("transitionend", handleTransition);
      focusTimer = window.setTimeout(focusFirstLink, 400);
    } else if (restoreFocus && lastFocused) {
      lastFocused.focus();
      lastFocused = null;
    }
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navPanel?.classList.contains("is-open") ?? false;
      setMenuOpen(!isOpen);
    });
  }

  navBackdrop?.addEventListener("click", () => setMenuOpen(false));

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.hash.slice(1);
      if (!targetId) return;

      // Close the menu first so body overflow no longer blocks scrolling.
      event.preventDefault();
      setMenuOpen(false, false);

      const target = document.getElementById(targetId);
      if (!target) return;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
      window.history.pushState(null, "", link.hash);

      // Keep keyboard focus on the destination instead of a hidden menu link.
      const heading = target.querySelector("h1, h2, h3") ?? target;
      if (!(heading instanceof HTMLElement)) return;
      heading.setAttribute("tabindex", "-1");
      window.setTimeout(() => heading.focus({ preventScroll: true }), 0);
    });
  });

  navPanel?.addEventListener("keydown", (event) => {
    if (!navPanel.classList.contains("is-open") || event.key !== "Tab") return;

    const focusable = navPanel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])'
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!(first instanceof HTMLElement) || !(last instanceof HTMLElement)) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navPanel?.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });

  /* Header scroll state */
  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Active section */
  const sectionIds = ["about", "stack", "work", "writing", "credentials", "contact"];
  /** @type {HTMLElement[]} */
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el) => el instanceof HTMLElement);

  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;

        const id = visible.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.hash === `#${id}`);
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Reveal on scroll */
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* Interactive pipeline stages */
  /** @type {NodeListOf<HTMLElement>} */
  const pipelines = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll("[data-pipeline]")
  );

  pipelines.forEach((pipeline) => {
    const detail = pipeline.querySelector(".pipeline__detail");
    const stages = pipeline.querySelectorAll(".pipeline__stage");
    if (!(detail instanceof HTMLElement)) return;

    stages.forEach((stage) => {
      stage.addEventListener("click", () => {
        if (!(stage instanceof HTMLButtonElement)) return;

        const nextDetail = stage.dataset.detail ?? "";
        stages.forEach((candidate) => {
          if (!(candidate instanceof HTMLButtonElement)) return;
          const active = candidate === stage;
          candidate.classList.toggle("is-active", active);
          candidate.setAttribute("aria-pressed", String(active));
        });

        detail.textContent = nextDetail;
      });
    });
  });

  /* Contact form — progressive enhancement over the Formspree action */
  /** @type {HTMLFormElement | null} */
  const contactForm = /** @type {HTMLFormElement | null} */ (
    document.querySelector("#contact-form")
  );
  /** @type {HTMLElement | null} */
  const formStatus = /** @type {HTMLElement | null} */ (
    document.querySelector("#form-status")
  );

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) return;

      const submitButton = /** @type {HTMLButtonElement | null} */ (
        contactForm.querySelector('button[type="submit"]')
      );

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
      }

      formStatus.textContent = "Sending...";
      formStatus.removeAttribute("data-state");

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`Form submission failed: ${response.status}`);
        }

        contactForm.reset();
        formStatus.textContent =
          "Message sent. I'll reply within 1–2 business days.";
      } catch {
        formStatus.textContent =
          "Something went wrong. Please email Abdelhamidadel67@gmail.com directly.";
        formStatus.dataset.state = "error";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute("aria-busy");
        }
      }
    });
  }
})();
