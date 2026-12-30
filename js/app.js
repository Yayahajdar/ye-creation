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
     Services and project guidance
     ========================================================================== */
  function renderGuide(id, group) {
    const list = id === "process" ? "ol" : "ul";
    document.getElementById(id).innerHTML = `
      <h3>${group.title}</h3>
      <${list}>
        ${group.items.map(item => `
          <li><h4>${item.title}</h4><p>${item.desc}</p></li>
        `).join("")}
      </${list}>`;
  }

  function renderServices(dict) {
    renderGuide("audience", dict.services.audience);
    renderGuide("process", dict.services.process);
    const grid = document.getElementById("services-grid");
    grid.innerHTML = dict.services.items
      .map(
        (srv) => `
      <article class="bento-card">
        <div class="bento-body">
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
              <span class="project-badge">${p.badge[currentLang]}</span>
              <span class="project-year">${p.year}</span>
            </div>
            <h3>${p.title[currentLang]}</h3>
            <p>${p.summary[currentLang]}</p>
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
    function setOptions(id, choices, placeholder) {
      const select = document.getElementById(id);
      const previous = select.selectedIndex;
      const options = choices.map(label => new Option(label, label));
      if (placeholder) options.unshift(new Option(placeholder, ""));
      select.replaceChildren(...options);
      if (previous >= 0) select.selectedIndex = previous;
    }

    setOptions("f-profile", dict.contact.profileOpts, "—");
    setOptions("f-service", dict.contact.serviceOpts, "—");
    setOptions("f-timeline", dict.contact.budgetOpts);
  }

  /* ==========================================================================
     Simplified Browser Previews
     ========================================================================== */
  function updateAutoMLSim() {
    const out = document.getElementById("automl-output");
    if (!out) return;

    const { ui, projects } = window.YE_I18N[currentLang];
    const configs = {
      energy: {
        file: "simulation_donnees_batiments.csv",
        rows: ui.energyRows,
        cleaned: ui.energyDone,
        models: [
          { name: "RandomForestRegressor", score: 94.6 },
          { name: "GradientBoostingRegressor", score: 92.1 },
          { name: "RidgeCV Baseline", score: 84.3 }
        ]
      },
      mooc: {
        file: "mooc.data1.json + user.csv",
        rows: ui.moocRows,
        cleaned: ui.moocDone,
        models: [
          { name: "RandomForest Completion", score: 91.8 },
          { name: "LogisticRegression + TF-IDF", score: 87.4 },
          { name: "DecisionTree Baseline", score: 81.2 }
        ]
      },
      fintech: {
        file: "digital_wallets_feed.csv",
        rows: ui.fintechRows,
        cleaned: ui.fintechDone,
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
        <span>${ui.demo} • csv_processor</span>
        <span>
          <a href="https://automl-oakp.onrender.com/" target="_blank" rel="noopener" style="margin-inline-end:8px;">${projects.btnLive} ↗</a>
          <a href="https://github.com/Yayahajdar/automl" target="_blank" rel="noopener">GitHub ↗</a>
        </span>
      </div>
      <div><span style="color:#ff8533">$</span> ${ui.file}: <bdi>${c.file}</bdi> (${c.rows})</div>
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
        <span>${window.YE_I18N[currentLang].ui.sample} JSON • FastAPI</span>
        <a href="https://github.com/Yayahajdar/nba" target="_blank" rel="noopener">Yayahajdar/nba ↗</a>
      </div>
      <pre dir="ltr" style="text-align:left;white-space:pre-wrap;line-height:1.55;">${responses[activeEtlEndpoint]}</pre>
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

    setText("sh-rooms-val", rooms);
    setText("sh-ext-val", ext + " °C");
    setText("sh-occ-val", occ);

    const predictedTemp = (18.4 + ext * 0.11 + occ * 0.24 - rooms * 0.14).toFixed(1);
    const savingPct = Math.min(29, Math.max(11, Math.round(14 + rooms * 1.4 - Math.abs(ext - 12) * 0.25)));
    const dict = window.YE_I18N[currentLang];

    out.innerHTML = `
      <div class="lab-output-header">
        <span>${dict.ui.demo} • SmartHome</span>
        <a href="https://github.com/Yayahajdar/smartlast" target="_blank" rel="noopener">Yayahajdar/smartlast ↗</a>
      </div>
      <div class="kpi-pair">
        <div class="kpi-box">
          <div class="num">${predictedTemp} °C</div>
          <div class="cap">${dict.lab.smarthome.predTitle}</div>
        </div>
        <div class="kpi-box">
          <div class="num">${savingPct}%</div>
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
        header: "OCR • Azure Vision",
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
        header: "NLP • Azure Speech + XLM-RoBERTa",
        link: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
        body: `{
  "transcript": "Quel temps fera-t-il à Blois ce week-end ?",
  "entity_loc": "Blois (41000)",
  "coords": { "lat": 47.5861, "lng": 1.3359 }
}`
      },
      tours: {
        header: "NLP • Azure Speech + XLM-RoBERTa",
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
        <span>${window.YE_I18N[currentLang].ui.sample} • ${p.header}</span>
        <a href="${p.link}" target="_blank" rel="noopener">IA_projet ↗</a>
      </div>
      <pre dir="ltr" style="text-align:left;white-space:pre-wrap;line-height:1.55;">${p.body}</pre>
    `;
  }

  /* ==========================================================================
     Modals (Project Details & Legal / RGPD)
     ========================================================================== */
  let modalClearTimer = 0;

  function lockBodyScrollForModal() {
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    if (sbw > 0) {
      document.body.style.paddingInlineEnd = sbw + "px";
    }
    document.body.style.overflow = "hidden";
  }

  function unlockBodyScrollForModal() {
    const pModal = document.getElementById("project-modal");
    const lModal = document.getElementById("legal-modal");
    const anyOpen =
      (pModal && pModal.classList.contains("open")) ||
      (lModal && lModal.classList.contains("open"));
    if (!anyOpen) {
      document.body.style.overflow = "";
      document.body.style.paddingInlineEnd = "";
    }
  }

  function openProjectModal(projectId) {
    const project = window.YE_PROJECTS.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    if (!project || !modal) return;

    if (modalClearTimer) {
      clearTimeout(modalClearTimer);
      modalClearTimer = 0;
    }

    const dict = window.YE_I18N[currentLang];
    setText("modal-badge", project.badge[currentLang] + " • " + project.year);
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

    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;

    lockBodyScrollForModal();
    requestAnimationFrame(() => {
      modal.classList.add("open");
    });
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    const mediaBox = document.getElementById("modal-media-box");
    if (modal) modal.classList.remove("open");
    unlockBodyScrollForModal();
    if (modalClearTimer) clearTimeout(modalClearTimer);
    modalClearTimer = setTimeout(() => {
      modalClearTimer = 0;
      if (mediaBox && (!modal || !modal.classList.contains("open"))) {
        mediaBox.innerHTML = "";
      }
    }, 280);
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

    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;

    lockBodyScrollForModal();
    requestAnimationFrame(() => {
      modal.classList.add("open");
    });
  }

  function closeLegalModal() {
    const modal = document.getElementById("legal-modal");
    if (modal) modal.classList.remove("open");
    unlockBodyScrollForModal();
  }

  let heroTypeTimer = 0;
  let heroCaretFadeTimer = 0;

  function startHeroTypewriter(prefixText, highlightText) {
    const prefixEl = document.getElementById("hero-title-prefix");
    const highlightEl = document.getElementById("hero-title-highlight");
    const titleEl = prefixEl ? prefixEl.closest(".hero-title") : null;
    if (!prefixEl || !highlightEl) return;

    if (heroTypeTimer) {
      clearTimeout(heroTypeTimer);
      heroTypeTimer = 0;
    }
    if (heroCaretFadeTimer) {
      clearTimeout(heroCaretFadeTimer);
      heroCaretFadeTimer = 0;
    }

    const pText = String(prefixText || "");
    const hText = String(highlightText || "");

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      prefixEl.textContent = pText;
      highlightEl.textContent = hText;
      if (titleEl) titleEl.style.minHeight = "";
      return;
    }

    // Measure full height first so typing never causes vertical layout shift
    prefixEl.textContent = pText;
    highlightEl.textContent = hText;
    if (titleEl) {
      titleEl.style.minHeight = "";
      const fullH = titleEl.offsetHeight;
      if (fullH > 0) titleEl.style.minHeight = fullH + "px";
    }

    prefixEl.textContent = "";
    highlightEl.textContent = "";

    const prefixNode = document.createTextNode("");
    const highlightNode = document.createTextNode("");
    const caret = document.createElement("span");
    caret.className = "type-caret";
    caret.setAttribute("aria-hidden", "true");

    prefixEl.appendChild(prefixNode);
    prefixEl.appendChild(caret);
    highlightEl.appendChild(highlightNode);

    let phase = 1;
    let idx = 0;

    function step() {
      if (phase === 1) {
        idx++;
        prefixNode.nodeValue = pText.slice(0, idx);
        if (idx >= pText.length) {
          phase = 2;
          idx = 0;
          highlightEl.appendChild(caret);
          heroTypeTimer = setTimeout(step, 95);
          return;
        }
        heroTypeTimer = setTimeout(step, 24);
      } else {
        idx++;
        highlightNode.nodeValue = hText.slice(0, idx);
        if (idx >= hText.length) {
          heroTypeTimer = 0;
          if (titleEl) titleEl.style.minHeight = "";
          heroCaretFadeTimer = setTimeout(function () {
            caret.classList.add("is-done");
            setTimeout(function () {
              if (caret.parentNode) caret.parentNode.removeChild(caret);
            }, 460);
          }, 1500);
          return;
        }
        heroTypeTimer = setTimeout(step, 24);
      }
    }

    heroTypeTimer = setTimeout(step, 70);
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
    document.querySelectorAll("[data-ui]").forEach(el => { el.textContent = d.ui[el.dataset.ui]; });
    for (const [selector, label] of [
      ["#theme-toggle", d.ui.theme], ["#mobile-toggle", d.ui.menu],
      [".lang-switcher", d.ui.language], ["#ye-back-top", d.ui.top],
      ["#ye-chat-panel", d.chatbot.title], ["#ye-chat-toggle", d.chatbot.title],
      ["#ye-chat-close", d.modal.close], [".studio-window", d.ui.csvTitle],
      ["#privacy-bar", d.legal.privacyTitle]
    ]) {
      const el = document.querySelector(selector);
      if (!el) continue;
      el.setAttribute("aria-label", label);
      if (el.hasAttribute("title")) el.title = label;
    }
    const winPrevImg = document.querySelector(".window-preview img");
    if (winPrevImg) winPrevImg.alt = d.ui.csvTitle;
    const metaDescEl = document.querySelector('meta[name="description"]');
    if (metaDescEl) metaDescEl.content = d.metaDescription;
    setText("nav-home", d.nav.home);
    setText("nav-demo", d.nav.demo);
    setText("f-profile-lbl", d.contact.profileLbl);

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });

    // Navbar & Side Icon Dock Labels + Accessible Aria Labels
    setText("nav-services", d.nav.services);
    setText("nav-projects", d.nav.projects);
    setText("nav-lab", d.nav.lab);
    setText("nav-founder", d.nav.founder);
    setText("nav-faq", d.nav.faq);
    setText("nav-contact", d.nav.contact);
    setText("nav-cta", d.nav.cta);

    const ariaNavMap = [
      ["nav-link-home", d.nav.home],
      ["nav-link-services", d.nav.services],
      ["nav-link-demo", d.nav.demo],
      ["nav-link-projects", d.nav.projects],
      ["nav-link-lab", d.nav.lab],
      ["nav-link-founder", d.nav.founder],
      ["nav-link-faq", d.nav.faq],
      ["nav-link-contact", d.nav.contact]
    ];
    for (let i = 0; i < ariaNavMap.length; i++) {
      const linkEl = document.getElementById(ariaNavMap[i][0]);
      if (linkEl && ariaNavMap[i][1]) {
        linkEl.setAttribute("aria-label", ariaNavMap[i][1]);
      }
    }

    // Hero
    setText("preview-open", d.projects.btnLive + " ↗");
    setText("hero-badge", d.hero.badge);
    startHeroTypewriter(d.hero.titlePrefix, d.hero.titleHighlight);
    setText("hero-subtitle", d.hero.subtitle);
    setText("hero-cta-primary", d.hero.ctaPrimary);
    setText("hero-cta-secondary", d.hero.ctaSecondary);
    setText("motto", d.hero.motto);
    setText("hero-scroll-lbl", d.hero.scrollHint);
    const scrollCueEl = document.getElementById("hero-scroll-cue");
    if (scrollCueEl && d.hero.scrollHint) {
      scrollCueEl.setAttribute("aria-label", d.hero.scrollHint);
    }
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
          try {
            if (typeof window.YE_UPDATE_BRAND_MORPH === "function") {
              window.YE_UPDATE_BRAND_MORPH();
            }
          } catch (_) {}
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

  let activeSafariCleanup = null;
  let pendingTargetLang = null;

  const SAFARI_ITEM_SELECTOR = [
    ".hero-tag",
    ".hero-title",
    ".hero-lead",
    ".hero-actions .btn",
    ".hero-ledger .ledger-item",
    ".hero-scroll-cue",
    ".studio-window",
    ".section-head",
    ".guide",
    ".bento-card",
    ".loyol-centered-head",
    ".atelier-cinema",
    ".filter-row .filter-btn",
    ".project-card",
    ".cta-strip",
    ".preview-box",
    ".about-panel",
    ".ledger-card",
    ".faq-split > div:first-child",
    ".faq-item",
    ".info-tile",
    ".contact-layout .pill-links",
    ".form-panel",
    ".footer-inner > *"
  ].join(", ");

  function clearSafariItemStyle(el) {
    if (!el || !el.style) return;
    el.classList.remove("ye-safari-item-anim");
    el.style.webkitMaskImage = "";
    el.style.maskImage = "";
    el.style.opacity = "";
    el.style.transform = "";
    el.style.willChange = "";
  }

  function collectVisibleSafariItems(vw, vh, scopeRoots) {
    const roots = scopeRoots || [document.querySelector("main"), document.querySelector("footer.footer")];
    const raw = [];
    for (let rIdx = 0; rIdx < roots.length; rIdx++) {
      const root = roots[rIdx];
      if (!root || !root.querySelectorAll) continue;
      const found = root.querySelectorAll(SAFARI_ITEM_SELECTOR);
      for (let k = 0; k < found.length; k++) {
        raw.push(found[k]);
      }
    }

    const atomic = [];
    for (let i = 0; i < raw.length; i++) {
      const el = raw[i];
      let p = el.parentElement;
      let hasSelectedAncestor = false;
      while (p && p !== document.body) {
        if (raw.indexOf(p) !== -1) {
          hasSelectedAncestor = true;
          break;
        }
        p = p.parentElement;
      }
      if (!hasSelectedAncestor) atomic.push(el);
    }

    const visible = [];
    for (let i = 0; i < atomic.length; i++) {
      const el = atomic[i];
      const cs = window.getComputedStyle ? window.getComputedStyle(el) : null;
      if (cs && (cs.display === "none" || cs.visibility === "hidden")) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 10 && r.height > 8 && r.bottom > 54 && r.top < vh + 12 && r.right > 0 && r.left < vw) {
        visible.push({
          el: el,
          rect: r,
          x: r.left,
          y: r.top,
          w: r.width,
          h: r.height
        });
      }
    }

    visible.sort(function (a, b) {
      const dy = a.y - b.y;
      if (Math.abs(dy) > 28) return dy;
      return a.x - b.x;
    });

    return visible;
  }

  function createOldViewportSnapshotLayer(vw, vh, oldDir, oldLang) {
    const layer = document.createElement("div");
    layer.className = "ye-safari-old-layer";
    layer.setAttribute("dir", oldDir || "ltr");
    layer.setAttribute("lang", oldLang || "fr");
    layer.setAttribute("aria-hidden", "true");

    const sections = document.querySelectorAll("main > section, footer.footer");
    let count = 0;

    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const r = sec.getBoundingClientRect();
      if (r.bottom <= 48 || r.top >= vh + 16 || r.height < 10) continue;

      const clone = sec.cloneNode(true);

      // Copy current form field values if contact section is visible
      const origInputs = sec.querySelectorAll("input, select, textarea");
      const cloneInputs = clone.querySelectorAll("input, select, textarea");
      for (let k = 0; k < origInputs.length && k < cloneInputs.length; k++) {
        try {
          cloneInputs[k].value = origInputs[k].value;
        } catch (_) {}
      }

      // Replace any live <video> in the snapshot with a static frame canvas so video never duplicates
      const origVideos = sec.querySelectorAll("video");
      const cloneVideos = clone.querySelectorAll("video");
      for (let v = 0; v < origVideos.length && v < cloneVideos.length; v++) {
        try {
          const ov = origVideos[v];
          const cv = cloneVideos[v];
          const vr = ov.getBoundingClientRect();
          const snap = document.createElement("canvas");
          snap.className = cv.className || "";
          snap.width = Math.max(2, Math.round(vr.width));
          snap.height = Math.max(2, Math.round(vr.height));
          snap.style.width = "100%";
          snap.style.height = "100%";
          snap.style.display = "block";
          const sctx = snap.getContext("2d");
          if (sctx) sctx.drawImage(ov, 0, 0, snap.width, snap.height);
          if (cv.parentNode) cv.parentNode.replaceChild(snap, cv);
        } catch (_) {}
      }

      // Strip IDs so applyLanguage(lang) updates ONLY the real live DOM underneath
      clone.removeAttribute("id");
      const withIds = clone.querySelectorAll("[id]");
      for (let k = 0; k < withIds.length; k++) {
        withIds[k].removeAttribute("id");
      }

      clone.style.position = "absolute";
      clone.style.top = r.top + "px";
      clone.style.left = r.left + "px";
      clone.style.width = r.width + "px";
      clone.style.height = r.height + "px";
      clone.style.margin = "0";
      layer.appendChild(clone);
      count++;
    }

    if (!count) return null;
    document.body.appendChild(layer);
    return layer;
  }

  function sampleImageGrid(imgEl) {
    try {
      if (!imgEl || !imgEl.complete || !imgEl.naturalWidth) return null;
      const gw = 36;
      const gh = 24;
      const off = document.createElement("canvas");
      off.width = gw;
      off.height = gh;
      const octx = off.getContext("2d");
      if (!octx) return null;
      octx.drawImage(imgEl, 0, 0, gw, gh);
      const data = octx.getImageData(0, 0, gw, gh).data;
      const r = imgEl.getBoundingClientRect();
      if (r.width < 8 || r.height < 8) return null;
      return { data: data, gw: gw, gh: gh, rect: r };
    } catch (_) {
      return null;
    }
  }

  function buildItemPalette(el, isLight) {
    const cls = el.className || "";
    if (cls.indexOf("btn-primary") !== -1) {
      return ["#ff6400", "#ff7a1f", "#ff984f", "#ffd1b0", "#ffffff"];
    }
    if (cls.indexOf("hero-tag") !== -1) {
      return isLight
        ? ["#e05600", "#ff7a1f", "#fed7aa", "#334155"]
        : ["#ff6400", "#ff964f", "#ffb380", "#cbd5e1"];
    }
    if (cls.indexOf("hero-title") !== -1) {
      return isLight
        ? ["#0f172a", "#1e293b", "#334155", "#e05600", "#ff7a1f"]
        : ["#ffffff", "#f1f5f9", "#cbd5e1", "#ff6400", "#ff944d"];
    }
    const isTextOnly =
      cls.indexOf("hero-lead") !== -1 ||
      cls.indexOf("ledger-item") !== -1 ||
      cls.indexOf("section-head") !== -1 ||
      cls.indexOf("loyol-centered-head") !== -1;
    if (isTextOnly) {
      return isLight
        ? ["#0f172a", "#334155", "#64748b", "#e05600"]
        : ["#f8fafc", "#cbd5e1", "#94a3b8", "#ff7a1f"];
    }
    return isLight
      ? ["#1e293b", "#475569", "#94a3b8", "#cbd5e1", "#e2e8f0", "#e05600"]
      : ["#f8fafc", "#cbd5e1", "#64748b", "#334155", "#ff6400", "#ff944d"];
  }

  function runSafariDistractionTransition(lang, toRtl) {
    if (activeSafariCleanup) {
      activeSafariCleanup(false);
      activeSafariCleanup = null;
    }

    if (document.hidden) {
      pendingTargetLang = null;
      applyLanguage(lang);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rootEl = document.documentElement;
    const oldDir = rootEl.getAttribute("dir") || "ltr";
    const oldLang = rootEl.getAttribute("lang") || currentLang || "fr";

    // 1. Snapshot currently visible sections into an overlay so old items erode WHILE new items emerge underneath
    const oldLayer = createOldViewportSnapshotLayer(vw, vh, oldDir, oldLang);
    if (!oldLayer) {
      pendingTargetLang = null;
      applyLanguage(lang);
      return;
    }

    const oldItems = collectVisibleSafariItems(vw, vh, [oldLayer]);
    if (!oldItems.length) {
      if (oldLayer.parentNode) oldLayer.parentNode.removeChild(oldLayer);
      pendingTargetLang = null;
      applyLanguage(lang);
      return;
    }

    const isLight = rootEl.getAttribute("data-theme") === "light";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const canvas = document.createElement("canvas");
    canvas.id = "ye-dust-canvas";
    canvas.className = "ye-dust-canvas";
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      if (oldLayer.parentNode) oldLayer.parentNode.removeChild(oldLayer);
      pendingTargetLang = null;
      applyLanguage(lang);
      return;
    }
    ctx.scale(dpr, dpr);
    document.body.appendChild(canvas);

    const maskAngle = toRtl ? 194 : 166;
    const dirSign = toRtl ? -1 : 1;
    const erodeDur = 330;
    const revealDur = 340;
    const syncLag = 128; // New items materialize right on the heels of the eroding dust edge!
    let maxErodeEnd = erodeDur;
    let maxRevealEnd = syncLag + revealDur;

    // Measure & assign Safari cascade delay + particle weights per old visible item
    let totalWeight = 0;
    for (let i = 0; i < oldItems.length; i++) {
      const it = oldItems[i];
      const visTop = Math.max(54, it.y);
      const visBottom = Math.min(vh, it.y + it.h);
      const visH = Math.max(8, visBottom - visTop);
      const visW = Math.max(10, Math.min(vw, it.x + it.w) - Math.max(0, it.x));
      it.visX = Math.max(0, it.x);
      it.visY = visTop;
      it.visW = visW;
      it.visH = visH;

      const normY = Math.max(0, Math.min(1, (visTop - 54) / Math.max(1, vh - 100)));
      const normX = toRtl
        ? Math.max(0, Math.min(1, (vw - (it.x + it.w * 0.5)) / Math.max(1, vw)))
        : Math.max(0, Math.min(1, (it.x + it.w * 0.5) / Math.max(1, vw)));

      it.delay = normY * 125 + normX * 34;
      it.dur = erodeDur;
      it.done = false;
      if (it.delay + it.dur > maxErodeEnd) maxErodeEnd = it.delay + it.dur;

      it.weight = Math.max(26, Math.sqrt(visW * visH) * 1.15);
      totalWeight += it.weight;

      it.palette = buildItemPalette(it.el, isLight);
      const imgEl = it.el.querySelector ? it.el.querySelector("img") : null;
      it.imgGrid = imgEl ? sampleImageGrid(imgEl) : null;
      const cls = it.el.className || "";
      it.isTextLike =
        cls.indexOf("hero-title") !== -1 ||
        cls.indexOf("hero-lead") !== -1 ||
        cls.indexOf("ledger-item") !== -1 ||
        cls.indexOf("section-head") !== -1 ||
        cls.indexOf("loyol-centered-head") !== -1;

      it.el.classList.add("ye-safari-item-anim");
      it.el.style.willChange = "mask-image, -webkit-mask-image, opacity";
    }

    // Generate dense fine Safari micro-sand locked 1:1 to each old item's moving erosion line
    const targetTotalParticles = vw < 640 ? 1050 : 1850;
    const particles = [];

    for (let i = 0; i < oldItems.length; i++) {
      const it = oldItems[i];
      const itemCount = Math.max(28, Math.round((it.weight / Math.max(1, totalWeight)) * targetTotalParticles));
      const cx = it.visX + it.visW * 0.5;

      for (let j = 0; j < itemCount; j++) {
        let px = it.visX + Math.random() * it.visW;
        let py;
        if (it.isTextLike && it.visH > 26) {
          const lines = Math.max(1, Math.round(it.visH / 24));
          const lineIdx = Math.floor(Math.random() * lines);
          const lineCenterY = it.visY + ((lineIdx + 0.52) / lines) * it.visH;
          py = Math.max(it.visY, Math.min(it.visY + it.visH, lineCenterY + (Math.random() - 0.5) * 13));
        } else {
          py = it.visY + Math.random() * it.visH;
        }

        const rx = Math.max(0, Math.min(1, (px - it.x) / Math.max(1, it.w)));
        const ry = Math.max(0, Math.min(1, (py - it.y) / Math.max(1, it.h)));
        const relPos = toRtl ? ry * 0.84 + (1 - rx) * 0.16 : ry * 0.84 + rx * 0.16;
        const spawnU = (relPos * 100 + 8) / 126;
        const spawnDelay = Math.max(0, it.delay + spawnU * it.dur + (Math.random() - 0.5) * 18);

        let color = it.palette[j % it.palette.length];
        if (it.imgGrid) {
          const ir = it.imgGrid.rect;
          if (px >= ir.left && px <= ir.right && py >= ir.top && py <= ir.bottom) {
            const gx = Math.min(it.imgGrid.gw - 1, Math.max(0, Math.floor(((px - ir.left) / ir.width) * it.imgGrid.gw)));
            const gy = Math.min(it.imgGrid.gh - 1, Math.max(0, Math.floor(((py - ir.top) / ir.height) * it.imgGrid.gh)));
            const offIdx = (gy * it.imgGrid.gw + gx) * 4;
            const d = it.imgGrid.data;
            if (d[offIdx + 3] > 40) {
              color = "rgb(" + d[offIdx] + "," + d[offIdx + 1] + "," + d[offIdx + 2] + ")";
            }
          }
        }

        const outward = (px - cx) / Math.max(40, it.visW);
        const fineRoll = Math.random();
        particles.push({
          x: px,
          y: py,
          vx: dirSign * (0.22 + Math.random() * 0.85) + outward * 0.55 + (Math.random() - 0.5) * 0.45,
          vy: -(0.52 + Math.random() * 1.58),
          size: fineRoll < 0.78 ? 1.0 + Math.random() * 0.85 : 1.85 + Math.random() * 0.65,
          alpha: 0.78 + Math.random() * 0.22,
          delay: spawnDelay,
          life: 390 + Math.random() * 250,
          color: color,
          phase: Math.random() * 6.283,
          curlAmp: 0.16 + Math.random() * 0.34
        });
      }
    }

    // 2. Render new language immediately in the live DOM underneath & mask new items at 0% to emerge in sync!
    applyLanguage(lang);
    const newItems = collectVisibleSafariItems(vw, vh);

    for (let i = 0; i < newItems.length; i++) {
      const nit = newItems[i];
      if (nit.el.classList.contains("reveal-ready")) {
        nit.el.classList.add("is-visible");
      }
      const visTop = Math.max(54, nit.y);
      const normY = Math.max(0, Math.min(1, (visTop - 54) / Math.max(1, vh - 100)));
      const normX = toRtl
        ? Math.max(0, Math.min(1, (vw - (nit.x + nit.w * 0.5)) / Math.max(1, vw)))
        : Math.max(0, Math.min(1, (nit.x + nit.w * 0.5) / Math.max(1, vw)));

      nit.delay = normY * 125 + normX * 34 + syncLag;
      nit.dur = revealDur;
      nit.done = false;
      if (nit.delay + nit.dur > maxRevealEnd) maxRevealEnd = nit.delay + nit.dur;

      nit.el.classList.add("ye-safari-item-anim");
      nit.el.style.opacity = "0";
      nit.el.style.transform = "translate3d(0, 4px, 0)";
      nit.el.style.willChange = "mask-image, -webkit-mask-image, opacity, transform";
    }

    let rafId = 0;
    let backupTimer = 0;
    let oldLayerRemoved = false;

    function finishAndClean() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (backupTimer) {
        clearTimeout(backupTimer);
        backupTimer = 0;
      }
      for (let i = 0; i < newItems.length; i++) {
        clearSafariItemStyle(newItems[i].el);
      }
      if (oldLayer.parentNode) oldLayer.parentNode.removeChild(oldLayer);
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      if (pendingTargetLang === lang) {
        pendingTargetLang = null;
      }
      if (activeSafariCleanup === finishAndClean) {
        activeSafariCleanup = null;
      }
    }

    activeSafariCleanup = finishAndClean;
    backupTimer = setTimeout(finishAndClean, 1500);

    const startTime = performance.now ? performance.now() : Date.now();

    function tick(now) {
      const current = now || Date.now();
      const elapsed = current - startTime;

      // Simultaneous Stream A: Erode old items in snapshot overlay from top to bottom
      if (!oldLayerRemoved) {
        let anyOldActive = false;
        for (let i = 0; i < oldItems.length; i++) {
          const it = oldItems[i];
          if (it.done) continue;
          const local = elapsed - it.delay;
          if (local <= 0) {
            anyOldActive = true;
            continue;
          }
          const u = local / it.dur;
          if (u >= 1) {
            it.done = true;
            it.el.style.opacity = "0";
          } else {
            anyOldActive = true;
            const cut0 = (u * 126 - 24).toFixed(1);
            const cut1 = (u * 126 - 12).toFixed(1);
            const cut2 = (u * 126).toFixed(1);
            const grad =
              "linear-gradient(" +
              maskAngle +
              "deg, rgba(0,0,0,0) " +
              cut0 +
              "%, rgba(0,0,0,0.38) " +
              cut1 +
              "%, rgba(0,0,0,1) " +
              cut2 +
              "%)";
            it.el.style.webkitMaskImage = grad;
            it.el.style.maskImage = grad;
          }
        }
        if (!anyOldActive || elapsed >= maxErodeEnd + 16) {
          oldLayerRemoved = true;
          if (oldLayer.parentNode) oldLayer.parentNode.removeChild(oldLayer);
        }
      }

      // Simultaneous Stream B: Condense new language items right behind the eroding dust wave!
      for (let i = 0; i < newItems.length; i++) {
        const nit = newItems[i];
        if (nit.done) continue;
        const local = elapsed - nit.delay;
        if (local <= 0) continue;
        const u = local / nit.dur;
        if (u >= 1) {
          nit.done = true;
          clearSafariItemStyle(nit.el);
        } else {
          const ease = 1 - Math.pow(1 - u, 3);
          const cut0 = (ease * 126 - 26).toFixed(1);
          const cut1 = (ease * 126 - 13).toFixed(1);
          const cut2 = (ease * 126).toFixed(1);
          const grad =
            "linear-gradient(" +
            maskAngle +
            "deg, rgba(0,0,0,1) " +
            cut0 +
            "%, rgba(0,0,0,0.42) " +
            cut1 +
            "%, rgba(0,0,0,0) " +
            cut2 +
            "%)";
          nit.el.style.opacity = "1";
          nit.el.style.webkitMaskImage = grad;
          nit.el.style.maskImage = grad;
          nit.el.style.transform = "translate3d(0, " + ((1 - ease) * 4).toFixed(2) + "px, 0)";
        }
      }

      // Simultaneous Stream C: Fine Safari pixel-sand lifting off the eroding wave & evaporating
      ctx.clearRect(0, 0, vw, vh);
      let aliveParticles = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const t = elapsed - p.delay;
        if (t < 0) {
          aliveParticles++;
          continue;
        }
        const k = t / p.life;
        if (k >= 1) continue;
        aliveParticles++;

        const detachRamp = t < 55 ? t / 55 : 1;
        const curl = Math.sin(t * 0.014 + p.phase) * p.curlAmp;
        p.x += (p.vx + curl) * detachRamp;
        p.y += (p.vy - k * 0.32) * detachRamp;
        p.vx *= 0.993;

        const fade = Math.pow(1 - k, 1.55);
        const curSize = p.size * (1 - k * 0.35);
        ctx.globalAlpha = Math.max(0, p.alpha * fade);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - curSize * 0.5, p.y - curSize * 0.5, curSize, curSize);
      }

      const revealFinished = elapsed >= maxRevealEnd + 20;
      if ((aliveParticles > 0 || !revealFinished || !oldLayerRemoved) && elapsed < 1300) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishAndClean();
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function switchLanguageSmooth(lang) {
    if (!window.YE_I18N || !window.YE_I18N[lang]) return;
    const effectiveLang = pendingTargetLang || currentLang;
    if (lang === effectiveLang && (pendingTargetLang === lang || document.documentElement.lang === lang)) return;

    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (activeSafariCleanup) {
        activeSafariCleanup(false);
        activeSafariCleanup = null;
      }
      pendingTargetLang = null;
      applyLanguage(lang);
      return;
    }

    pendingTargetLang = lang;
    const toRtl = window.YE_I18N[lang].dir === "rtl";

    // Immediate glide of the Liquid Glass language pill
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    try {
      if (typeof window.YE_SYNC_NAV_PILLS === "function") {
        window.YE_SYNC_NAV_PILLS();
      }
    } catch (_) {}

    try {
      runSafariDistractionTransition(lang, toRtl);
    } catch (_) {
      pendingTargetLang = null;
      applyLanguage(lang);
    }
  }

  window.YE_SET_LANG = switchLanguageSmooth;

  /* ==========================================================================
     Video Player & Theme Toggle Init
     ========================================================================== */
  function initLoyolCinemaPlayer() {
    const video = document.getElementById("loyol-video");
    const screenBox = document.getElementById("loyol-screen");
    const playOverlay = document.getElementById("loyol-play-overlay");
    const playBtn = document.getElementById("loyol-play-btn");
    const speedBtn = document.getElementById("loyol-speed-btn");
    const fsBtn = document.getElementById("loyol-fs-btn");
    const fsBox = document.getElementById("cinema-fullscreen-box");
    const track = document.getElementById("loyol-progress-track");
    const fill = document.getElementById("loyol-progress-fill");
    const timeEl = document.getElementById("loyol-timecode");

    if (!video) return;

    function toggleLoyolPlayback() {
      if (video.paused) video.play().catch(function () {});
      else video.pause();
    }

    video.addEventListener("play", function () {
      if (screenBox) screenBox.classList.add("is-playing");
    });
    video.addEventListener("pause", function () {
      if (screenBox) screenBox.classList.remove("is-playing");
    });
    video.addEventListener("ended", function () {
      if (screenBox) screenBox.classList.remove("is-playing");
    });
    video.addEventListener("click", toggleLoyolPlayback);
    if (playOverlay) {
      playOverlay.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleLoyolPlayback();
      });
    }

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
    const backTopBtn = document.getElementById("ye-back-top");
    const privacyBar = document.getElementById("privacy-bar");
    const flyingBrand = document.getElementById("flying-brand");
    const heroSlot = document.getElementById("hero-logo-slot");
    const heroBadge = document.getElementById("hero-badge");
    const navDock = document.getElementById("nav-dock");
    let wasScrolledDock = false;
    let dockSwapToken = 0;
    let dockAnim = null;

    function syncDockPillInstant() {
      if (typeof window.YE_SYNC_NAV_PILLS === "function") {
        window.YE_SYNC_NAV_PILLS(true);
      }
    }

    // Clean 2-phase Apple-style cross-glide: fades softly out at old edge, glides softly in at new edge
    // (Never flies a deformed vertical bar diagonally across the hero or content)
    function animateDockMorphFlip(nextScrolled) {
      dockSwapToken += 1;
      const token = dockSwapToken;

      if (dockAnim) {
        try { dockAnim.cancel(); } catch (_) {}
        dockAnim = null;
      }

      if (!navDock || window.innerWidth <= 820) {
        document.body.classList.toggle("is-scrolled", nextScrolled);
        syncDockPillInstant();
        return;
      }

      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || typeof navDock.animate !== "function") {
        document.body.classList.toggle("is-scrolled", nextScrolled);
        syncDockPillInstant();
        return;
      }

      // Phase 1: Silky glass dissolve out toward current edge
      const exitTransform = nextScrolled
        ? "translate3d(0, -10px, 0) scale(0.95)"
        : "translate3d(16px, 0, 0) scale(0.95)";

      dockAnim = navDock.animate(
        [
          { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", filter: "blur(0px)" },
          { opacity: 0, transform: exitTransform, filter: "blur(6px)" }
        ],
        {
          duration: 240,
          easing: "cubic-bezier(0.32, 0, 0.2, 1)",
          fill: "forwards"
        }
      );

      dockAnim.onfinish = function () {
        if (token !== dockSwapToken) return;
        dockAnim.cancel();
        dockAnim = null;

        document.body.classList.toggle("is-scrolled", nextScrolled);
        syncDockPillInstant();

        // Phase 2: Ultra-smooth Apple-style materialize from new edge
        const enterTransform = nextScrolled
          ? "translate3d(18px, 0, 0) scale(0.94)"
          : "translate3d(0, -10px, 0) scale(0.94)";

        dockAnim = navDock.animate(
          [
            { opacity: 0, transform: enterTransform, filter: "blur(6px)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", filter: "blur(0px)" }
          ],
          {
            duration: 420,
            easing: "cubic-bezier(0.16, 1, 0.3, 1)",
            fill: "none"
          }
        );

        dockAnim.onfinish = function () {
          if (token !== dockSwapToken) return;
          dockAnim = null;
          syncDockPillInstant();
        };
      };
    }

    // Live-synced resting geometry of #hero-logo-slot (kept fresh via ResizeObserver so text NEVER overlaps logo)
    let slotCache = { ready: false, w: 420, x: 0, y: 120 };

    function measureHeroSlot() {
      if (!heroSlot) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vw = Math.max(300, document.documentElement.clientWidth || window.innerWidth || 390);
      const isMobile = vw <= 820;
      const rect = heroSlot.getBoundingClientRect();
      slotCache.w = Math.max(160, rect.width || (isMobile ? 280 : 420));
      slotCache.x = rect.left;
      slotCache.y = rect.top + scrollY;
      slotCache.ready = true;
    }

    function updateBrandMorph(forceRemeasure) {
      if (!flyingBrand || !heroSlot) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = Math.max(360, window.innerHeight || 720);
      const vw = Math.max(300, document.documentElement.clientWidth || window.innerWidth || 390);
      const isMobile = vw <= 820;

      if (!slotCache.ready || forceRemeasure === true || scrollY < 4) {
        measureHeroSlot();
      }

      // Always dock logo cleanly to Top-Left corner (leaves wide gap before top-right language pill on phones)
      const dockW = vw <= 480 ? 122 : isMobile ? 138 : 162;
      const dockScale = dockW / slotCache.w;
      const dockX = isMobile ? 10 : 18;
      const dockY = isMobile ? 10 : 14;

      // Gently fade hero badge on early scroll so it never drifts behind the fixed top bar on short phones
      if (heroBadge) {
        const badgeOpacity = Math.max(0, Math.min(1, 1 - (scrollY - 12) / 56));
        heroBadge.style.opacity = badgeOpacity.toFixed(3);
      }

      // Vertical position tracks the slot 1:1 until it touches dockY
      const curY = Math.max(dockY, slotCache.y - scrollY);

      // Compact, symmetric morph range so the logo shrinks & shifts to the top-left corner
      // BEFORE hero text scrolls up past it — zero overlap in both forward & reverse scroll
      const morphRange = Math.max(160, Math.min(260, vh * 0.3));
      const p = Math.min(1, Math.max(0, scrollY / morphRange));
      const eased = p * p * (3 - 2 * p);

      const curX = slotCache.x + (dockX - slotCache.x) * eased;
      const curScale = 1 + (dockScale - 1) * eased;

      // Glass capsule fades in smoothly as the logo settles into the top-left corner
      const gRaw = Math.min(1, Math.max(0, (eased - 0.35) / 0.55));
      const curGlass = gRaw * gRaw * (3 - 2 * gRaw);

      flyingBrand.style.transform =
        "translate3d(" +
        curX.toFixed(2) +
        "px, " +
        curY.toFixed(2) +
        "px, 0) scale(" +
        curScale.toFixed(4) +
        ")";
      flyingBrand.style.setProperty("--dock-glass", curGlass.toFixed(3));
      flyingBrand.classList.toggle("is-docked", curGlass > 0.65);

      // Move top navbar out to the right-side dock immediately when scrolling starts
      // so the shrinking logo NEVER overlaps the top navbar
      const nowScrolledDock = wasScrolledDock ? scrollY > 18 : scrollY > 38;
      if (nowScrolledDock !== wasScrolledDock) {
        wasScrolledDock = nowScrolledDock;
        animateDockMorphFlip(nowScrolledDock);
      }
    }

    window.YE_UPDATE_BRAND_MORPH = function () {
      updateBrandMorph(true);
    };

    // Keep #hero-logo-slot measurements automatically synced if hero height changes (typewriter, fonts, lang)
    const heroStageEl = document.querySelector(".hero-centered-stage");
    if (typeof ResizeObserver === "function" && heroStageEl) {
      const ro = new ResizeObserver(function () {
        updateBrandMorph(true);
      });
      ro.observe(heroStageEl);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        updateBrandMorph(true);
      });
    }

    let scrollRaf = false;
    function updateScrollEffects() {
      scrollRaf = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressBar) {
        progressBar.style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / maxScroll)) + ")";
      }
      updateBrandMorph(false);
      if (backTopBtn) {
        const privacyVisible = privacyBar && !privacyBar.classList.contains("hidden");
        backTopBtn.classList.toggle("visible", scrollY > 520 && !privacyVisible);
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!scrollRaf) {
          scrollRaf = true;
          requestAnimationFrame(updateScrollEffects);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", function () {
      updateBrandMorph(true);
    });
    updateScrollEffects();

    if (backTopBtn) {
      backTopBtn.addEventListener("click", function () {
        const topSec = document.getElementById("top");
        if (topSec && typeof window.YE_SMOOTH_SCROLL_TO === "function") {
          window.YE_SMOOTH_SCROLL_TO(topSec, 520);
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    if (flyingBrand) {
      flyingBrand.addEventListener("click", function (e) {
        const topSec = document.getElementById("top");
        if (topSec && typeof window.YE_SMOOTH_SCROLL_TO === "function") {
          e.preventDefault();
          window.YE_SMOOTH_SCROLL_TO(topSec, 520);
        }
      });
    }

    // Active Standalone Page Stage Observer (.deck-page)
    const deckPages = Array.prototype.slice.call(document.querySelectorAll(".deck-page"));
    if ("IntersectionObserver" in window && deckPages.length) {
      const pageObserver = new IntersectionObserver(
        function (entries) {
          for (let i = 0; i < entries.length; i++) {
            const entry = entries[i];
            if (entry.isIntersecting) {
              entry.target.classList.add("is-active-page");
            }
          }
        },
        { threshold: 0.22 }
      );
      for (let i = 0; i < deckPages.length; i++) {
        pageObserver.observe(deckPages[i]);
      }
    } else {
      for (let i = 0; i < deckPages.length; i++) {
        deckPages[i].classList.add("is-active-page");
      }
    }

    // Desktop glass cursor-spotlight reflection
    const supportsHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (supportsHover) {
      document.addEventListener(
        "pointermove",
        function (e) {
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

    // Keyboard Page-by-Page Navigation (ArrowDown / PageDown / ArrowUp / PageUp)
    document.addEventListener("keydown", function (e) {
      if (!deckPages.length || typeof window.YE_SMOOTH_SCROLL_TO !== "function") return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable)) {
        return;
      }
      const pModal = document.getElementById("project-modal");
      const lModal = document.getElementById("legal-modal");
      if ((pModal && pModal.classList.contains("open")) || (lModal && lModal.classList.contains("open"))) {
        return;
      }
      if (e.key !== "PageDown" && e.key !== "PageUp" && e.key !== "ArrowDown" && e.key !== "ArrowUp") {
        return;
      }

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight || 720;
      let curIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < deckPages.length; i++) {
        const top = deckPages[i].getBoundingClientRect().top + scrollY;
        const dist = Math.abs(top - scrollY);
        if (dist < bestDist) {
          bestDist = dist;
          curIdx = i;
        }
      }

      const curSec = deckPages[curIdx];
      const curRect = curSec.getBoundingClientRect();
      if ((e.key === "ArrowDown" && curRect.bottom > vh + 24) || (e.key === "ArrowUp" && curRect.top < -24)) {
        return;
      }

      // If this page has internal vertical scroll remaining, scroll inside the page first before flipping
      const hasInnerScroll = curSec.scrollHeight > curSec.clientHeight + 8;
      if (hasInnerScroll) {
        const atBottom = curSec.scrollTop + curSec.clientHeight >= curSec.scrollHeight - 8;
        const atTop = curSec.scrollTop <= 8;
        if ((e.key === "ArrowDown" || e.key === "PageDown") && !atBottom) {
          e.preventDefault();
          curSec.scrollBy({ top: Math.round(curSec.clientHeight * 0.65), behavior: "smooth" });
          return;
        }
        if ((e.key === "ArrowUp" || e.key === "PageUp") && !atTop) {
          e.preventDefault();
          curSec.scrollBy({ top: -Math.round(curSec.clientHeight * 0.65), behavior: "smooth" });
          return;
        }
      }

      const dir = e.key === "PageDown" || e.key === "ArrowDown" ? 1 : -1;
      const nextIdx = Math.max(0, Math.min(deckPages.length - 1, curIdx + dir));
      if (nextIdx !== curIdx) {
        e.preventDefault();
        window.YE_SMOOTH_SCROLL_TO(deckPages[nextIdx], 520);
      }
    });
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

    function getLayoutOffsetIn(el, ancestor) {
      let x = 0;
      let y = 0;
      let node = el;
      while (node && node !== ancestor) {
        x += node.offsetLeft || 0;
        y += node.offsetTop || 0;
        node = node.offsetParent;
      }
      if (node !== ancestor) return null;
      return { x: x, y: y, w: el.offsetWidth || 0, h: el.offsetHeight || 0 };
    }

    function positionNavPill(targetLink, instant) {
      if (!navPill || !navList) return;
      if (!targetLink) {
        navPill.style.opacity = "0";
        return;
      }
      // Layout-space coordinates are immune to parent FLIP transforms/scales
      let box = getLayoutOffsetIn(targetLink, navList);
      if (!box || !box.w || !box.h) {
        const listRect = navList.getBoundingClientRect();
        const linkRect = targetLink.getBoundingClientRect();
        if (!linkRect.width || !linkRect.height) return;
        box = {
          x: linkRect.left - listRect.left,
          y: linkRect.top - listRect.top,
          w: linkRect.width,
          h: linkRect.height
        };
      }

      if (instant) {
        navPill.style.transition = "none";
      }
      navPill.style.width = box.w.toFixed(1) + "px";
      navPill.style.height = box.h.toFixed(1) + "px";
      navPill.style.transform = "translate3d(" + box.x.toFixed(1) + "px, " + box.y.toFixed(1) + "px, 0)";
      navPill.style.opacity = "1";
      if (instant) {
        void navPill.offsetWidth;
        navPill.style.transition = "";
      }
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
        document.documentElement.style.scrollSnapType = "";
      }
    }

    function smoothScrollToSection(sec, durationMs) {
      if (!sec) return;
      cancelSyncedScroll();

      // Immediately move active nav pill in sync (covers keyboard arrows, PageUp/PageDown, Back-to-Top & logo clicks)
      if (sec.id && navList) {
        const targetNav = navList.querySelector('a[href="#' + sec.id + '"]');
        if (targetNav) {
          hoveredLink = null;
          setActiveSection(targetNav);
        }
      }

      const startY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.min(maxScroll, Math.max(0, Math.round(sec.getBoundingClientRect().top + startY)));
      const deltaY = targetY - startY;

      if (Math.abs(deltaY) < 2 || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        document.documentElement.style.scrollSnapType = "none";
        window.scrollTo(0, targetY);
        requestAnimationFrame(function () {
          document.documentElement.style.scrollSnapType = "";
          clickLockUntil = 0;
          computeActiveFromScroll();
        });
        return;
      }

      const adaptiveDur = Math.min(680, Math.max(420, Math.round(Math.abs(deltaY) * 0.3)));
      const dur = durationMs ? Math.max(durationMs, adaptiveDur) : adaptiveDur;
      clickLockUntil = Date.now() + dur + 110;
      document.documentElement.style.scrollBehavior = "auto";
      document.documentElement.style.scrollSnapType = "none";
      const startTime = performance.now ? performance.now() : Date.now();

      function step(now) {
        const current = now || Date.now();
        const elapsed = current - startTime;
        const progress = Math.min(1, elapsed / dur);
        // Symmetric cubic ease-in-out for silk-smooth departures and landings
        const eased =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;
        window.scrollTo(0, Math.round(startY + deltaY * eased));

        if (progress < 1) {
          scrollAnimFrame = requestAnimationFrame(step);
        } else {
          scrollAnimFrame = 0;
          window.scrollTo(0, targetY);
          requestAnimationFrame(function () {
            document.documentElement.style.scrollBehavior = "";
            document.documentElement.style.scrollSnapType = "";
            clickLockUntil = 0;
            computeActiveFromScroll();
          });
        }
      }

      scrollAnimFrame = requestAnimationFrame(step);
    }

    window.YE_SMOOTH_SCROLL_TO = smoothScrollToSection;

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

    document.querySelectorAll('main a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const href = anchor.getAttribute("href");
        if (!href || href.length < 2) return;
        const sec = document.getElementById(href.slice(1));
        if (!sec) return;
        e.preventDefault();
        const matchingNav = navList ? navList.querySelector('a[href="' + href + '"]') : null;
        if (matchingNav) {
          hoveredLink = null;
          setActiveSection(matchingNav);
          positionNavPill(matchingNav);
        }
        smoothScrollToSection(sec, 520);
      });
    });

    if (navList) {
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
          const t = e.touches && e.touches[0];
          if (!t) return;
          touchMoved = true;
          e.preventDefault();
          highlightLinkAtPoint(t.clientX, t.clientY);
        },
        { passive: false }
      );

      navList.addEventListener("touchend", () => {
        const chosen = touchTargetLink;
        clearTouchFocus();
        touchTargetLink = null;
        if (touchMoved && chosen) {
          setActiveSection(chosen);
          positionNavPill(chosen);
          const href = chosen.getAttribute("href");
          const sec = href && href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
          if (sec) smoothScrollToSection(sec, 520);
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

    function syncAllPills(instant) {
      positionNavPill(hoveredLink || activeLink, instant === true);
      positionLangPill(hoveredLangBtn);
    }

    window.YE_SYNC_NAV_PILLS = syncAllPills;
    window.addEventListener("resize", function () {
      syncAllPills(true);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        syncAllPills(true);
      }).catch(() => {});
    }

    computeActiveFromScroll();
    requestAnimationFrame(function () {
      syncAllPills(true);
    });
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
      const labels = window.YE_I18N[currentLang].contact;
      const fields = [
        [labels.nameLbl, "f-name"],
        [labels.emailLbl, "f-email"],
        [labels.briefProfile, "f-profile"],
        [labels.briefService, "f-service"],
        [labels.budgetLbl, "f-timeline"],
        [labels.msgLbl, "f-msg"]
      ];
      const lines = fields.map(([label, id]) => `${label}: ${getVal(id, "").trim() || "—"}`);
      return [`[YE Creation — ${labels.briefTitle}]`, ...lines].join("\n");
    }

    const DEVIS_API_URL =
      window.location.hostname === "ye-creation.netlify.app"
        ? "/api/devis"
        : "https://ye-creation.netlify.app/api/devis";

    function openMailFallback(brief, service) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(brief).catch(() => {});
      }
      const subject = encodeURIComponent(`YE Creation — ${service}`);
      const body = encodeURIComponent(brief);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ayhdoct@gmail.com&su=${subject}&body=${body}`;
      const gmailLabel =
        currentLang === "ar"
          ? "أو افتح الرسالة مباشرة في Gmail ↗"
          : currentLang === "en"
          ? "Or open directly in Gmail Web ↗"
          : "Ou ouvrir directement dans Gmail Web ↗";
      if (feedback) {
        feedback.innerHTML =
          `<div>✔ ${window.YE_I18N[currentLang].contact.successMsg}</div>` +
          `<a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="form-feedback-link">${gmailLabel}</a>`;
        feedback.classList.add("visible");
      }
      window.location.href = `mailto:ayhdoct@gmail.com?subject=${subject}&body=${body}`;
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const cCopy = window.YE_I18N[currentLang].contact;
        const consent = document.getElementById("f-rgpd-consent");
        if (consent && !consent.checked) {
          if (feedback) {
            feedback.textContent = cCopy.rgpdError;
            feedback.classList.add("visible");
          }
          return;
        }

        const brief = buildProjectBrief();
        const service = getVal("f-service", cCopy.briefTitle);
        const submitBtn = document.getElementById("f-submit-btn");
        const prevBtnText = submitBtn ? submitBtn.textContent : "";

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = cCopy.sendingBtn || prevBtnText;
        }

        const payload = {
          name: getVal("f-name", "").trim(),
          email: getVal("f-email", "").trim(),
          profile: getVal("f-profile", "").trim(),
          service: service.trim(),
          timeline: getVal("f-timeline", "").trim(),
          message: getVal("f-msg", "").trim(),
          lang: currentLang,
          rgpdConsent: true,
          website: getVal("f-website", "").trim()
        };

        try {
          const res = await fetch(DEVIS_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data || !data.ok) {
            throw new Error((data && data.error) || "Submit failed");
          }

          const refLabel =
            currentLang === "ar"
              ? "المرجع"
              : currentLang === "en"
              ? "Ref."
              : "Réf.";
          const refText = data.id ? ` (${refLabel} ${data.id})` : "";
          if (feedback) {
            feedback.textContent = `✔ ${cCopy.sentSuccess || cCopy.successMsg}${refText}`;
            feedback.classList.add("visible");
          }
          form.reset();
        } catch (_) {
          openMailFallback(brief, service);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = cCopy.submitBtn || prevBtnText;
          }
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const brief = buildProjectBrief();
        const { ui } = window.YE_I18N[currentLang];
        let message = ui.copyOK;
        try {
          await navigator.clipboard.writeText(brief);
        } catch {
          message = ui.copyFail;
        }
        if (feedback) {
          feedback.textContent = message;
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
