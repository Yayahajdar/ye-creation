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
    badge: {"fr": "AutoML • Live App", "ar": "تطبيق للتنبؤ بالبيانات", "en": "AutoML • Live app"},
    year: "2025",
    stack: ["Django", "Scikit-learn", "MLflow", "Docker"],
    title: {
      fr: "Prévoir les tendances d’un fichier CSV",
      ar: "توقّع الاتجاهات من ملف CSV",
      en: "Forecast trends from a CSV"
    },
    summary: {
      fr: "Des données incomplètes ? AutoML repère les valeurs manquantes et compare plusieurs modèles pour vous aider à choisir une prévision.",
      ar: "بيانات ناقصة؟ يكشف AutoML الخانات الفارغة ويقارن النماذج لتسهيل اختيار التوقع الأنسب.",
      en: "Missing data? AutoML flags gaps and compares models so you can choose a forecast."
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
    badge: {"fr": "Data • RGPD", "ar": "بيانات وحماية الخصوصية", "en": "Data • GDPR"},
    year: "2025",
    stack: ["FastAPI", "PostgreSQL", "MongoDB"],
    title: {
      fr: "Réunir cinq sources de données",
      ar: "تجميع خمسة مصادر بيانات",
      en: "Combine five data sources"
    },
    summary: {
      fr: "Les chiffres sont dispersés. Un traitement automatique les regroupe et vérifie leur cohérence pour faciliter les analyses.",
      ar: "تتوزع الأرقام على عدة ملفات. تجمعها الأداة وتتحقق من اتساقها لتسهيل التحليل.",
      en: "Figures are scattered across files. The tool brings them together and checks consistency for easier analysis."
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
    badge: {"fr": "Prototype • IoT", "ar": "نموذج أولي لإنترنت الأشياء", "en": "Prototype • IoT"},
    year: "2026",
    stack: ["Flask", "MQTT", "Random Forest"],
    title: {
      fr: "Anticiper la température à la maison",
      ar: "توقّع حرارة المنزل",
      en: "Predict indoor temperature"
    },
    summary: {
      fr: "Pour prévoir les variations de température, ce prototype utilise les relevés des capteurs et affiche une estimation avant de régler le chauffage.",
      ar: "يستخدم هذا النموذج الأولي قراءات الحساسات لتقدير حرارة المنزل قبل ضبط التدفئة.",
      en: "To help plan heating, this prototype uses sensor readings to estimate indoor temperature."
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
    codeTitle: "SmartHome — Flask · MQTT · Random Forest",
    codeSnippet: `# Prototype expérimental (Yayahajdar/smartlast)
from models.ml_model import TemperaturePredictor   # Random Forest
# Collecte des mesures capteurs & estimation thermique sous Flask`
  },
  {
    id: "webfloox",
    category: "web",
    image: "assets/real-webfloox-ui.jpg",
    lightBg: false,
    repoUrl: "https://github.com/Yayahajdar/IA_projet/tree/main/webfloox",
    repoLabel: "IA_projet/webfloox",
    badge: {"fr": "Application Web", "ar": "تطبيق ويب", "en": "Web application"},
    year: "2024",
    stack: ["Python", "SQL", "Scikit-learn", "HTML/CSS"],
    title: {
      fr: "Trouver un film à votre goût",
      ar: "اعثر على فيلم يناسبك",
      en: "Find a film you’ll enjoy"
    },
    summary: {
      fr: "En panne d’inspiration ? Recherchez un film que vous aimez et gardez les suggestions similaires dans vos favoris.",
      ar: "تحتار ماذا تشاهد؟ ابحث عن فيلم تحبه واحفظ الأفلام المشابهة في المفضلة.",
      en: "Unsure what to watch? Search for a favourite film and save similar suggestions for later."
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
    codeTitle: "Webfloox (Yayahajdar/IA_projet/webfloox)",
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
    badge: {"fr": "Prototype • OCR", "ar": "نموذج أولي لقراءة المستندات", "en": "Prototype • OCR"},
    year: "2024",
    stack: ["Python", "Azure Vision", "SQL"],
    title: {
      fr: "Lire les factures automatiquement",
      ar: "قراءة الفواتير تلقائيًا",
      en: "Read invoices automatically"
    },
    summary: {
      fr: "La saisie manuelle prend du temps. Ce prototype extrait les montants et les codes QR des factures scannées pour limiter la ressaisie.",
      ar: "يستغرق إدخال بيانات الفواتير يدويًا وقتًا. يستخرج النموذج المبالغ ورموز QR من الصور لتقليل الإدخال اليدوي.",
      en: "Manual entry takes time. This prototype reads amounts and QR codes from scanned invoices to reduce retyping."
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
    badge: {"fr": "Prototypes IA", "ar": "نماذج أولية للذكاء الاصطناعي", "en": "AI prototypes"},
    year: "2024",
    stack: ["Python", "Azure Speech", "XLM-RoBERTa", "Keras"],
    title: {
      fr: "Demander la météo ou trier des images",
      ar: "الاستعلام الصوتي عن الطقس وفرز الصور",
      en: "Ask about weather or sort images"
    },
    summary: {
      fr: "Deux prototypes pour éviter la saisie et le tri manuel. Dictez une ville pour obtenir la météo ou laissez un modèle classer vos images.",
      ar: "نموذجان لتقليل الكتابة والفرز اليدوي. انطق اسم المدينة لمعرفة الطقس أو استخدم نموذجًا لتصنيف صورك.",
      en: "Two prototypes save typing and sorting. Say a city name for a forecast or use a model to classify images."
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
    codeTitle: "NLP / CNN — Azure Speech · XLM-RoBERTa · Keras",
    codeSnippet: `ner = pipeline("ner", model="xlm-roberta-large-finetuned-conll03-english")
# + Interface Streamlit de comparaison de 3 modèles CNN Keras (CNN/web.py)`
  }
];
