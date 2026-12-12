// 100% Authentic projects & REAL visual deliverables extracted from https://github.com/Yayahajdar and founder CV
window.YE_PROJECTS = [
  {
    id: "web-loyol-microfolies",
    category: "web",
    featured: true,
    video: "assets/loyol-stage.mp4",
    image: "assets/real-ayhd-banner.png",
    lightBg: false,
    visualSource: "Vidéo réelle : Stage Loyol (Blois)",
    repoUrl: "https://github.com/Yayahajdar/AYHD",
    repoLabel: "Stage Loyol (Blois) & Yayahajdar/AYHD",
    badge: "Vidéo Réelle • FinTech UI/UX • API JSON",
    year: "2023–2026",
    stack: ["JavaScript ES6+", "REST API / JSON", "UI/UX Motion", "PHP / PDO", "MySQL", "SCSS / CSS3", "HTML5"],
    metrics: [
      { value: "8 Critères", label: { fr: "Performance, Risque, ESG, Frais...", ar: "الأداء، المخاطر، الاستدامة، الرسوم...", en: "Yield, Drawdown, ESG, Fees..." } },
      { value: "Temps Réel", label: { fr: "Scénarios & jauges dynamiques", ar: "سيناريوهات ومؤشرات لحظية", en: "Live Gauges & Scenarios" } },
      { value: "Culture & CMS", label: { fr: "Musée Les Micro-Folies (Blois)", ar: "المتحف الرقمي بمدينة بلوا", en: "Micro-Folies Digital Museum" } }
    ],
    title: {
      fr: "Comparateur FinTech Loyol (Blois), Musée Les Micro-Folies & Architecture Web",
      ar: "منصة المقارنة المالية Loyol (بلوا)، المتحف الرقمي Les Micro-Folies وبنية الويب",
      en: "Loyol FinTech Comparator (Blois), Micro-Folies Digital Museum & Web CMS"
    },
    summary: {
      fr: "Interface FinTech interactive développée chez Loyol (Blois) comparant en temps réel les portefeuilles d'épargne (Linxea, Bourse Direct, Luxavie...) selon 8 dimensions animées via API/JSON, accompagnée du site du musée numérique Les Micro-Folies.",
      ar: "منصة مالية تفاعلية طُوّرت خلال التدريب في شركة Loyol بمدينة بلوا لمقارنة المحافظ الاستثمارية بالوقت الفعلي عبر API وJSON وفق 8 مؤشرات متحركة (الأداء، أقصى خسارة، الاستدامة ESG، الرسوم، وتوزيع ETF)، بالإضافة لموقع المتحف الرقمي Les Micro-Folies.",
      en: "Interactive FinTech web app built at Loyol (Blois) comparing investment portfolios in real time via JSON APIs across 8 animated dimensions (yield, max loss, ESG durability, fees, ratings, ETF allocation), plus Les Micro-Folies museum site."
    },
    architecture: {
      fr: [
        "Comparateur Loyol (Blois) : navigation fluide par critères (Performance, Perte Max, Durabilité ESG BBB/CCC, Jauges de frais 0.75%, Ratings 4.6★ et Allocation ETF) avec bascule Meilleur / Pire scénario.",
        "Animations UI/UX orientées engagement : réorganisation spatiale des cartes, jauges vectorielles dynamiques et carrousel comparatif alimenté en JSON.",
        "Musée numérique Les Micro-Folies (Maison de Bégon, Blois) & dépôt GitHub AYHD : conception web responsive HTML5/SCSS/JS et back-office modulaire PHP/PDO."
      ],
      ar: [
        "منصة Loyol (بلوا): شريط تنقل تفاعلي لـ 8 معايير مالية (العائد، أقصى تراجع، تصنيف الاستدامة BBB/CCC، عدادات الرسوم، التقييم بالنجوم، وتوزيع صناديق ETF) مع زر تبديل أفضل/أسوأ سيناريو.",
        "تصميم حركي UI/UX يعيد ترتيب البطاقات بسلاسة ويعرض المؤشرات الرسومية لحظياً من ملفات JSON وواجهات API.",
        "مشروع المتحف الرقمي Les Micro-Folies (بلوا) ومستودع AYHD: تطوير متكامل بـ HTML5 وSCSS وJavaScript مع لوحة إدارة PHP/MySQL."
      ],
      en: [
        "Loyol Comparator (Blois): 8-dimension FinTech switcher (Performance, Max Loss, ESG Durability BBB/CCC, Fee gauges, Star ratings, and ETF Allocation) with Best/Worst scenario toggle.",
        "Engagement-driven UI/UX choreography: smooth card transitions, live SVG gauges, and horizontal comparison carousels hydrated from JSON APIs.",
        "Les Micro-Folies Digital Museum (Blois) & AYHD repo: responsive front-end craftsmanship paired with modular SCSS & PHP/PDO MVC architecture."
      ]
    },
    codeTitle: "Intégration API JSON & Moteur UI Comparatif — Loyol / AYHD",
    codeSnippet: `// Rendu dynamique multi-critères inspiré du comparateur Loyol (Blois)
const CRITERIA = ["performance", "perte_max", "durabilite", "frais", "ratings", "allocation"];

async function renderPortfolioCards(criterion = "performance", scenario = "best") {
  const res = await fetch(\`/api/portfolios?scenario=\${scenario}\`);
  const wallets = await res.json(); // Linxea Avenir, Bourse Direct Horizon, Luxavie...
  updateAnimatedGaugesAndCards(wallets, criterion);
}`
  },
  {
    id: "smartlast",
    category: "web",
    featured: true,
    image: "assets/real-smartlast-arch.png",
    lightBg: true,
    visualSource: "Schéma réel : Yayahajdar/smartlast/README.md",
    repoUrl: "https://github.com/Yayahajdar/smartlast",
    repoLabel: "Yayahajdar/smartlast",
    badge: "IoT • Kafka • Flask • ML",
    year: "2026",
    stack: ["Python", "Flask", "Apache Kafka", "Jeedom API", "Dash / Plotly", "Scikit-learn", "SQLAlchemy"],
    metrics: [
      { value: "Kafka", label: { fr: "Streaming capteurs temps réel", ar: "بث بيانات الحساسات لحظياً", en: "Real-Time Sensor Streaming" } },
      { value: "RandomForest", label: { fr: "Prédiction thermique ML", ar: "تنبؤ حراري بالتعلم الآلي", en: "Thermal ML Prediction" } },
      { value: "Dash/Plotly", label: { fr: "Supervision énergétique", ar: "لوحة تحكم تفاعلية للطاقة", en: "Interactive Energy Dashboard" } }
    ],
    title: {
      fr: "SmartHome IoT — Supervision Jeedom, Streaming Kafka & Prédiction Thermique",
      ar: "منصة المباني الذكية IoT — ربط Jeedom وبث Kafka والتنبؤ الحراري",
      en: "SmartHome IoT — Jeedom Integration, Kafka Streaming & Thermal ML"
    },
    summary: {
      fr: "Application web intelligente connectée aux équipements domotiques Jeedom et à un pipeline Apache Kafka pour collecter la télémétrie bâtiment, visualiser les mesures sous Plotly/Dash et prédire la température intérieure par Machine Learning.",
      ar: "تطبيق ويب ذكي يتصل بمنصة المنازل الذكية Jeedom مع بث البيانات عبر Apache Kafka لتحليل استهلاك وحرارة المباني، عرض المؤشرات عبر Dash/Plotly، والتنبؤ بدرجة الحرارة الداخلية باستخدام Random Forest.",
      en: "Smart building web platform interfacing with Jeedom home-automation APIs and Apache Kafka streams to visualize multi-room telemetry in Dash/Plotly and forecast indoor temperatures with Random Forest."
    },
    architecture: {
      fr: [
        "Connecteur API JeedomClient récupérant l'état des équipements et l'historique des capteurs domotiques.",
        "Producteur/Consommateur Apache Kafka (kafkaSendMesures.py / kafkaReadMesures.py) pour l'ingestion continue haute fréquence.",
        "Moteur prédictif TemperaturePredictor (Random Forest / Scikit-learn) entraîné sur les caractéristiques thermiques par nombre de pièces.",
        "Interface Flask + Flask-Login personnalisable couplée aux graphiques interactifs Plotly/Dash."
      ],
      ar: [
        "عميل JeedomClient لجلب بيانات الأجهزة وسجل الأوامر من نظام التحكم المنزلي.",
        "منتج ومستهلك Apache Kafka لبث بيانات الحساسات ومحاكاة المباني متعددة الغرف في الوقت الفعلي.",
        "نموذج TemperaturePredictor المعتمد على Random Forest للتنبؤ بدرجة الحرارة الداخلية وتحسين كفاءة الطاقة.",
        "واجهة Flask محمية بنظام مستخدمين وإعدادات مخصصة مع رسوم تفاعلية عبر Plotly وDash."
      ],
      en: [
        "JeedomClient API connector retrieving smart-home device states and historical sensor commands.",
        "Apache Kafka producer/consumer stream handling high-frequency multi-room building telemetry.",
        "TemperaturePredictor ML service (Scikit-learn Random Forest) trained on multi-room building datasets.",
        "Authenticated Flask + Dash/Plotly web portal with per-user ML training schedules and live charts."
      ]
    },
    codeTitle: "app.py — Extrait réel SmartHome Flask + Kafka + ML (Yayahajdar/smartlast)",
    codeSnippet: `from models.ml_model import TemperaturePredictor
from utils.kafka_producer import SmartHomeDataProducer
from utils.jeedom_client import JeedomClient

class UserSettings(db.Model):
    data_source = db.Column(db.String(20), default='csv')       # CSV / Kafka / Jeedom
    ml_model_type = db.Column(db.String(20), default='random_forest')
    training_schedule = db.Column(db.String(20), default='manual')
    chart_interval = db.Column(db.Integer, default=5)
    temp_unit = db.Column(db.String(20), default='celsius')`
  },
  {
    id: "azure-ocr",
    category: "ai",
    featured: true,
    image: "assets/real-ocr-sales.png",
    lightBg: true,
    visualSource: "Graphique réel : IA_projet/ocr/Untitled0.ipynb",
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/ocr",
    repoLabel: "Yayahajdar/IA_projet/ocr",
    badge: "Azure AI Vision • OCR Factures",
    year: "2024",
    stack: ["Microsoft Azure", "Azure Vision API", "Python", "OCR", "QR Code", "SQL", "Matplotlib"],
    metrics: [
      { value: "Azure Cloud", label: { fr: "Déployé sur France Central", ar: "سحابة Azure فرنسا", en: "Azure France Central" } },
      { value: "OCR + QR", label: { fr: "Extraction factures & QR", ar: "استخراج الفواتير ورموز QR", en: "Invoice & QR Extraction" } },
      { value: "Analytics", label: { fr: "Top ventes & détection doublons", ar: "إحصائيات المبيعات وكشف التكرار", en: "Sales Stats & Duplicate Check" } }
    ],
    title: {
      fr: "Dématérialisation & OCR Intelligent de Factures sur Microsoft Azure",
      ar: "رقمنة واستخراج بيانات الفواتير بالذكاء الاصطناعي عبر Microsoft Azure",
      en: "Cloud Invoice OCR & Automated Accounting Extraction on Azure"
    },
    summary: {
      fr: "Solution métier déployée sur Microsoft Azure (France Central) exploitant Azure AI Computer Vision 4.0 pour lire automatiquement les factures, décoder les QR codes, détecter les doublons et générer des analyses statistiques réelles.",
      ar: "حل سحابي للأعمال على Microsoft Azure يستخدم خدمة Azure Computer Vision لقراءة الفواتير تلقائياً، فك رموز QR، كشف الفواتير المكررة، وتوليد رسوم تحليلية حقيقية للمبيعات والعملاء.",
      en: "Business automation app hosted on Azure France Central leveraging Azure Computer Vision 4.0 to extract structured fields and QR codes from invoices, prevent duplicates, and generate real financial analytics plots."
    },
    architecture: {
      fr: [
        "Provisionnement Cloud via Azure CLI dans la région francecentral pour garantir la souveraineté des données.",
        "Appel à l'API Azure Image Analysis 4.0 (features=caption,read) et décodage QR (qr.py) sur les lots de factures.",
        "Contrôle automatique de doublons (double.py), persistance SQL (database.py) et moteur de recherche multi-critères (search.py).",
        "Analyse statistique réelle des articles, clients et catégories facturées (extraite du notebook ocr/Untitled0.ipynb)."
      ],
      ar: [
        "تهيئة البنية السحابية عبر Azure CLI في منطقة francecentral لضمان سيادة البيانات.",
        "تحليل صور الفواتير عبر Azure Computer Vision API وقراءة رموز QR عبر وحدة qr.py.",
        "فحص الفواتير المكررة تلقائياً (double.py) وحفظها في قاعدة البيانات مع محرك بحث متقدم.",
        "استخراج رسوم إحصائية حقيقية لأعلى المنتجات والعملاء مبيعاً من الفواتير المقروءة آلياً."
      ],
      en: [
        "Cloud resource provisioning on Azure France Central ensuring European data residency.",
        "Document text extraction via Azure Computer Vision 4.0 Read API paired with automated QR decoding (qr.py).",
        "Duplicate invoice detection (double.py), relational persistence (database.py), and instant search (search.py).",
        "Real item & customer revenue analytics generated directly from OCR-parsed invoice batches."
      ]
    },
    codeTitle: "ocr/README.md & Pipeline Azure Vision (Yayahajdar/IA_projet/ocr)",
    codeSnippet: `# Provisionnement Cloud souverain (France Central)
RESOURCE_GROUP=ocr-goudot
LOCATION=francecentral
az group create --name $RESOURCE_GROUP --location $LOCATION

# Analyse OCR de factures via Azure AI Computer Vision 4.0
curl -s -H "Ocp-Apim-Subscription-Key: $VISION_KEY" \\
  "$VISION_ENDPOINT/computervision/imageanalysis:analyze?features=caption,read&api-version=2024-02-01" \\
  -d "{'url': 'https://invoiceocrp3.azurewebsites.net/invoices/FAC_2024_0002'}"`
  },
  {
    id: "mooc-netfloox",
    category: "data",
    featured: true,
    image: "assets/real-netfloox-schema.png",
    lightBg: false,
    visualSource: "Schéma BDD réel : IA_projet/Netfloox",
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/Netfloox",
    repoLabel: "Yayahajdar/IA_projet (Netfloox & MOOC)",
    badge: "Modèle Relationnel SQL • ML • Streamlit",
    year: "2024",
    stack: ["SQL Relationnel", "Scikit-learn", "Random Forest", "NLP Sentiment", "Streamlit", "Docker", "Pandas"],
    metrics: [
      { value: "8 Tables SQL", label: { fr: "Modèle relationnel normalisé", ar: "مخطط قاعدة بيانات علائقية", en: "Normalized Relational Schema" } },
      { value: "Prédiction", label: { fr: "Recommandation & réussite MOOC", ar: "توصيات ذكية وتوقع إتمام الدورات", en: "RecSys & Completion ML" } }
    ],
    title: {
      fr: "Moteur de Recommandation IA (Netfloox) & Analytique Prédictive EdTech (MOOC)",
      ar: "محرك التوصيات الذكي (Netfloox) والتحليلات التنبؤية لمنصات التعليم (MOOC)",
      en: "AI Recommendation Engine (Netfloox) & EdTech Predictive Analytics (MOOC)"
    },
    summary: {
      fr: "Architecture relationnelle SQL complète (8 tables interconnectées) propulsant une application Streamlit de recommandation et prédiction d'audience (Netfloox), doublée d'un moteur Random Forest & NLP de suivi d'apprenants (Projet MOOC).",
      ar: "مخطط قواعد بيانات علائقية متكامل (8 جداول مترابطة) يشغّل تطبيق Streamlit للتوصيات الذكية وتوقع الشعبية (Netfloox)، إلى جانب نظام التنبؤ بإتمام المتدربين للدورات وتحليل المشاعر النصي (MOOC).",
      en: "8-table relational database architecture powering a multi-page Streamlit recommendation & popularity forecasting app (Netfloox), paired with a Random Forest + NLP learner completion monitor (MOOC Project)."
    },
    architecture: {
      fr: [
        "Modélisation relationnelle complète (titleBasics, titlePrincipals, namesBasics, titleRatings, cast_by_title, titleEpisode, titleAkas, titleCrew).",
        "Application Streamlit Netfloox multi-pages : authentification, prédiction de popularité, recommandation personnalisée et visualisations.",
        "Projet MOOC : vectorisation TF-IDF + Random Forest Regressor + analyse de sentiments des forums (sentiments.py) sous Docker."
      ],
      ar: [
        "تصميم قاعدة بيانات علائقية متكاملة من 8 جداول مترابطة لمعالجة بيانات الأفلام والتقييمات وطاقم العمل.",
        "واجهة Netfloox متعددة الصفحات على Streamlit تشمل تسجيل الدخول، محرك التوصيات، وتوقع الشعبية.",
        "مشروع MOOC: تحويل النصوص إلى متجهات رقمية مع نموذج Random Forest وتحليل المشاعر داخل حاوية Docker."
      ],
      en: [
        "Normalized 8-table SQL schema linking titles, principals, crew, ratings, episodes, and cast.",
        "Multi-page Netfloox Streamlit suite featuring user login, popularity prediction, and personalized recommendations.",
        "MOOC learner analytics: multi-field TF-IDF vectorizers, Random Forest Regressor, and forum sentiment analysis packaged in Docker."
      ]
    },
    codeTitle: "Netfloox & projet_mooc — Modèle SQL & Artefacts ML réels",
    codeSnippet: `# Fichiers réels dans Yayahajdar/IA_projet/Netfloox & projet_mooc
Netfloox/modèle relationnel de données.png  # Schéma SQL 8 tables
Netfloox/streamlit/pages/1_prediction.py    # Prédiction d'audience
Netfloox/streamlit/pages/2_recommendation.py# Algorithme de recommandation
projet_mooc/random_forest_regressor_model.pkl
projet_mooc/sentiments.py                   # Analyse NLP des messages`
  },
  {
    id: "automl",
    category: "ai",
    featured: true,
    image: "assets/real-ocr-categories.png",
    lightBg: true,
    visualSource: "Analyse EDA réelle : Yayahajdar/automl & IA_projet",
    liveUrl: "https://automl-oakp.onrender.com/",
    repoUrl: "https://github.com/Yayahajdar/automl",
    repoLabel: "Yayahajdar/automl",
    badge: "Django • AutoML • MLflow",
    year: "2025",
    stack: ["Python", "Django", "DRF", "Scikit-learn", "MLflow", "Pandas", "Docker", "Nginx"],
    metrics: [
      { value: "Auto-Clean", label: { fr: "Nettoyage CSV intelligent", ar: "تنظيف ذكي لملفات CSV", en: "Smart CSV Cleaning" } },
      { value: "MLflow", label: { fr: "Suivi & versioning modèles", ar: "تتبع وإدارة النماذج", en: "Model Tracking & Versioning" } },
      { value: "REST API", label: { fr: "Endpoints DRF & Docker", ar: "واجهة برمجية وحاويات Docker", en: "DRF Endpoints & Docker" } }
    ],
    title: {
      fr: "Plateforme Web AutoML & Analyse Exploratoire Automatisée CSV",
      ar: "منصة AutoML للتحليل الاستكشافي الآلي لملفات CSV والتعلم الآلي",
      en: "AutoML Web Platform & Automated CSV Exploratory Analytics"
    },
    summary: {
      fr: "Application web complète sous Django & Django REST Framework automatisant le nettoyage de fichiers CSV (data_cleaning_model.pkl), l'analyse exploratoire graphique (EDA), l'entraînement Scikit-learn suivi par MLflow et la prédiction via API.",
      ar: "منصة ويب متكاملة مبنية بإطار Django وDRF تؤتمت رفع وتنظيف ملفات CSV، التحليل الاستكشافي البصري (EDA)، تدريب نماذج Scikit-learn مع تتبع التجارب عبر MLflow، وتوليد التنبؤات عبر API.",
      en: "End-to-end Django & DRF web platform automating CSV ingestion, smart missing-value cleaning, interactive EDA visualizations, Scikit-learn model training tracked with MLflow, and REST API predictions."
    },
    architecture: {
      fr: [
        "Templates Django dédiés (csv_processor/upload.html, view.html, home.html) et gestion utilisateurs complète.",
        "Nettoyage automatique des valeurs manquantes et normalisation via modèles sérialisés (data_cleaning_model.pkl).",
        "Sélection d'algorithmes, optimisation d'hyperparamètres Scikit-learn et journalisation MLflow (mlflow_utils.py).",
        "Déploiement conteneurisé prêt pour la production avec Docker, Gunicorn, Nginx et tests Pytest."
      ],
      ar: [
        "واجهات ويب Django متكاملة لرفع ملفات CSV واستعراض الإحصائيات وإدارة حسابات المستخدمين.",
        "معالجة القيم المفقودة وتطبيع البيانات تلقائياً باستخدام نماذج التنظيف (data_cleaning_model.pkl).",
        "اختيار الخوارزميات وضبط المعاملات تلقائياً عبر Scikit-learn مع توثيق التجارب في MLflow.",
        "نشر جاهز للإنتاج باستخدام حاويات Docker وخادم Gunicorn وNginx مع اختبارات Pytest."
      ],
      en: [
        "Full Django template suite (upload.html, view.html, home.html) with user authentication.",
        "Automated type inference, normalization, and missing-value imputation (data_cleaning_model.pkl).",
        "Automated algorithm selection & hyperparameter tuning with Scikit-learn logged into MLflow (mlflow_utils.py).",
        "Production-grade containerization powered by Docker, Gunicorn WSGI, Nginx, and Pytest."
      ]
    },
    codeTitle: "csv_processor / Architecture Django + MLflow (Yayahajdar/automl)",
    codeSnippet: `# Structure réelle du projet Yayahajdar/automl
csv_analyzer/          # Configuration centrale Django, WSGI/ASGI & routage
csv_processor/         # Cœur métier Data & IA
 ├── models.py         # Schémas BDD des datasets CSV & modèles entraînés
 ├── serializers.py    # Sérialisation JSON/DRF pour l'API prédictive
 ├── mlflow_utils.py   # Tracking d'expériences, métriques & registre MLflow
 └── views.py          # Endpoints EDA, Auto-Cleaning & prédiction temps réel
templates/csv_processor/view.html # Interface d'exploration & résultats ML`
  },
  {
    id: "nba-etl",
    category: "data",
    featured: true,
    image: "assets/real-ocr-customers.png",
    lightBg: true,
    visualSource: "Analytique réelle : Pipeline Data Python / Pandas",
    repoUrl: "https://github.com/Yayahajdar/nba",
    repoLabel: "Yayahajdar/nba",
    badge: "FastAPI • ETL 5 Sources • RGPD",
    year: "2025",
    stack: ["Python 3.11", "FastAPI", "PostgreSQL", "MongoDB", "SQLAlchemy", "BeautifulSoup4", "Pandas", "RGPD"],
    metrics: [
      { value: "5 Sources", label: { fr: "API, Web, CSV, SQL, BigData", ar: "5 مصادر استخراج متزامنة", en: "API, Web, CSV, SQL, BigData" } },
      { value: "Dual DB", label: { fr: "PostgreSQL + MongoDB", ar: "تخزين مزدوج SQL + NoSQL", en: "PostgreSQL + MongoDB" } },
      { value: "100% RGPD", label: { fr: "Audit conformité intégré", ar: "فحص امتثال RGPD مدمج", en: "Built-in GDPR Compliance" } }
    ],
    title: {
      fr: "Pipeline ETL Multi-Sources, API FastAPI & Conformité RGPD",
      ar: "خط أنابيب بيانات ETL متعدد المصادر مع FastAPI وامتثال RGPD",
      en: "Multi-Source ETL Data Pipeline, FastAPI & GDPR Engine"
    },
    summary: {
      fr: "Architecture Data Engineering complète orchestrant l'extraction depuis 5 sources hétérogènes, la normalisation Pandas, le double chargement SQL/NoSQL (PostgreSQL & MongoDB) et l'exposition via FastAPI sécurisée par clé API.",
      ar: "منظومة هندسة بيانات متكاملة تستخرج البيانات من 5 مصادر مختلفة (API، كشط الويب، CSV، SQL، Big Data)، وتقوم بتطبيعها وتحميلها في PostgreSQL وMongoDB مع واجهة FastAPI محمية وفحص امتثال لقانون حماية البيانات الأوروبي RGPD.",
      en: "Complete Data Engineering pipeline extracting from 5 heterogeneous sources, normalizing with Pandas, dual-loading into PostgreSQL & MongoDB, and serving paginated REST endpoints via API-key protected FastAPI."
    },
    architecture: {
      fr: [
        "Modules d'extraction dédiés : extract_api.py, extract_web.py (BeautifulSoup4), extract_csv.py, extract_sql.py et extract_big.py.",
        "Transformation & déduplication centralisées (transform.py) avant chargement hybride relationnel (load_pg.py) et orienté documents (load_mongo.py).",
        "Exécution asynchrone en arrière-plan via BackgroundTasks FastAPI (POST /run-etl) avec authentification par en-tête X-API-Key.",
        "Module dédié rgpd_compliance_check.py exposant un audit de gouvernance et protection des données (/rgpd/info)."
      ],
      ar: [
        "وحدات استخراج متخصصة: extract_api.py وextract_web.py (BeautifulSoup4) وextract_csv.py وextract_sql.py وextract_big.py.",
        "معالجة وتوحيد البيانات في transform.py ثم تحميل مزدوج إلى PostgreSQL العلائقية وMongoDB المستندية.",
        "تشغيل غير متزامن في الخلفية عبر FastAPI BackgroundTasks مع مصادقة مفتاح X-API-Key وترقيم الصفحات.",
        "وحدة فحص امتثال قانون حماية البيانات الأوروبي (rgpd_compliance_check.py)."
      ],
      en: [
        "Dedicated extractors: extract_api.py, extract_web.py (BeautifulSoup4), extract_csv.py, extract_sql.py, and extract_big.py.",
        "Unified normalization in transform.py followed by dual persistence in PostgreSQL (SQLAlchemy) and MongoDB.",
        "Non-blocking execution via FastAPI BackgroundTasks (POST /run-etl) secured with X-API-Key header authentication.",
        "Dedicated GDPR audit module (rgpd_compliance_check.py) validating data governance."
      ]
    },
    codeTitle: "main.py — Extrait réel FastAPI ETL Runner (Yayahajdar/nba)",
    codeSnippet: `app = FastAPI(title="NBA ETL Runner")

def full_pipeline():
    players, stats = run_api()
    run_web(); run_csv(); run_sql(); run_big()
    run_transform()                  # Normalisation & nettoyage Pandas
    load_postgres(players, stats)    # Chargement relationnel PostgreSQL
    load_mongo(players, stats)       # Chargement documentaire MongoDB

@app.api_route("/run-etl", methods=["POST", "GET"])
def trigger(background_tasks: BackgroundTasks, _: bool = Depends(verify_api_key)):
    background_tasks.add_task(full_pipeline)
    return {"status": "ETL started in background"}`
  },
  {
    id: "vocal-nlp",
    category: "ai",
    featured: false,
    image: "assets/real-nlp-wordcloud.png",
    lightBg: false,
    visualSource: "Sortie NLP réelle : IA_projet/ham-spam/spamclass.ipynb",
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/Vocal-weather",
    repoLabel: "Yayahajdar/IA_projet (Vocal-weather & NLP)",
    badge: "Azure Speech • XLM-RoBERTa • NLP",
    year: "2024",
    stack: ["Azure Cognitive Speech", "HuggingFace Transformers", "XLM-RoBERTa", "NLTK", "WordCloud NLP", "Python"],
    metrics: [
      { value: "fr-FR STT", label: { fr: "Reconnaissance vocale Azure", ar: "تعرف صوتي بالفرنسية", en: "French Speech-to-Text" } },
      { value: "XLM-RoBERTa", label: { fr: "Extraction NER & Classification NLP", ar: "استخراج الكيانات وتصنيف النصوص", en: "NER & Text Classification" } }
    ],
    title: {
      fr: "Assistant Vocal IA (Azure Speech + XLM-RoBERTa) & Analyse Textuelle NLP",
      ar: "المساعد الصوتي الذكي (Azure Speech + XLM-RoBERTa) وتحليل النصوص NLP",
      en: "AI Voice Assistant (Azure Speech + XLM-RoBERTa) & NLP Text Mining"
    },
    summary: {
      fr: "Projets NLP combinant un assistant vocal français (Azure Speech + modèle Transformer HuggingFace XLM-RoBERTa extrayant villes et dates) et l'analyse lexicale / filtrage anti-spam sur corpus réel (5 572 messages analysés).",
      ar: "منظومة معالجة لغات طبيعية تجمع بين مساعد صوتي بالفرنسية (Azure Speech مع نموذج المحولات XLM-RoBERTa لاستخراج المدن والتواريخ) وتحليل النصوص وكشف الرسائل المزعجة على بيانات حقيقية (5,572 رسالة).",
      en: "NLP engineering combining a French voice assistant (Azure Speech SDK + HuggingFace XLM-RoBERTa Large NER) with lexical token mining and supervised spam classification across 5,572 real messages."
    },
    architecture: {
      fr: [
        "Capture et transcription vocale française en temps réel via Azure SpeechSDK.",
        "Reconnaissance d'entités nommées (NER) avec le modèle xlm-roberta-large-finetuned-conll03 et géocodage OpenCage.",
        "Analyse fréquentielle NLP (WordCloud réel affiché ci-dessus) et classification supervisée sur corpus SMS/Email."
      ],
      ar: [
        "التقاط وتحويل الكلام الفرنسي إلى نص فوري عبر حزمة Azure SpeechSDK.",
        "استخراج أسماء المدن والمواقع بدقة عبر نموذج xlm-roberta-large-finetuned-conll03 وتحديد الإحداثيات الجغرافية.",
        "تحليل التردد اللغوي للكلمات (الموضح في الصورة الحقيقية المستخرجة من الدفتر البرمجي) وتصنيف الرسائل."
      ],
      en: [
        "Real-time French voice transcription powered by Azure Cognitive Services Speech SDK.",
        "Named Entity Recognition using HuggingFace's xlm-roberta-large-finetuned-conll03 paired with OpenCage geocoding.",
        "Lexical token frequency visualization (authentic notebook output shown above) and supervised spam filtering."
      ]
    },
    codeTitle: "Vocal-weather/yyyy.py — Azure Speech + HuggingFace Transformers",
    codeSnippet: `speech_config = speechsdk.SpeechConfig(subscription=SPEECH_KEY, region=SPEECH_REGION)
speech_config.speech_recognition_language = "fr-FR"

def extract_city(text):
    ner_pipeline = pipeline(
        "ner",
        model="xlm-roberta-large-finetuned-conll03-english",
        aggregation_strategy="simple"
    )
    entities = ner_pipeline(text)
    return [e["word"] for e in entities]`
  },
  {
    id: "cnn-vision",
    category: "ai",
    featured: false,
    image: "assets/real-nlp-donut.png",
    lightBg: true,
    visualSource: "Métriques réelles : IA_projet (5 572 échantillons & 15 classes CNN)",
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/CNN",
    repoLabel: "Yayahajdar/IA_projet/CNN & ham-spam",
    badge: "Deep Learning • Keras • Classification",
    year: "2024",
    stack: ["TensorFlow", "Keras", "CNN", "Computer Vision", "NumPy", "Streamlit", "Scikit-learn"],
    metrics: [
      { value: "3 Modèles CNN", label: { fr: "Comparaison multi-architectures", ar: "مقارنة 3 شبكات عصبية التفافية", en: "Multi-CNN Model Ensemble" } },
      { value: "15 Classes", label: { fr: "Reconnaissance d'images Streamlit", ar: "تصنيف بصري لـ 15 فئة", en: "15-Class Image Recognition" } }
    ],
    title: {
      fr: "Computer Vision par Réseaux Convolutifs (3 Modèles CNN Keras) & Classifieurs ML",
      ar: "الرؤية الحاسوبية بالشبكات العصبية الالتفافية (3 نماذج CNN Keras) والتصنيف الذكي",
      en: "Deep Learning Computer Vision (3 Keras CNN Models) & Supervised Classifiers"
    },
    summary: {
      fr: "Conception, entraînement et déploiement Streamlit de trois architectures de réseaux de neurones convolutifs profonds (TensorFlow/Keras) reconnaissant 15 classes visuelles, accompagnés de modèles de classification supervisée évalués sur données réelles.",
      ar: "تصميم وتدريب ونشر 3 معماريات من الشبكات العصبية الالتفافية العميقة (TensorFlow/Keras) لتصنيف 15 فئة من الصور عبر واجهة ويب Streamlit، إلى جانب نماذج تصنيف مُقيّمة على بيانات حقيقية (4,825 Ham / 747 Spam).",
      en: "Training, benchmarking, and Streamlit deployment of three custom Convolutional Neural Network architectures in TensorFlow/Keras classifying 15 visual categories, alongside supervised classifiers evaluated on 5,572 labeled samples."
    },
    architecture: {
      fr: [
        "Prétraitement et normalisation matricielle (128×128 et 100×100 pixels) sous TensorFlow/Keras.",
        "Comparaison en direct de 3 modèles profonds (.h5) dans une interface Streamlit interactive (CNN/web.py).",
        "Évaluation rigoureuse des distributions de classes (86.6% / 13.4% extrait du notebook IA_projet)."
      ],
      ar: [
        "معالجة الصور وتطبيع المصفوفات الرقمية (128×128 و100×100 بكسل) عبر TensorFlow وKeras.",
        "واجهة ويب Streamlit تتيح رفع أي صورة ومقارنة تنبؤات 3 نماذج CNN مختلفة لحظياً.",
        "تحليل دقيق لتوازن الفئات وتقييم الأداء مستخرج مباشرة من دفاتر Jupyter الخاصة بالمشروع."
      ],
      en: [
        "Image tensor normalization (128x128 & 100x100) and augmentation using TensorFlow/Keras.",
        "Interactive Streamlit web interface benchmarking 3 trained CNN models side-by-side.",
        "Class-balance diagnostics (86.6% vs 13.4% distribution chart extracted directly from IA_projet notebooks)."
      ]
    },
    codeTitle: "CNN/web.py — Inférence Deep Learning TensorFlow/Keras",
    codeSnippet: `def load_and_predict_image(uploaded_img, model):
    img = image.load_img(uploaded_img, target_size=(128, 128))
    img_array = np.expand_dims(image.img_to_array(img), axis=0) / 255.0
    predictions = model.predict(img_array)
    predicted_idx = np.argmax(predictions, axis=1)[0]
    return CLASS_LABELS[predicted_idx]`
  }
];
