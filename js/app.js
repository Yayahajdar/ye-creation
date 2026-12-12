(function () {
  "use strict";

  let currentLang = "fr"; // French default per founder choice (France market + AR/EN switch)
  let currentFilter = "all";
  let activeAutoMLDataset = "energy";
  let activeEtlEndpoint = "run-etl";
  let activeOcrSample = "invoice";
  let isSlowMo = false;

  const SERVICE_ICONS = {
    ai: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3v1a4 4 0 0 1-8 0v-1a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3V6a4 4 0 0 1 4-4Z"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>`,
    data: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
    web: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m7 10 2 2-2 2"/><path d="M12 14h4"/></svg>`,
    iot: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1.5" fill="currentColor"/></svg>`
  };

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

  function attachCardSpotlight(container) {
    if (!container) return;
    container.querySelectorAll(".service-card, .project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  function observeReveals() {
    const els = document.querySelectorAll(".reveal:not(.in-view)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  }

  function renderLoyolChapters(dict) {
    const list = document.getElementById("loyol-chapters-list");
    const video = document.getElementById("loyol-video");
    if (!list || !dict.loyol) return;

    list.innerHTML = dict.loyol.chapters
      .map(
        (ch, idx) => `
      <button type="button" class="chapter-card ${idx === 0 ? "active" : ""}" data-time="${ch.time}" data-idx="${idx}">
        <span class="chapter-time">${ch.tag}</span>
        <span class="chapter-body">
          <strong>${ch.title}</strong>
          <span>${ch.desc}</span>
        </span>
      </button>
    `
      )
      .join("");

    list.querySelectorAll(".chapter-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = parseFloat(btn.dataset.time || "0");
        if (video) {
          video.currentTime = t;
          video.play().catch(() => {});
        }
        list.querySelectorAll(".chapter-card").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
  }

  function renderServices(dict) {
    const grid = document.getElementById("services-grid");
    if (!grid) return;
    grid.innerHTML = dict.services.items
      .map(
        (srv) => `
      <article class="service-card ${srv.tier === "core" ? "service-card-core" : ""} reveal in-view">
        ${
          srv.image
            ? `<div class="card-visual ${srv.lightBg ? "is-doc-frame" : ""}">
                 <img src="${srv.image}" alt="${srv.title}" loading="lazy" />
               </div>`
            : ""
        }
        <div class="service-top">
          <div class="service-icon">${SERVICE_ICONS[srv.icon] || SERVICE_ICONS.ai}</div>
          <span class="service-tier ${srv.tier === "core" ? "service-tier-core" : "service-tier-support"}">${srv.tierLabel || srv.tag}</span>
        </div>
        <h3>${srv.title}</h3>
        <p>${srv.desc}</p>
        <ul class="service-bullets">
          ${srv.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </article>
    `
      )
      .join("");

    attachCardSpotlight(grid);
  }

  function renderProjects(dict) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const filtered = window.YE_PROJECTS.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );

    grid.innerHTML = filtered
      .map(
        (p) => `
      <article class="project-card reveal in-view" data-category="${p.category}">
        <div>
          <div class="card-visual ${p.lightBg ? "is-doc-frame" : ""}">
            <img src="${p.image}" alt="${p.title[currentLang]}" loading="lazy" />
          </div>
          <div class="project-meta">
            <span class="project-badge">${p.badge}</span>
            <span class="project-repo">${p.year}</span>
          </div>
          <h3>${p.title[currentLang]}</h3>
          <p>${p.summary[currentLang]}</p>
          <div class="stack-tags">
            ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="project-actions">
          ${
            p.liveUrl
              ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                   🚀 ${dict.projects.btnLive} ↗
                 </a>`
              : ""
          }
          <button type="button" class="btn ${p.liveUrl ? "btn-silver" : "btn-primary"} btn-sm js-open-modal" data-project-id="${p.id}">
            ${dict.projects.btnDetails}
          </button>
          <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-silver btn-sm">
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

    attachCardSpotlight(grid);
  }

  function renderPricing(dict) {
    const grid = document.getElementById("pricing-grid");
    if (!grid || !dict.pricing) return;
    grid.innerHTML = dict.pricing.items
      .map(
        (item) => `
      <article class="pricing-card ${item.featured ? "pricing-card-featured" : ""}">
        <div>
          <h3>${item.name}</h3>
          <div class="pricing-price">${item.price}</div>
          <div class="pricing-delay">${item.delay}</div>
          <p>${item.desc}</p>
          <ul class="service-bullets">
            ${item.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
        </div>
        <a href="#contact" class="btn ${item.featured ? "btn-primary" : "btn-silver"} btn-sm">${item.cta}</a>
      </article>
    `
      )
      .join("");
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

  function renderFounderTimelines(dict) {
    const expList = document.getElementById("timeline-exp-list");
    const eduList = document.getElementById("timeline-edu-list");
    if (expList) {
      expList.innerHTML = dict.founder.exp
        .map(
          (item) => `
        <div class="tl-item">
          <span class="tl-period">${item.period}</span>
          <div class="tl-title">${item.title}</div>
          <p class="tl-desc">${item.desc}</p>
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
          <div class="tl-title">${item.title}</div>
          <p class="tl-desc">${item.desc}</p>
        </div>
      `
        )
        .join("");
    }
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
     Interactive Lab Simulators (Grounded in Real GitHub Repositories)
     ========================================================================== */
  function updateAutoMLSim() {
    const out = document.getElementById("automl-output");
    if (!out) return;

    const configs = {
      energy: {
        file: "simulation_donnees_batiments_nombre_pieces.csv",
        rows: "142,800 rows • 9 features",
        cleaned: "0 missing remaining (imputed 1,240 NaNs via data_cleaning_model.pkl)",
        models: [
          { name: "RandomForestRegressor (MLflow Run #a84f)", score: 94.6 },
          { name: "GradientBoostingRegressor (MLflow Run #b12c)", score: 92.1 },
          { name: "RidgeCV Baseline (MLflow Run #c03d)", score: 84.3 }
        ]
      },
      mooc: {
        file: "mooc.data1.json + user.csv",
        rows: "48,320 learners • TF-IDF + Tabular",
        cleaned: "Normalized timestamps + vectorized learner goals (vectorizer_goals.pkl)",
        models: [
          { name: "RandomForest Completion Model (Run #f91a)", score: 91.8 },
          { name: "LogisticRegression + TF-IDF (Run #e40b)", score: 87.4 },
          { name: "DecisionTree Baseline (Run #d19e)", score: 81.2 }
        ]
      },
      fintech: {
        file: "digital_wallets_realtime_feed.csv",
        rows: "12,450 fee matrices • 14 currencies",
        cleaned: "Outliers normalized • JSON schema validated via DRF Serializer",
        models: [
          { name: "ExtraTrees Fee Optimizer (Run #77de)", score: 96.2 },
          { name: "RandomForest Classifier (Run #65ab)", score: 93.5 },
          { name: "KNN Comparator (Run #42cc)", score: 86.9 }
        ]
      }
    };

    const c = configs[activeAutoMLDataset] || configs.energy;
    out.innerHTML = `
      <div class="lab-output-header">
        <span>Django + DRF + MLflow • csv_processor</span>
        <span>
          <a href="https://automl-oakp.onrender.com/" target="_blank" rel="noopener" style="margin-inline-end:10px;">🚀 App Live ↗</a>
          <a href="https://github.com/Yayahajdar/automl" target="_blank" rel="noopener">GitHub ↗</a>
        </span>
      </div>
      <div><span style="color:#ff8c38">$</span> dataset: <strong>${c.file}</strong> (${c.rows})</div>
      <div style="color:#bfc6d6;margin-top:4px;">✔ Auto-Clean: ${c.cleaned}</div>
      <div class="metric-bars">
        ${c.models
          .map(
            (m) => `
          <div class="mbar-row">
            <div class="mbar-top">
              <span>${m.name}</span>
              <strong style="color:#ff8c38">${m.score}% R²/F1</strong>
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
  "endpoint": "POST /run-etl",
  "auth": "X-API-Key: verified",
  "status": "ETL started in background (FastAPI BackgroundTasks)",
  "extractors": ["extract_api.py", "extract_web.py", "extract_csv.py", "extract_sql.py", "extract_big.py"],
  "transform": "Normalized & deduplicated via Pandas",
  "targets": {
    "postgresql": "load_pg.py -> COMMIT OK (SQLAlchemy)",
    "mongodb": "load_mongo.py -> UPSERT OK (nba_db)"
  }
}`,
      "rgpd": `{
  "endpoint": "GET /rgpd/info",
  "module": "rgpd_compliance_check.py",
  "gdpr_compliant": true,
  "checks": {
    "pii_minimized": true,
    "api_key_protection": "ENABLED (Header X-API-Key)",
    "audit_trail": "PostgreSQL + MongoDB synced",
    "hosting_zone": "EU / France Ready"
  }
}`,
      "players": `{
  "endpoint": "GET /players?page=1&size=2",
  "source": "PostgreSQL SessionLocal (models.py)",
  "count": 2,
  "items": [
    { "id": 14, "first": "Nikola", "last": "Jokic", "pos": "C", "team_id": 8 },
    { "id": 23, "first": "Victor", "last": "Wembanyama", "pos": "C-F", "team_id": 27 }
  ]
}`
    };

    out.innerHTML = `
      <div class="lab-output-header">
        <span>FastAPI + PostgreSQL + MongoDB</span>
        <a href="https://github.com/Yayahajdar/nba" target="_blank" rel="noopener">Yayahajdar/nba ↗</a>
      </div>
      <pre style="white-space:pre-wrap;color:#dde2ec;line-height:1.55;">${responses[activeEtlEndpoint]}</pre>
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
        <span>Jeedom API → Apache Kafka → TemperaturePredictor</span>
        <a href="https://github.com/Yayahajdar/smartlast" target="_blank" rel="noopener">Yayahajdar/smartlast ↗</a>
      </div>
      <div style="color:#bfc6d6">topic: <span style="color:#ff8c38">smarthome.telemetry.live</span> • model: <strong>random_forest</strong></div>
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
      <div style="margin-top:0.85rem;font-size:0.75rem;color:#959fb3;">
        ✔ JeedomClient synced • SQLAlchemy SQLite/PG persisted • Dash/Plotly interval: 5m
      </div>
    `;
  }

  function updateOcrVocalSim() {
    const out = document.getElementById("ocr-output");
    if (!out) return;

    const payloads = {
      invoice: {
        header: "Azure Computer Vision 4.0 • francecentral",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/ocr",
        body: `{
  "document": "FAC_2024_0002-2338479.pdf",
  "azure_region": "francecentral",
  "ocr_confidence": 0.992,
  "extracted_fields": {
    "invoice_id": "FAC-2024-0002",
    "vendor": "Loire Services SAS (41000 Blois)",
    "total_ht": "1 450,00 EUR",
    "tva_20": "290,00 EUR",
    "total_ttc": "1 740,00 EUR",
    "qr_verified": true,
    "duplicate_check": "UNIQUE (double.py -> OK)"
  }
}`
      },
      blois: {
        header: "Azure Speech (fr-FR) + HuggingFace XLM-RoBERTa NER",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
        body: `{
  "speech_sdk_lang": "fr-FR",
  "transcript": "Quel temps fera-t-il à Blois ce week-end ?",
  "ner_model": "xlm-roberta-large-finetuned-conll03-english",
  "entities": [
    { "entity": "LOC", "word": "Blois", "score": 0.998 }
  ],
  "opencage_geocode": { "lat": 47.5861, "lng": 1.3359, "postal": "41000" },
  "temporal_parser": "Saturday + Sunday (weekend_start_date)"
}`
      },
      tours: {
        header: "Azure Speech (fr-FR) + HuggingFace XLM-RoBERTa NER",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
        body: `{
  "speech_sdk_lang": "fr-FR",
  "transcript": "Prévisions météo pour Tours demain matin",
  "ner_model": "xlm-roberta-large-finetuned-conll03-english",
  "entities": [
    { "entity": "LOC", "word": "Tours", "score": 0.997 }
  ],
  "opencage_geocode": { "lat": 47.3941, "lng": 0.6848, "region": "Centre-Val de Loire" },
  "temporal_parser": "tomorrow • 09:00"
}`
      }
    };

    const p = payloads[activeOcrSample] || payloads.invoice;
    out.innerHTML = `
      <div class="lab-output-header">
        <span>${p.header}</span>
        <a href="${p.link}" target="_blank" rel="noopener">Yayahajdar/IA_projet ↗</a>
      </div>
      <pre style="white-space:pre-wrap;color:#dde2ec;line-height:1.55;">${p.body}</pre>
    `;
  }

  /* ==========================================================================
     Modal Viewer (with Live Video or High-Res Visual Preview)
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
      mediaBox.classList.toggle("is-doc-frame", Boolean(project.lightBg && !project.video));
      if (project.video) {
        mediaBox.innerHTML = `<video src="${project.video}" controls autoplay muted loop playsinline></video>`;
      } else if (project.image) {
        mediaBox.innerHTML = `<img src="${project.image}" alt="${project.title[currentLang]}" />`;
      } else {
        mediaBox.innerHTML = "";
      }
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
    if (!modal || !d?.legal) return;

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
     Language Application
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
    setText("nav-pricing", d.nav.pricing);
    setText("nav-projects", d.nav.projects);
    setText("nav-faq", d.nav.faq);
    setText("nav-founder", d.nav.founder);
    setText("nav-contact", d.nav.contact);
    setText("nav-cta", d.nav.cta);

    // Hero
    setText("hero-badge", d.hero.badge);
    setText("hero-title-prefix", d.hero.titlePrefix);
    setText("hero-title-highlight", d.hero.titleHighlight);
    setText("hero-subtitle", d.hero.subtitle);
    setText("hero-cta-primary", d.hero.ctaPrimary);
    setText("hero-cta-secondary", d.hero.ctaSecondary);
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

    // Pricing
    if (d.pricing) {
      setText("pricing-eyebrow", d.pricing.eyebrow);
      setText("pricing-title", d.pricing.title);
      setText("pricing-subtitle", d.pricing.subtitle);
      renderPricing(d);
    }

    // FAQ
    if (d.faq) {
      setText("faq-eyebrow", d.faq.eyebrow);
      setText("faq-title", d.faq.title);
      renderFaq(d);
    }

    // Loyol Cinematic Spotlight
    setText("loyol-eyebrow", d.loyol.eyebrow);
    setText("loyol-title", d.loyol.title);
    setText("loyol-subtitle", d.loyol.subtitle);
    setText("loyol-live-tag", d.loyol.liveTag);
    setText("loyol-chapters-title", d.loyol.chaptersTitle);
    setText("loyol-play-btn", d.loyol.playPause);
    setText("loyol-speed-btn", isSlowMo ? d.loyol.normalSpeed : d.loyol.slowMo);
    setText("loyol-fs-btn", "⛶ " + d.loyol.fullscreen);
    renderLoyolChapters(d);

    // Services
    setText("services-eyebrow", d.services.eyebrow);
    setText("services-title", d.services.title);
    setText("services-subtitle", d.services.subtitle);
    renderServices(d);

    // Interactive Lab
    setText("lab-eyebrow", d.lab.eyebrow);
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

    // Projects
    setText("projects-eyebrow", d.projects.eyebrow);
    setText("projects-title", d.projects.title);
    setText("projects-subtitle", d.projects.subtitle);
    setText("filter-all", d.projects.filters.all);
    setText("filter-ai", d.projects.filters.ai);
    setText("filter-data", d.projects.filters.data);
    setText("filter-web", d.projects.filters.web);
    renderProjects(d);

    // Post-Projects CTA Banner
    if (d.projectsCta) {
      setText("projects-cta-title", d.projectsCta.title);
      setText("projects-cta-subtitle", d.projectsCta.subtitle);
      setText("projects-cta-primary", d.projectsCta.primaryBtn);
      setText("projects-cta-secondary", d.projectsCta.secondaryBtn);
    }

    // Founder
    setText("founder-eyebrow", d.founder.eyebrow);
    setText("founder-title", d.founder.title);
    setText("founder-role", d.founder.role);
    setText("founder-bio-1", d.founder.bio1);
    const bio2El = document.getElementById("founder-bio-2");
    if (bio2El) {
      bio2El.textContent = d.founder.bio2 || "";
      bio2El.style.display = d.founder.bio2 ? "block" : "none";
    }
    setText("founder-skills-title", d.founder.highlightsTitle);
    setText("timeline-exp-title", d.founder.timelineExpTitle);
    setText("timeline-edu-title", d.founder.timelineEduTitle);
    renderFounderTimelines(d);

    // Contact
    setText("contact-eyebrow", d.contact.eyebrow);
    setText("contact-title", d.contact.title);
    setText("contact-subtitle", d.contact.subtitle);
    setText("c-loc-lbl", d.contact.locLabel);
    setText("c-loc-val", d.contact.locValue);
    setText("c-email-lbl", d.contact.emailLabel);
    setText("c-email-val", d.contact.emailValue);
    setText("c-social-lbl", d.contact.socialLabel);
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

    // Refresh live simulators & chatbot UI
    updateAutoMLSim();
    updateEtlSim();
    updateSmartHomeSim();
    updateOcrVocalSim();
    if (typeof window.YE_SYNC_CHATBOT_LANG === "function") {
      window.YE_SYNC_CHATBOT_LANG(lang);
    }
    observeReveals();
  }

  /* ==========================================================================
     Loyol Cinema Video Player Initialization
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

      // Sync active chapter highlight
      const chapters = window.YE_I18N[currentLang]?.loyol?.chapters || [];
      let activeIdx = 0;
      for (let i = 0; i < chapters.length; i++) {
        if (cur >= chapters[i].time - 0.15) activeIdx = i;
      }
      document.querySelectorAll("#loyol-chapters-list .chapter-card").forEach((card, idx) => {
        card.classList.toggle("active", idx === activeIdx);
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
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
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (target.requestFullscreen) {
          target.requestFullscreen().catch(() => {});
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      });
    }

    if (track) {
      track.addEventListener("click", (e) => {
        const rect = track.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (video.duration) {
          video.currentTime = ratio * video.duration;
        }
      });
    }
  }

  /* ==========================================================================
     Day / Night Mode Toggle (Persisted in localStorage)
     ========================================================================== */
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const saved = localStorage.getItem("ye-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ye-theme", next);
      } catch (_) {}
    });
  }

  /* ==========================================================================
     Event Listeners Initialization
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    // Day / Night Theme
    initThemeToggle();

    // Language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Mobile nav menu
    const mobileBtn = document.getElementById("mobile-toggle");
    const navLinks = document.getElementById("nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => navLinks.classList.remove("open"));
      });
    }

    // Loyol Cinema Player
    initLoyolCinemaPlayer();

    // Lab Tabs
    document.querySelectorAll(".lab-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        document.querySelectorAll(".lab-tab").forEach((t) => t.classList.toggle("active", t === tab));
        document.querySelectorAll(".lab-panel").forEach((p) => {
          p.classList.toggle("active", p.id === "panel-" + target);
        });
      });
    });

    // Lab 1: AutoML dataset chips
    document.querySelectorAll("[data-automl-ds]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAutoMLDataset = btn.dataset.automlDs;
        document.querySelectorAll("[data-automl-ds]").forEach((b) => b.classList.toggle("active", b === btn));
        updateAutoMLSim();
      });
    });
    const autoRunBtn = document.getElementById("automl-run-btn");
    if (autoRunBtn) autoRunBtn.addEventListener("click", updateAutoMLSim);

    // Lab 2: ETL endpoints
    document.querySelectorAll("[data-etl-ep]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEtlEndpoint = btn.dataset.etlEp;
        document.querySelectorAll("[data-etl-ep]").forEach((b) => b.classList.toggle("active", b === btn));
        updateEtlSim();
      });
    });
    const etlRunBtn = document.getElementById("etl-run-btn");
    if (etlRunBtn) etlRunBtn.addEventListener("click", updateEtlSim);

    // Lab 3: SmartHome Sliders
    ["sh-rooms", "sh-ext", "sh-occ"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateSmartHomeSim);
    });

    // Lab 4: OCR & Vocal NER samples
    document.querySelectorAll("[data-ocr-sample]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeOcrSample = btn.dataset.ocrSample;
        document.querySelectorAll("[data-ocr-sample]").forEach((b) => b.classList.toggle("active", b === btn));
        updateOcrVocalSim();
      });
    });

    // Portfolio filters
    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b === btn));
        renderProjects(window.YE_I18N[currentLang]);
      });
    });

    // Modal close events
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    // Legal modal & discreet zero-tracker privacy bar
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

    // Contact & Quote Form handling with RGPD Consent Verification
    const form = document.getElementById("ye-contact-form");
    const copyBtn = document.getElementById("f-copy-btn");
    const feedback = document.getElementById("form-feedback");

    function buildProjectBrief() {
      const name = (document.getElementById("f-name")?.value || "").trim() || "Client";
      const email = (document.getElementById("f-email")?.value || "").trim() || "-";
      const service = document.getElementById("f-service")?.value || "";
      const timeline = document.getElementById("f-timeline")?.value || "";
      const msg = (document.getElementById("f-msg")?.value || "").trim() || "-";

      return (
        `[YE Creation — Nouveau Projet]\n` +
        `Nom / Entreprise : ${name}\n` +
        `Email : ${email}\n` +
        `Besoin : ${service}\n` +
        `Délai : ${timeline}\n\n` +
        `Description :\n${msg}`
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
        const service = document.getElementById("f-service")?.value || "Projet Web / AutoML";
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

    // Boot default language (French)
    applyLanguage("fr");
  });
})();
