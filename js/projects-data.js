// 6 Unique, Concise Real Projects (Short card summaries + full details in modal)
window.YE_PROJECTS = [
  {
    id: "automl",
    category: "ai",
    image: "assets/real-automl-ui.jpg",
    lightBg: false,
    liveUrl: "https://automl-oakp.onrender.com/",
    repoUrl: "https://github.com/Yayahajdar/automl",
    repoLabel: "Yayahajdar/automl",
    badge: "AutoML • Live App",
    year: "2025",
    stack: ["Django", "Scikit-learn", "MLflow", "Docker"],
    title: {
      fr: "CSV Analyzer & Plateforme AutoML",
      ar: "منصة CSV Analyzer وAutoML",
      en: "CSV Analyzer & AutoML Platform"
    },
    summary: {
      fr: "Application Django déployée en ligne pour nettoyer des fichiers CSV et entraîner automatiquement des modèles ML suivis par MLflow.",
      ar: "تطبيق ويب حي بـ Django لتنظيف ملفات CSV وتدريب نماذج التعلم الآلي تلقائياً مع تتبع التجارب عبر MLflow.",
      en: "Live Django web app that cleans CSV datasets with AI suggestions and trains MLflow-tracked models automatically."
    },
    architecture: {
      fr: [
        "Import CSV sécurisé avec détection instantanée des cellules vides et lignes dupliquées (capture réelle ci-dessus).",
        "Actions IA en un clic : Suggestions IA, Nettoyage automatique (data_cleaning_model.pkl) et entraînement ML.",
        "Suivi des expériences MLflow (mlflow_utils.py), API REST DRF et déploiement Docker / Render."
      ],
      ar: [
        "رفع ملفات CSV مع كشف فوري للخلايا الفارغة والصفوف المكررة وعرض الإحصائيات والرسوم (الصورة الفعلية أعلاه).",
        "أزرار ذكية مدمجة: اقتراحات الذكاء الاصطناعي، التنظيف الآلي للبيانات، وتدريب النماذج وتصدير النتائج.",
        "تتبع كامل للتجارب عبر MLflow مع واجهة برمجية DRF ونشر سحابي حي على Render."
      ],
      en: [
        "CSV upload with instant missing-cell & duplicate detection, Statistics, Visualizations, and Monitoring tabs.",
        "One-click AI actions: AI Suggestions, Data Cleaning (data_cleaning_model.pkl), and automated ML training.",
        "Full MLflow experiment tracking (mlflow_utils.py), DRF endpoints, and Docker / Render deployment."
      ]
    },
    codeTitle: "csv_processor — Django + MLflow (Yayahajdar/automl)",
    codeSnippet: `# Live: https://automl-oakp.onrender.com/
csv_analyzer/          # Configuration Django & routage
csv_processor/         # Cœur métier AutoML
 ├── models.py         # Datasets CSV & modèles entraînés
 ├── mlflow_utils.py   # Tracking MLflow & métriques
 └── views.py          # Suggestions IA, nettoyage & entraînement`
  },
  {
    id: "webfloox",
    category: "web",
    image: "assets/real-webfloox-ui.jpg",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/Webfloox",
    repoLabel: "IA_projet/Webfloox",
    badge: "Web App • RecSys IA",
    year: "2024",
    stack: ["Python", "Recommender IA", "SQL", "Web UI"],
    title: {
      fr: "Webfloox — Plateforme Cinéma & Recommandation IA",
      ar: "منصة Webfloox للأفلام والتوصيات الذكية",
      en: "Webfloox — Movie Platform & AI Recommendations"
    },
    summary: {
      fr: "Plateforme web de recommandation de films par similarité avec recherche instantanée, comptes utilisateurs et favoris.",
      ar: "منصة ويب لاكتشاف الأفلام بمحرك توصيات ذكي، بحث فوري، حسابات مستخدمين وقائمة مفضلة.",
      en: "Dark-mode movie discovery platform powered by AI similarity recommendations, instant search, and user favorites."
    },
    architecture: {
      fr: [
        "Interface web complète (capture réelle ci-dessus) : recherche en temps réel, affiches recommandées et gestion des favoris.",
        "Moteur de recommandation par similarité (recommendations.ipynb) et prédiction d'audience (Netfloox).",
        "Modèle relationnel SQL normalisé à 8 tables interconnectées."
      ],
      ar: [
        "واجهة ويب فعلية بالوضع الداكن (الصورة أعلاه): بحث فوري، توصيات مخصصة، تسجيل دخول وحفظ للمفضلة.",
        "خوارزميات توصية وتوقع شعبية الأفلام مبنية بالتعلم الآلي (recommendations.ipynb).",
        "قاعدة بيانات علائقية مصممة من 8 جداول مترابطة لمعالجة الأفلام والتقييمات."
      ],
      en: [
        "Full dark-mode web UI (real screenshot above): instant search, personalized poster cards, login, and favorites.",
        "Similarity recommendation engine (recommendations.ipynb) and popularity forecasting (Netfloox).",
        "Normalized 8-table relational SQL movie database."
      ]
    },
    codeTitle: "Webfloox & Netfloox (Yayahajdar/IA_projet)",
    codeSnippet: `Webfloox/recommendations.ipynb             # Moteur de recommandation IA
Webfloox/test3.py                          # Backend & routage Webfloox
Netfloox/modèle relationnel de données.png # Schéma SQL 8 tables`
  },
  {
    id: "smartlast",
    category: "web",
    image: "assets/real-smartlast-arch.png",
    lightBg: true,
    repoUrl: "https://github.com/Yayahajdar/smartlast",
    repoLabel: "Yayahajdar/smartlast",
    badge: "IoT • Kafka • Flask",
    year: "2026",
    stack: ["Flask", "Apache Kafka", "Jeedom API", "Random Forest"],
    title: {
      fr: "SmartHome IoT & Prédiction Thermique",
      ar: "منصة المباني الذكية IoT والتنبؤ الحراري",
      en: "SmartHome IoT & Thermal Forecasting"
    },
    summary: {
      fr: "Supervision domotique Jeedom avec streaming Apache Kafka, graphiques Plotly/Dash et prédiction de température par ML.",
      ar: "ربط أجهزة Jeedom مع بث Apache Kafka ولوحة تحكم Plotly/Dash للتنبؤ بدرجة الحرارة وتحسين الطاقة.",
      en: "Jeedom smart-building web platform streaming sensor telemetry over Apache Kafka with Random Forest thermal forecasting."
    },
    architecture: {
      fr: [
        "Connecteur JeedomClient récupérant l'état des capteurs et l'historique des équipements.",
        "Streaming temps réel via Apache Kafka (kafkaSendMesures.py / kafkaReadMesures.py).",
        "Modèle Random Forest (TemperaturePredictor) et tableaux de bord Flask + Dash/Plotly."
      ],
      ar: [
        "عميل JeedomClient لجلب قراءات الحساسات وسجل الأوامر من نظام التحكم المنزلي.",
        "بث ومعالجة لحظية للبيانات عبر Apache Kafka مع تخزين SQLAlchemy.",
        "نموذج Random Forest للتنبؤ بالحرارة الداخلية وعرض المؤشرات عبر Flask وDash/Plotly."
      ],
      en: [
        "JeedomClient API connector ingesting live smart-home device states and historical telemetry.",
        "Real-time Apache Kafka producer/consumer stream backed by SQLAlchemy.",
        "Scikit-learn Random Forest TemperaturePredictor integrated into a Flask + Dash/Plotly portal."
      ]
    },
    codeTitle: "app.py — SmartHome Flask + Kafka (Yayahajdar/smartlast)",
    codeSnippet: `from models.ml_model import TemperaturePredictor
from utils.kafka_producer import SmartHomeDataProducer
from utils.jeedom_client import JeedomClient`
  },
  {
    id: "nba-etl",
    category: "data",
    image: "assets/real-netfloox-schema.png",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/nba",
    repoLabel: "Yayahajdar/nba",
    badge: "FastAPI • ETL • RGPD",
    year: "2025",
    stack: ["FastAPI", "PostgreSQL", "MongoDB", "RGPD"],
    title: {
      fr: "Pipeline ETL 5-Sources & Audit RGPD",
      ar: "محرك بيانات ETL خماسي المصادر وامتثال RGPD",
      en: "5-Source FastAPI ETL & GDPR Pipeline"
    },
    summary: {
      fr: "Orchestration ETL depuis 5 sources vers PostgreSQL et MongoDB via API FastAPI sécurisée avec contrôle RGPD intégré.",
      ar: "استخراج وتوحيد البيانات من 5 مصادر وتحميلها في PostgreSQL وMongoDB عبر FastAPI مع فحص امتثال RGPD.",
      en: "Multi-source ETL orchestrating 5 data feeds into PostgreSQL & MongoDB behind an API-key FastAPI service with GDPR auditing."
    },
    architecture: {
      fr: [
        "5 extracteurs dédiés : API REST, Web Scraping (BeautifulSoup4), CSV, SQL et Big Data.",
        "Normalisation Pandas (transform.py) puis double chargement PostgreSQL + MongoDB.",
        "Exécution asynchrone (POST /run-etl) sécurisée par X-API-Key et audit rgpd_compliance_check.py."
      ],
      ar: [
        "خمس وحدات استخراج متخصصة: API، كشط الويب BeautifulSoup4، ملفات CSV، قواعد SQL وBig Data.",
        "تنظيف وتوحيد البيانات بـ Pandas ثم تخزين مزدوج في PostgreSQL وMongoDB.",
        "تشغيل غير متزامن عبر FastAPI محمي بمفتاح X-API-Key مع وحدة فحص امتثال RGPD."
      ],
      en: [
        "5 dedicated extractors: REST API, BeautifulSoup4 scraping, CSV, SQL, and Big Data.",
        "Unified Pandas transformation followed by dual persistence in PostgreSQL and MongoDB.",
        "Async FastAPI BackgroundTasks protected by X-API-Key with automated GDPR audit checks."
      ]
    },
    codeTitle: "main.py — FastAPI ETL Runner (Yayahajdar/nba)",
    codeSnippet: `@app.api_route("/run-etl", methods=["POST", "GET"])
def trigger(background_tasks: BackgroundTasks, _: bool = Depends(verify_api_key)):
    background_tasks.add_task(full_pipeline) # 5 Sources -> PG + MongoDB
    return {"status": "ETL started in background"}`
  },
  {
    id: "azure-ocr",
    category: "data",
    image: "assets/real-ocr-sales.png",
    lightBg: true,
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/ocr",
    repoLabel: "IA_projet/ocr",
    badge: "Azure Vision • OCR",
    year: "2024",
    stack: ["Microsoft Azure", "Vision API", "Python", "SQL"],
    title: {
      fr: "OCR Automatisé de Factures sur Azure",
      ar: "قراءة وأتمتة الفواتير عبر سحابة Azure",
      en: "Azure Cloud Invoice OCR & Analytics"
    },
    summary: {
      fr: "Extraction automatique de factures et QR codes sur Azure France Central avec détection de doublons et statistiques.",
      ar: "استخراج تلقائي لبيانات الفواتير ورموز QR على سحابة Azure مع كشف التكرار وتقارير المبيعات.",
      en: "Automated invoice & QR extraction hosted on Azure France Central with duplicate detection and sales reporting."
    },
    architecture: {
      fr: [
        "Déployé sur Azure (région francecentral) via Azure AI Computer Vision 4.0.",
        "Lecture structurée des factures, décodage QR (qr.py) et blocage des doublons (double.py).",
        "Persistance SQL et génération automatique de graphiques de ventes (extrait ci-dessus)."
      ],
      ar: [
        "منشور على سحابة Microsoft Azure (منطقة فرنسا) باستخدام Azure Computer Vision 4.0.",
        "قراءة مبالغ وأصناف الفواتير وفك رموز QR ومنع الفواتير المكررة تلقائياً.",
        "حفظ البيانات في SQL وتوليد رسوم إحصائية حقيقية لأعلى المبيعات والعملاء."
      ],
      en: [
        "Hosted on Azure France Central using Azure Computer Vision 4.0 Read API.",
        "Structured invoice parsing, QR decoding (qr.py), and duplicate prevention (double.py).",
        "Relational SQL storage powering real sales analytics charts."
      ]
    },
    codeTitle: "ocr/README.md — Azure Vision API (Yayahajdar/IA_projet/ocr)",
    codeSnippet: `RESOURCE_GROUP=ocr-goudot; LOCATION=francecentral
curl -s -H "Ocp-Apim-Subscription-Key: $VISION_KEY" \\
  "$VISION_ENDPOINT/computervision/imageanalysis:analyze?features=caption,read"`
  },
  {
    id: "nlp-vocal-cnn",
    category: "ai",
    image: "assets/real-nlp-wordcloud.png",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/IA_projet",
    repoLabel: "IA_projet (NLP • CNN)",
    badge: "NLP • Vocal • CNN",
    year: "2024",
    stack: ["XLM-RoBERTa", "Azure Speech", "Keras CNN", "Streamlit"],
    title: {
      fr: "Assistant Vocal NLP, Vision CNN & MOOC",
      ar: "المساعد الصوتي NLP والرؤية الحاسوبية CNN",
      en: "Voice NLP Assistant, Keras CNN & MOOC"
    },
    summary: {
      fr: "Projets Deep Learning : assistant vocal XLM-RoBERTa, 3 modèles CNN Keras (15 classes) et classification NLP.",
      ar: "حزمة تعلم عميق تضم مساعداً صوتياً بـ XLM-RoBERTa، و3 نماذج رؤية حاسوبية CNN، وتصنيف النصوص.",
      en: "Deep learning suite combining an XLM-RoBERTa French voice assistant, 3 Keras CNN vision models, and NLP classification."
    },
    architecture: {
      fr: [
        "Vocal-weather : reconnaissance vocale Azure Speech (fr-FR) + extraction d'entités HuggingFace XLM-RoBERTa.",
        "CNN Vision : comparaison en direct de 3 réseaux convolutifs Keras (15 classes) sous Streamlit.",
        "NLP & MOOC : filtrage anti-spam (5 572 messages) et prédiction de réussite d'apprenants sous Docker."
      ],
      ar: [
        "Vocal-weather: تعرف صوتي بالفرنسية عبر Azure Speech واستخراج المدن بنموذج XLM-RoBERTa.",
        "CNN Vision: مقارنة 3 نماذج شبكات عصبية التفافية (Keras) لتصنيف 15 فئة عبر Streamlit.",
        "NLP & MOOC: تحليل النصوص وكشف الرسائل المزعجة (5,572 رسالة) وتوقع إتمام الدورات."
      ],
      en: [
        "Vocal-weather: Azure Speech-to-Text (fr-FR) paired with HuggingFace XLM-RoBERTa NER.",
        "CNN Vision: live Streamlit benchmarking of 3 custom Keras CNN models (15 classes).",
        "NLP & MOOC: spam classification across 5,572 messages and Dockerized learner completion forecasting."
      ]
    },
    codeTitle: "IA_projet — XLM-RoBERTa NER & Keras CNN",
    codeSnippet: `ner = pipeline("ner", model="xlm-roberta-large-finetuned-conll03-english")
# + 3 modèles CNN Keras déployés sous Streamlit (CNN/web.py)`
  }
];
