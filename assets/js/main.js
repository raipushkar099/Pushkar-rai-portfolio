(() => {
  "use strict";

  // =========================================================
  // Social Profile Links — paste your real URLs once here!
  // Every GitHub & LinkedIn button on the site updates automatically.
  // =========================================================
  const SOCIAL_LINKS = {
    github: "https://github.com/raipushkar099/",
    linkedin: ,
  };

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  // ---------------------------------------------------------
  // 1. Two-state Color Scheme Toggle (System default <-> Override)
  // ---------------------------------------------------------
  const getSystemScheme = () => (systemDarkQuery.matches ? "dark" : "light");
  const getStoredScheme = () => {
    try {
      const value = localStorage.getItem("color-scheme");
      return value === "light" || value === "dark" ? value : null;
    } catch (_) {
      return null;
    }
  };
  const getRenderedScheme = () => getStoredScheme() ?? getSystemScheme();

  const applyScheme = (scheme) => {
    if (!colorSchemeMeta) return;
    colorSchemeMeta.content = scheme ?? "light dark";
  };

  const themeToggleBtn = document.getElementById("themeToggle");
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const target = getRenderedScheme() === "dark" ? "light" : "dark";
      const system = getSystemScheme();

      try {
        if (target === system) {
          localStorage.removeItem("color-scheme");
          applyScheme(null);
        } else {
          localStorage.setItem("color-scheme", target);
          applyScheme(target);
        }
      } catch (_) {
        applyScheme(target === system ? null : target);
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyScheme(event.newValue === "light" || event.newValue === "dark" ? event.newValue : null);
    }
  });

  // ---------------------------------------------------------
  // 2. Sticky Header State & Mobile Nav Auto-Close
  // ---------------------------------------------------------
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const mainNavCollapse = document.getElementById("mainNav");
  if (mainNavCollapse && window.bootstrap) {
    mainNavCollapse.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        const instance = window.bootstrap.Collapse.getInstance(mainNavCollapse);
        if (instance) instance.hide();
      });
    });
  }

  // Active nav highlight via IntersectionObserver
  const navLinks = Array.from(document.querySelectorAll(".navbar-nav .nav-link[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const activeId = `#${visible.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === activeId);
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // ---------------------------------------------------------
  // 3. Project Filter Controls
  // ---------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const projectItems = document.querySelectorAll(".project-item[data-category]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      filterButtons.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });

      projectItems.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        card.hidden = selected !== "all" && !categories.includes(selected);
      });
    });
  });

  // ---------------------------------------------------------
  // 4. Native <dialog> Preview Modal (Images & PDF)
  // ---------------------------------------------------------
  const dialog = document.getElementById("previewDialog");
  const dialogTitle = document.getElementById("previewDialogTitle");
  const dialogCaption = document.getElementById("previewDialogCaption");
  const dialogBody = document.getElementById("previewDialogBody");
  const openNewTabLink = document.getElementById("previewOpenNewTab");
  const downloadLink = document.getElementById("previewDownloadLink");

  const openPreview = (trigger) => {
    if (!dialog || !dialogBody) return;
    const { modalType, modalSrc, modalTitle, modalCaption } = trigger.dataset;
    if (!modalSrc) return;

    dialogTitle.textContent = modalTitle || "Preview";
    dialogCaption.textContent = modalCaption || "";
    openNewTabLink.href = modalSrc;
    downloadLink.href = modalSrc;
    dialogBody.innerHTML = "";

    if (modalType === "pdf") {
      const frame = document.createElement("iframe");
      frame.src = modalSrc;
      frame.title = modalTitle || "PDF Preview";
      dialogBody.append(frame);
    } else {
      const img = document.createElement("img");
      img.src = modalSrc;
      img.alt = modalTitle || "Preview image";
      dialogBody.append(img);
    }

    dialog.showModal();
  };

  document.querySelectorAll("[data-modal-src]").forEach((btn) => {
    btn.addEventListener("click", () => openPreview(btn));
  });

  if (dialog) {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      if (dialogBody) dialogBody.innerHTML = "";
    });

    // Light-dismiss fallback for browsers without HTMLDialogElement.prototype.closedBy
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (event) => {
        const rect = dialog.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutside(event);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutside(event)) {
          dialog.close();
        }
      });
    }
  }

  // ---------------------------------------------------------
  // 5. Copy Email / Phone Helper with Toast Feedback
  // ---------------------------------------------------------
  const copyToast = document.getElementById("copyToast");
  let toastTimer;

  const showToast = (message) => {
    if (!copyToast) return;
    copyToast.textContent = message;
    copyToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      copyToast.hidden = true;
    }, 2400);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch (_) {
        showToast(`Select and copy: ${value}`);
      }
    });
  });

  // ---------------------------------------------------------
  // 5b. Project Live Link Handler (auto-activates when href URL is set)
  // ---------------------------------------------------------
  document.querySelectorAll("[data-live-link]").forEach((link) => {
    const rawHref = (link.getAttribute("href") || "").trim();
    const isPending = rawHref === "" || rawHref === "#";
    const labelEl = link.querySelector(".live-label");
    const projectName = link.dataset.projectName || "this project";

    if (isPending) {
      link.classList.add("is-pending");
      link.setAttribute("aria-disabled", "true");
      link.title = `Add the live server URL for ${projectName} in index.html`;
      if (labelEl) labelEl.textContent = "Live Link (Soon)";
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`Live URL not added yet for ${projectName} — paste it in index.html.`);
      });
    } else {
      link.classList.remove("is-pending");
      link.removeAttribute("aria-disabled");
      if (labelEl) labelEl.textContent = "Live Demo";
    }
  });

  // ---------------------------------------------------------
  // 5c. GitHub & LinkedIn Social Links (auto-activates from HTML href or SOCIAL_LINKS)
  // ---------------------------------------------------------
  const formatProfileLabel = (url) => {
    try {
      const parsed = new URL(url);
      return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname.replace(/\/$/, "")}`;
    } catch (_) {
      return url;
    }
  };

  document.querySelectorAll("[data-social]").forEach((link) => {
    const platform = link.dataset.social;
    const htmlHref = (link.getAttribute("href") || "").trim();
    const configHref = (SOCIAL_LINKS[platform] || "").trim();
    const resolvedUrl = htmlHref && htmlHref !== "#" ? htmlHref : configHref;
    const displayName = platform === "linkedin" ? "LinkedIn" : "GitHub";

    if (resolvedUrl) {
      link.setAttribute("href", resolvedUrl);
      link.classList.remove("is-pending");
      link.removeAttribute("aria-disabled");
      link.title = `Open Pushkar Rai on ${displayName}`;
      const labelEl = link.querySelector(`[data-social-label="${platform}"]`);
      if (labelEl) labelEl.textContent = formatProfileLabel(resolvedUrl);
    } else {
      link.classList.add("is-pending");
      link.setAttribute("aria-disabled", "true");
      link.title = `Add your ${displayName} URL in assets/js/main.js (SOCIAL_LINKS)`;
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`Add your ${displayName} URL in assets/js/main.js (SOCIAL_LINKS.${platform}).`);
      });
    }
  });

  // ---------------------------------------------------------
  // 6. Contact Form Post-Interaction Validation & ARIA Sync
  // ---------------------------------------------------------
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const announcer = document.createElement("div");
  announcer.setAttribute("aria-live", "polite");
  announcer.classList.add("visually-hidden");
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute("aria-label")}: `);
    });
    return copy.textContent.replace(/\s+/g, " ").trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
    clearTimeout(announceTimer);
    announcer.textContent = "";
    announcedField = el;
    announceTimer = setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  if (contactForm) {
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const dirtyState = new WeakMap();
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false) => {
      if (!el.matches?.("input, select, textarea")) return;
      const invalid = supportsUserInvalid
        ? el.matches(":user-invalid")
        : el.classList.contains("user-invalid-fallback");

      if (invalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    const updateFallback = (el) => {
      const valid = el.validity.valid;
      el.classList.toggle("user-invalid-fallback", !valid);
      el.classList.toggle("user-valid-fallback", valid);
      syncAria(el, !valid);
    };

    contactForm.querySelectorAll("input, textarea").forEach((el) => syncAria(el));

    contactForm.addEventListener(
      "blur",
      (event) => {
        const el = event.target;
        if (!el.matches?.("input, textarea")) return;
        if (!supportsUserInvalid) {
          const state = dirtyState.get(el) || { interacted: false, blurred: false };
          state.blurred = true;
          dirtyState.set(el, state);
          if (state.interacted) updateFallback(el);
        } else {
          syncAria(el, true);
        }
      },
      true
    );

    contactForm.addEventListener("input", (event) => {
      const el = event.target;
      if (!el.matches?.("input, textarea")) return;
      if (!supportsUserInvalid) {
        const state = dirtyState.get(el) || { interacted: false, blurred: false };
        state.interacted = true;
        dirtyState.set(el, state);
        if (state.blurred) updateFallback(el);
      } else if (el.hasAttribute("aria-invalid")) {
        syncAria(el);
      }
    });

    contactForm.addEventListener(
      "invalid",
      (event) => {
        const el = event.target;
        announced.add(el);
        if (!supportsUserInvalid) {
          dirtyState.set(el, { interacted: true, blurred: true });
          el.classList.add("user-invalid-fallback");
          el.classList.remove("user-valid-fallback");
        }
        syncAria(el);
      },
      true
    );

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        const firstInvalid = contactForm.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      const body = `Hi Pushkar,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoUrl = `mailto:raipushkar099@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email app with your message...";
      }
      window.location.href = mailtoUrl;
    });
  }

  // ---------------------------------------------------------
  // 7. Scroll-Driven Reveal Fallback (when view() unsupported)
  // ---------------------------------------------------------
  const supportsViewTimeline = CSS.supports(
    "(animation-timeline: view()) and (animation-range: entry)"
  );
  if (
    !supportsViewTimeline &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches &&
    "IntersectionObserver" in window
  ) {
    const revealEls = document.querySelectorAll(".reveal");
    revealEls.forEach((el) => el.classList.add("io-ready"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("io-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ---------------------------------------------------------
  // 8. Dynamic Copyright Year
  // ---------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
