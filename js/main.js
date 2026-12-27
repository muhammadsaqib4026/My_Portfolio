/* ==========================================================================
   Portfolio Interactive Logic (Vanilla JS, Zero Dependencies)
   ========================================================================== */

(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => {
      const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return map[ch];
    });
  }

  /* ------------------------------------------------------------------------
     Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMobileNav();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Download CV Link (native download with status announcement)
     ------------------------------------------------------------------------ */
  const cvBtn = document.getElementById("cv-btn");
  if (cvBtn) {
    cvBtn.addEventListener("click", () => {
      if (data.profile.cvUrl) {
        showToast("Downloading CV...");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard.`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Render Skills
     ------------------------------------------------------------------------ */
  const skillsGrid = document.getElementById("skills-grid");
  const tierLabels = {
    strong: "Strong",
    working: "Working Knowledge",
    familiar: "Familiar / Exploring",
  };

  if (skillsGrid) {
    skillsGrid.innerHTML = data.skills
      .map(
        (group) => `
        <article class="skill-card reveal">
          <h3 class="skill-card__title">${escapeHtml(group.category)}</h3>
          <ul class="skill-pills">
            ${group.items
              .map(
                (item) => `
                <li class="skill-pill" title="${escapeHtml(tierLabels[item.tier] || "")}">
                  <span class="tier-dot tier-dot--${escapeHtml(item.tier)}" aria-hidden="true"></span>
                  <span>${escapeHtml(item.name)}</span>
                  <span class="visually-hidden">(${escapeHtml(tierLabels[item.tier] || "")})</span>
                </li>`
              )
              .join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render Education Coursework
     ------------------------------------------------------------------------ */
  const courseworkList = document.getElementById("coursework-list");
  if (courseworkList) {
    courseworkList.innerHTML = data.education.coursework
      .map((course) => `<li class="tag">${escapeHtml(course)}</li>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render Experience & Achievements
     ------------------------------------------------------------------------ */
  const experienceList = document.getElementById("experience-list");
  if (experienceList) {
    experienceList.innerHTML = data.experience
      .map(
        (item) => `
        <li class="timeline-item reveal">
          <div class="timeline-date">${escapeHtml(item.date)}</div>
          <div>
            <div class="timeline-head">
              <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
              <span class="pill pill--accent">${escapeHtml(item.type)}</span>
            </div>
            <p class="timeline-org">${escapeHtml(item.org)}</p>
            <p class="timeline-desc">${escapeHtml(item.description)}</p>
          </div>
        </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render Certifications
     ------------------------------------------------------------------------ */
  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    certsGrid.innerHTML = data.certifications
      .map(
        (cert) => `
        <article class="cert-card reveal">
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
          <p class="cert-date">${escapeHtml(cert.date)}</p>
          ${
            cert.url
              ? `<a href="${escapeHtml(cert.url)}" target="_blank" rel="noopener noreferrer" class="text-link">Verify credential ↗</a>`
              : ""
          }
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Project Preview Artwork (real screenshot for completed, clean vector
     architecture previews for upcoming planned projects)
     ------------------------------------------------------------------------ */
  function renderProjectPreview(project) {
    if (project.image) {
      return `
        <img
          src="${escapeHtml(project.image)}"
          alt="${escapeHtml(project.imageAlt || project.title)}"
          class="project-screenshot"
          loading="lazy"
          decoding="async"
        >`;
    }

    const visuals = {
      ecommerce: `
        <div class="blueprint-card" aria-hidden="true">
          <div class="blueprint-card__top">
            <span class="blueprint-tag">E-COMMERCE ARCHITECTURE</span>
            <span class="blueprint-num">02</span>
          </div>
          <div class="blueprint-grid-3">
            <div class="blueprint-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span>Catalog</span>
            </div>
            <div class="blueprint-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
              <span>Cart</span>
            </div>
            <div class="blueprint-box">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg>
              <span>Orders</span>
            </div>
          </div>
          <div class="blueprint-line"></div>
          <div class="blueprint-line blueprint-line--short"></div>
        </div>`,
      social: `
        <div class="blueprint-card" aria-hidden="true">
          <div class="blueprint-card__top">
            <span class="blueprint-tag">SOCIAL NETWORK</span>
            <span class="blueprint-num">03</span>
          </div>
          <div class="blueprint-feed">
            <div class="blueprint-post">
              <span class="blueprint-avatar"></span>
              <div class="blueprint-post-lines">
                <div class="blueprint-line"></div>
                <div class="blueprint-line blueprint-line--short"></div>
              </div>
            </div>
            <div class="blueprint-actions">
              <span>Like</span>
              <span>Comment</span>
              <span>Follow</span>
            </div>
          </div>
        </div>`,
      kanban: `
        <div class="blueprint-card" aria-hidden="true">
          <div class="blueprint-card__top">
            <span class="blueprint-tag">PROJECT BOARD</span>
            <span class="blueprint-num">04</span>
          </div>
          <div class="blueprint-grid-3">
            <div class="blueprint-col">
              <span class="blueprint-col__head">To Do</span>
              <span class="blueprint-tile"></span>
              <span class="blueprint-tile"></span>
            </div>
            <div class="blueprint-col">
              <span class="blueprint-col__head">Doing</span>
              <span class="blueprint-tile"></span>
            </div>
            <div class="blueprint-col">
              <span class="blueprint-col__head">Done</span>
              <span class="blueprint-tile blueprint-tile--done"></span>
            </div>
          </div>
        </div>`,
      realtime: `
        <div class="blueprint-card" aria-hidden="true">
          <div class="blueprint-card__top">
            <span class="blueprint-tag">WEBRTC &amp; COLLAB</span>
            <span class="blueprint-num">05</span>
          </div>
          <div class="blueprint-grid-2">
            <div class="blueprint-box blueprint-box--tall">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/></svg>
              <span>Video &amp; Screen</span>
            </div>
            <div class="blueprint-box blueprint-box--tall">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
              <span>Whiteboard</span>
            </div>
          </div>
        </div>`,
    };

    return visuals[project.previewType] || visuals.ecommerce;
  }

  /* ------------------------------------------------------------------------
     Render Unified Projects Grid (no status grouping or badges)
     ------------------------------------------------------------------------ */
  const projectsList = document.getElementById("projects-list");

  function renderProjects() {
    if (!projectsList) return;

    projectsList.innerHTML = data.projects
      .map((project) => {
        const previewFeatures = project.features.slice(0, project.featured ? 4 : 3);
        const remainingCount = project.features.length - previewFeatures.length;

        return `
        <article class="project-card ${project.featured ? "project-card--featured" : ""}">
          <div class="project-media ${project.image ? "project-media--photo" : "project-media--blueprint"}">
            ${renderProjectPreview(project)}
          </div>
          <div class="project-body">
            <div class="project-meta-row">
              <span class="pill pill--accent">${escapeHtml(project.number)}</span>
              ${project.featured ? `<span class="pill pill--flagship">Flagship Project</span>` : ""}
            </div>

            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
            <p class="project-desc">${escapeHtml(project.shortDesc)}</p>

            <div class="project-highlights">
              <p class="project-highlights__title">${escapeHtml(project.featuresHeading)}</p>
              <ul class="project-features">
                ${previewFeatures.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                ${
                  remainingCount > 0
                    ? `<li class="project-features__more">+${remainingCount} more in details</li>`
                    : ""
                }
              </ul>
            </div>

            <ul class="tag-list">
              ${project.stack.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join("")}
            </ul>

            <div class="project-actions">
              <button type="button" class="btn btn--sm ${project.featured ? "btn--primary" : "btn--secondary"}" data-open-project="${escapeHtml(project.id)}">
                View Details
              </button>
              ${
                project.liveUrl
                  ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--sm btn--secondary">Live Application ↗</a>`
                  : ""
              }
              ${
                project.githubUrl
                  ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">GitHub ↗</a>`
                  : ""
              }
            </div>
          </div>
        </article>`;
      })
      .join("");

    projectsList.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const project = data.projects.find((p) => p.id === btn.dataset.openProject);
        if (project) openProjectDialog(project);
      });
    });
  }

  renderProjects();

  /* ------------------------------------------------------------------------
     Native <dialog> Project Details Modal
     ------------------------------------------------------------------------ */
  const dialog = document.getElementById("project-dialog");
  const dialogCategory = document.getElementById("dialog-category");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");
  const dialogFooter = document.getElementById("dialog-footer");

  function openProjectDialog(project) {
    if (!dialog || !dialogTitle || !dialogBody || !dialogFooter) return;

    if (dialogCategory) {
      dialogCategory.textContent = project.featured
        ? `${project.number} · Flagship Project`
        : project.number;
    }
    dialogTitle.textContent = `${project.title} — ${project.subtitle}`;

    dialogBody.innerHTML = `
      ${
        project.image
          ? `<div class="dialog-media">
              <img
                src="${escapeHtml(project.image)}"
                alt="${escapeHtml(project.imageAlt || project.title)}"
                class="dialog-screenshot"
                decoding="async"
              >
            </div>`
          : ""
      }
      <div>
        <h2 class="dialog-section-title">Overview</h2>
        <p class="dialog-text">${escapeHtml(project.shortDesc)}</p>
      </div>
      <div>
        <h2 class="dialog-section-title">${escapeHtml(project.featuresHeading)}</h2>
        <ul class="dialog-list">
          ${project.features.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <h2 class="dialog-section-title">Project Notes</h2>
        <p class="dialog-text">${escapeHtml(project.note)}</p>
      </div>
      <div>
        <h2 class="dialog-section-title">Technology Stack</h2>
        <ul class="tag-list">
          ${project.stack.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join("")}
        </ul>
      </div>
    `;

    dialogFooter.innerHTML = `
      ${
        project.liveUrl
          ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">Live Application ↗</a>`
          : ""
      }
      ${
        project.githubUrl
          ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">View on GitHub ↗</a>`
          : ""
      }
      <form method="dialog">
        <button type="submit" class="btn btn--outline">Close</button>
      </form>
    `;

    dialog.showModal();
  }

  // Clean returnValue on close & Safari light-dismiss fallback for closedby="any"
  if (dialog) {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (event, el) => {
        const rect = el.getBoundingClientRect();
        return (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = outside(event, dialog);
      });
      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && outside(event, dialog)) {
          dialog.close();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal (respects reduced motion)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => {
      el.classList.add("will-animate");
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Active Nav Scroll-Spy
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll(".primary-nav .nav-link");
  const sections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => spy.observe(section));
  }
})();
