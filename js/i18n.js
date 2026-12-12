window.YE_I18N = {
  fr: {
    dir: "ltr",
    metaTitle: "YE Creation — Applications Web & AutoML pour PME et Startups | Blois",
    nav: {
      services: "Services",
      lab: "Démo IA",
      projects: "Projets",
      founder: "À propos",
      contact: "Contact",
      cta: "Demander un devis"
    },
    hero: {
      badge: "Blois (41000) & à distance • Pour PME, Startups & Indépendants",
      titlePrefix: "Applications Web & Solutions",
      titleHighlight: "AutoML sur-mesure pour PME",
      subtitle: "YE Creation conçoit des sites web modernes, des plateformes métier rapides et des outils d'automatisation IA/AutoML — appuyés par une expertise complémentaire en Data/ETL RGPD et IoT.",
      ctaPrimary: "Discuter de votre projet",
      ctaSecondary: "Voir la démo Loyol",
      stat1Val: "10+ ans",
      stat1Lbl: "Expérience Data & Systèmes IT",
      stat2Val: "6 projets",
      stat2Lbl: "Livrables réels vérifiables",
      stat3Val: "Double Master",
      stat3Lbl: "SI + École IA Microsoft (Bac+4)",
      stat4Val: "3 langues",
      stat4Lbl: "Français, Anglais C1, Arabe",
      cardHeader: "Aperçu Réel • Loyol & AutoML Live",
      cardStatus: "En ligne",
      artCaption: "Interface réelle : Comparateur FinTech Loyol (Blois)"
    },
    loyol: {
      eyebrow: "CAS CLIENT VIDÉO — LOYOL (BLOIS)",
      title: "Comparateur FinTech en temps réel (UI/UX & API JSON)",
      subtitle: "Aperçu vidéo de l'interface développée chez Loyol à Blois : 8 critères financiers animés et scénarios comparatifs en direct.",
      chaptersTitle: "Accès direct aux séquences clés :",
      playPause: "Lecture / Pause",
      slowMo: "Ralenti 0.75×",
      normalSpeed: "Vitesse 1×",
      fullscreen: "Plein écran",
      liveTag: "CAPTURE RÉELLE • LOYOL BLOIS",
      chapters: [
        { time: 0.0, tag: "00:00", title: "Performance", desc: "Rendements & scénarios en direct." },
        { time: 1.8, tag: "00:02", title: "Perte Max.", desc: "Jauges de risque animées." },
        { time: 3.1, tag: "00:03", title: "Durabilité ESG", desc: "Notation responsable BBB / CCC." },
        { time: 5.0, tag: "00:05", title: "Frais", desc: "Compteurs dynamiques 0.75%." },
        { time: 6.5, tag: "00:06", title: "Ratings", desc: "Notes & étoiles 4.60 ★." },
        { time: 8.0, tag: "00:08", title: "Allocation ETF", desc: "Détail des fonds & supports." }
      ]
    },
    services: {
      eyebrow: "OFFRE CLAIRE & CIBLÉE",
      title: "Notre cœur de métier pour les PME — et nos expertises d'appui",
      subtitle: "Deux services principaux pour digitaliser et automatiser votre activité, complétés par deux expertises techniques selon vos besoins.",
      items: [
        {
          icon: "web",
          tier: "core",
          tierLabel: "Service Principal",
          image: "assets/real-webfloox-ui.jpg",
          lightBg: false,
          tag: "PME • Startups • Vitrines & SaaS",
          title: "Développement Web & UI/UX",
          desc: "Sites d'entreprise rapides, plateformes connectées par API et applications métier Django, FastAPI ou PHP.",
          bullets: ["Design moderne responsive & orienté conversion", "APIs temps réel, back-office & bases SQL"]
        },
        {
          icon: "ai",
          tier: "core",
          tierLabel: "Service Principal",
          image: "assets/real-automl-ui.jpg",
          lightBg: false,
          tag: "Machine Learning & Automatisation",
          title: "AutoML",
          desc: "Outils d'automatisation IA sur-mesure : nettoyage CSV, modèles prédictifs MLflow, OCR de factures Azure et NLP.",
          bullets: ["Plateformes AutoML clés en main (Scikit-learn / MLflow)", "Extraction documentaire OCR & assistants IA"]
        },
        {
          icon: "data",
          tier: "support",
          tierLabel: "Expertise Complémentaire",
          image: "assets/real-netfloox-schema.png",
          lightBg: false,
          tag: "Appui Data & RGPD",
          title: "Data Engineering & ETL RGPD",
          desc: "Collecte multi-sources (API, scraping, SQL), centralisation PostgreSQL / MongoDB / Oracle et tableaux de bord.",
          bullets: ["Pipelines ETL automatisés & audit RGPD", "Dashboards décisionnels Plotly & Streamlit"]
        },
        {
          icon: "iot",
          tier: "support",
          tierLabel: "Expertise Complémentaire",
          image: "assets/real-smartlast-arch.png",
          lightBg: true,
          tag: "Appui IoT & Cloud",
          title: "IoT, Kafka & Déploiement Cloud",
          desc: "Intégration de capteurs (Jeedom), flux temps réel Apache Kafka et mise en production Docker / Microsoft Azure.",
          bullets: ["Télémétrie bâtiments & prédiction énergétique", "Hébergement conteneurisé Docker & Azure"]
        }
      ]
    },
    lab: {
      eyebrow: "DÉMONSTRATEUR INTERACTIF",
      title: "Testez nos briques techniques en direct",
      subtitle: "Aperçu rapide de 4 moteurs issus directement de nos dépôts GitHub.",
      tabs: {
        automl: "1. AutoML CSV",
        etl: "2. ETL & RGPD",
        smarthome: "3. SmartHome ML",
        ocr: "4. OCR & Vocal"
      },
      automl: {
        title: "AutoML CSV Studio (Yayahajdar/automl)",
        desc: "Sélectionnez un dataset pour simuler le nettoyage automatique et le benchmark MLflow :",
        ds1: "Énergie Bâtiments",
        ds2: "Apprenants MOOC",
        ds3: "Portefeuilles FinTech",
        runBtn: "Lancer le benchmark"
      },
      etl: {
        title: "FastAPI ETL 5-Sources (Yayahajdar/nba)",
        desc: "Testez les endpoints protégés par X-API-Key (PostgreSQL + MongoDB + RGPD) :",
        runBtn: "Exécuter l'endpoint"
      },
      smarthome: {
        title: "Prédiction Thermique IoT (Yayahajdar/smartlast)",
        desc: "Ajustez les capteurs Jeedom / Kafka pour estimer la température idéale :",
        roomsLbl: "Nombre de pièces",
        extTempLbl: "Température extérieure (°C)",
        occLbl: "Capteurs actifs",
        predTitle: "Température prédite",
        savingTitle: "Gain énergétique estimé"
      },
      ocr: {
        title: "OCR Azure & Vocal NER (IA_projet)",
        desc: "Choisissez un exemple pour inspecter l'extraction JSON :",
        sample1: "Facture FAC_2024_0002",
        sample2: "Vocal : Blois week-end",
        sample3: "Vocal : Tours demain"
      }
    },
    projects: {
      eyebrow: "RÉALISATIONS VÉRIFIABLES",
      title: "Projets réels & applications déployées",
      subtitle: "Chaque carte présente un résumé court ; cliquez sur « Détails & Code » pour l'architecture complète.",
      filters: {
        all: "Tous (6)",
        ai: "IA & AutoML (2)",
        data: "Data & OCR (2)",
        web: "Web & IoT (2)"
      },
      btnDetails: "Détails & Code",
      btnLive: "Ouvrir l'App Live",
      btnGithub: "GitHub"
    },
    projectsCta: {
      title: "Un projet Web, AutoML ou Data en tête ?",
      subtitle: "Obtenez un premier diagnostic technique gratuit et une réponse claire sous 24h.",
      primaryBtn: "Demander un devis gratuit",
      secondaryBtn: "Appeler : 07 66 80 86 71"
    },
    founder: {
      eyebrow: "À PROPOS DU FONDATEUR",
      title: "Ahmed Yahya HAJ DARWISH",
      role: "Fondateur de YE Creation — Développeur Web, IA & Data Analyst (Blois)",
      bio1: "Basé à Blois (41000), j'allie plus de 10 ans d'expérience opérationnelle en bases de données et développement web à une spécialisation à l'École IA Microsoft By Simplon. Un interlocuteur unique, fiable et trilingue (FR / EN / AR) pour livrer votre projet de A à Z.",
      bio2: "",
      highlightsTitle: "Stack Technique Essentielle",
      timelineExpTitle: "Expériences Clés",
      timelineEduTitle: "Diplômes & Formations",
      exp: [
        { period: "2026 — Présent", title: "Fondateur — YE Creation (Blois)", desc: "Applications Web, AutoML, OCR & Data pour PME." },
        { period: "2023", title: "Web Designer UI/UX — Loyol (Blois)", desc: "Comparateur FinTech temps réel (API/JSON/JS)." },
        { period: "2019 — 2020", title: "Développeur Web — Maison de Bégon (Blois)", desc: "Site officiel du musée numérique Les Micro-Folies." },
        { period: "2005 — 2013", title: "Data Analyst & Resp. SI — Al Kindi & Croissant Rouge", desc: "Automatisation Oracle Database, statistiques & réseau." }
      ],
      edu: [
        { period: "2024 — 2025", title: "Bac+4 Développeur IA — École IA Microsoft (Tours)", desc: "Machine Learning, Deep Learning, NLP, Vision & Azure." },
        { period: "2023", title: "Bac+2 Développeur Web — CCI Campus (Blois)", desc: "Développement Web, UI/UX, PHP/MySQL & JS." },
        { period: "2013", title: "Master Systèmes d'Information (Commerce & Gestion)", desc: "Université d'Alep." },
        { period: "2003 — 2005", title: "Master Ingénierie des Systèmes Informatiques", desc: "Architecture logicielle, BDD & réseaux." }
      ]
    },
    contact: {
      eyebrow: "PASSER À L'ACTION",
      title: "Parlons de votre projet",
      subtitle: "Réponse sous 24h • Premier échange offert à Blois ou à distance.",
      locLabel: "Localisation",
      locValue: "Blois (41000), France — Sur place & à distance",
      emailLabel: "Email direct",
      phoneLabel: "Téléphone / WhatsApp",
      socialLabel: "Profils vérifiés",
      formTitle: "Demander un devis gratuit",
      nameLbl: "Votre nom / entreprise",
      namePh: "Ex : Marie Laurent — LoireTech",
      emailLbl: "Votre email",
      emailPh: "contact@entreprise.fr",
      serviceLbl: "Besoin principal",
      serviceOpts: [
        "Développement Web / Refonte UI-UX",
        "Solution AutoML / IA / OCR",
        "Pipeline Data / ETL RGPD / Dashboard",
        "Application IoT / Cloud Azure",
        "Autre demande"
      ],
      budgetLbl: "Échéance souhaitée",
      budgetOpts: [
        "Rapide (sous 2 semaines)",
        "Ce mois-ci",
        "Sous 1 à 3 mois",
        "Simple renseignement"
      ],
      msgLbl: "Votre besoin en quelques lignes",
      msgPh: "Objectifs, délais ou question principale...",
      submitBtn: "Envoyer ma demande",
      copyBtn: "Copier le résumé",
      successMsg: "Votre brief est prêt ! Votre messagerie s'ouvre vers ayhdoct@gmail.com (copié dans le presse-papiers)."
    },
    modal: {
      archTitle: "Points Techniques & Architecture",
      codeTitle: "Extrait du Code Source",
      stackTitle: "Technologies",
      close: "Fermer"
    },
    footer: {
      tagline: "Applications Web, AutoML & Data Engineering — Blois (41000), France.",
      rights: "© YE Creation — Ahmed Yahya HAJ DARWISH."
    },
    chatbot: {
      launcherLabel: "Assistant IA",
      title: "Assistant YE Creation",
      status: "En ligne • FR / AR / EN",
      welcome: "Bonjour ! Je suis l'assistant de **YE Creation**. Posez-moi vos questions sur nos services **Web & AutoML**, le projet **Loyol**, nos réalisations ou un devis gratuit !",
      placeholder: "Posez votre question...",
      send: "Envoyer",
      suggestions: [
        "Quelle est votre offre principale ?",
        "Parlez-moi d'AutoML & Loyol",
        "Quels sont vos tarifs ?",
        "Comment vous contacter ?"
      ]
    }
  },

  ar: {
    dir: "rtl",
    metaTitle: "YE Creation — تطوير تطبيقات الويب وAutoML للشركات الناشئة والصغيرة | بلوا",
    nav: {
      services: "الخدمات",
      lab: "تجربة الذكاء",
      projects: "المشاريع",
      founder: "المؤسس",
      contact: "تواصل معنا",
      cta: "اطلب عرض سعر"
    },
    hero: {
      badge: "بلوا (فرنسا) وعن بُعد • موجّه للشركات الصغيرة والمتوسطة والناشئة",
      titlePrefix: "نطوّر تطبيقات ويب وحلول",
      titleHighlight: "AutoML عملية لنمو شركتك",
      subtitle: "نركّز في YE Creation على بناء مواقع وتطبيقات ويب حديثة وأتمتة الأعمال بالذكاء الاصطناعي للشركات الصغيرة والمتوسطة، مع خدمات مساندة في هندسة البيانات وإنترنت الأشياء.",
      ctaPrimary: "ابدأ مشروعك الآن",
      ctaSecondary: "شاهد فيديو Loyol",
      stat1Val: "+10 سنوات",
      stat1Lbl: "خبرة في الأنظمة والبيانات",
      stat2Val: "6 مشاريع",
      stat2Lbl: "منجزة وموثقة بالكود",
      stat3Val: "ماجستير مزدوج",
      stat3Lbl: "نظم معلومات وتطوير ذكاء اصطناعي",
      stat4Val: "3 لغات",
      stat4Lbl: "العربية، الفرنسية والإنجليزية",
      cardHeader: "معاينة حقيقية • Loyol وAutoML",
      cardStatus: "مباشر",
      artCaption: "واجهة حقيقية: منصة Loyol المالية (بلوا)"
    },
    loyol: {
      eyebrow: "نموذج حي بالفيديو — مشروع LOYOL (بلوا)",
      title: "مقارن المحافظ الاستثمارية بالوقت الفعلي",
      subtitle: "تسجيل حقيقي للواجهة التي طوّرناها في شركة Loyol ببلوا: 8 مؤشرات مالية متحركة مرتبطة بواجهات API/JSON.",
      chaptersTitle: "انتقل مباشرة إلى أي ميزة في الفيديو:",
      playPause: "تشغيل / إيقاف",
      slowMo: "عرض بطيء 0.75×",
      normalSpeed: "سرعة 1×",
      fullscreen: "ملء الشاشة",
      liveTag: "تسجيل حقيقي • LOYOL BLOIS",
      chapters: [
        { time: 0.0, tag: "00:00", title: "الأداء والعوائد", desc: "مقارنة العوائد والسيناريوهات." },
        { time: 1.8, tag: "00:02", title: "أقصى تراجع", desc: "مؤشرات المخاطر الدائرية." },
        { time: 3.1, tag: "00:03", title: "الاستدامة ESG", desc: "تصنيف الاستثمار المسؤول." },
        { time: 5.0, tag: "00:05", title: "عدادات الرسوم", desc: "مقارنة رسوم الإدارة الحية." },
        { time: 6.5, tag: "00:06", title: "التقييمات", desc: "النجوم وتقييم العملاء 4.60★." },
        { time: 8.0, tag: "00:08", title: "توزيع ETF", desc: "تفاصيل الصناديق والمحافظ." }
      ]
    },
    services: {
      eyebrow: "خدماتنا بوضوح",
      title: "تخصصنا الأساسي للشركات — ومجالاتنا التقنية المساندة",
      subtitle: "نركّز على خدمتين رئيسيتين لتحويل أفكارك إلى منتجات رقمية، تدعمهما خبرتان تقنيتان عند الحاجة.",
      items: [
        {
          icon: "web",
          tier: "core",
          tierLabel: "الخدمة الأساسية",
          image: "assets/real-webfloox-ui.jpg",
          lightBg: false,
          tag: "للشركات الصغيرة والمتوسطة والناشئة",
          title: "تطوير مواقع وتطبيقات الويب",
          desc: "بناء مواقع شركات سريعة ومتجاوبة ومنصات تفاعلية مرتبطة بـ API عبر Django وFastAPI وPHP.",
          bullets: ["تجربة مستخدم UI/UX حديثة وجاذبة للعملاء", "واجهات برمجية ولوحات إدارة وقواعد بيانات SQL"]
        },
        {
          icon: "ai",
          tier: "core",
          tierLabel: "الخدمة الأساسية",
          image: "assets/real-automl-ui.jpg",
          lightBg: false,
          tag: "التعلم الآلي وأتمتة الأعمال",
          title: "AutoML",
          desc: "تطوير أدوات ذكاء اصطناعي عملية: تنظيف ملفات CSV، نماذج MLflow، قراءة الفواتير OCR ومعالجة النصوص.",
          bullets: ["منصات AutoML جاهزة للعمل عبر Scikit-learn وMLflow", "أتمتة قراءة الوثائق والفواتير على سحابة Azure"]
        },
        {
          icon: "data",
          tier: "support",
          tierLabel: "خدمة مساندة",
          image: "assets/real-netfloox-schema.png",
          lightBg: false,
          tag: "دعم البيانات والامتثال",
          title: "هندسة البيانات وخطوط ETL",
          desc: "جمع وتوحيد البيانات من عدة مصادر نحو PostgreSQL وMongoDB وOracle مع التزام كامل بقانون RGPD.",
          bullets: ["خطوط ETL مؤتمتة وفحص امتثال RGPD", "لوحات مؤشرات تفاعلية عبر Plotly وStreamlit"]
        },
        {
          icon: "iot",
          tier: "support",
          tierLabel: "خدمة مساندة",
          image: "assets/real-smartlast-arch.png",
          lightBg: true,
          tag: "دعم إنترنت الأشياء والسحابة",
          title: "المباني الذكية IoT والسحابة",
          desc: "ربط الحساسات وأنظمة Jeedom مع بث Apache Kafka والنشر السحابي الآمن عبر Docker وAzure.",
          bullets: ["تحليل بيانات الحساسات والتنبؤ بالطاقة", "نشر واستضافة مستقرة عبر Docker وAzure"]
        }
      ]
    },
    lab: {
      eyebrow: "تجربة تفاعلية سريعة",
      title: "جرّب نماذج مصغّرة من كود مشاريعنا",
      subtitle: "معاينة فورية لأربع وحدات برمجية مستخرجة مباشرة من حسابنا على GitHub.",
      tabs: {
        automl: "1. AutoML CSV",
        etl: "2. ETL وRGPD",
        smarthome: "3. المباني الذكية",
        ocr: "4. OCR والصوت"
      },
      automl: {
        title: "محاكي AutoML (من Yayahajdar/automl)",
        desc: "اختر ملف بيانات لتجربة التنظيف الآلي ومقارنة دقة النماذج في MLflow:",
        ds1: "طاقة المباني",
        ds2: "متعلمي MOOC",
        ds3: "المحافظ المالية",
        runBtn: "تشغيل المحاكي"
      },
      etl: {
        title: "محرك FastAPI ETL (من Yayahajdar/nba)",
        desc: "اختبر نقاط النهاية المحمية بمفتاح X-API-Key وفحص امتثال RGPD:",
        runBtn: "تنفيذ الطلب"
      },
      smarthome: {
        title: "التنبؤ الحراري للمباني (من smartlast)",
        desc: "عدّل القراءات لحساب التنبؤ الحراري وتوفير الطاقة عبر Random Forest:",
        roomsLbl: "عدد الغرف",
        extTempLbl: "الحرارة الخارجية (°C)",
        occLbl: "عدد الحساسات النشطة",
        predTitle: "الحرارة المتوقعة",
        savingTitle: "التوفير المتوقع"
      },
      ocr: {
        title: "قراءة الفواتير OCR والمساعد الصوتي",
        desc: "اختر نموذجاً لمعاينة النتيجة المهيكلة بصيغة JSON:",
        sample1: "فاتورة FAC_2024_0002",
        sample2: "صوت: طقس بلوا",
        sample3: "صوت: طقس تور"
      }
    },
    projects: {
      eyebrow: "أعمال موثقة وحقيقية",
      title: "مشاريع مختارة وتطبيقات منشورة",
      subtitle: "ملخص سريع لكل مشروع؛ اضغط على «التفاصيل والكود» للاطلاع على البنية المعمارية الكاملة.",
      filters: {
        all: "الكل (6)",
        ai: "الذكاء وAutoML (2)",
        data: "البيانات وOCR (2)",
        web: "الويب وIoT (2)"
      },
      btnDetails: "التفاصيل والكود",
      btnLive: "فتح التطبيق المباشر",
      btnGithub: "GitHub"
    },
    projectsCta: {
      title: "هل لديك فكرة موقع أو مشروع AutoML أو بيانات؟",
      subtitle: "تواصل معنا مباشرة للحصول على تشخيص تقني أولي مجاني ورد واضح خلال 24 ساعة.",
      primaryBtn: "تواصل معنا لبدء مشروعك",
      secondaryBtn: "اتصال مباشر: 07 66 80 86 71"
    },
    founder: {
      eyebrow: "عن المؤسس",
      title: "أحمد يحيى حاج درويش",
      role: "مؤسس YE Creation — مطور ويب وذكاء اصطناعي ومحلل بيانات (بلوا، فرنسا)",
      bio1: "أجمع بين خبرة عملية تفوق 10 سنوات في إدارة قواعد البيانات وتطوير الويب وبين التخصص في الذكاء الاصطناعي من مدرسة Microsoft By Simplon. أرافق مشروعك بشكل مباشر وبثلاث لغات (العربية، الفرنسية والإنجليزية) من التصميم حتى الإطلاق.",
      bio2: "",
      highlightsTitle: "المهارات التقنية الأساسية",
      timelineExpTitle: "أبرز الخبرات المهنية",
      timelineEduTitle: "المؤهلات الأكاديمية",
      exp: [
        { period: "2026 — الآن", title: "مؤسس — شركة YE Creation (بلوا)", desc: "تطوير تطبيقات الويب وحلول AutoML والبيانات للشركات." },
        { period: "2023", title: "مصمم ومطور UI/UX — شركة Loyol (بلوا)", desc: "تطوير منصة مقارنة المحافظ الاستثمارية بالوقت الفعلي." },
        { period: "2019 — 2020", title: "مطور ويب — Maison de Bégon (بلوا)", desc: "إنشاء الموقع الرسمي للمتحف الرقمي Les Micro-Folies." },
        { period: "2005 — 2013", title: "محلل بيانات ومسؤول نظم — مشفى الكندي والهلال الأحمر", desc: "أتمتة قواعد بيانات Oracle، الإحصاء وإدارة الشبكات." }
      ],
      edu: [
        { period: "2024 — 2025", title: "دبلوم مطور ذكاء اصطناعي (Bac+4) — مدرسة Microsoft (تور)", desc: "التعلم الآلي، التعلم العميق، الرؤية الحاسوبية وسحابة Azure." },
        { period: "2023", title: "دبلوم مطور ويب وتطبيقات (Bac+2) — CCI Campus (بلوا)", desc: "تطوير الواجهات الأمامية والخلفية وتجربة المستخدم." },
        { period: "2013", title: "ماجستير نظم المعلومات في التجارة والاقتصاد", desc: "جامعة حلب." },
        { period: "2003 — 2005", title: "ماجستير هندسة النظم المعلوماتية", desc: "هندسة البرمجيات، قواعد البيانات والشبكات." }
      ]
    },
    contact: {
      eyebrow: "الخطوة التالية",
      title: "تواصل معنا لبدء مشروعك",
      subtitle: "نرد خلال 24 ساعة • استشارة أولية مجانية في بلوا أو عن بُعد.",
      locLabel: "المقر",
      locValue: "بلوا (41000)، فرنسا — حضوري وعن بُعد",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف / واتساب",
      socialLabel: "الحسابات الرسمية",
      formTitle: "اطلب عرض سعر مجاني",
      nameLbl: "الاسم / اسم الشركة",
      namePh: "مثال: شركة النور",
      emailLbl: "البريد الإلكتروني",
      emailPh: "name@company.com",
      serviceLbl: "الخدمة المطلوبة",
      serviceOpts: [
        "تطوير موقع أو تطبيق ويب",
        "حلول AutoML / ذكاء اصطناعي / OCR",
        "هندسة بيانات / ETL / لوحة مؤشرات",
        "إنترنت الأشياء IoT / سحابة Azure",
        "استفسار آخر"
      ],
      budgetLbl: "الموعد المفضل",
      budgetOpts: [
        "سريع (خلال أسبوعين)",
        "خلال هذا الشهر",
        "خلال 1 إلى 3 أشهر",
        "استفسار أولي"
      ],
      msgLbl: "نبذة مختصرة عن مشروعك",
      msgPh: "الهدف الرئيسي أو الميزات المطلوبة...",
      submitBtn: "إرسال الطلب الآن",
      copyBtn: "نسخ الملخص",
      successMsg: "تم تجهيز طلبك! سيُفتح البريد لإرساله إلى ayhdoct@gmail.com (وتم نسخ الملخص للحافظة)."
    },
    modal: {
      archTitle: "البنية التقنية وأبرز المزايا",
      codeTitle: "مقتطف من الكود المصدري",
      stackTitle: "التقنيات",
      close: "إغلاق"
    },
    footer: {
      tagline: "تطوير الويب، AutoML وهندسة البيانات — بلوا (41000)، فرنسا.",
      rights: "© YE Creation — أحمد يحيى حاج درويش."
    },
    chatbot: {
      launcherLabel: "المساعد الذكي",
      title: "مساعد YE Creation",
      status: "متصل • عربي / FR / EN",
      welcome: "أهلاً بك في **YE Creation**! اسألني عن خدماتنا الأساسية في **الويب وAutoML**، أو مشروع **Loyol**، أو الأسعار وطلب عرض سعر مجاني.",
      placeholder: "اكتب سؤالك هنا...",
      send: "إرسال",
      suggestions: [
        "ما هي خدمتكم الأساسية؟",
        "حدثني عن AutoML ومشروع Loyol",
        "كيف أطلب عرض سعر؟",
        "ما هي طرق التواصل؟"
      ]
    }
  },

  en: {
    dir: "ltr",
    metaTitle: "YE Creation — Custom Web Apps & AutoML for SMBs | Blois, France",
    nav: {
      services: "Services",
      lab: "AI Demo",
      projects: "Projects",
      founder: "About",
      contact: "Contact",
      cta: "Get a Quote"
    },
    hero: {
      badge: "Blois, France & Remote • Built for SMBs & Startups",
      titlePrefix: "Custom Web Apps &",
      titleHighlight: "AutoML Solutions for SMBs",
      subtitle: "YE Creation focuses on building modern business web apps and practical AI/AutoML automation — backed by supporting expertise in GDPR Data/ETL pipelines and IoT.",
      ctaPrimary: "Start Your Project",
      ctaSecondary: "Watch Loyol Demo",
      stat1Val: "10+ yrs",
      stat1Lbl: "Data & IT Engineering",
      stat2Val: "6 projects",
      stat2Lbl: "Verified Real Deliverables",
      stat3Val: "2× Master's",
      stat3Lbl: "IS Masters & Microsoft AI School",
      stat4Val: "3 languages",
      stat4Lbl: "French, English C1, Arabic",
      cardHeader: "Real Preview • Loyol & Live AutoML",
      cardStatus: "Live",
      artCaption: "Authentic UI: Loyol FinTech Comparator (Blois)"
    },
    loyol: {
      eyebrow: "VIDEO CASE STUDY — LOYOL (BLOIS)",
      title: "Real-Time FinTech Comparator (UI/UX & JSON API)",
      subtitle: "Authentic recording of the interface built at Loyol in Blois: 8 animated financial dimensions powered by live JSON data.",
      chaptersTitle: "Jump directly to a feature:",
      playPause: "Play / Pause",
      slowMo: "Slow 0.75×",
      normalSpeed: "Speed 1×",
      fullscreen: "Fullscreen",
      liveTag: "REAL CAPTURE • LOYOL BLOIS",
      chapters: [
        { time: 0.0, tag: "00:00", title: "Performance", desc: "Live yields & scenarios." },
        { time: 1.8, tag: "00:02", title: "Max Loss", desc: "Animated risk gauges." },
        { time: 3.1, tag: "00:03", title: "ESG Rating", desc: "BBB / CCC impact badges." },
        { time: 5.0, tag: "00:05", title: "Fee Dials", desc: "Dynamic 0.75% gauges." },
        { time: 6.5, tag: "00:06", title: "Ratings", desc: "4.60 ★ user trust scores." },
        { time: 8.0, tag: "00:08", title: "ETF Split", desc: "Underlying fund breakdown." }
      ]
    },
    services: {
      eyebrow: "FOCUSED CAPABILITIES",
      title: "Our core offering for SMBs — plus supporting engineering",
      subtitle: "Two primary services to launch and automate your digital product, reinforced by two technical pillars when needed.",
      items: [
        {
          icon: "web",
          tier: "core",
          tierLabel: "Core Service",
          image: "assets/real-webfloox-ui.jpg",
          lightBg: false,
          tag: "SMBs • Startups • Web & SaaS",
          title: "Web Apps & UI/UX Design",
          desc: "Fast corporate websites, real-time API platforms, and custom business applications in Django, FastAPI, or PHP.",
          bullets: ["Modern responsive UI/UX built for engagement", "Live APIs, admin portals & SQL databases"]
        },
        {
          icon: "ai",
          tier: "core",
          tierLabel: "Core Service",
          image: "assets/real-automl-ui.jpg",
          lightBg: false,
          tag: "Machine Learning & Automation",
          title: "AutoML",
          desc: "Practical AI automation: CSV cleaning platforms, MLflow predictive pipelines, Azure invoice OCR, and NLP.",
          bullets: ["Turnkey AutoML tools (Scikit-learn / MLflow)", "Automated Azure document OCR & AI assistants"]
        },
        {
          icon: "data",
          tier: "support",
          tierLabel: "Supporting Expertise",
          image: "assets/real-netfloox-schema.png",
          lightBg: false,
          tag: "Data & GDPR Support",
          title: "Data Engineering & GDPR ETL",
          desc: "Multi-source extraction (APIs, scraping, SQL) into PostgreSQL, MongoDB, or Oracle with executive dashboards.",
          bullets: ["Automated ETL orchestration & GDPR checks", "Interactive Plotly & Streamlit dashboards"]
        },
        {
          icon: "iot",
          tier: "support",
          tierLabel: "Supporting Expertise",
          image: "assets/real-smartlast-arch.png",
          lightBg: true,
          tag: "IoT & Cloud Support",
          title: "IoT Telemetry & Cloud Ops",
          desc: "Smart-building connectors (Jeedom), real-time Apache Kafka streaming, and Docker / Microsoft Azure hosting.",
          bullets: ["Building telemetry & thermal forecasting", "Containerized Docker & Azure deployment"]
        }
      ]
    },
    lab: {
      eyebrow: "INTERACTIVE SANDBOX",
      title: "Test-drive live engines from our repos",
      subtitle: "Quick interactive previews of 4 modules extracted from our GitHub portfolio.",
      tabs: {
        automl: "1. AutoML CSV",
        etl: "2. ETL & GDPR",
        smarthome: "3. SmartHome ML",
        ocr: "4. OCR & Voice"
      },
      automl: {
        title: "AutoML CSV Studio (Yayahajdar/automl)",
        desc: "Pick a dataset to simulate automated cleaning and MLflow benchmarking:",
        ds1: "Building Energy",
        ds2: "MOOC Learners",
        ds3: "FinTech Wallets",
        runBtn: "Run Benchmark"
      },
      etl: {
        title: "5-Source FastAPI ETL (Yayahajdar/nba)",
        desc: "Trigger API-key protected FastAPI endpoints (PostgreSQL + MongoDB + GDPR):",
        runBtn: "Run Endpoint"
      },
      smarthome: {
        title: "IoT Thermal Predictor (Yayahajdar/smartlast)",
        desc: "Adjust Jeedom / Kafka inputs to compute Random Forest indoor temperature:",
        roomsLbl: "Room count",
        extTempLbl: "Outdoor temp (°C)",
        occLbl: "Active sensors",
        predTitle: "Predicted Temp",
        savingTitle: "Energy Saving"
      },
      ocr: {
        title: "Azure OCR & Voice NER (IA_projet)",
        desc: "Select a sample to inspect structured JSON extraction:",
        sample1: "Invoice FAC_2024_0002",
        sample2: "Voice: Blois weekend",
        sample3: "Voice: Tours tomorrow"
      }
    },
    projects: {
      eyebrow: "VERIFIED PORTFOLIO",
      title: "Selected real projects & live apps",
      subtitle: "Short summary on each card; click “Details & Code” for full architecture and source excerpts.",
      filters: {
        all: "All (6)",
        ai: "AI & AutoML (2)",
        data: "Data & OCR (2)",
        web: "Web & IoT (2)"
      },
      btnDetails: "Details & Code",
      btnLive: "Launch Live App",
      btnGithub: "GitHub"
    },
    projectsCta: {
      title: "Have a Web, AutoML, or Data project in mind?",
      subtitle: "Get a free initial technical consultation and a clear response within 24 hours.",
      primaryBtn: "Request a Free Quote",
      secondaryBtn: "Call: +33 7 66 80 86 71"
    },
    founder: {
      eyebrow: "ABOUT THE FOUNDER",
      title: "Ahmed Yahya HAJ DARWISH",
      role: "Founder of YE Creation — Web, AI Developer & Data Analyst (Blois, France)",
      bio1: "Based in Blois, France, I combine 10+ years of production database & web engineering experience with Microsoft AI School specialization — giving you one accountable, trilingual partner (FR / EN / AR) from concept to deployment.",
      bio2: "",
      highlightsTitle: "Core Technical Stack",
      timelineExpTitle: "Key Experience",
      timelineEduTitle: "Education & Degrees",
      exp: [
        { period: "2026 — Present", title: "Founder — YE Creation (Blois)", desc: "Custom Web apps, AutoML & Data solutions for SMBs." },
        { period: "2023", title: "UI/UX Web Designer — Loyol (Blois)", desc: "Real-time FinTech wallet comparator (API/JSON/JS)." },
        { period: "2019 — 2020", title: "Web Developer — Maison de Bégon (Blois)", desc: "Official website for Les Micro-Folies digital museum." },
        { period: "2005 — 2013", title: "Data Analyst & IT Lead — Al Kindi & Red Crescent", desc: "Oracle Database automation, reporting & networks." }
      ],
      edu: [
        { period: "2024 — 2025", title: "AI Developer Degree (Bac+4) — Microsoft AI School", desc: "ML, Deep Learning, NLP, Computer Vision & Azure." },
        { period: "2023", title: "Web Developer Degree (Bac+2) — CCI Campus Blois", desc: "Modern Web, UI/UX, PHP/MySQL & JavaScript." },
        { period: "2013", title: "Master's in Information Systems (Commerce)", desc: "University of Aleppo." },
        { period: "2003 — 2005", title: "Master's in Computer Systems Engineering", desc: "Software architecture, databases & networks." }
      ]
    },
    contact: {
      eyebrow: "NEXT STEP",
      title: "Let's discuss your project",
      subtitle: "Reply within 24h • Free initial consultation in Blois or remotely.",
      locLabel: "Location",
      locValue: "Blois (41000), France — On-site & Remote",
      emailLabel: "Direct Email",
      phoneLabel: "Phone / WhatsApp",
      socialLabel: "Verified Profiles",
      formTitle: "Request a Free Quote",
      nameLbl: "Name / Company",
      namePh: "e.g. Jane Doe — Acme SAS",
      emailLbl: "Email",
      emailPh: "contact@company.com",
      serviceLbl: "Primary Need",
      serviceOpts: [
        "Web App / Corporate Website",
        "AutoML / AI / Invoice OCR",
        "Data Pipeline / GDPR ETL / BI",
        "IoT Telemetry / Azure Cloud",
        "Other Inquiry"
      ],
      budgetLbl: "Timeline",
      budgetOpts: [
        "Fast start (within 2 weeks)",
        "This month",
        "1 to 3 months",
        "Exploratory inquiry"
      ],
      msgLbl: "Brief project overview",
      msgPh: "Main goal, timeline, or question...",
      submitBtn: "Send Inquiry",
      copyBtn: "Copy Brief",
      successMsg: "Brief ready! Opening your email app to ayhdoct@gmail.com (copied to clipboard)."
    },
    modal: {
      archTitle: "Architecture & Highlights",
      codeTitle: "Source Code Excerpt",
      stackTitle: "Tech Stack",
      close: "Close"
    },
    footer: {
      tagline: "Web Apps, AutoML & Data Engineering — Blois (41000), France.",
      rights: "© YE Creation — Ahmed Yahya HAJ DARWISH."
    },
    chatbot: {
      launcherLabel: "AI Assistant",
      title: "YE Creation Assistant",
      status: "Online • FR / AR / EN",
      welcome: "Welcome to **YE Creation**! Ask me about our core **Web & AutoML** services, the **Loyol** demo, pricing, or getting a free quote.",
      placeholder: "Ask a question...",
      send: "Send",
      suggestions: [
        "What is your core service?",
        "Tell me about AutoML & Loyol",
        "How do I request a quote?",
        "How can I contact you?"
      ]
    }
  }
};
