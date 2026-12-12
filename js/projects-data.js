// 6 Unique, Non-Duplicated Real Projects with Authentic Screenshots & Diagrams from https://github.com/Yayahajdar
window.YE_PROJECTS = [
  {
    id: "automl",
    category: "ai",
    featured: true,
    image: "assets/real-automl-ui.jpg",
    lightBg: false,
    visualSource: "Capture réelle : CSV Analyzer (AutoML Live)",
    liveUrl: "https://automl-oakp.onrender.com/",
    repoUrl: "https://github.com/Yayahajdar/automl",
    repoLabel: "Yayahajdar/automl",
    badge: "App Live • Django • AutoML • MLflow",
    year: "2025",
    stack: ["Python", "Django", "DRF", "Scikit-learn", "MLflow", "Pandas", "Docker", "Nginx"],
    metrics: [
      { value: "Suggestions IA", label: { fr: "Nettoyage & EDA automatisés", ar: "تنظيف وتحليل ذكي لملفات CSV", en: "Smart CSV Cleaning & EDA" } },
      { value: "MLflow", label: { fr: "Monitoring & suivi modèles", ar: "مراقبة وتتبع النماذج", en: "Monitoring & Model Tracking" } },
      { value: "Live App", label: { fr: "Déployé sur Render", ar: "تطبيق حي منشور على Render", en: "Live on Render Cloud" } }
    ],
    title: {
      fr: "CSV Analyzer & Plateforme Web AutoML (Application Live)",
      ar: "منصة CSV Analyzer وAutoML للتعلم الآلي الآلي (تطبيق مباشر)",
      en: "CSV Analyzer & AutoML Web Platform (Live App)"
    },
    summary: {
      fr: "Application web complète déployée en ligne (Django + DRF + MLflow) permettant d'importer des fichiers CSV, détecter cellules vides et doublons, nettoyer les données en un clic, visualiser les statistiques et entraîner automatiquement des modèles ML.",
      ar: "تطبيق ويب متكامل ومنشور مباشرةً (Django + DRF + MLflow) يتيح رفع ملفات CSV، كشف الخلايا الفارغة والصفوف المكررة، تنظيف البيانات بضغطة زر، عرض الإحصائيات والرسوم البيانية، وتدريب نماذج التعلم الآلي تلقائياً.",
      en: "Live full-stack Django & DRF web application allowing users to upload CSV files, inspect missing values and duplicates, clean datasets with AI suggestions, visualize distributions, and train MLflow-tracked models."
    },
    architecture: {
      fr: [
        "Interface CSV Analyzer (capture réelle ci-dessus) : résumé du fichier, détection des lignes dupliquées, onglets Données, Statistiques, Visualisations, Historique et Monitoring.",
        "Actions IA intégrées : Suggestions IA, Nettoyer les données (data_cleaning_model.pkl), Entraîner le modèle ML et exportation multi-formats.",
        "Suivi des expériences MLflow (mlflow_utils.py), API REST DRF et déploiement conteneurisé Docker / Gunicorn / Nginx."
      ],
      ar: [
        "واجهة CSV Analyzer الفعلية (الصورة الحقيقية أعلاه): ملخص فوري للبيانات، كشف القيم المفقودة والصفوف المكررة، وتبويبات الإحصائيات والرسوم والمراقبة.",
        "أزرار ذكية مدمجة: اقتراحات الذكاء الاصطناعي، تنظيف البيانات آلياً، تدريب نموذج التعلم الآلي، وتصدير النتائج.",
        "تتبع كامل للتجارب عبر MLflow مع واجهة برمجية DRF ونشر جاهز عبر Docker وRender."
      ],
      en: [
        "CSV Analyzer UI (authentic screenshot above): instant file audit, duplicate row detection, Statistics, Visualizations, History, and Monitoring tabs.",
        "One-click AI actions: AI Suggestions, Data Cleaning (data_cleaning_model.pkl), Automated ML Model Training, and Export.",
        "Full MLflow experiment tracking (mlflow_utils.py), DRF API endpoints, and Docker / Render deployment."
      ]
    },
    codeTitle: "csv_processor / Architecture Django + MLflow (Yayahajdar/automl)",
    codeSnippet: `# Structure réelle du projet Yayahajdar/automl (Live: automl-oakp.onrender.com)
csv_analyzer/          # Configuration Django, WSGI/ASGI & routage
csv_processor/         # Cœur métier CSV Analyzer & AutoML
 ├── models.py         # Schémas BDD des datasets CSV & modèles entraînés
 ├── serializers.py    # Sérialisation JSON/DRF pour l'API prédictive
 ├── mlflow_utils.py   # Tracking d'expériences, métriques & registre MLflow
 └── views.py          # Suggestions IA, nettoyage, EDA & entraînement ML`
  },
  {
    id: "webfloox",
    category: "web",
    featured: true,
    image: "assets/real-webfloox-ui.jpg",
    lightBg: false,
    visualSource: "Capture réelle : Webfloox (Recommandation IA)",
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/Webfloox",
    repoLabel: "Yayahajdar/IA_projet (Webfloox & Netfloox)",
    badge: "Plateforme Web • Recommandation IA",
    year: "2024",
    stack: ["Python", "Machine Learning", "Recommender System", "Streamlit / Web UI", "SQL", "HTML5 / CSS3"],
    metrics: [
      { value: "RecSys IA", label: { fr: "Recommandation personnalisée", ar: "محرك توصيات أفلام ذكي", en: "Personalized AI RecSys" } },
      { value: "Auth + Fav", label: { fr: "Comptes utilisateurs & favoris", ar: "حسابات مستخدمين ومفضلة", en: "User Accounts & Favorites" } },
      { value: "8 Tables SQL", label: { fr: "Base relationnelle cinéma", ar: "قاعدة بيانات علائقية متكاملة", en: "Relational Movie Database" } }
    ],
    title: {
      fr: "Webfloox & Netfloox — Plateforme Cinéma & Moteur de Recommandation IA",
      ar: "منصة Webfloox وNetfloox للأفلام ومحرك التوصيات بالذكاء الاصطناعي",
      en: "Webfloox & Netfloox — Movie Discovery Platform & AI Recommendation Engine"
    },
    summary: {
      fr: "Application web de découverte cinématographique dotée d'un moteur de recommandation IA par similarité, recherche instantanée de titres, gestion des comptes utilisateurs (Login/Logout), favoris et prédiction de popularité sur base SQL relationnelle.",
      ar: "منصة ويب حقيقية لاستكشاف الأفلام مزودة بمحرك توصيات بالذكاء الاصطناعي، بحث فوري عن العناوين، نظام تسجيل دخول وحفظ للمفضلة، وتوقع شعبية الأفلام اعتماداً على قاعدة بيانات علائقية.",
      en: "Real movie discovery web platform featuring an AI similarity recommendation engine, instant title search, user authentication (Login/Logout), favorites curation, and popularity forecasting backed by a relational SQL database."
    },
    architecture: {
      fr: [
        "Interface Webfloox en mode sombre (capture réelle ci-dessus) : recherche temps réel, recommandations visuelles personnalisées, dates de sortie et sélection de favoris.",
        "Moteur de recommandation IA (recommendations.ipynb) et prédiction de popularité (Netfloox/streamlit/algo_prediction.py).",
        "Modèle relationnel SQL normalisé à 8 tables (titleBasics, titlePrincipals, namesBasics, titleRatings, cast_by_title...)."
      ],
      ar: [
        "واجهة Webfloox الفعلية بالوضع الداكن (الصورة الحقيقية أعلاه): بحث فوري، بطاقات توصية مخصصة مع تواريخ العرض وزر المفضلة وتسجيل الدخول.",
        "خوارزميات توصية وتوقع شعبية الأفلام باستخدام التعلم الآلي (recommendations.ipynb وalgo_prediction.py).",
        "قاعدة بيانات علائقية مصممة من 8 جداول مترابطة لمعالجة بيانات الأفلام والممثلين والتقييمات."
      ],
      en: [
        "Dark-mode Webfloox interface (real screenshot above): instant search bar, personalized movie poster recommendations, release dates, and favorites.",
        "AI recommendation & popularity prediction pipelines (recommendations.ipynb & algo_prediction.py).",
        "Normalized 8-table SQL movie schema linking titles, principals, crew, ratings, and cast."
      ]
    },
    codeTitle: "Webfloox & Netfloox — Moteur de Recommandation IA (Yayahajdar/IA_projet)",
    codeSnippet: `# Composants réels dans Yayahajdar/IA_projet/Webfloox & Netfloox
Webfloox/recommendations.ipynb             # Algorithme de recommandation IA
Webfloox/test3.py                          # Backend & routage Webfloox
Netfloox/modèle relationnel de données.png # Base SQL relationnelle 8 tables
Netfloox/streamlit/pages/2_recommendation.py`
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
    chart_interval = db.Column(db.Integer, default=5)`
  },
  {
    id: "nba-etl",
    category: "data",
    featured: true,
    image: "assets/real-netfloox-schema.png",
    lightBg: false,
    visualSource: "Modélisation SQL réelle : Yayahajdar",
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
    id: "azure-ocr",
    category: "data",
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
    id: "nlp-vocal-cnn",
    category: "ai",
    featured: false,
    image: "assets/real-nlp-wordcloud.png",
    lightBg: false,
    visualSource: "Sortie NLP réelle : IA_projet/ham-spam/spamclass.ipynb",
    repoUrl: "https://github.com/Yayahajdar/IA_projet",
    repoLabel: "Yayahajdar/IA_projet (Vocal • NLP • CNN • MOOC)",
    badge: "Deep Learning • NLP • Azure Speech",
    year: "2024",
    stack: ["TensorFlow / Keras", "HuggingFace XLM-RoBERTa", "Azure Speech", "NLTK", "Streamlit", "Docker"],
    metrics: [
      { value: "XLM-RoBERTa", label: { fr: "Assistant vocal & NER multilingue", ar: "مساعد صوتي واستخراج كيانات NLP", en: "Voice Assistant & NER" } },
      { value: "3× CNN Keras", label: { fr: "Vision par ordinateur (15 classes)", ar: "رؤية حاسوبية لـ 15 فئة", en: "15-Class Computer Vision" } },
      { value: "MOOC & Spam", label: { fr: "Prédiction & analyse sentiments", ar: "تنبؤ وتصنيف نصوص ومشاعر", en: "Completion & Sentiment ML" } }
    ],
    title: {
      fr: "Suite Deep Learning : Assistant Vocal NLP, Vision CNN & Analytique MOOC",
      ar: "حزمة التعلم العميق: المساعد الصوتي NLP، الرؤية الحاسوبية CNN وتحليلات MOOC",
      en: "Deep Learning Suite: Voice NLP Assistant, Keras CNN Vision & MOOC Analytics"
    },
    summary: {
      fr: "Ensemble complet de projets d'IA de l'École IA Microsoft : assistant vocal français (Azure Speech + HuggingFace XLM-RoBERTa), 3 réseaux convolutifs CNN TensorFlow/Keras (15 classes), filtrage anti-spam NLP (5 572 messages) et prédiction de complétion MOOC sous Docker.",
      ar: "مجموعة متكاملة من مشاريع الذكاء الاصطناعي (مدرسة Microsoft للذكاء الاصطناعي): مساعد صوتي بالفرنسية (Azure Speech + XLM-RoBERTa)، ثلاث شبكات عصبية التفافية CNN لتصنيف 15 فئة، مصنف NLP لتحليل النصوص، وتوقع إتمام دورات MOOC عبر Docker.",
      en: "Comprehensive Microsoft AI School portfolio: French voice assistant (Azure Speech + HuggingFace XLM-RoBERTa NER), 3 Keras CNN vision models (15 classes), NLP spam classifier across 5,572 messages, and Dockerized MOOC learner completion forecasting."
    },
    architecture: {
      fr: [
        "Vocal-weather : transcription vocale Azure SpeechSDK (fr-FR) + extraction de villes par Transformer xlm-roberta-large-finetuned-conll03.",
        "CNN Computer Vision : inférence comparative en direct de 3 modèles Keras (.h5) dans une application Streamlit (CNN/web.py).",
        "NLP & MOOC : analyse fréquentielle WordCloud (sortie réelle ci-dessus), détection anti-spam et Random Forest Regressor de suivi d'apprenants."
      ],
      ar: [
        "Vocal-weather: تعرف صوتي بالفرنسية عبر Azure SpeechSDK مع استخراج أسماء المدن بنموذج XLM-RoBERTa وتحديد الإحداثيات.",
        "CNN Vision: مقارنة فورية بين 3 نماذج شبكات عصبية عميقة بـ TensorFlow/Keras عبر واجهة Streamlit.",
        "NLP & MOOC: تحليل تردد الكلمات (المخرج الحقيقي أعلاه)، كشف الرسائل المزعجة، وتوقع إتمام المتدربين للدورات."
      ],
      en: [
        "Vocal-weather: real-time French Azure SpeechSDK transcription + XLM-RoBERTa Large NER city extraction.",
        "CNN Computer Vision: live Streamlit benchmarking of 3 custom TensorFlow/Keras (.h5) vision models.",
        "NLP & MOOC: lexical WordCloud mining (real notebook output above), spam classification, and learner completion forecasting."
      ]
    },
    codeTitle: "IA_projet — Azure Speech + XLM-RoBERTa NER & Keras CNN",
    codeSnippet: `def extract_city(text):
    ner = pipeline("ner", model="xlm-roberta-large-finetuned-conll03-english", aggregation_strategy="simple")
    return [e["word"] for e in ner(text)]

def predict_cnn(uploaded_img, keras_model):
    arr = np.expand_dims(image.img_to_array(image.load_img(uploaded_img, target_size=(128, 128))), 0) / 255.0
    return CLASS_LABELS[np.argmax(keras_model.predict(arr), axis=1)[0]]`
  }
];
