(function () {
  "use strict";

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^\p{L}\p{N}\s+#/-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function detectQueryLanguage(rawText) {
    if (/[\u0600-\u06FF]/.test(rawText)) return "ar";
    const norm = " " + normalizeText(rawText) + " ";
    const enHits = (norm.match(/\b(what|how|who|where|tell|about|price|cost|quote|services|projects|founder|contact|hello|hi|can|you|build)\b/g) || []).length;
    const frHits = (norm.match(/\b(quels|quel|quelle|comment|qui|ou|parlez|tarif|prix|devis|bonjour|salut|vos|votre|faites|proposez|entreprise)\b/g) || []).length;
    if (enHits > frHits && enHits > 0) return "en";
    if (frHits > enHits && frHits > 0) return "fr";
    return window.YE_CURRENT_LANG || document.documentElement.lang || "fr";
  }

  const INTENTS = [
    {
      id: "greeting",
      weight: 1,
      keywords: ["bonjour", "salut", "bonsoir", "coucou", "hello", "hi", "hey", "مرحبا", "اهلا", "السلام", "صباح", "مساء", "سلام"],
      reply: {
        fr: "Bonjour et bienvenue chez **YE Creation** ! Je peux vous renseigner sur nos services **Web, Data/ETL & IA**, le comparateur vidéo **Loyol**, nos projets réels sur **GitHub**, le parcours d'**Ahmed Yahya HAJ DARWISH**, ou préparer votre **devis gratuit**.",
        ar: "أهلاً ومرحباً بك في **YE Creation**! يسعدني الإجابة عن أي استفسار حول خدماتنا في **تطوير المواقع والبيانات والذكاء الاصطناعي**، أو فيديو مشروع **Loyol**، أو مشاريعنا الحقيقية على **GitHub**، أو خبرة المؤسس **أحمد يحيى حاج درويش**، أو طلب **عرض سعر مجاني**.",
        en: "Hello and welcome to **YE Creation**! Ask me anything about our **Web, Data/ETL & AI** services, the **Loyol** FinTech project video, our real **GitHub** repositories, founder **Ahmed Yahya HAJ DARWISH**, or requesting a **free quote**."
      },
      actions: [
        { href: "#services", label: { fr: "⚡ Nos services", ar: "⚡ خدماتنا", en: "⚡ Our Services" } },
        { href: "#contact", label: { fr: "✉️ Devis gratuit", ar: "✉️ عرض سعر مجاني", en: "✉️ Free Quote" } }
      ]
    },
    {
      id: "loyol",
      weight: 3,
      keywords: ["loyol", "لويول", "ستاج", "تدريب", "portefeuille", "wallet", "fintech", "comparateur", "محافظ", "مقارن", "linxea", "stage", "video", "فيديو"],
      reply: {
        fr: "**Comparateur de portefeuilles numériques** : comparer 8 critères financiers en un coup d'œil (*stage chez Loyol, Blois*). Développé en **JavaScript · API JSON**.",
        ar: "**مقارن المحافظ الاستثمارية الرقمية**: مقارنة 8 معايير مالية في لمحة واحدة (*تدريب في شركة Loyol، بلوا*). مطوّر باستخدام **JavaScript · API JSON**.",
        en: "**Digital Portfolio Comparator**: compare 8 financial criteria at a glance (*internship at Loyol, Blois*). Built with **JavaScript · API JSON**."
      },
      actions: [
        { href: "#loyol-spotlight", label: { fr: "▶ Voir la vidéo Loyol", ar: "▶ مشاهدة الفيديو", en: "▶ Watch Video" } }
      ]
    },
    {
      id: "services",
      weight: 2,
      keywords: ["service", "services", "offre", "offres", "expertise", "domaine", "proposez", "faites", "site", "web", "خدمه", "خدمات", "تقدمون", "تعملون", "مجالات", "تصميم", "تطوير", "موقع", "مواقع"],
      reply: {
        fr: "Je crée :\n• **Des sites web sur mesure** et outils métier adaptés aux petites entreprises et porteurs de projet.\n• **AutoML** : nettoyer un fichier CSV et tester plusieurs modèles de prévision sans écrire de code.\n• **Des outils de traitement de données (ETL)** : rassembler plusieurs sources dans une base fiable avec contrôle RGPD.\n• **Des prototypes d'IA & IoT** (OCR de factures, requête vocale, prototype maison connectée).",
        ar: "أصمم وأطور:\n• **مواقع ويب مخصصة** وتطبيقات أعمال للشركات الصغيرة وأصحاب المشاريع.\n• **AutoML**: تنظيف ملفات CSV واختبار عدة نماذج تنبؤية دون كتابة كود.\n• **أدوات معالجة وتجميع البيانات (ETL)** في قاعدة موثوقة مع توافق RGPD.\n• **نماذج أولية للذكاء الاصطناعي وIoT** (قراءة فواتير OCR، استعلام صوتي، ونموذج المنزل المتصل).",
        en: "I build:\n• **Custom websites** and web tools for small businesses and project founders.\n• **AutoML**: clean CSV files and test multiple forecasting models without writing code.\n• **Data processing pipelines (ETL)**: consolidate data sources into a reliable database with GDPR checks.\n• **AI & IoT prototypes** (invoice OCR, voice queries, connected-home thermal prototype)."
      },
      actions: [
        { href: "#services", label: { fr: "Découvrir les offres", ar: "استعراض العروض", en: "Explore Services" } },
        { href: "#contact", label: { fr: "Premier échange gratuit", ar: "لقاء أول مجاني", en: "Free Intro Call" } }
      ]
    },
    {
      id: "automl",
      weight: 3,
      keywords: ["automl", "mlflow", "django", "csv", "scikit", "nettoyage", "cleaning", "تنظيف", "تعلم الي"],
      reply: {
        fr: "**AutoML** : nettoyer un fichier CSV et tester plusieurs modèles de prévision, sans écrire de code (**Django · Scikit-learn · MLflow · Docker**).",
        ar: "**AutoML**: تنظيف ملفات CSV واختبار عدة نماذج تنبؤية دون كتابة كود (**Django · Scikit-learn · MLflow · Docker**).",
        en: "**AutoML**: clean a CSV file and test multiple forecasting models without writing code (**Django · Scikit-learn · MLflow · Docker**)."
      },
      actions: [
        { href: "https://automl-oakp.onrender.com/", external: true, label: { fr: "🚀 Ouvrir AutoML Live ↗", ar: "🚀 فتح تطبيق AutoML المباشر ↗", en: "🚀 Launch Live AutoML ↗" } },
        { href: "#lab", label: { fr: "🧪 Voir l'aperçu", ar: "🧪 معاينة مبسطة", en: "🧪 View Preview" } }
      ]
    },
    {
      id: "etl_data",
      weight: 3,
      keywords: ["etl", "rgpd", "gdpr", "fastapi", "nba", "postgres", "postgresql", "mongodb", "mongo", "oracle", "sql", "scraping", "data", "بيانات", "قواعد", "استخراج", "انابيب"],
      reply: {
        fr: "**Pipeline ETL** : rassembler 5 sources de données dans une base fiable, avec contrôle RGPD (**FastAPI · PostgreSQL · MongoDB**), appuyé par 8 ans d'expérience sur bases Oracle.",
        ar: "**Pipeline ETL**: تجميع 5 مصادر بيانات في قاعدة موثوقة مع فحص توافق RGPD (**FastAPI · PostgreSQL · MongoDB**)، بالاستناد إلى 8 سنوات خبرة في قواعد بيانات Oracle.",
        en: "**ETL Pipeline**: consolidate 5 data sources into a reliable database with GDPR checks (**FastAPI · PostgreSQL · MongoDB**), backed by 8 years of Oracle database experience."
      },
      actions: [
        { href: "#lab", label: { fr: "🧪 Voir l'exemple ETL", ar: "🧪 عرض مثال ETL", en: "🧪 View ETL Sample" } }
      ]
    },
    {
      id: "smarthome_iot",
      weight: 3,
      keywords: ["smarthome", "smartlast", "iot", "mqtt", "maison", "connectee", "prototype", "jeedom", "domotique", "thermique", "temperature", "batiment", "مباني", "منزل", "حراره", "طاقه", "حساسات", "نموذج اولي"],
      reply: {
        fr: "**Maison connectée (Prototype)** : prototype en cours de développement qui prédit la température intérieure à partir des capteurs (**Flask · MQTT · Random Forest**).",
        ar: "**المنزل المتصل (نموذج أولي Prototype)**: مشروع تجريبي قيد التطوير يتنبأ بدرجة الحرارة الداخلية انطلاقاً من قراءات الحساسات (**Flask · MQTT · Random Forest**).",
        en: "**Connected Home (Prototype)**: a work-in-progress prototype that predicts indoor temperature from room sensor readings (**Flask · MQTT · Random Forest**)."
      },
      actions: [
        { href: "#lab", label: { fr: "🏠 Voir l'aperçu du prototype", ar: "🏠 معاينة النموذج الأولي", en: "🏠 Preview Prototype" } }
      ]
    },
    {
      id: "ocr_azure",
      weight: 3,
      keywords: ["ocr", "facture", "factures", "invoice", "azure", "vision", "qr", "فواتير", "فاتوره", "قراءه", "ازور", "سحابه"],
      reply: {
        fr: "Notre solution **OCR Factures (`IA_projet/ocr`)** est déployée sur **Microsoft Azure (France Central)**. Elle utilise **Azure AI Computer Vision 4.0** pour extraire automatiquement les montants, articles et QR codes des factures, bloquer les doublons (`double.py`) et générer des statistiques commerciales.",
        ar: "نظام **قراءة الفواتير بالذكاء الاصطناعي (`IA_projet/ocr`)** مبني على سحابة **Microsoft Azure (فرنسا)** باستخدام **Azure Computer Vision 4.0** لاستخراج بيانات الفواتير ورموز QR تلقائياً، ومنع التكرار (`double.py`)، وتوليد إحصائيات المبيعات والعملاء.",
        en: "Our **Cloud Invoice OCR solution (`IA_projet/ocr`)** runs on **Microsoft Azure (France Central)** using **Azure Computer Vision 4.0** to extract invoice fields and QR codes, prevent duplicates (`double.py`), and generate live sales analytics."
      },
      actions: [
        { href: "#projects", label: { fr: "📊 Voir les graphiques OCR réels", ar: "📊 مشاهدة إحصائيات OCR الحقيقية", en: "📊 View Real OCR Charts" } }
      ]
    },
    {
      id: "nlp_voice_cnn",
      weight: 3,
      keywords: ["vocal", "voice", "speech", "roberta", "nlp", "spam", "cnn", "keras", "tensorflow", "mooc", "netfloox", "micro-folies", "musee", "صوتي", "صوت", "لغات", "رؤيه", "متحف", "توصيات"],
      reply: {
        fr: "Parmi nos autres réalisations réelles :\n• **Vocal Weather** : reconnaissance vocale française (**Azure Speech**) + extraction de villes par **HuggingFace XLM-RoBERTa**.\n• **Netfloox & MOOC** : recommandation IA sous **Streamlit** (schéma SQL 8 tables) & prédiction de réussite d'apprenants + analyse de sentiments.\n• **Multi-CNN Vision** : 3 réseaux convolutifs **TensorFlow/Keras** (15 classes).\n• **Musée Les Micro-Folies (Blois)** : site officiel réalisé à la Maison de Bégon.",
        ar: "من مشاريعنا الحقيقية الأخرى:\n• **المساعد الصوتي الذكي**: تعرف صوتي بالفرنسية (**Azure Speech**) مع استخراج المدن بنموذج **XLM-RoBERTa**.\n• **Netfloox & MOOC**: محرك توصيات بقاعدة بيانات من 8 جداول على **Streamlit** ونظام توقع إتمام الدورات وتحليل المشاعر.\n• **الرؤية الحاسوبية CNN**: مقارنة 3 شبكات عصبية عميقة بـ **TensorFlow/Keras**.\n• **موقع المتحف الرقمي Les Micro-Folies** في مدينة بلوا.",
        en: "Additional real deliveries include:\n• **Vocal Weather**: French **Azure Speech-to-Text** + **HuggingFace XLM-RoBERTa** city NER.\n• **Netfloox & MOOC**: 8-table SQL **Streamlit** recommendation engine & learner completion + forum sentiment ML.\n• **Multi-CNN Vision**: 3 **TensorFlow/Keras** deep vision models.\n• **Les Micro-Folies Digital Museum** website delivered in Blois."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Explorer les 8 projets", ar: "📂 تصفح جميع المشاريع (8)", en: "📂 Browse All 8 Projects" } }
      ]
    },
    {
      id: "github_projects",
      weight: 2,
      keywords: ["github", "projet", "projets", "realisation", "portfolio", "code", "open-source", "repo", "مشاريع", "اعمال", "جيت", "كود", "مستودع", "حقيقيه"],
      reply: {
        fr: "Tous nos projets techniques sont vérifiables sur **github.com/Yayahajdar** :\n1. `automl` (Django + MLflow + Docker)\n2. `nba` (FastAPI ETL 5 sources + PostgreSQL/MongoDB + RGPD)\n3. `smartlast` (IoT Jeedom + Apache Kafka + Random Forest)\n4. `IA_projet` (OCR Azure, Vocal XLM-RoBERTa, Netfloox SQL, MOOC, 3× CNN Keras)\n5. `AYHD` & réalisations à Blois (**Loyol** & **Les Micro-Folies**).",
        ar: "جميع مشاريعنا موثقة وحقيقية على حساب **github.com/Yayahajdar**:\n1. `automl` (منصة Django وMLflow للتعلم الآلي الآلي)\n2. `nba` (محرك FastAPI ETL من 5 مصادر مع PostgreSQL وMongoDB وRGPD)\n3. `smartlast` (إنترنت الأشياء للمباني الذكية مع Jeedom وKafka)\n4. `IA_projet` (قارئ الفواتير Azure OCR، المساعد الصوتي، Netfloox، MOOC، وCNN)\n5. مشاريع الويب في مدينة بلوا (**Loyol** والمتحف الرقمي **Les Micro-Folies**).",
        en: "All our engineering projects are verifiable on **github.com/Yayahajdar**:\n1. `automl` (Django + DRF + MLflow + Docker)\n2. `nba` (5-source FastAPI ETL + PostgreSQL/MongoDB + GDPR)\n3. `smartlast` (Jeedom IoT + Apache Kafka + Thermal ML)\n4. `IA_projet` (Azure OCR, Voice NER, Netfloox SQL, MOOC BI, Keras CNN)\n5. Client web platforms in Blois (**Loyol** & **Les Micro-Folies**)."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Voir le portfolio", ar: "📂 استعراض المشاريع", en: "📂 View Portfolio" } }
      ]
    },
    {
      id: "founder_cv",
      weight: 3,
      keywords: ["ahmed", "yahya", "darwish", "fondateur", "qui", "cv", "resume", "pdf", "telecharger", "download", "parcours", "diplome", "formation", "formations", "competences", "experience", "simplon", "microsoft", "احمد", "يحيي", "درويش", "مؤسس", "من هو", "خبره", "شهادات", "تكوين", "مهارات", "سيره", "تحميل", "تنزيل"],
      reply: {
        fr: "**Ahmed Yahya Haj Darwish** — Développeur Web & IA, data analyste à **Blois (41)** :\n• **8 ans** comme informaticien et data analyste à l'hôpital universitaire Al Kindi (Alep).\n• **Formations en France** : titre de Développeur Web et Web Mobile (*CCI Campus Blois, 2023*), puis formation Développeur IA (*École IA Microsoft by Simplon, Tours, 2024-2025*).\n• **Langues** : Français · English · عربي.\n• Premier échange gratuit, en présentiel à Blois ou à distance.",
        ar: "**أحمد يحيى حاج درويش** — مطور ويب وذكاء اصطناعي، محلل بيانات في **بلوا (41)**:\n• **8 سنوات خبرة** كمعلوماتي ومحلل بيانات في مشفى الكندي الجامعي (حلب).\n• **التكوين في فرنسا**: شهادة مطور ويب وتطبيقات جوال (*CCI Campus Blois، 2023*)، ثم تكوين مطور ذكاء اصطناعي (*École IA Microsoft by Simplon، تور، 2024-2025*).\n• **اللغات**: Français · English · عربي.\n• اللقاء الأول مجاني حضورياً في بلوا أو عن بُعد.",
        en: "**Ahmed Yahya Haj Darwish** — Web & AI Developer, Data Analyst in **Blois (41)** :\n• **8 years' experience** as an IT specialist and data analyst at Al Kindi University Hospital (Aleppo).\n• **Training in France**: Web & Mobile Web Developer title (*CCI Campus Blois, 2023*), followed by AI Developer training (*École IA Microsoft by Simplon, Tours, 2024-2025*).\n• **Languages**: Français · English · عربي.\n• Free initial consultation, in person in Blois or remotely."
      },
      actions: [
        { href: "assets/Ahmed_Yahya_HAJ_DARWISH_CV.pdf", download: "Ahmed_Yahya_HAJ_DARWISH_CV.pdf", label: { fr: "📄 Télécharger le CV (PDF)", ar: "📄 تحميل السيرة الذاتية (PDF)", en: "📄 Download CV (PDF)" } },
        { href: "#founder", label: { fr: "👤 Voir le parcours", ar: "👤 عرض المسيرة", en: "👤 View Profile" } }
      ]
    },
    {
      id: "pricing_quote",
      weight: 3,
      keywords: ["prix", "tarif", "tarifs", "cout", "coute", "devis", "budget", "combien", "gratuit", "سعر", "اسعار", "تكلفه", "بكم", "عرض سعر", "ميزانيه", "مجاني", "price", "pricing", "cost", "quote", "budget", "rate"],
      reply: {
        fr: "Chaque projet fait l'objet d'un **devis personnalisé et détaillé** établi selon votre besoin exact (site vitrine, application métier ou automatisation AutoML / OCR). **Le premier échange de 30 minutes est gratuit et sans engagement**, avec une réponse sous 24h ouvrées.",
        ar: "يتم إعداد **عرض سعر مخصص ومفصل** بحسب نطاق مشروعك الفعلي (موقع ويب، تطبيق أعمال، أو أتمتة AutoML / OCR). **المكالمة التمهيدية الأولية (30 دقيقة) مجانية تماماً ودون التزام**، مع رد واضح خلال 24 ساعة عمل.",
        en: "Every project receives a **tailored, fixed-scope quote** based on your exact requirements (business website, custom web app, or AutoML / OCR automation). **The initial 30-minute discovery call is free**, with a clear reply within 24 business hours."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Demander un devis sur-mesure", ar: "✉️ اطلب عرض سعر مخصص", en: "✉️ Request a Tailored Quote" } }
      ]
    },
    {
      id: "legal_siren",
      weight: 3,
      keywords: ["siren", "siret", "legal", "legales", "mentions", "statut", "entrepreneur", "entreprise", "قانوني", "قانونيه", "سجل", "رسمي", "ترخيص", "سيرين"],
      reply: {
        fr: "Informations légales officielles :\n• **Nom légal** : Ahmed Yahya HAJ DARWISH — Entrepreneur individuel (EI)\n• **Nom commercial** : YE Creation\n• **Siège** : Blois (41000), France\n• **SIREN** : **134 124 387** *(SIRET en cours d'activation)*",
        ar: "البيانات القانونية الرسمية:\n• **الاسم القانوني**: Ahmed Yahya HAJ DARWISH — Entrepreneur individuel\n• **الاسم التجاري**: YE Creation\n• **العنوان**: Blois (41000), France\n• **رقم SIREN**: **134 124 387** *(ورقم SIRET فور تفعيله)*",
        en: "Official legal registration:\n• **Legal Name**: Ahmed Yahya HAJ DARWISH — Entrepreneur individuel (Sole Proprietor)\n• **Trade Name**: YE Creation\n• **Location**: Blois (41000), France\n• **SIREN**: **134 124 387** *(SIRET pending activation)*"
      },
      actions: [
        { href: "#contact", label: { fr: "📝 Me contacter", ar: "📝 تواصل معي", en: "📝 Contact Me" } }
      ]
    },
    {
      id: "location_remote",
      weight: 2,
      keywords: ["ou", "adresse", "ville", "blois", "tours", "orleans", "paris", "france", "distance", "teletravail", "remote", "اين", "موقعكم", "مكان", "مدينه", "بلوا", "فرنسا", "عن بعد", "عنوان", "where", "located", "location", "city"],
      reply: {
        fr: "Nous sommes basés à **Blois (41000)** en région **Centre-Val de Loire, France**. Nous intervenons sur place (Blois, Tours, Orléans, région parisienne) ainsi qu'**à 100% à distance** partout en France et à l'international.",
        ar: "يقع مقرنا في مدينة **بلوا (Blois 41000)** في وسط فرنسا (**Centre-Val de Loire**)، ونقدم خدماتنا حضورياً في (بلوا، تور، أورليان، باريس) وكذلك **عن بُعد بنسبة 100%** لجميع العملاء في فرنسا ومختلف دول العالم.",
        en: "**YE Creation** is headquartered in **Blois (41000), Centre-Val de Loire, France**. We work on-site across the Loire Valley & Paris area, as well as **100% remotely** across France and worldwide."
      },
      actions: [
        { href: "#contact", label: { fr: "📍 Nous contacter", ar: "📍 تواصل معنا", en: "📍 Contact Us" } }
      ]
    },
    {
      id: "contact",
      weight: 3,
      keywords: ["contact", "contacter", "email", "mail", "telephone", "numero", "whatsapp", "linkedin", "appeler", "joindre", "rendez", "تواصل", "اتصال", "ايميل", "بريد", "هاتف", "رقم", "جوال", "واتساب", "لينكدان", "مكالمه", "phone", "call", "reach", "book"],
      reply: {
        fr: "Pour échanger sur votre projet (premier appel de 30 min offert, réponse sous 24h ouvrées), utilisez simplement le **formulaire de contact** ci-dessous (conforme RGPD) ou retrouvez-moi sur **LinkedIn (`linkedin.com/in/ayhd`)** et **GitHub (`github.com/Yayahajdar`)**.",
        ar: "لمناقشة مشروعك (مكالمة أولية مجانية 30 دقيقة ورد خلال 24 ساعة عمل)، استخدم **نموذج التواصل** أسفل الصفحة (متوافق مع RGPD)، أو تواصل عبر **LinkedIn (`linkedin.com/in/ayhd`)** و**GitHub (`github.com/Yayahajdar`)**.",
        en: "To discuss your project (free 30-min intro call, reply within 24 business hours), use the GDPR-compliant **contact form** below or connect via **LinkedIn (`linkedin.com/in/ayhd`)** and **GitHub (`github.com/Yayahajdar`)**."
      },
      actions: [
        { href: "#contact", label: { fr: "📝 Ouvrir le formulaire", ar: "📝 فتح نموذج التواصل", en: "📝 Open Contact Form" } }
      ]
    },
    {
      id: "thanks",
      weight: 1,
      keywords: ["merci", "super", "parfait", "bravo", "genial", "شكرا", "ممتاز", "رائع", "جميل", "يعطيك العافيه", "thanks", "thank", "awesome", "great"],
      reply: {
        fr: "Avec grand plaisir ! N'hésitez pas si vous avez d'autres questions ou si vous souhaitez lancer votre projet avec **YE Creation**.",
        ar: "على الرحب والسعة! يسعدني دائماً مساعدتك، ولا تتردد في طرح أي سؤال آخر أو بدء مشروعك معنا في **YE Creation**.",
        en: "You're very welcome! Feel free to ask anything else or kick off your project with **YE Creation** anytime."
      },
      actions: [
        { href: "#contact", label: { fr: "🚀 Démarrer un projet", ar: "🚀 ابدأ مشروعك معنا", en: "🚀 Start a Project" } }
      ]
    }
  ];

  const FALLBACK_REPLY = {
    fr: "Bonne question ! **YE Creation** est un studio indépendant à Blois spécialisé dans la **création de sites web**, l'**AutoML** et l'**automatisation métier**. Voulez-vous transférer votre question directement dans le formulaire de contact pour une réponse personnalisée sous 24h ouvrées ?",
    ar: "سؤال جيد! **YE Creation** هو استوديو مستقل في بلوا متخصص في **تصميم المواقع العملية** و**AutoML وأتمتة الأعمال**. هل تود إرسال سؤالك مباشرة عبر نموذج التواصل ليصلك رد شخصي خلال 24 ساعة عمل؟",
    en: "Great question! **YE Creation** is an independent studio in Blois focused on **clear business websites**, **AutoML**, and **workflow automation**. Would you like to send your question directly via the contact form for a personal reply within 24 business hours?"
  };

  function generateBotAnswer(userQuestion) {
    const lang = detectQueryLanguage(userQuestion);
    const norm = " " + normalizeText(userQuestion) + " ";

    const scored = [];
    for (const intent of INTENTS) {
      let score = 0;
      for (const kw of intent.keywords) {
        const nkw = normalizeText(kw);
        if (!nkw) continue;
        if (norm.includes(" " + nkw + " ")) {
          score += 2 * intent.weight;
        } else if (nkw.length >= 4 && norm.includes(nkw)) {
          score += 1.2 * intent.weight;
        }
      }
      if (score > 0) scored.push({ intent, score });
    }

    scored.sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return {
        lang,
        text: FALLBACK_REPLY[lang] || FALLBACK_REPLY.fr,
        prefillQuestion: userQuestion,
        actions: [
          { href: "#contact", prefill: true, label: { fr: "✉️ Envoyer ma question à Ahmed", ar: "✉️ إرسال سؤالي للمهندس أحمد", en: "✉️ Send My Question to Ahmed" } },
          { href: "#projects", label: { fr: "📂 Voir nos projets réels", ar: "📂 مشاهدة مشاريعنا الحقيقية", en: "📂 See Real Projects" } }
        ]
      };
    }

    // Combine top 2 distinct non-greeting intents if both matched strongly
    const top = scored[0].intent;
    let combinedText = top.reply[lang] || top.reply.fr;
    let combinedActions = [...(top.actions || [])];

    if (
      scored.length > 1 &&
      top.id !== "greeting" &&
      scored[1].intent.id !== "greeting" &&
      scored[1].score >= scored[0].score * 0.65
    ) {
      const second = scored[1].intent;
      combinedText += "\n\n" + (second.reply[lang] || second.reply.fr);
      for (const act of second.actions || []) {
        if (!combinedActions.some((a) => a.href === act.href)) {
          combinedActions.push(act);
        }
      }
    }

    return {
      lang,
      text: combinedText,
      actions: combinedActions.slice(0, 2)
    };
  }

  function formatMarkdownLite(str) {
    const escaped = (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\n/g, "<br/>");
  }

  function initChatbot() {
    const root = document.getElementById("ye-chatbot");
    const toggleBtn = document.getElementById("ye-chat-toggle");
    const closeBtn = document.getElementById("ye-chat-close");
    const panel = document.getElementById("ye-chat-panel");
    const messagesEl = document.getElementById("ye-chat-messages");
    const suggestionsEl = document.getElementById("ye-chat-suggestions");
    const form = document.getElementById("ye-chat-form");
    const input = document.getElementById("ye-chat-input");
    const badge = document.getElementById("ye-chat-unread");

    if (!root || !toggleBtn || !panel || !messagesEl || !form || !input) return;

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function appendMessage(role, htmlContent, dir, actions, prefillText) {
      const wrap = document.createElement("div");
      wrap.className = `chat-msg chat-msg-${role}`;
      if (dir) wrap.dir = dir;

      let actionsHtml = "";
      if (actions && actions.length) {
        const uiLang = dir === "rtl" ? "ar" : (window.YE_CURRENT_LANG || "fr");
        actionsHtml =
          `<div class="chat-msg-actions">` +
          actions
            .map(
              (a, i) =>
                `<a href="${a.href}" ${a.download ? `download="${a.download}"` : ""} ${a.external ? 'target="_blank" rel="noopener noreferrer"' : ""} class="chat-action-chip" data-prefill="${a.prefill ? "1" : "0"}" data-idx="${i}">${
                  a.label[uiLang] || a.label.fr
                }</a>`
            )
            .join("") +
          `</div>`;
      }

      wrap.innerHTML = `<div class="chat-bubble">${htmlContent}${actionsHtml}</div>`;

      wrap.querySelectorAll(".chat-action-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          if (chip.dataset.prefill === "1" && prefillText) {
            const msgField = document.getElementById("f-msg");
            if (msgField) msgField.value = prefillText;
          }
          if (window.innerWidth < 680) {
            panel.classList.remove("open");
          }
        });
      });

      messagesEl.appendChild(wrap);
      scrollToBottom();
    }

    function handleUserSend(text) {
      const trimmed = (text || "").trim();
      if (!trimmed) return;

      const userDir = /[\u0600-\u06FF]/.test(trimmed) ? "rtl" : "ltr";
      appendMessage("user", formatMarkdownLite(trimmed), userDir);
      input.value = "";

      // Show typing indicator
      const typing = document.createElement("div");
      typing.className = "chat-msg chat-msg-bot chat-typing";
      typing.innerHTML = `<div class="chat-bubble"><span></span><span></span><span></span></div>`;
      messagesEl.appendChild(typing);
      scrollToBottom();

      setTimeout(() => {
        typing.remove();
        const ans = generateBotAnswer(trimmed);
        const botDir = ans.lang === "ar" ? "rtl" : "ltr";
        appendMessage("bot", formatMarkdownLite(ans.text), botDir, ans.actions, ans.prefillQuestion);
      }, 340);
    }

    const headerEl = panel.querySelector(".ye-chat-header");
    let suppressNextClick = false;

    function updatePanelPlacement() {
      const btnRect = toggleBtn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const panelWidth = Math.min(385, vw - 24);
      const margin = 12;

      // Vertical: open downward if button is in the upper half, otherwise upward
      const centerY = btnRect.top + btnRect.height / 2;
      if (centerY < vh * 0.5) {
        panel.style.bottom = "auto";
        panel.style.top = (btnRect.height + 12) + "px";
        panel.style.maxHeight = Math.max(240, Math.min(520, vh - btnRect.bottom - 24)) + "px";
      } else {
        panel.style.top = "auto";
        panel.style.bottom = (btnRect.height + 12) + "px";
        panel.style.maxHeight = Math.max(240, Math.min(520, btnRect.top - 24)) + "px";
      }

      // Horizontal: compute left offset relative to root so panel always stays inside viewport
      const centerX = btnRect.left + btnRect.width / 2;
      let desiredViewportLeft = centerX >= vw / 2
        ? btnRect.right - panelWidth
        : btnRect.left;
      desiredViewportLeft = Math.max(margin, Math.min(vw - panelWidth - margin, desiredViewportLeft));

      panel.style.right = "auto";
      panel.style.left = Math.round(desiredViewportLeft - btnRect.left) + "px";
    }

    function clampRootToViewport() {
      if (!root.classList.contains("is-moved")) return;
      const rect = toggleBtn.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 10;
      const curLeft = parseFloat(root.style.left) || rect.left;
      const curTop = parseFloat(root.style.top) || rect.top;
      const nextLeft = Math.max(pad, Math.min(vw - rect.width - pad, curLeft));
      const nextTop = Math.max(pad, Math.min(vh - rect.height - pad, curTop));
      root.style.left = Math.round(nextLeft) + "px";
      root.style.top = Math.round(nextTop) + "px";
      if (panel.classList.contains("open")) updatePanelPlacement();
    }

    function attachDragHandle(handleEl) {
      if (!handleEl) return;
      let activePointerId = null;
      let startX = 0;
      let startY = 0;
      let originLeft = 0;
      let originTop = 0;
      let btnW = 0;
      let btnH = 0;
      let didDrag = false;

      handleEl.addEventListener("pointerdown", (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target && e.target.closest("#ye-chat-close")) return;

        const rect = toggleBtn.getBoundingClientRect();
        activePointerId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        originLeft = rect.left;
        originTop = rect.top;
        btnW = rect.width;
        btnH = rect.height;
        didDrag = false;

        try {
          handleEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      handleEl.addEventListener("pointermove", (e) => {
        if (activePointerId === null || e.pointerId !== activePointerId) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!didDrag && Math.hypot(dx, dy) > 6) {
          didDrag = true;
          root.classList.add("is-moved", "is-dragging");
        }

        if (!didDrag) return;
        e.preventDefault();

        const pad = 10;
        const maxLeft = Math.max(pad, window.innerWidth - btnW - pad);
        const maxTop = Math.max(pad, window.innerHeight - btnH - pad);
        const nextLeft = Math.max(pad, Math.min(maxLeft, originLeft + dx));
        const nextTop = Math.max(pad, Math.min(maxTop, originTop + dy));

        root.style.right = "auto";
        root.style.bottom = "auto";
        root.style.left = Math.round(nextLeft) + "px";
        root.style.top = Math.round(nextTop) + "px";

        if (panel.classList.contains("open")) {
          updatePanelPlacement();
        }
      });

      function finishPointer(e) {
        if (activePointerId === null || (e && e.pointerId !== activePointerId)) return;
        try {
          handleEl.releasePointerCapture(activePointerId);
        } catch (_) {}
        activePointerId = null;
        root.classList.remove("is-dragging");

        if (didDrag) {
          suppressNextClick = true;
          setTimeout(() => {
            suppressNextClick = false;
          }, 160);
          if (panel.classList.contains("open")) {
            updatePanelPlacement();
          }
        }
      }

      handleEl.addEventListener("pointerup", finishPointer);
      handleEl.addEventListener("pointercancel", finishPointer);
    }

    attachDragHandle(toggleBtn);
    attachDragHandle(headerEl);
    window.addEventListener("resize", () => {
      clampRootToViewport();
      if (panel.classList.contains("open")) updatePanelPlacement();
    });

    toggleBtn.addEventListener("click", (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const isOpen = panel.classList.toggle("open");
      if (badge) badge.style.display = "none";
      if (isOpen) {
        updatePanelPlacement();
        setTimeout(() => input.focus(), 120);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => panel.classList.remove("open"));
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserSend(input.value);
    });

    // Expose language sync hook for app.js
    window.YE_SYNC_CHATBOT_LANG = function (lang) {
      const d = window.YE_I18N?.[lang]?.chatbot;
      if (!d) return;

      const titleEl = document.getElementById("ye-chat-title");
      const statusEl = document.getElementById("ye-chat-status");
      const launchLbl = document.getElementById("ye-chat-launcher-lbl");
      const sendBtn = document.getElementById("ye-chat-send");

      if (titleEl) titleEl.textContent = d.title;
      if (statusEl) statusEl.textContent = d.status;
      if (launchLbl) launchLbl.textContent = d.launcherLabel;
      if (sendBtn) sendBtn.textContent = d.send;
      input.placeholder = d.placeholder;

      // Refresh welcome message if no user messages yet, or update suggestions
      if (messagesEl.querySelectorAll(".chat-msg-user").length === 0) {
        messagesEl.innerHTML = "";
        appendMessage("bot", formatMarkdownLite(d.welcome), lang === "ar" ? "rtl" : "ltr");
      }

      if (suggestionsEl) {
        suggestionsEl.innerHTML = d.suggestions
          .map((q) => `<button type="button" class="chat-sug-btn">${q}</button>`)
          .join("");
        suggestionsEl.querySelectorAll(".chat-sug-btn").forEach((b) => {
          b.addEventListener("click", () => handleUserSend(b.textContent));
        });
      }
    };

    // Initial render
    window.YE_SYNC_CHATBOT_LANG(window.YE_CURRENT_LANG || "fr");
  }

  document.addEventListener("DOMContentLoaded", initChatbot);
})();
