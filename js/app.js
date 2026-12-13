(function () {
  "use strict";

  let currentLang = "fr";
  let currentFilter = "all";
  let activeAutoMLDataset = "energy";
  let activeEtlEndpoint = "run-etl";
  let activeOcrSample = "invoice";
  let isSlowMo = false;

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  /* ==========================================================================
     Render Asymmetric Bento Services (2 Core + 2 Compact Supporting)
     ========================================================================== */
  function renderServices(dict) {
    const grid = document.getElementById("services-grid");
    if (!grid) return;
    grid.innerHTML = dict.services.items
      .map(
        (srv) => `
      <article class="bento-card ${srv.tier === "core" ? "is-core" : "is-support"}">
        <div class="bento-media ${srv.lightBg ? "is-doc" : ""}">
          <img src="${srv.image}" alt="${srv.title}" loading="lazy" />
        </div>
        <div class="bento-body">
          <div class="bento-meta">
            <span class="bento-num">${srv.num} — ${srv.tag}</span>
            <span class="tier-pill ${srv.tier === "core" ? "is-core" : "is-support"}">${srv.tierLabel}</span>
          </div>
          <h3>${srv.title}</h3>
          <p>${srv.desc}</p>
          <ul class="clean-bullets">
            ${srv.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ==========================================================================
     Render Compact Horizontal Loyol Video Chapter Pills
     ========================================================================== */
  function renderLoyolChapters(dict) {
    const list = document.getElementById("loyol-chapters-list");
    const video = document.getElementById("loyol-video");
    if (!list || !dict.loyol) return;

    list.innerHTML = dict.loyol.chapters
      .map(
        (ch, idx) => `
      <button type="button" class="chapter-pill ${idx === 0 ? "active" : ""}" data-time="${ch.time}" data-idx="${idx}">
        <code>${ch.tag}</code> <span>${ch.title}</span>
      </button>
    `
      )
      .join("");

    list.querySelectorAll(".chapter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = parseFloat(btn.dataset.time || "0");
        if (video) {
          video.currentTime = t;
          video.play().catch(() => {});
        }
        list.querySelectorAll(".chapter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }

  /* ==========================================================================
     Render 3-Column Case-Study Gallery (6 Unique Projects)
     ========================================================================== */
  function renderProjects(dict) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const filtered = window.YE_PROJECTS.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card" data-category="${p.category}">
        <div>
          <div class="project-thumb ${p.lightBg ? "is-doc" : ""}">
            <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" />
          </div>
          <div class="project-body">
            <div class="project-top-meta">
              <span class="project-badge">${p.badge}</span>
              <span class="project-year">${p.year}</span>
            </div>
            <h3>${p.title[currentLang]}</h3>
            <p>${p.summary[currentLang]}</p>
            <div class="stack-tags">
              ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="project-footer">
          ${
            p.liveUrl
              ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                   🚀 ${dict.projects.btnLive} ↗
                 </a>`
              : ""
          }
          <button type="button" class="btn ${p.liveUrl ? "btn-outline" : "btn-primary"} btn-sm js-open-modal" data-project-id="${p.id}">
            ${dict.projects.btnDetails}
          </button>
          <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            ${dict.projects.btnGithub} ↗
          </a>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".js-open-modal").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  function renderFounderTimelines(dict) {
    const expList = document.getElementById("timeline-exp-list");
    const eduList = document.getElementById("timeline-edu-list");
    if (expList) {
      expList.innerHTML = dict.founder.exp
        .map(
          (item) => `
        <div class="tl-item">
          <span class="tl-period">${item.period}</span>
          <div>
            <div class="tl-title">${item.title}</div>
            <p class="tl-desc">${item.desc}</p>
          </div>
        </div>
      `
        )
        .join("");
    }
    if (eduList) {
      eduList.innerHTML = dict.founder.edu
        .map(
          (item) => `
        <div class="tl-item">
          <span class="tl-period">${item.period}</span>
          <div>
            <div class="tl-title">${item.title}</div>
            <p class="tl-desc">${item.desc}</p>
          </div>
        </div>
      `
        )
        .join("");
    }
  }

  function renderFaq(dict) {
    const list = document.getElementById("faq-list");
    if (!list || !dict.faq) return;
    list.innerHTML = dict.faq.items
      .map(
        (item, idx) => `
      <details class="faq-item" ${idx === 0 ? "open" : ""}>
        <summary>${item.q}</summary>
        <p>${item.a}</p>
      </details>
    `
      )
      .join("");
  }

  function renderContactSelects(dict) {
    const srvSel = document.getElementById("f-service");
    const bdgSel = document.getElementById("f-timeline");
    if (srvSel) {
      srvSel.innerHTML = dict.contact.serviceOpts
        .map((opt) => `<option value="${opt}">${opt}</option>`)
        .join("");
    }
    if (bdgSel) {
      bdgSel.innerHTML = dict.contact.budgetOpts
        .map((opt) => `<option value="${opt}">${opt}</option>`)
        .join("");
    }
  }

  /* ==========================================================================
     Simplified Browser Previews
     ========================================================================== */
  function updateAutoMLSim() {
    const out = document.getElementById("automl-output");
    if (!out) return;

    const configs = {
      energy: {
        file: "simulation_donnees_batiments.csv",
        rows: "142 800 lignes • 9 colonnes",
        cleaned: "Valeurs manquantes imputées (data_cleaning_model.pkl)",
        models: [
          { name: "RandomForestRegressor", score: 94.6 },
          { name: "GradientBoostingRegressor", score: 92.1 },
          { name: "RidgeCV Baseline", score: 84.3 }
        ]
      },
      mooc: {
        file: "mooc.data1.json + user.csv",
        rows: "48 320 apprenants • TF-IDF",
        cleaned: "Vectorisation objectifs (vectorizer_goals.pkl)",
        models: [
          { name: "RandomForest Completion", score: 91.8 },
          { name: "LogisticRegression + TF-IDF", score: 87.4 },
          { name: "DecisionTree Baseline", score: 81.2 }
        ]
      },
      fintech: {
        file: "digital_wallets_feed.csv",
        rows: "12 450 grilles tarifaires",
        cleaned: "Schéma validé via DRF Serializer",
        models: [
          { name: "ExtraTrees Optimizer", score: 96.2 },
          { name: "RandomForest Classifier", score: 93.5 },
          { name: "KNN Comparator", score: 86.9 }
        ]
      }
    };

    const c = configs[activeAutoMLDataset] || configs.energy;
    out.innerHTML = `
      <div class="lab-output-header">
        <span>Aperçu navigateur • csv_processor</span>
        <span>
          <a href="https://automl-oakp.onrender.com/" target="_blank" rel="noopener" style="margin-inline-end:8px;">App Live ↗</a>
          <a href="https://github.com/Yayahajdar/automl" target="_blank" rel="noopener">GitHub ↗</a>
        </span>
      </div>
      <div><span style="color:#ff8533">$</span> fichier : <strong>${c.file}</strong> (${c.rows})</div>
      <div style="color:#94a3b8;margin-top:3px;">✔ ${c.cleaned}</div>
      <div class="metric-bars">
        ${c.models
          .map(
            (m) => `
          <div>
            <div class="mbar-top">
              <span>${m.name}</span>
              <strong style="color:#ff944d">${m.score}%</strong>
            </div>
            <div class="mbar-track"><div class="mbar-fill" style="width:${m.score}%"></div></div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function updateEtlSim() {
    const out = document.getElementById("etl-output");
    if (!out) return;

    const responses = {
      "run-etl": `{
  "preview": "POST /run-etl (exemple JSON)",
  "extractors": ["api", "web_scraping", "csv", "sql", "big_data"],
  "transform": "Normalisation Pandas",
  "targets": { "postgresql": "OK", "mongodb": "OK" }
}`,
      "rgpd": `{
  "preview": "GET /rgpd/info (rgpd_compliance_check.py)",
  "gdpr_compliant": true,
  "pii_minimized": true,
  "api_key_auth": "Header X-API-Key"
}`,
      "players": `{
  "preview": "GET /players?page=1&size=2",
  "items": [
    { "id": 14, "first": "Nikola", "last": "Jokic", "pos": "C" },
    { "id": 23, "first": "Victor", "last": "Wembanyama", "pos": "C-F" }
  ]
}`
    };

    out.innerHTML = `
      <div class="lab-output-header">
        <span>Exemple JSON • FastAPI</span>
        <a href="https://github.com/Yayahajdar/nba" target="_blank" rel="noopener">Yayahajdar/nba ↗</a>
      </div>
      <pre style="white-space:pre-wrap;line-height:1.55;">${responses[activeEtlEndpoint]}</pre>
    `;
  }

  function updateSmartHomeSim() {
    const roomsEl = document.getElementById("sh-rooms");
    const extEl = document.getElementById("sh-ext");
    const occEl = document.getElementById("sh-occ");
    const out = document.getElementById("smarthome-output");
    if (!roomsEl || !extEl || !occEl || !out) return;

    const rooms = parseInt(roomsEl.value, 10);
    const ext = parseFloat(extEl.value);
    const occ = parseInt(occEl.value, 10);

    setText("sh-rooms-val", rooms + " pcs");
    setText("sh-ext-val", ext + " °C");
    setText("sh-occ-val", occ + " capteurs");

    const predictedTemp = (18.4 + ext * 0.11 + occ * 0.24 - rooms * 0.14).toFixed(1);
    const savingPct = Math.min(29, Math.max(11, Math.round(14 + rooms * 1.4 - Math.abs(ext - 12) * 0.25)));
    const dict = window.YE_I18N[currentLang];

    out.innerHTML = `
      <div class="lab-output-header">
        <span>Simulation navigateur • SmartHome</span>
        <a href="https://github.com/Yayahajdar/smartlast" target="_blank" rel="noopener">Yayahajdar/smartlast ↗</a>
      </div>
      <div class="kpi-pair">
        <div class="kpi-box">
          <div class="num">${predictedTemp} °C</div>
          <div class="cap">${dict.lab.smarthome.predTitle}</div>
        </div>
        <div class="kpi-box">
          <div class="num">-${savingPct}% kWh</div>
          <div class="cap">${dict.lab.smarthome.savingTitle}</div>
        </div>
      </div>
    `;
  }

  function updateOcrVocalSim() {
    const out = document.getElementById("ocr-output");
    if (!out) return;

    const payloads = {
      invoice: {
        header: "Exemple OCR • Azure Vision",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/ocr",
        body: `{
  "document": "FAC_2024_0002.pdf",
  "region": "francecentral",
  "fields": {
    "invoice_id": "FAC-2024-0002",
    "total_ht": "1 450,00 EUR",
    "total_ttc": "1 740,00 EUR",
    "duplicate_check": "UNIQUE"
  }
}`
      },
      blois: {
        header: "Exemple NLP • Azure Speech + XLM-RoBERTa",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
        body: `{
  "transcript": "Quel temps fera-t-il à Blois ce week-end ?",
  "entity_loc": "Blois (41000)",
  "coords": { "lat": 47.5861, "lng": 1.3359 }
}`
      },
      tours: {
        header: "Exemple NLP • Azure Speech + XLM-RoBERTa",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
        body: `{
  "transcript": "Prévisions météo pour Tours demain matin",
  "entity_loc": "Tours (37000)",
  "coords": { "lat": 47.3941, "lng": 0.6848 }
}`
      }
    };

    const p = payloads[activeOcrSample] || payloads.invoice;
    out.innerHTML = `
      <div class="lab-output-header">
        <span>${p.header}</span>
        <a href="${p.link}" target="_blank" rel="noopener">IA_projet ↗</a>
      </div>
      <pre style="white-space:pre-wrap;line-height:1.55;">${p.body}</pre>
    `;
  }

  /* ==========================================================================
     Modals (Project Details & Legal / RGPD)
     ========================================================================== */
  function openProjectModal(projectId) {
    const project = window.YE_PROJECTS.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    if (!project || !modal) return;

    const dict = window.YE_I18N[currentLang];
    setText("modal-badge", project.badge + " • " + project.year);
    setText("modal-title", project.title[currentLang]);
    setText("modal-summary", project.summary[currentLang]);
    setText("modal-arch-heading", dict.modal.archTitle);
    setText("modal-code-heading", dict.modal.codeTitle + " — " + project.codeTitle);
    setText("modal-stack-heading", dict.modal.stackTitle);
    setText("modal-close-btn", dict.modal.close);

    const mediaBox = document.getElementById("modal-media-box");
    if (mediaBox) {
      mediaBox.classList.toggle("is-doc-frame", Boolean(project.lightBg));
      mediaBox.innerHTML = project.image
        ? `<img src="${project.image}" alt="${project.title[currentLang]}" />`
        : "";
    }

    const archList = document.getElementById("modal-arch-list");
    if (archList) {
      archList.innerHTML = project.architecture[currentLang]
        .map((line) => `<li>${line}</li>`)
        .join("");
    }

    const codeEl = document.getElementById("modal-code");
    if (codeEl) codeEl.textContent = project.codeSnippet;

    const stackEl = document.getElementById("modal-stack");
    if (stackEl) {
      stackEl.innerHTML = project.stack
        .map((s) => `<span class="stack-tag">${s}</span>`)
        .join("");
    }

    const liveLink = document.getElementById("modal-live-link");
    if (liveLink) {
      if (project.liveUrl) {
        liveLink.href = project.liveUrl;
        liveLink.textContent = "🚀 " + dict.projects.btnLive + " ↗";
        liveLink.style.display = "inline-flex";
      } else {
        liveLink.style.display = "none";
      }
    }

    const ghLink = document.getElementById("modal-github-link");
    if (ghLink) {
      ghLink.href = project.repoUrl;
      ghLink.textContent = dict.projects.btnGithub + " (" + project.repoLabel + ") ↗";
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    const mediaBox = document.getElementById("modal-media-box");
    if (modal) modal.classList.remove("open");
    if (mediaBox) mediaBox.innerHTML = "";
    document.body.style.overflow = "";
  }

  function openLegalModal(type) {
    const modal = document.getElementById("legal-modal");
    const titleEl = document.getElementById("legal-modal-title");
    const bodyEl = document.getElementById("legal-modal-body");
    const closeBtn = document.getElementById("legal-close-btn");
    const d = window.YE_I18N[currentLang];
    if (!modal || !d || !d.legal) return;

    if (type === "privacy") {
      if (titleEl) titleEl.textContent = d.legal.privacyTitle;
      if (bodyEl) bodyEl.innerHTML = d.legal.privacyHtml;
    } else {
      if (titleEl) titleEl.textContent = d.legal.mentionsTitle;
      if (bodyEl) bodyEl.innerHTML = d.legal.mentionsHtml;
    }
    if (closeBtn) closeBtn.textContent = d.modal.close;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLegalModal() {
    const modal = document.getElementById("legal-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ==========================================================================
     Language Switcher
     ========================================================================== */
  function applyLanguage(lang) {
    if (!window.YE_I18N[lang]) return;
    currentLang = lang;
    window.YE_CURRENT_LANG = lang;
    const d = window.YE_I18N[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = d.dir;
    document.title = d.metaTitle;

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    // Navbar
    setText("nav-services", d.nav.services);
    setText("nav-projects", d.nav.projects);
    setText("nav-lab", d.nav.lab);
    setText("nav-founder", d.nav.founder);
    setText("nav-faq", d.nav.faq);
    setText("nav-contact", d.nav.contact);
    setText("nav-cta", d.nav.cta);

    // Hero
    setText("hero-badge", d.hero.badge);
    setText("hero-title-prefix", d.hero.titlePrefix);
    setText("hero-title-highlight", d.hero.titleHighlight);
    setText("hero-subtitle", d.hero.subtitle);
    setText("hero-cta-primary", d.hero.ctaPrimary);
    setText("hero-cta-secondary", d.hero.ctaSecondary);
    setText("hero-cta-cv-lbl", d.hero.ctaCv);
    setText("stat-1-val", d.hero.stat1Val);
    setText("stat-1-lbl", d.hero.stat1Lbl);
    setText("stat-2-val", d.hero.stat2Val);
    setText("stat-2-lbl", d.hero.stat2Lbl);
    setText("stat-3-val", d.hero.stat3Val);
    setText("stat-3-lbl", d.hero.stat3Lbl);
    setText("stat-4-val", d.hero.stat4Val);
    setText("stat-4-lbl", d.hero.stat4Lbl);
    setText("console-header-title", d.hero.cardHeader);
    setText("console-status-text", d.hero.cardStatus);

    // 01 Services
    setText("services-index", d.services.index);
    setText("services-title", d.services.title);
    setText("services-subtitle", d.services.subtitle);
    renderServices(d);

    // 02 Loyol Video
    setText("loyol-index", d.loyol.index);
    setText("loyol-title", d.loyol.title);
    setText("loyol-subtitle", d.loyol.subtitle);
    setText("loyol-live-tag", d.loyol.liveTag);
    setText("loyol-chapters-title", d.loyol.chaptersTitle);
    setText("loyol-play-btn", d.loyol.playPause);
    setText("loyol-speed-btn", isSlowMo ? d.loyol.normalSpeed : d.loyol.slowMo);
    setText("loyol-fs-btn", "⛶ " + d.loyol.fullscreen);
    renderLoyolChapters(d);

    // 03 Projects
    setText("projects-index", d.projects.index);
    setText("projects-title", d.projects.title);
    setText("projects-subtitle", d.projects.subtitle);
    setText("filter-all", d.projects.filters.all);
    setText("filter-ai", d.projects.filters.ai);
    setText("filter-data", d.projects.filters.data);
    setText("filter-web", d.projects.filters.web);
    renderProjects(d);

    if (d.projectsCta) {
      setText("projects-cta-title", d.projectsCta.title);
      setText("projects-cta-subtitle", d.projectsCta.subtitle);
      setText("projects-cta-primary", d.projectsCta.primaryBtn);
      setText("projects-cta-secondary", d.projectsCta.secondaryBtn);
    }

    // 04 Preview Lab
    setText("lab-index", d.lab.index);
    setText("lab-title", d.lab.title);
    setText("lab-subtitle", d.lab.subtitle);
    setText("tab-btn-automl", d.lab.tabs.automl);
    setText("tab-btn-etl", d.lab.tabs.etl);
    setText("tab-btn-smarthome", d.lab.tabs.smarthome);
    setText("tab-btn-ocr", d.lab.tabs.ocr);
    setText("lab-automl-title", d.lab.automl.title);
    setText("lab-automl-desc", d.lab.automl.desc);
    setText("ds-btn-energy", d.lab.automl.ds1);
    setText("ds-btn-mooc", d.lab.automl.ds2);
    setText("ds-btn-fintech", d.lab.automl.ds3);
    setText("automl-run-btn", d.lab.automl.runBtn);
    setText("automl-live-btn", "🚀 " + d.projects.btnLive + " ↗");
    setText("lab-etl-title", d.lab.etl.title);
    setText("lab-etl-desc", d.lab.etl.desc);
    setText("etl-run-btn", d.lab.etl.runBtn);
    setText("lab-sh-title", d.lab.smarthome.title);
    setText("lab-sh-desc", d.lab.smarthome.desc);
    setText("sh-rooms-lbl", d.lab.smarthome.roomsLbl);
    setText("sh-ext-lbl", d.lab.smarthome.extTempLbl);
    setText("sh-occ-lbl", d.lab.smarthome.occLbl);
    setText("lab-ocr-title", d.lab.ocr.title);
    setText("lab-ocr-desc", d.lab.ocr.desc);
    setText("ocr-btn-invoice", d.lab.ocr.sample1);
    setText("ocr-btn-blois", d.lab.ocr.sample2);
    setText("ocr-btn-tours", d.lab.ocr.sample3);

    // 05 Founder
    setText("founder-index", d.founder.index);
    setText("founder-title", d.founder.title);
    setText("founder-role", d.founder.role);
    setText("founder-bio-1", d.founder.bio1);
    setText("founder-bio-2", d.founder.bio2);
    setText("founder-bio-3", d.founder.bio3);
    setText("founder-cv-lbl", d.founder.downloadCvBtn);
    setText("founder-skills-title", d.founder.highlightsTitle);
    setText("timeline-exp-title", d.founder.timelineExpTitle);
    setText("timeline-edu-title", d.founder.timelineEduTitle);
    renderFounderTimelines(d);

    // 06 FAQ
    setText("faq-index", d.faq.index);
    setText("faq-title", d.faq.title);
    setText("faq-subtitle", d.faq.subtitle);
    renderFaq(d);

    // 07 Contact
    setText("contact-index", d.contact.index);
    setText("contact-title", d.contact.title);
    setText("contact-subtitle", d.contact.subtitle);
    setText("c-loc-lbl", d.contact.locLabel);
    setText("c-loc-val", d.contact.locValue);
    setText("c-legal-lbl", d.contact.legalIdLabel);
    setText("c-legal-val", d.contact.legalIdValue);
    setText("c-social-lbl", d.contact.socialLabel);
    setText("contact-cv-link", d.contact.cvShortLink);
    setText("form-title", d.contact.formTitle);
    setText("f-name-lbl", d.contact.nameLbl);
    setText("f-email-lbl", d.contact.emailLbl);
    setText("f-service-lbl", d.contact.serviceLbl);
    setText("f-timeline-lbl", d.contact.budgetLbl);
    setText("f-msg-lbl", d.contact.msgLbl);
    setText("f-rgpd-lbl", d.contact.rgpdLabel);
    setText("f-submit-btn", d.contact.submitBtn);
    setText("f-copy-btn", d.contact.copyBtn);

    const nameInput = document.getElementById("f-name");
    const emailInput = document.getElementById("f-email");
    const msgInput = document.getElementById("f-msg");
    if (nameInput) nameInput.placeholder = d.contact.namePh;
    if (emailInput) emailInput.placeholder = d.contact.emailPh;
    if (msgInput) msgInput.placeholder = d.contact.msgPh;
    renderContactSelects(d);

    // Footer & Legal
    setText("footer-tagline", d.footer.tagline);
    setText("footer-rights", d.footer.rights);
    if (d.legal) {
      setText("open-mentions-btn", d.legal.mentionsLink);
      setText("open-privacy-btn", d.legal.privacyLink);
      setText("privacy-bar-text", d.legal.cookieText);
      setText("privacy-bar-ok", d.legal.cookieBtn);
    }

    updateAutoMLSim();
    updateEtlSim();
    updateSmartHomeSim();
    updateOcrVocalSim();
    try {
      if (typeof window.YE_SYNC_CHATBOT_LANG === "function") {
        window.YE_SYNC_CHATBOT_LANG(lang);
      }
    } catch (_) {}
    try {
      if (typeof window.YE_SYNC_NAV_PILLS === "function") {
        requestAnimationFrame(function () {
          try { window.YE_SYNC_NAV_PILLS(); } catch (_) {}
        });
      }
    } catch (_) {}
    try {
      if (window.scrollX !== 0) {
        window.scrollTo(0, window.scrollY || window.pageYOffset || 0);
      }
    } catch (_) {}
    try { localStorage.setItem("ye-lang", lang); } catch (_) {}
  }

  let langSwitchTimer = null;
  let activeDustRaf = null;

  function launchSafariDustEffect(toRtl) {
    try {
      if (activeDustRaf) {
        cancelAnimationFrame(activeDustRaf);
        activeDustRaf = null;
      }
      const oldCanvas = document.getElementById("ye-dust-canvas");
      if (oldCanvas) oldCanvas.remove();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const canvas = document.createElement("canvas");
      canvas.id = "ye-dust-canvas";
      canvas.className = "ye-dust-canvas";
      canvas.width = Math.round(vw * dpr);
      canvas.height = Math.round(vh * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      document.body.appendChild(canvas);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const palette = isLight
        ? ["#1e293b", "#475569", "#e05600", "#ff8533", "#94a3b8"]
        : ["#f5f7fb", "#cbd5e1", "#ff6400", "#ff964f", "#94a3b8"];

      // Sample visible content blocks in viewport so dust rises directly from real text & cards
      const targets = document.querySelectorAll(
        "main h1, main h2, main h3, main p, main .btn, main .ledger-item, main .bento-card, main .project-card, main .studio-window"
      );
      const rects = [];
      targets.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width > 20 && r.height > 10 && r.bottom > 70 && r.top < vh) {
          rects.push({
            x: Math.max(8, r.left),
            y: Math.max(70, r.top),
            w: Math.min(r.width, vw - 16),
            h: Math.min(r.height, vh - Math.max(70, r.top))
          });
        }
      });

      const count = vw < 640 ? 190 : 280;
      const particles = [];
      const dirSign = toRtl ? -1 : 1;

      for (let i = 0; i < count; i++) {
        let px, py;
        if (rects.length > 0) {
          const box = rects[i % rects.length];
          px = box.x + Math.random() * box.w;
          py = box.y + Math.random() * box.h;
        } else {
          px = Math.random() * vw;
          py = 80 + Math.random() * (vh - 100);
        }
        // Stagger particle release cleanly across the screen like Safari Distraction Control
        const progressX = toRtl ? (vw - px) / vw : px / vw;
        particles.push({
          x: px,
          y: py,
          vx: dirSign * (0.55 + Math.random() * 1.45) + (Math.random() - 0.5) * 0.9,
          vy: -(0.7 + Math.random() * 2.1),
          size: 1.5 + Math.random() * 2.8,
          alpha: 0.72 + Math.random() * 0.28,
          delay: progressX * 120 + Math.random() * 45,
          life: 440 + Math.random() * 260,
          color: palette[Math.floor(Math.random() * palette.length)],
          spin: (Math.random() - 0.5) * 0.14,
          angle: Math.random() * Math.PI
        });
      }

      const startTime = performance.now();
      function tick(now) {
        const elapsed = now - startTime;
        ctx.clearRect(0, 0, vw, vh);
        let alive = 0;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const t = elapsed - p.delay;
          if (t < 0) {
            alive++;
            continue;
          }
          const k = t / p.life;
          if (k >= 1) continue;
          alive++;

          // Smooth swirling upward drift & gentle pixel evaporation
          p.x += p.vx;
          p.y += p.vy - k * 0.45;
          p.vx *= 0.992;
          p.angle += p.spin;

          const curAlpha = p.alpha * (1 - k) * (1 - k);
          const curSize = p.size * (1 - k * 0.45);
          ctx.save();
          ctx.globalAlpha = Math.max(0, curAlpha);
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillRect(-curSize / 2, -curSize / 2, curSize, curSize);
          ctx.restore();
        }

        if (alive > 0 && elapsed < 920) {
          activeDustRaf = requestAnimationFrame(tick);
        } else {
          activeDustRaf = null;
          canvas.remove();
        }
      }

      activeDustRaf = requestAnimationFrame(tick);
    } catch (_) {}
  }

  function switchLanguageSmooth(lang) {
    if (!window.YE_I18N || !window.YE_I18N[lang]) return;
    if (lang === currentLang && document.documentElement.lang === lang) return;

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      applyLanguage(lang);
      return;
    }

    const toRtl = window.YE_I18N[lang].dir === "rtl";

    // Immediate glide of the Liquid Glass language pill
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    try {
      if (typeof window.YE_SYNC_NAV_PILLS === "function") {
        window.YE_SYNC_NAV_PILLS();
      }
    } catch (_) {}

    // Safari 18 "Hide Distracting Items" particle-dust disintegration!
    launchSafariDustEffect(toRtl);

    const rootEl = document.documentElement;
    if (langSwitchTimer) clearTimeout(langSwitchTimer);

    rootEl.classList.remove("lang-poof-in");
    rootEl.classList.add("lang-poof-out");

    langSwitchTimer = setTimeout(() => {
      langSwitchTimer = null;
      applyLanguage(lang);
      rootEl.classList.remove("lang-poof-out");
      rootEl.classList.add("lang-poof-in");
      void rootEl.offsetWidth;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          rootEl.classList.remove("lang-poof-in");
        });
      });
    }, 185);
  }

  window.YE_SET_LANG = switchLanguageSmooth;

  /* ==========================================================================
     Video Player & Theme Toggle Init
     ========================================================================== */
  function initLoyolCinemaPlayer() {
    const video = document.getElementById("loyol-video");
    const playBtn = document.getElementById("loyol-play-btn");
    const speedBtn = document.getElementById("loyol-speed-btn");
    const fsBtn = document.getElementById("loyol-fs-btn");
    const fsBox = document.getElementById("cinema-fullscreen-box");
    const track = document.getElementById("loyol-progress-track");
    const fill = document.getElementById("loyol-progress-fill");
    const timeEl = document.getElementById("loyol-timecode");

    if (!video) return;

    video.addEventListener("timeupdate", () => {
      const dur = video.duration || 14;
      const cur = video.currentTime || 0;
      if (fill) fill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      if (timeEl) timeEl.textContent = `${formatSec(cur)} / ${formatSec(dur)}`;

      const langDict = window.YE_I18N && window.YE_I18N[currentLang];
      const chapters = (langDict && langDict.loyol && langDict.loyol.chapters) || [];
      let activeIdx = 0;
      for (let i = 0; i < chapters.length; i++) {
        if (cur >= chapters[i].time - 0.15) activeIdx = i;
      }
      document.querySelectorAll("#loyol-chapters-list .chapter-pill").forEach((pill, idx) => {
        pill.classList.toggle("active", idx === activeIdx);
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      });
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", () => {
        isSlowMo = !isSlowMo;
        video.playbackRate = isSlowMo ? 0.75 : 1.0;
        speedBtn.classList.toggle("active", isSlowMo);
        const d = window.YE_I18N[currentLang];
        setText("loyol-speed-btn", isSlowMo ? d.loyol.normalSpeed : d.loyol.slowMo);
      });
    }

    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const target = fsBox || video;
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (target.requestFullscreen) target.requestFullscreen().catch(() => {});
        else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      });
    }

    if (track) {
      track.addEventListener("click", (e) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (video.duration) video.currentTime = ratio * video.duration;
      });
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const metaTheme = document.getElementById("meta-theme-color");

    function syncMetaTheme(theme) {
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "light" ? "#eef2f8" : "#07090e");
      }
    }

    let saved = null;
    try { saved = localStorage.getItem("ye-theme"); } catch (_) {}
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
      syncMetaTheme(saved);
    } else {
      syncMetaTheme(document.documentElement.getAttribute("data-theme") || "dark");
    }
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncMetaTheme(next);
      try { localStorage.setItem("ye-theme", next); } catch (_) {}
    });
  }

  function initCraftMicroDetails() {
    const progressBar = document.getElementById("scroll-progress-bar");
    const navbar = document.querySelector(".navbar");
    const backTopBtn = document.getElementById("ye-back-top");
    const privacyBar = document.getElementById("privacy-bar");

    let scrollRaf = false;
    function updateScrollEffects() {
      scrollRaf = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll))})`;
      }
      if (navbar) {
        navbar.classList.toggle("is-scrolled", scrollY > 36);
      }
      if (backTopBtn) {
        const privacyVisible = privacyBar && !privacyBar.classList.contains("hidden");
        backTopBtn.classList.toggle("visible", scrollY > 520 && !privacyVisible);
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollRaf) {
          scrollRaf = true;
          requestAnimationFrame(updateScrollEffects);
        }
      },
      { passive: true }
    );
    updateScrollEffects();

    if (backTopBtn) {
      backTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Desktop glass cursor-spotlight reflection
    const supportsHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (supportsHover) {
      document.addEventListener(
        "pointermove",
        (e) => {
          const card = e.target && e.target.closest
            ? e.target.closest(".bento-card, .project-card, .about-panel, .ledger-card, .form-panel, .info-tile, .cta-strip")
            : null;
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", Math.round(e.clientX - rect.left) + "px");
          card.style.setProperty("--my", Math.round(e.clientY - rect.top) + "px");
        },
        { passive: true }
      );
    }

    // Whisper-subtle IntersectionObserver reveal (never hides above-the-fold Hero)
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion && "IntersectionObserver" in window) {
      const revealEls = document.querySelectorAll(
        "section:not(.hero) .section-head, .loyol-centered-head, .atelier-cinema, .cta-strip, .preview-box, .about-panel, .ledger-card, .faq-item, .info-tile, .form-panel"
      );
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => {
        el.classList.add("reveal-ready");
        observer.observe(el);
      });
    }
  }

  function initNavigationFluidSpy() {
    const navList = document.getElementById("nav-links");
    const langSwitcher = document.querySelector(".lang-switcher");
    let navPill = null;
    let langPill = null;
    let activeLink = null;
    let hoveredLink = null;

    if (navList) {
      navPill = document.createElement("span");
      navPill.className = "nav-liquid-pill";
      navPill.setAttribute("aria-hidden", "true");
      navList.insertBefore(navPill, navList.firstChild);
    }

    if (langSwitcher) {
      langPill = document.createElement("span");
      langPill.className = "lang-liquid-pill";
      langPill.setAttribute("aria-hidden", "true");
      langSwitcher.insertBefore(langPill, langSwitcher.firstChild);
      langSwitcher.classList.add("has-pill");
    }

    const navItems = navList
      ? Array.from(navList.querySelectorAll('a[href^="#"]'))
      : [];
    const trackedSections = navItems
      .map((link) => {
        const id = (link.getAttribute("href") || "").slice(1);
        const sec = id ? document.getElementById(id) : null;
        return sec ? { id, link, sec } : null;
      })
      .filter(Boolean);

    function positionNavPill(targetLink) {
      if (!navPill || !navList) return;
      const isMobile = window.innerWidth <= 820;
      if (!targetLink || (isMobile && !navList.classList.contains("open"))) {
        navPill.style.opacity = "0";
        return;
      }
      const listRect = navList.getBoundingClientRect();
      const linkRect = targetLink.getBoundingClientRect();
      if (!linkRect.width || !linkRect.height) return;

      const offsetX = linkRect.left - listRect.left;
      const offsetY = linkRect.top - listRect.top;
      navPill.style.width = Math.round(linkRect.width) + "px";
      navPill.style.height = Math.round(linkRect.height) + "px";
      navPill.style.transform = `translate3d(${Math.round(offsetX)}px, ${Math.round(offsetY)}px, 0)`;
      navPill.style.opacity = "1";
    }

    let hoveredLangBtn = null;

    function positionLangPill(targetBtn) {
      if (!langPill || !langSwitcher) return;
      const btn = targetBtn || langSwitcher.querySelector(".lang-btn.active");
      if (!btn) return;
      const swRect = langSwitcher.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      if (!btnRect.width) return;

      const offsetX = btnRect.left - swRect.left;
      langPill.style.width = Math.round(btnRect.width) + "px";
      langPill.style.transform = `translate3d(${Math.round(offsetX)}px, 0, 0)`;
      langPill.style.opacity = "1";
    }

    if (langSwitcher) {
      langSwitcher.querySelectorAll(".lang-btn").forEach((lb) => {
        lb.addEventListener("mouseenter", () => {
          hoveredLangBtn = lb;
          positionLangPill(lb);
        });
        lb.addEventListener("focus", () => {
          hoveredLangBtn = lb;
          positionLangPill(lb);
        });
        lb.addEventListener("click", () => {
          hoveredLangBtn = null;
          positionLangPill(lb);
        });
      });
      langSwitcher.addEventListener("mouseleave", () => {
        hoveredLangBtn = null;
        positionLangPill();
      });
    }

    function setActiveSection(nextLink) {
      if (activeLink === nextLink) return;
      navItems.forEach((a) => {
        const isAct = a === nextLink;
        a.classList.toggle("active", isAct);
        if (isAct) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      activeLink = nextLink;
      if (!hoveredLink) positionNavPill(activeLink);
    }

    let clickLockUntil = 0;
    let scrollAnimFrame = 0;

    function cancelSyncedScroll() {
      if (scrollAnimFrame) {
        cancelAnimationFrame(scrollAnimFrame);
        scrollAnimFrame = 0;
        document.documentElement.style.scrollBehavior = "";
      }
    }

    function smoothScrollToSection(sec, durationMs) {
      if (!sec) return;
      cancelSyncedScroll();
      const startY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.min(maxScroll, Math.max(0, Math.round(sec.getBoundingClientRect().top + startY)));
      const deltaY = targetY - startY;

      if (Math.abs(deltaY) < 2 || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        window.scrollTo(0, targetY);
        clickLockUntil = Date.now() + 120;
        return;
      }

      const dur = durationMs || 520;
      clickLockUntil = Date.now() + dur + 80;
      document.documentElement.style.scrollBehavior = "auto";
      const startTime = performance.now ? performance.now() : Date.now();

      function step(now) {
        const current = now || Date.now();
        const elapsed = current - startTime;
        const progress = Math.min(1, elapsed / dur);
        // Ease-out quartic: brisk launch + velvety settle in sync with 0.52s --spring-fluid pill
        const eased = 1 - Math.pow(1 - progress, 4);
        window.scrollTo(0, Math.round(startY + deltaY * eased));

        if (progress < 1) {
          scrollAnimFrame = requestAnimationFrame(step);
        } else {
          scrollAnimFrame = 0;
          document.documentElement.style.scrollBehavior = "";
        }
      }

      scrollAnimFrame = requestAnimationFrame(step);
    }

    window.addEventListener("wheel", function () {
      if (scrollAnimFrame) {
        cancelSyncedScroll();
        clickLockUntil = 0;
      }
    }, { passive: true });

    function computeActiveFromScroll() {
      if (!trackedSections.length) return;
      if (Date.now() < clickLockUntil) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      const winHeight = window.innerHeight;

      // Near bottom of page -> highlight Contact
      if (scrollY + winHeight >= docHeight - 60) {
        setActiveSection(trackedSections[trackedSections.length - 1].link);
        return;
      }

      const probeY = scrollY + Math.min(220, winHeight * 0.32);
      let current = trackedSections[0].link;

      for (const item of trackedSections) {
        const top = item.sec.getBoundingClientRect().top + scrollY;
        if (probeY >= top - 24) {
          current = item.link;
        }
      }
      setActiveSection(current);
    }

    navItems.forEach((link) => {
      link.addEventListener("click", (e) => {
        hoveredLink = null;
        const href = link.getAttribute("href");
        const sec = href && href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
        setActiveSection(link);
        positionNavPill(link);
        if (sec) {
          e.preventDefault();
          smoothScrollToSection(sec, 520);
          try {
            if (window.history && window.history.replaceState) {
              window.history.replaceState(null, "", href);
            }
          } catch (err) {}
        } else {
          clickLockUntil = Date.now() + 600;
        }
      });
    });

    if (navList) {
      // iOS 27 Mobile Touch-Scrubbing: Liquid Glass Pill Follows Finger Smoothly
      let touchTargetLink = null;
      let touchMoved = false;

      function clearTouchFocus() {
        navItems.forEach((a) => a.classList.remove("is-touch-focus"));
      }

      function highlightLinkAtPoint(clientX, clientY) {
        const el = document.elementFromPoint(clientX, clientY);
        const link = el && el.closest ? el.closest('#nav-links a[href^="#"]') : null;
        if (link && link !== touchTargetLink) {
          clearTouchFocus();
          touchTargetLink = link;
          link.classList.add("is-touch-focus");
          positionNavPill(link);
        }
      }

      navList.addEventListener(
        "touchstart",
        (e) => {
          if (window.innerWidth > 820 || !navList.classList.contains("open")) return;
          const t = e.touches && e.touches[0];
          if (!t) return;
          touchMoved = false;
          touchTargetLink = null;
          highlightLinkAtPoint(t.clientX, t.clientY);
        },
        { passive: true }
      );

      navList.addEventListener(
        "touchmove",
        (e) => {
          if (window.innerWidth > 820 || !navList.classList.contains("open")) return;
          const t = e.touches && e.touches[0];
          if (!t) return;
          touchMoved = true;
          e.preventDefault();
          highlightLinkAtPoint(t.clientX, t.clientY);
        },
        { passive: false }
      );

      navList.addEventListener("touchend", () => {
        if (window.innerWidth > 820) return;
        const chosen = touchTargetLink;
        clearTouchFocus();
        touchTargetLink = null;
        if (touchMoved && chosen) {
          setActiveSection(chosen);
          positionNavPill(chosen);
          const href = chosen.getAttribute("href");
          const sec = href && href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
          setTimeout(() => {
            navList.classList.remove("open");
            if (sec) smoothScrollToSection(sec, 520);
          }, 120);
        } else {
          positionNavPill(activeLink);
        }
      });

      navList.addEventListener("touchcancel", () => {
        clearTouchFocus();
        touchTargetLink = null;
        positionNavPill(activeLink);
      });
    }

    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          computeActiveFromScroll();
          ticking = false;
        });
      },
      { passive: true }
    );

    function syncAllPills() {
      positionNavPill(hoveredLink || activeLink);
      positionLangPill(hoveredLangBtn);
    }

    window.YE_SYNC_NAV_PILLS = syncAllPills;
    window.addEventListener("resize", syncAllPills);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAllPills).catch(() => {});
    }

    computeActiveFromScroll();
    requestAnimationFrame(syncAllPills);
  }

  document.addEventListener("DOMContentLoaded", () => {
    try { initThemeToggle(); } catch (_) {}
    try { initLoyolCinemaPlayer(); } catch (_) {}
    try { initNavigationFluidSpy(); } catch (_) {}
    try { initCraftMicroDetails(); } catch (_) {}

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const targetLang = btn.getAttribute("data-lang");
        if (targetLang) switchLanguageSmooth(targetLang);
      });
    });

    const mobileBtn = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        if (isOpen && typeof window.YE_SYNC_NAV_PILLS === "function") {
          requestAnimationFrame(() => window.YE_SYNC_NAV_PILLS());
        }
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }

    document.querySelectorAll(".lab-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".lab-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".lab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === "panel-" + target);
        });
      });
    });

    document.querySelectorAll("[data-automl-ds]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAutoMLDataset = btn.dataset.automlDs;
        document.querySelectorAll("[data-automl-ds]").forEach((b) => b.classList.toggle("active", b === btn));
        updateAutoMLSim();
      });
    });
    const autoRunBtn = document.getElementById("automl-run-btn");
    if (autoRunBtn) autoRunBtn.addEventListener("click", updateAutoMLSim);

    document.querySelectorAll("[data-etl-ep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEtlEndpoint = btn.dataset.etlEp;
        document.querySelectorAll("[data-etl-ep]").forEach((b) => b.classList.toggle("active", b === btn));
        updateEtlSim();
      });
    });
    const etlRunBtn = document.getElementById("etl-run-btn");
    if (etlRunBtn) etlRunBtn.addEventListener("click", updateEtlSim);

    ["sh-rooms", "sh-ext", "sh-occ"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateSmartHomeSim);
    });

    document.querySelectorAll("[data-ocr-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeOcrSample = btn.dataset.ocrSample;
        document.querySelectorAll("[data-ocr-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        updateOcrVocalSim();
      });
    });

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderProjects(window.YE_I18N[currentLang]);
      });
    });

    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }

    const openMentions = document.getElementById("open-mentions-btn");
    const openPrivacy = document.getElementById("open-privacy-btn");
    const legalModal = document.getElementById("legal-modal");
    const legalClose = document.getElementById("legal-close-btn");
    if (openMentions) openMentions.addEventListener("click", () => openLegalModal("mentions"));
    if (openPrivacy) openPrivacy.addEventListener("click", () => openLegalModal("privacy"));
    if (legalClose) legalClose.addEventListener("click", closeLegalModal);
    if (legalModal) {
      legalModal.addEventListener("click", (e) => {
        if (e.target === legalModal) closeLegalModal();
      });
    }

    const privacyBar = document.getElementById("privacy-bar");
    const privacyOk = document.getElementById("privacy-bar-ok");
    if (privacyBar) {
      let ack = null;
      try { ack = localStorage.getItem("ye-privacy-ack"); } catch (_) {}
      if (ack === "1") privacyBar.classList.add("hidden");
      if (privacyOk) {
        privacyOk.addEventListener("click", () => {
          privacyBar.classList.add("hidden");
          try { localStorage.setItem("ye-privacy-ack", "1"); } catch (_) {}
        });
      }
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProjectModal();
        closeLegalModal();
      }
    });

    const form = document.getElementById("ye-contact-form");
    const copyBtn = document.getElementById("f-copy-btn");
    const feedback = document.getElementById("form-feedback");

    function getVal(id, fallback) {
      const el = document.getElementById(id);
      return el && el.value ? el.value : fallback;
    }

    function buildProjectBrief() {
      const name = getVal("f-name", "").trim() || "Client";
      const email = getVal("f-email", "").trim() || "-";
      const service = getVal("f-service", "");
      const timeline = getVal("f-timeline", "");
      const msg = getVal("f-msg", "").trim() || "-";

      return (
        `[YE Creation — Demande de projet]\n` +
        `Nom / Entreprise : ${name}\n` +
        `Email : ${email}\n` +
        `Projet : ${service}\n` +
        `Échéance : ${timeline}\n\n` +
        `Message :\n${msg}`
      );
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const consent = document.getElementById("f-rgpd-consent");
        if (consent && !consent.checked) {
          if (feedback) {
            feedback.textContent = window.YE_I18N[currentLang].contact.rgpdError;
            feedback.classList.add("visible");
          }
          return;
        }
        const brief = buildProjectBrief();
        const service = getVal("f-service", "Projet Web / AutoML");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(brief).catch(() => {});
        }
        if (feedback) {
          feedback.textContent = window.YE_I18N[currentLang].contact.successMsg;
          feedback.classList.add("visible");
        }
        const subject = encodeURIComponent(`YE Creation — Demande : ${service}`);
        const body = encodeURIComponent(brief);
        window.location.href = `mailto:ayhdoct@gmail.com?subject=${subject}&body=${body}`;
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const brief = buildProjectBrief();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(brief).catch(() => {});
        }
        if (feedback) {
          feedback.textContent = window.YE_I18N[currentLang].contact.successMsg;
          feedback.classList.add("visible");
        }
      });
    }

    let initLang = "fr";
    try {
      const params = new URLSearchParams(window.location.search || "");
      const qLang = params.get("lang");
      const savedLang = localStorage.getItem("ye-lang");
      if (qLang && window.YE_I18N[qLang]) initLang = qLang;
      else if (savedLang && window.YE_I18N[savedLang]) initLang = savedLang;
    } catch (_) {}
    applyLanguage(initLang);
  });
})();
