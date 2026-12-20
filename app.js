/**
 * ============================================================================
 * MADHURI KRISHNAMOHAN JAISWAL — PORTFOLIO APPLICATION LOGIC
 * ============================================================================
 */
(function () {
  "use strict";

  const STORAGE_KEY = "madhuri_portfolio_data_v1";

  // Deep clone helper
  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Load saved edits from localStorage, falling back to PORTFOLIO_DEFAULT_DATA
  function loadData() {
    const defaults = clone(window.PORTFOLIO_DEFAULT_DATA);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return defaults;
      const parsed = JSON.parse(saved);
      return {
        ...defaults,
        ...parsed,
        personal: {
          ...defaults.personal,
          ...(parsed.personal || {}),
          socials: {
            ...defaults.personal.socials,
            ...((parsed.personal && parsed.personal.socials) || {})
          }
        },
        about: {
          ...defaults.about,
          ...(parsed.about || {})
        }
      };
    } catch (err) {
      console.warn("Could not read saved portfolio data:", err);
      return defaults;
    }
  }

  let portfolioData = loadData();
  let activeEditorTab = "personal";

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    } catch (err) {
      showToast("Saved in session (storage quota reached — use Export data.js to keep changes).");
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isPlaceholderUrl(url) {
    return !url || url === "#" || url.includes("your-linkedin-username") || url.includes("your-github-username") || url.includes("your-instagram-username");
  }

  function getSocialIconSvg(platform) {
    switch (platform) {
      case "linkedin":
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`;
      case "github":
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`;
      case "instagram":
        return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
      default:
        return "";
    }
  }

  function renderSocialLinks(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const socials = portfolioData.personal.socials;
    const items = [
      { key: "linkedin", label: "LinkedIn", url: socials.linkedin },
      { key: "github", label: "GitHub", url: socials.github },
      { key: "instagram", label: "Instagram", url: socials.instagram }
    ];

    el.innerHTML = items
      .map(
        (item) => `
        <a class="social-btn" href="${escapeHtml(item.url || "#")}" target="_blank" rel="noopener noreferrer" data-social-key="${item.key}">
          ${getSocialIconSvg(item.key)}
          <span>${item.label}</span>
        </a>`
      )
      .join("");
  }

  /* ==================== RENDER PORTFOLIO SECTIONS ==================== */
  function renderHero() {
    const p = portfolioData.personal;
    document.getElementById("hero-availability").textContent = p.availability;
    document.getElementById("hero-greeting").textContent = p.heroGreeting;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-role").textContent = p.roleHeadline;
    document.getElementById("hero-summary").textContent = p.heroSummary;
    document.getElementById("hero-age").textContent = p.age;
    document.getElementById("hero-gender").textContent = p.gender;

    const photoEl = document.getElementById("hero-profile-img");
    photoEl.src = p.profilePhoto || "assets/profile-placeholder.svg";
    photoEl.alt = `${p.name} profile photo`;

    renderSocialLinks("hero-social-links");
  }

  function renderAbout() {
    const { personal, about } = portfolioData;
    const paraContainer = document.getElementById("about-paragraphs");
    paraContainer.innerHTML = (about.introParagraphs || [])
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");

    document.getElementById("about-interests").innerHTML = (about.interests || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    document.getElementById("about-traits").innerHTML = (about.personalityTraits || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    const infoRows = [
      { label: "Full Name", value: personal.name },
      { label: "Age (Editable)", value: personal.age },
      { label: "Gender", value: personal.gender },
      { label: "Degree", value: "B.Sc. Information Technology" },
      { label: "Expected Graduation", value: "2027" },
      { label: "Location", value: personal.location },
      { label: "Languages", value: personal.languages }
    ];

    document.getElementById("personal-info-list").innerHTML = infoRows
      .map(
        (row) => `
        <div class="info-row">
          <dt>${escapeHtml(row.label)}</dt>
          <dd>${escapeHtml(row.value)}</dd>
        </div>`
      )
      .join("");

    document.getElementById("career-goal-title").textContent = about.careerGoalTitle;
    document.getElementById("career-goal-desc").textContent = about.careerGoalDescription;
  }

  function renderEducation() {
    const container = document.getElementById("education-list");
    container.innerHTML = (portfolioData.education || [])
      .map(
        (edu) => `
        <article class="card edu-card">
          <div class="edu-icon-box" aria-hidden="true">🎓</div>
          <div>
            <div class="edu-top-row">
              <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
              <span class="edu-status">${escapeHtml(edu.status)}</span>
            </div>
            <p class="edu-institution">${escapeHtml(edu.institution)}</p>
            <div class="edu-meta-line">
              <span>📅 ${escapeHtml(edu.duration)}</span>
              <span>📊 ${escapeHtml(edu.marksPlaceholder)}</span>
            </div>
            <ul class="edu-highlights">
              ${(edu.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");
  }

  function renderSkills() {
    const container = document.getElementById("skills-grid");
    container.innerHTML = (portfolioData.skills || [])
      .map((skill) => {
        const isCore = String(skill.levelLabel).toLowerCase().includes("core");
        const initials = skill.name
          .split(" ")
          .map((w) => w[0])
          .join("")
          .slice(0, 3)
          .toUpperCase();
        const pct = Math.min(100, Math.max(10, Number(skill.progress) || 50));

        return `
        <article class="card skill-card">
          <div class="skill-head">
            <div class="skill-title-group">
              <div class="skill-badge-icon" aria-hidden="true">${escapeHtml(initials)}</div>
              <div>
                <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
                <span class="skill-category">${escapeHtml(skill.category)}</span>
              </div>
            </div>
            <span class="skill-level-pill ${isCore ? "core" : ""}">${escapeHtml(skill.levelLabel)}</span>
          </div>
          <p class="skill-desc">${escapeHtml(skill.description)}</p>
          <div class="skill-bar-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} progress">
            <div class="skill-bar-fill" style="width: ${pct}%"></div>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const projects = portfolioData.projects || [];
    grid.innerHTML = projects
      .map(
        (proj) => `
        <article class="card project-card">
          <div class="project-thumb-wrap">
            <img class="project-thumb" src="${escapeHtml(proj.image || "assets/project-placeholder-1.svg")}" alt="${escapeHtml(proj.title)} preview" />
            <span class="project-category-chip">${escapeHtml(proj.category)}</span>
          </div>
          <div class="project-body">
            ${proj.isPlaceholder ? `<span class="placeholder-badge">Editable Placeholder</span>` : ""}
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
            <div class="project-tags">
              ${(proj.tags || []).map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-links">
              <a class="btn btn-primary demo-link-btn" href="${escapeHtml(proj.liveDemoUrl || "#")}" target="_blank" rel="noopener noreferrer">Live Demo</a>
              <a class="btn btn-outline demo-link-btn" href="${escapeHtml(proj.sourceCodeUrl || "#")}" target="_blank" rel="noopener noreferrer">Code</a>
            </div>
          </div>
        </article>`
      )
      .join("");

    // Also render compact Project Summary cards inside Participation & Achievements
    const summaryGrid = document.getElementById("projects-summary-grid");
    if (summaryGrid) {
      summaryGrid.innerHTML = projects
        .map(
          (proj) => `
          <article class="card entry-card">
            <div class="entry-top">
              <h4 class="entry-title">${escapeHtml(proj.title)}</h4>
              ${proj.isPlaceholder ? `<span class="placeholder-badge">Placeholder</span>` : ""}
            </div>
            <p class="entry-meta">${escapeHtml(proj.category)}</p>
            <p class="entry-desc">${escapeHtml(proj.description)}</p>
            <div class="project-tags">
              ${(proj.tags || []).map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderParticipationAndAchievements() {
    // 1. College Participation
    document.getElementById("college-participation-grid").innerHTML = (portfolioData.collegeParticipation || [])
      .map(
        (item) => `
        <article class="card entry-card">
          <div class="entry-top">
            <h4 class="entry-title">${escapeHtml(item.title)}</h4>
            ${item.isPlaceholder ? `<span class="placeholder-badge">Editable Placeholder</span>` : ""}
          </div>
          <p class="entry-meta">${escapeHtml(item.organization)} • ${escapeHtml(item.role)}</p>
          <span class="entry-date">📅 ${escapeHtml(item.date)}</span>
          <p class="entry-desc">${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");

    // 2. Events & Activities
    document.getElementById("events-activities-grid").innerHTML = (portfolioData.eventsAndActivities || [])
      .map(
        (item) => `
        <article class="card entry-card">
          <div class="entry-top">
            <h4 class="entry-title">${escapeHtml(item.title)}</h4>
            ${item.isPlaceholder ? `<span class="placeholder-badge">Editable Placeholder</span>` : ""}
          </div>
          <p class="entry-meta">${escapeHtml(item.organizer)}</p>
          <span class="entry-date">📅 ${escapeHtml(item.date)}</span>
          <p class="entry-desc">${escapeHtml(item.description)}</p>
        </article>`
      )
      .join("");

    // 3. Certificates
    document.getElementById("certificates-grid").innerHTML = (portfolioData.certificates || [])
      .map(
        (cert) => `
        <article class="card entry-card cert-card">
          <img class="cert-thumb" src="${escapeHtml(cert.image || "assets/certificate-placeholder.svg")}" alt="${escapeHtml(cert.title)}" />
          <div>
            <div class="entry-top">
              <h4 class="entry-title">${escapeHtml(cert.title)}</h4>
              ${cert.isPlaceholder ? `<span class="placeholder-badge">Placeholder</span>` : ""}
            </div>
            <p class="entry-meta">${escapeHtml(cert.issuer)}</p>
            <span class="entry-date">📅 ${escapeHtml(cert.date)}</span>
            <p class="entry-desc">${escapeHtml(cert.description)}</p>
            <div style="margin-top:8px;">
              <a class="edit-inline-btn demo-link-btn" href="${escapeHtml(cert.credentialUrl || "#")}" target="_blank" rel="noopener noreferrer">View Credential</a>
            </div>
          </div>
        </article>`
      )
      .join("");

    // 4. Workshops
    document.getElementById("workshops-grid").innerHTML = (portfolioData.workshops || [])
      .map(
        (ws) => `
        <article class="card entry-card">
          <div class="entry-top">
            <h4 class="entry-title">${escapeHtml(ws.title)}</h4>
            ${ws.isPlaceholder ? `<span class="placeholder-badge">Editable Placeholder</span>` : ""}
          </div>
          <p class="entry-meta">${escapeHtml(ws.conductor)}</p>
          <span class="entry-date">📅 ${escapeHtml(ws.date)}</span>
          <p class="entry-desc">${escapeHtml(ws.description)}</p>
        </article>`
      )
      .join("");

    // 6. Achievements
    document.getElementById("milestones-grid").innerHTML = (portfolioData.achievements || [])
      .map(
        (ach) => `
        <article class="card entry-card">
          <div class="entry-top">
            <h4 class="entry-title">${escapeHtml(ach.title)}</h4>
            ${ach.isPlaceholder ? `<span class="placeholder-badge">Editable Placeholder</span>` : ""}
          </div>
          <p class="entry-meta">${escapeHtml(ach.context)}</p>
          <span class="entry-date">📅 ${escapeHtml(ach.date)}</span>
          <p class="entry-desc">${escapeHtml(ach.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderContactSection() {
    const p = portfolioData.personal;
    const items = [
      { icon: "✉️", label: "Email", value: p.email },
      { icon: "📍", label: "Location", value: p.location },
      { icon: "🎓", label: "College", value: "Yashwantrao Chavan College of Arts, Commerce and Science" }
    ];

    document.getElementById("contact-details-list").innerHTML = items
      .map(
        (item) => `
        <div class="contact-item">
          <div class="contact-item-icon" aria-hidden="true">${item.icon}</div>
          <div>
            <span class="contact-item-label">${escapeHtml(item.label)}</span>
            <span class="contact-item-value">${escapeHtml(item.value)}</span>
          </div>
        </div>`
      )
      .join("");

    renderSocialLinks("contact-social-links");
    renderSocialLinks("footer-social-links");
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderEducation();
    renderSkills();
    renderProjects();
    renderParticipationAndAchievements();
    renderContactSection();
  }

  /* ==================== NAVIGATION & SCROLL EFFECTS ==================== */
  function setupNavigation() {
    const header = document.getElementById("site-header");
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    const links = Array.from(document.querySelectorAll(".nav-link"));

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    const sections = links
      .map((l) => document.querySelector(l.getAttribute("href")))
      .filter(Boolean);

    function onScroll() {
      if (window.scrollY > 12) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

      const scrollPos = window.scrollY + 130;
      let currentId = "home";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });

      links.forEach((link) => {
        const matches = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", matches);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupRevealObserver() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ==================== RESUME PREVIEW & DOWNLOAD ==================== */
  function buildResumeHtml() {
    const { personal, about, education, skills, projects } = portfolioData;
    return `
      <div class="resume-head">
        <h1>${escapeHtml(personal.name)}</h1>
        <p>${escapeHtml(personal.roleHeadline)}</p>
        <div class="resume-contact-line">
          <span>Email: ${escapeHtml(personal.email)}</span>
          <span>Location: ${escapeHtml(personal.location)}</span>
          <span>Age: ${escapeHtml(personal.age)}</span>
          <span>Gender: ${escapeHtml(personal.gender)}</span>
        </div>
      </div>

      <div class="resume-sec">
        <h3>Career Objective</h3>
        <p>${escapeHtml(about.careerGoalDescription)}</p>
      </div>

      <div class="resume-sec">
        <h3>Education</h3>
        ${(education || [])
          .map(
            (e) => `
          <p><strong>${escapeHtml(e.degree)}</strong> — ${escapeHtml(e.institution)} (${escapeHtml(e.duration)}) | ${escapeHtml(e.marksPlaceholder)}</p>`
          )
          .join("")}
      </div>

      <div class="resume-sec">
        <h3>Technical Skills</h3>
        <ul>
          ${(skills || [])
            .map((s) => `<li><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.levelLabel)}): ${escapeHtml(s.description)}</li>`)
            .join("")}
        </ul>
      </div>

      <div class="resume-sec">
        <h3>Projects</h3>
        <ul>
          ${(projects || [])
            .map((p) => `<li><strong>${escapeHtml(p.title)}</strong>: ${escapeHtml(p.description)}</li>`)
            .join("")}
        </ul>
      </div>

      <div class="resume-sec">
        <h3>Social Profiles</h3>
        <p>LinkedIn: ${escapeHtml(personal.socials.linkedin)} | GitHub: ${escapeHtml(personal.socials.github)}</p>
      </div>
    `;
  }

  function setupResumeModal() {
    const btn = document.getElementById("download-resume-btn");
    const modal = document.getElementById("resume-modal");
    const closeBtn = document.getElementById("close-resume-modal");
    const printBtn = document.getElementById("print-resume-btn");
    const downloadHtmlBtn = document.getElementById("download-resume-html-btn");
    const sheet = document.getElementById("resume-sheet");

    btn.addEventListener("click", () => {
      const customUrl = (portfolioData.personal.resumeUrl || "").trim();
      if (customUrl) {
        const a = document.createElement("a");
        a.href = customUrl;
        a.download = "Madhuri_Jaiswal_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Downloading your custom Resume file.");
        return;
      }

      sheet.innerHTML = buildResumeHtml();
      modal.hidden = false;
    });

    closeBtn.addEventListener("click", () => {
      modal.hidden = true;
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    printBtn.addEventListener("click", () => {
      window.print();
    });

    downloadHtmlBtn.addEventListener("click", () => {
      const htmlDoc = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${escapeHtml(
        portfolioData.personal.name
      )} - Resume</title><style>body{font-family:Segoe UI,system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#1f2937;line-height:1.6}h1{color:#4c1d95;margin-bottom:4px}h3{color:#6d28d9;border-bottom:1px solid #ddd6fe;padding-bottom:4px;margin-top:22px}.resume-contact-line{display:flex;flex-wrap:wrap;gap:14px;font-size:14px;color:#4b5563}</style></head><body>${buildResumeHtml()}</body></html>`;
      const blob = new Blob([htmlDoc], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Madhuri_Krishnamohan_Jaiswal_Resume.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Resume file downloaded!");
    });
  }

  /* ==================== CONTACT FORM ==================== */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusBanner = document.getElementById("form-status-banner");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const subject = document.getElementById("contact-subject").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      const errors = {
        name: name.length < 2 ? "Please enter your name." : "",
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Please enter a valid email address." : "",
        subject: subject.length < 3 ? "Please enter a subject." : "",
        message: message.length < 10 ? "Please write at least 10 characters." : ""
      };

      document.getElementById("error-name").textContent = errors.name;
      document.getElementById("error-email").textContent = errors.email;
      document.getElementById("error-subject").textContent = errors.subject;
      document.getElementById("error-message").textContent = errors.message;

      if (Object.values(errors).some(Boolean)) {
        statusBanner.className = "form-status-banner error";
        statusBanner.textContent = "Please fix the highlighted fields before sending.";
        return;
      }

      statusBanner.className = "form-status-banner success";
      statusBanner.textContent = `Thank you, ${name}! Your message has been validated and prepared. Note: Since this is a static frontend portfolio, connect Formspree/EmailJS or update your email in js/data.js to receive messages directly.`;
      form.reset();
      showToast("Message ready! Thank you for reaching out.");
    });
  }

  /* ==================== INTERACTIVE PORTFOLIO EDITOR ==================== */
  function openEditor(tabName) {
    activeEditorTab = tabName || "personal";
    document.getElementById("editor-drawer").hidden = false;
    document.querySelectorAll(".editor-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeEditorTab);
    });
    renderEditorBody();
  }

  function closeEditor() {
    document.getElementById("editor-drawer").hidden = true;
  }

  function createField(label, value, onChange, type = "text") {
    const wrap = document.createElement("div");
    wrap.className = "form-group";
    const lbl = document.createElement("label");
    lbl.textContent = label;
    wrap.appendChild(lbl);

    let input;
    if (type === "textarea") {
      input = document.createElement("textarea");
      input.rows = 3;
      input.value = value ?? "";
    } else {
      input = document.createElement("input");
      input.type = type;
      input.value = value ?? "";
    }

    input.addEventListener("input", (e) => {
      onChange(e.target.value);
      saveData();
      renderAll();
    });

    wrap.appendChild(input);
    return wrap;
  }

  function renderArrayEditor(sectionKey, itemLabel, schema) {
    const body = document.getElementById("editor-body");
    const list = portfolioData[sectionKey] || [];

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-sm btn-primary";
    addBtn.textContent = `+ Add New ${itemLabel}`;
    addBtn.addEventListener("click", () => {
      const fresh = { id: `${sectionKey}-${Date.now()}`, isPlaceholder: false };
      schema.forEach((f) => {
        fresh[f.key] = f.defaultValue ?? "";
      });
      portfolioData[sectionKey].push(fresh);
      saveData();
      renderAll();
      renderEditorBody();
    });
    body.appendChild(addBtn);

    list.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "editor-item-card";

      const head = document.createElement("div");
      head.className = "editor-item-head";
      head.innerHTML = `<h4>${escapeHtml(itemLabel)} #${idx + 1}</h4>`;

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-danger-xs";
      delBtn.textContent = "Remove";
      delBtn.addEventListener("click", () => {
        portfolioData[sectionKey].splice(idx, 1);
        saveData();
        renderAll();
        renderEditorBody();
      });
      head.appendChild(delBtn);
      card.appendChild(head);

      schema.forEach((f) => {
        if (f.type === "csv") {
          card.appendChild(
            createField(f.label, (item[f.key] || []).join(", "), (val) => {
              item[f.key] = val
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
              item.isPlaceholder = false;
            })
          );
        } else if (f.type === "number") {
          card.appendChild(
            createField(
              f.label,
              item[f.key],
              (val) => {
                item[f.key] = Number(val) || 0;
              },
              "number"
            )
          );
        } else {
          card.appendChild(
            createField(
              f.label,
              item[f.key],
              (val) => {
                item[f.key] = val;
                item.isPlaceholder = false;
              },
              f.type || "text"
            )
          );
        }
      });

      body.appendChild(card);
    });
  }

  function renderEditorBody() {
    const body = document.getElementById("editor-body");
    body.innerHTML = "";

    if (activeEditorTab === "personal") {
      const p = portfolioData.personal;
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.appendChild(createField("Full Name", p.name, (v) => (p.name = v)));
      card.appendChild(createField("Age (Editable)", p.age, (v) => (p.age = v)));
      card.appendChild(createField("Gender", p.gender, (v) => (p.gender = v)));
      card.appendChild(createField("Headline / Role", p.roleHeadline, (v) => (p.roleHeadline = v)));
      card.appendChild(createField("Hero Summary", p.heroSummary, (v) => (p.heroSummary = v), "textarea"));
      card.appendChild(createField("Email", p.email, (v) => (p.email = v)));
      card.appendChild(createField("Location", p.location, (v) => (p.location = v)));
      card.appendChild(createField("Languages", p.languages, (v) => (p.languages = v)));
      card.appendChild(createField("Profile Photo Path or URL", p.profilePhoto, (v) => (p.profilePhoto = v)));

      // File upload for instant profile photo preview
      const uploadWrap = document.createElement("div");
      uploadWrap.className = "form-group";
      uploadWrap.innerHTML = `<label>Or Upload Profile Photo From Device</label>`;
      const fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = "image/*";
      fileInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          p.profilePhoto = reader.result;
          saveData();
          renderAll();
          showToast("Profile photo updated!");
        };
        reader.readAsDataURL(file);
      });
      uploadWrap.appendChild(fileInput);
      card.appendChild(uploadWrap);

      card.appendChild(createField("Custom Resume PDF URL (optional)", p.resumeUrl, (v) => (p.resumeUrl = v)));
      card.appendChild(createField("LinkedIn URL", p.socials.linkedin, (v) => (p.socials.linkedin = v)));
      card.appendChild(createField("GitHub URL", p.socials.github, (v) => (p.socials.github = v)));
      card.appendChild(createField("Instagram URL", p.socials.instagram, (v) => (p.socials.instagram = v)));
      body.appendChild(card);
    } else if (activeEditorTab === "about") {
      const a = portfolioData.about;
      const card = document.createElement("div");
      card.className = "editor-item-card";
      card.appendChild(
        createField(
          "About Paragraphs (separate with blank line)",
          (a.introParagraphs || []).join("\n\n"),
          (v) => {
            a.introParagraphs = v
              .split(/\n\s*\n/)
              .map((s) => s.trim())
              .filter(Boolean);
          },
          "textarea"
        )
      );
      card.appendChild(
        createField("Interests (comma-separated)", (a.interests || []).join(", "), (v) => {
          a.interests = v.split(",").map((s) => s.trim()).filter(Boolean);
        })
      );
      card.appendChild(
        createField("Personality Traits (comma-separated)", (a.personalityTraits || []).join(", "), (v) => {
          a.personalityTraits = v.split(",").map((s) => s.trim()).filter(Boolean);
        })
      );
      card.appendChild(createField("Career Goal Title", a.careerGoalTitle, (v) => (a.careerGoalTitle = v)));
      card.appendChild(createField("Career Goal Description", a.careerGoalDescription, (v) => (a.careerGoalDescription = v), "textarea"));
      body.appendChild(card);
    } else if (activeEditorTab === "education") {
      renderArrayEditor("education", "Education", [
        { key: "degree", label: "Degree / Course", defaultValue: "New Degree" },
        { key: "institution", label: "College / School", defaultValue: "Institution Name" },
        { key: "duration", label: "Duration / Graduation Year", defaultValue: "2027" },
        { key: "status", label: "Status Badge", defaultValue: "Pursuing" },
        { key: "marksPlaceholder", label: "Marks / CGPA", defaultValue: "[Add Marks]" },
        { key: "highlights", label: "Highlights (comma-separated)", type: "csv", defaultValue: [] }
      ]);
    } else if (activeEditorTab === "skills") {
      renderArrayEditor("skills", "Skill", [
        { key: "name", label: "Skill Name", defaultValue: "JavaScript" },
        { key: "category", label: "Category", defaultValue: "Frontend" },
        { key: "levelLabel", label: "Level Badge (e.g. Core Skill / Learning)", defaultValue: "Learning" },
        { key: "progress", label: "Progress (10-100)", type: "number", defaultValue: 60 },
        { key: "description", label: "Short Description", type: "textarea", defaultValue: "" }
      ]);
    } else if (activeEditorTab === "projects") {
      renderArrayEditor("projects", "Project", [
        { key: "title", label: "Project Title", defaultValue: "New Web Project" },
        { key: "category", label: "Category", defaultValue: "Web Development" },
        { key: "image", label: "Image Path or URL", defaultValue: "assets/project-placeholder-1.svg" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" },
        { key: "tags", label: "Tech Tags (comma-separated)", type: "csv", defaultValue: ["HTML", "CSS"] },
        { key: "liveDemoUrl", label: "Live Demo URL", defaultValue: "#" },
        { key: "sourceCodeUrl", label: "Source Code URL", defaultValue: "#" }
      ]);
    } else if (activeEditorTab === "collegeParticipation") {
      renderArrayEditor("collegeParticipation", "College Participation", [
        { key: "title", label: "Activity / Club Title", defaultValue: "College Participation" },
        { key: "organization", label: "College / Department", defaultValue: "Yashwantrao Chavan College of Arts, Commerce and Science" },
        { key: "role", label: "Your Role", defaultValue: "Participant" },
        { key: "date", label: "Date / Year", defaultValue: "2026" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" }
      ]);
    } else if (activeEditorTab === "eventsAndActivities") {
      renderArrayEditor("eventsAndActivities", "Event / Activity", [
        { key: "title", label: "Event Name", defaultValue: "Tech Event" },
        { key: "organizer", label: "Organizer", defaultValue: "College Tech Club" },
        { key: "date", label: "Date", defaultValue: "2026" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" }
      ]);
    } else if (activeEditorTab === "certificates") {
      renderArrayEditor("certificates", "Certificate", [
        { key: "title", label: "Certificate Title", defaultValue: "New Certificate" },
        { key: "issuer", label: "Issuing Organization", defaultValue: "Issuer" },
        { key: "date", label: "Completion Date", defaultValue: "2026" },
        { key: "image", label: "Certificate Image Path / URL", defaultValue: "assets/certificate-placeholder.svg" },
        { key: "credentialUrl", label: "Credential Link", defaultValue: "#" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" }
      ]);
    } else if (activeEditorTab === "workshops") {
      renderArrayEditor("workshops", "Workshop", [
        { key: "title", label: "Workshop Title", defaultValue: "Web Workshop" },
        { key: "conductor", label: "Conducted By", defaultValue: "Speaker / Institution" },
        { key: "date", label: "Date", defaultValue: "2026" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" }
      ]);
    } else if (activeEditorTab === "achievements") {
      renderArrayEditor("achievements", "Achievement", [
        { key: "title", label: "Achievement Title", defaultValue: "New Achievement" },
        { key: "context", label: "Context / Awarding Body", defaultValue: "Academic / Event" },
        { key: "date", label: "Year / Date", defaultValue: "2026" },
        { key: "description", label: "Description", type: "textarea", defaultValue: "" }
      ]);
    }
  }

  function setupEditor() {
    document.getElementById("open-editor-btn").addEventListener("click", () => openEditor("personal"));
    document.getElementById("footer-open-editor-btn").addEventListener("click", () => openEditor("personal"));
    document.getElementById("quick-photo-edit-btn").addEventListener("click", () => openEditor("personal"));
    document.getElementById("close-editor-btn").addEventListener("click", closeEditor);
    document.getElementById("save-close-editor-btn").addEventListener("click", () => {
      saveData();
      closeEditor();
      showToast("Portfolio changes saved!");
    });

    document.getElementById("editor-drawer").addEventListener("click", (e) => {
      if (e.target.id === "editor-drawer") closeEditor();
    });

    document.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        openEditor(tab.dataset.tab);
      });
    });

    document.body.addEventListener("click", (e) => {
      const targetBtn = e.target.closest("[data-edit-target]");
      if (targetBtn) {
        openEditor(targetBtn.dataset.editTarget);
      }

      const demoLink = e.target.closest(".demo-link-btn, .social-btn");
      if (demoLink && isPlaceholderUrl(demoLink.getAttribute("href"))) {
        e.preventDefault();
        showToast("This is an editable placeholder link. Click 'Edit' to add your real URL!");
      }
    });

    document.getElementById("reset-data-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      portfolioData = clone(window.PORTFOLIO_DEFAULT_DATA);
      renderAll();
      renderEditorBody();
      showToast("Reset to default portfolio placeholders.");
    });

    document.getElementById("export-data-btn").addEventListener("click", () => {
      const content = `// Exported Portfolio Data — replace js/data.js with this file to make edits permanent\nwindow.PORTFOLIO_DEFAULT_DATA = ${JSON.stringify(
        portfolioData,
        null,
        2
      )};\n`;
      const blob = new Blob([content], { type: "application/javascript" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "data.js";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Exported updated data.js!");
    });
  }

  /* ==================== TOAST HELPER ==================== */
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("current-year").textContent = new Date().getFullYear();
    renderAll();
    setupNavigation();
    setupRevealObserver();
    setupResumeModal();
    setupContactForm();
    setupEditor();
  });
})();
