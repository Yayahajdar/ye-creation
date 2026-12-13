// 6 Unique Real Projects — Outcome-first titles & honest prototype markers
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
      fr: "AutoML",
      ar: "AutoML — تنظيف CSV والنماذج التنبؤية",
      en: "AutoML"
    },
    summary: {
      fr: "Nettoyer un fichier CSV et tester plusieurs modèles de prévision, sans écrire de code.",
      ar: "تنظيف ملفات CSV واختبار عدة نماذج تنبؤية مباشرة من المتصفح، دون كتابة كود.",
      en: "Clean a CSV file and benchmark multiple forecasting models without writing code."
    },
    architecture: {
      fr: [
        "Import CSV avec détection immédiate des cellules vides et des lignes dupliquées.",
        "Nettoyage assisté et comparaison de plusieurs modèles Scikit-learn en quelques clics.",
        "Suivi des essais avec MLflow et déploiement en ligne via Docker."
      ],
      ar: [
        "رفع ملفات CSV مع كشف فوري للخلايا الفارغة والصفوف المكررة.",
        "تنظيف تلقائي للبيانات ومقارنة عدة نماذج Scikit-learn ببضع نقرات.",
        "تتبع التجارب عبر MLflow ونشر حي عبر Docker."
      ],
      en: [
        "CSV upload with instant missing-cell and duplicate-row detection.",
        "Guided data cleaning and comparison of Scikit-learn models in a few clicks.",
        "MLflow experiment tracking and live Docker deployment."
      ]
    },
    codeTitle: "csv_processor — Django · Scikit-learn · MLflow (Yayahajdar/automl)",
    codeSnippet: `# Application en ligne : https://automl-oakp.onrender.com/
csv_analyzer/          # Configuration Django & routage
csv_processor/         # Traitement CSV & modèles
 ├── models.py         # Fichiers importés & historiques
 ├── mlflow_utils.py   # Suivi des scores MLflow
 └── views.py          # Nettoyage CSV & comparaison de modèles`
  },
  {
    id: "nba-etl",
    category: "data",
    image: "assets/real-etl-pipeline.jpg",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/nba",
    repoLabel: "Yayahajdar/nba",
    badge: "Data • RGPD",
    year: "2025",
    stack: ["FastAPI", "PostgreSQL", "MongoDB"],
    title: {
      fr: "Pipeline ETL",
      ar: "خط تجميع البيانات (Pipeline ETL)",
      en: "ETL Pipeline"
    },
    summary: {
      fr: "Rassembler 5 sources de données dans une base fiable, avec contrôle RGPD.",
      ar: "تجميع 5 مصادر بيانات مختلفة في قاعدة بيانات موحدة وموثوقة، مع فحص توافق RGPD.",
      en: "Consolidate 5 disparate data sources into a reliable database with GDPR checks."
    },
    architecture: {
      fr: [
        "Collecte depuis 5 sources : API REST, pages web (BeautifulSoup), fichiers CSV, SQL et lots volumineux.",
        "Nettoyage et harmonisation sous Pandas avant enregistrement dans PostgreSQL et MongoDB.",
        "Déclenchement via FastAPI protégé par clé API et script de vérification RGPD."
      ],
      ar: [
        "جمع البيانات من 5 مصادر: واجهات API، صفحات ويب، ملفات CSV، قواعد SQL وبيانات ضخمة.",
        "تنظيف وتوحيد الجداول عبر Pandas ثم حفظها في PostgreSQL وMongoDB.",
        "تشغيل عبر واجهة FastAPI محمية بمفتاح وصول مع فحص توافق RGPD."
      ],
      en: [
        "Collection across 5 sources: REST API, web scraping, CSV files, SQL, and bulk datasets.",
        "Pandas normalization with dual storage in PostgreSQL and MongoDB.",
        "API-key protected FastAPI runner and automated GDPR verification script."
      ]
    },
    codeTitle: "main.py — FastAPI · PostgreSQL · MongoDB (Yayahajdar/nba)",
    codeSnippet: `@app.api_route("/run-etl", methods=["POST", "GET"])
def trigger(background_tasks: BackgroundTasks, _: bool = Depends(verify_api_key)):
    background_tasks.add_task(full_pipeline) # 5 sources -> PostgreSQL + MongoDB
    return {"status": "ETL started in background"}`
  },
  {
    id: "smartlast",
    category: "web",
    image: "assets/real-smartlast-arch.png",
    lightBg: true,
    repoUrl: "https://github.com/Yayahajdar/smartlast",
    repoLabel: "Yayahajdar/smartlast",
    badge: "Prototype • IoT",
    year: "2026",
    stack: ["Flask", "MQTT", "Random Forest"],
    title: {
      fr: "Maison connectée (Prototype)",
      ar: "المنزل المتصل (نموذج أولي Prototype)",
      en: "Connected Home (Prototype)"
    },
    summary: {
      fr: "Prototype qui prédit la température intérieure à partir des capteurs.",
      ar: "نموذج أولي (Prototype) يتنبأ بدرجة الحرارة الداخلية انطلاقاً من قراءات الحساسات.",
      en: "Prototype that predicts indoor temperature from room sensor readings."
    },
    architecture: {
      fr: [
        "Prototype en cours d'évolution reliant des capteurs domotiques (MQTT / Jeedom) à une interface Flask.",
        "Historisation des mesures de température et d'humidité pour visualiser la consommation.",
        "Modèle Random Forest expérimental estimant l'évolution de la température intérieure."
      ],
      ar: [
        "نموذج أولي (Prototype) قيد التطوير يربط حساسات المنزل (MQTT / Jeedom) بواجهة Flask.",
        "تسجيل قراءات الحرارة والرطوبة لعرض تغيرات الاستهلاك.",
        "نموذج Random Forest تجريبي لتقدير درجة الحرارة الداخلية."
      ],
      en: [
        "Work-in-progress prototype connecting home sensors (MQTT / Jeedom) to a Flask dashboard.",
        "Sensor history logging for indoor temperature and energy visualization.",
        "Experimental Random Forest model estimating indoor temperature shifts."
      ]
    },
    codeTitle: "Prototype Maison connectée — Flask · MQTT · Random Forest",
    codeSnippet: `# Prototype expérimental (Yayahajdar/smartlast)
from models.ml_model import TemperaturePredictor   # Random Forest
# Collecte des mesures capteurs & estimation thermique sous Flask`
  },
  {
    id: "webfloox",
    category: "web",
    image: "assets/real-webfloox-ui.jpg",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/Webfloox",
    repoLabel: "IA_projet/Webfloox",
    badge: "Application Web",
    year: "2024",
    stack: ["Python", "SQL", "Scikit-learn", "HTML/CSS"],
    title: {
      fr: "Webfloox — Suggestions de films",
      ar: "Webfloox — البحث واقتراح الأفلام المتشابهة",
      en: "Webfloox — Movie Search & Suggestions"
    },
    summary: {
      fr: "Rechercher un film et obtenir des recommandations similaires avec gestion de favoris.",
      ar: "البحث عن أي فيلم والحصول على اقتراحات مشابهة مع حساب مستخدم وقائمة مفضلة.",
      en: "Search movies and get similarity-based suggestions with user login and favorites."
    },
    architecture: {
      fr: [
        "Interface web avec recherche rapide, fiches films, connexion utilisateur et liste de favoris.",
        "Calcul de proximité entre films pour proposer des titres proches des goûts de l'utilisateur.",
        "Base de données relationnelle SQL structurée en 8 tables."
      ],
      ar: [
        "واجهة ويب تضم بحثاً سريعاً، بطاقات أفلام، تسجيل دخول وقائمة مفضلة.",
        "خوارزمية تشابه لاقتراح أفلام قريبة من اختيارات المستخدم.",
        "قاعدة بيانات SQL علائقية منظمة في 8 جداول."
      ],
      en: [
        "Web interface featuring instant search, movie cards, user login, and favorites.",
        "Similarity model recommending titles aligned with user selections.",
        "Relational SQL database structured across 8 normalized tables."
      ]
    },
    codeTitle: "Webfloox (Yayahajdar/IA_projet/Webfloox)",
    codeSnippet: `Webfloox/recommendations.ipynb             # Calcul de similarité entre films
Webfloox/test3.py                          # Application web & favoris
Netfloox/modèle relationnel de données.png # Base SQL à 8 tables`
  },
  {
    id: "azure-ocr",
    category: "data",
    image: "assets/real-ocr-invoice.jpg",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/ocr",
    repoLabel: "IA_projet/ocr",
    badge: "Prototype • OCR",
    year: "2024",
    stack: ["Python", "Azure Vision", "SQL"],
    title: {
      fr: "Lecture automatique de factures (OCR)",
      ar: "قراءة الفواتير تلقائياً (OCR)",
      en: "Automated Invoice Reader (OCR)"
    },
    summary: {
      fr: "Extraire montants et QR codes de factures scannées sans ressaisie manuelle.",
      ar: "استخراج المبالغ ورموز QR من الفواتير الممسوحة ضوئياً دون إعادة إدخال يدوي.",
      en: "Extract totals and QR codes from scanned invoices without manual data entry."
    },
    architecture: {
      fr: [
        "Envoi d'images de factures vers l'API Azure Computer Vision pour lire le texte imprimé.",
        "Décodage du QR code et contrôle simple pour signaler les factures en doublon.",
        "Enregistrement en base SQL et graphiques récapitulatifs des ventes."
      ],
      ar: [
        "قراءة نصوص الفواتير آلياً عبر خدمة Azure Computer Vision.",
        "فك رموز QR مع فحص يمنع إدخال الفاتورة نفسها مرتين.",
        "حفظ النتائج في قاعدة SQL وتوليد رسوم ملخصة للمبيعات."
      ],
      en: [
        "Reads printed invoice fields via Azure Computer Vision API.",
        "Decodes QR codes and flags duplicate invoice numbers.",
        "Saves structured rows to SQL and plots summary sales charts."
      ]
    },
    codeTitle: "ocr — Python · Azure Vision · SQL (Yayahajdar/IA_projet/ocr)",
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
    repoLabel: "IA_projet (Vocal • CNN)",
    badge: "Prototypes IA",
    year: "2024",
    stack: ["Python", "Azure Speech", "XLM-RoBERTa", "Keras"],
    title: {
      fr: "Requête météo vocale & tri d'images (Prototypes)",
      ar: "استعلام صوتي وتصنيف صور (نماذج أولية)",
      en: "Voice Weather Query & Image Sorting (Prototypes)"
    },
    summary: {
      fr: "Prototypes de formation : dicter une ville à la voix pour afficher la météo et classer des images.",
      ar: "نماذج تطبيقية: نطق اسم المدينة صوتياً لعرض الطقس، وتصنيف الصور والرسائل النصية.",
      en: "Training prototypes: speak a city name aloud to fetch weather, plus image and text sorting."
    },
    architecture: {
      fr: [
        "Prototype vocal : transcription Azure Speech en français puis repérage de la ville avec XLM-RoBERTa.",
        "Prototype vision : test et comparaison de 3 réseaux Keras (CNN) sur 15 catégories d'images sous Streamlit.",
        "Prototype texte : détection de messages indésirables (spam) sur un jeu de 5 572 messages."
      ],
      ar: [
        "نموذج صوتي: تحويل الكلام إلى نص بالفرنسية عبر Azure Speech وتحديد اسم المدينة بـ XLM-RoBERTa.",
        "نموذج رؤية حاسوبية: مقارنة 3 شبكات Keras CNN لتصنيف 15 فئة صور عبر Streamlit.",
        "نموذج نصوص: فرز الرسائل المزعجة (Spam) على مجموعة من 5,572 رسالة."
      ],
      en: [
        "Voice prototype: French speech-to-text with Azure Speech and city detection via XLM-RoBERTa.",
        "Vision prototype: Streamlit app comparing 3 Keras CNN models across 15 image categories.",
        "Text prototype: spam detection model evaluated on 5,572 messages."
      ]
    },
    codeTitle: "Prototypes IA — Azure Speech · XLM-RoBERTa · Keras",
    codeSnippet: `ner = pipeline("ner", model="xlm-roberta-large-finetuned-conll03-english")
# + Interface Streamlit de comparaison de 3 modèles CNN Keras (CNN/web.py)`
  }
];
