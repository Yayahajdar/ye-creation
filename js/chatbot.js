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
      .replace(/[^a-z0-9\u0600-\u06FF\s+#/-]/g, " ")
      .replace(/(^|\s)ال(?=[\u0600-\u06FF]{3,})/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }

  function detectQueryLanguage(rawText) {
    if (/[\u0600-\u06FF]/.test(rawText)) return "ar";
    const norm = " " + normalizeText(rawText) + " ";
    const enHits = (norm.match(/\b(what|how|who|where|when|why|tell|about|price|cost|quote|services|projects|founder|contact|hello|hi|can|you|build|make|website|store|time|long|support|host|domain|skills|stack|available|hire)\b/g) || []).length;
    const frHits = (norm.match(/\b(quels|quel|quelle|comment|qui|ou|quand|pourquoi|parlez|tarif|prix|devis|bonjour|salut|vos|votre|faites|proposez|entreprise|site|temps|delai|hebergement|domaine|maintenance|boutique|disponible|competences|formation|merci)\b/g) || []).length;
    if (enHits > frHits && enHits > 0) return "en";
    if (frHits > enHits && frHits > 0) return "fr";
    return window.YE_CURRENT_LANG || document.documentElement.lang || "fr";
  }

  const INTENTS = [
    {
      id: "greeting",
      weight: 1,
      keywords: ["bonjour", "salut", "bonsoir", "coucou", "hello", "hi", "hey", "مرحبا", "اهلا", "هلا", "السلام", "صباح", "مساء", "سلام"],
      reply: {
        fr: "Bonjour ! Je suis l'assistant de **YE Creation** (Ahmed Yahya Haj Darwish, studio indépendant à Blois). Posez-moi vos questions sur la **création de sites web**, **AutoML**, les **délais**, le **fonctionnement**, le **CV** ou un **premier échange gratuit**.",
        ar: "أهلاً بك! أنا مساعد **YE Creation** (أحمد يحيى حاج درويش، استوديو مستقل في بلوا). اسألني عن **تصميم المواقع**، **AutoML**، **المدة وخطوات العمل**، **الاستضافة والملكية**، **السيرة الذاتية** أو حجز **اللقاء الأول المجاني**.",
        en: "Hello! I'm the assistant for **YE Creation** (Ahmed Yahya Haj Darwish, independent studio in Blois, France). Ask me about **custom websites**, **AutoML**, **timelines**, **hosting & ownership**, **CV**, or booking a **free intro call**."
      },
      actions: [
        { href: "#services", label: { fr: "⚡ Voir les offres", ar: "⚡ استعراض العروض", en: "⚡ Explore Services" } },
        { href: "#contact", label: { fr: "✉️ Premier échange gratuit", ar: "✉️ لقاء أول مجاني", en: "✉️ Free Intro Call" } }
      ]
    },
    {
      id: "services",
      weight: 2,
      keywords: ["service", "services", "offre", "offres", "domaine", "proposez", "faites", "site", "sites", "vitrine", "web", "application", "outil", "خدمه", "خدمات", "تقدم", "تقدمون", "تعمل", "تشتغل", "مجالات", "تصميم", "تطوير", "موقع", "مواقع", "تطبيق", "ايش بتعمل"],
      reply: {
        fr: "Je crée :\n• **Des sites web sur mesure** (vitrine, présentation, outil métier) rapides et lisibles sur mobile.\n• **AutoML** : nettoyer un fichier CSV/Excel et tester plusieurs modèles de prévision sans écrire de code.\n• **Des outils de traitement de données (ETL)** : rassembler plusieurs sources dans une base fiable avec contrôle RGPD.\n• **Des prototypes d'IA** (lecture de factures OCR, requête vocale, prototype maison connectée).",
        ar: "أصمم وأطور:\n• **مواقع ويب مخصصة** (تعريفية أو تطبيقات أعمال) سريعة ومريحة على الهاتف.\n• **AutoML**: تنظيف ملفات CSV/Excel واختبار عدة نماذج تنبؤية دون كتابة كود.\n• **أدوات معالجة وتجميع البيانات (ETL)** في قاعدة بيانات موثوقة مع توافق RGPD.\n• **نماذج أولية للذكاء الاصطناعي** (قراءة الفواتير OCR، الاستعلام الصوتي، ونموذج المنزل المتصل).",
        en: "I build:\n• **Custom websites** and business web apps that are fast and mobile-friendly.\n• **AutoML**: clean CSV/Excel files and test multiple forecasting models without writing code.\n• **Data processing pipelines (ETL)**: unify multiple data sources into a reliable database with GDPR checks.\n• **AI prototypes** (invoice OCR, voice queries, connected-home thermal prototype)."
      },
      actions: [
        { href: "#services", label: { fr: "Découvrir les offres", ar: "استعراض العروض", en: "Explore Services" } },
        { href: "#contact", label: { fr: "Discuter de mon projet", ar: "ناقش مشروعك", en: "Discuss My Project" } }
      ]
    },
    {
      id: "redesign",
      weight: 3,
      keywords: ["refonte", "moderniser", "ancien site", "deja un site", "ameliorer", "lent", "wordpress", "wix", "redesign", "existing site", "slow", "تحديث موقع", "تطوير موقع قديم", "موقع قديم", "اعاده تصميم", "بطيء", "ووردبريس"],
      reply: {
        fr: "Oui, je réalise aussi la **refonte de sites existants** : design plus moderne, affichage mobile soigné, chargement plus rapide, conformité **RGPD** et structure claire pour générer plus de contacts — tout en conservant votre nom de domaine.",
        ar: "نعم، أعمل أيضاً على **إعادة تصميم وتحديث المواقع القائمة**: مظهر عصري، تجربة مريحة على الجوال، سرعة تحميل أعلى، توافق مع **RGPD**، وتحسين واضح لتسهيل تواصل العملاء مع الاحتفاظ بنطاقك الحالي.",
        en: "Yes — I also handle **website redesigns**: modern UI, mobile responsiveness, faster load times, **GDPR** compliance, and clearer conversion paths while keeping your existing domain."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Parler de ma refonte", ar: "✉️ ناقش تحديث موقعك", en: "✉️ Discuss a Redesign" } }
      ]
    },
    {
      id: "ecommerce_booking",
      weight: 3,
      keywords: ["ecommerce", "e-commerce", "boutique", "vendre", "vente", "paiement", "stripe", "panier", "reservation", "rendez-vous", "agenda", "calendrier", "booking", "shop", "store", "متجر", "بيع", "دفع", "حجز", "مواعيد"],
      reply: {
        fr: "Selon votre activité, je peux intégrer un **système de prise de rendez-vous / réservation en ligne**, un **catalogue produits** ou un **paiement sécurisé** (ex. Stripe) sur un site léger et simple à administrer au quotidien.",
        ar: "بحسب طبيعة نشاطك، يمكن دمج **نظام حجز مواعيد أونلاين**، أو **كتالوج منتجات**، أو **بوابة دفع إلكتروني آمنة** (مثل Stripe) ضمن موقع خفيف وسهل الإدارة اليومية.",
        en: "Depending on your business, I can integrate **online booking/appointments**, a **product catalog**, or **secure checkout** (e.g. Stripe) in a clean, easy-to-manage web app."
      },
      actions: [
        { href: "#contact", label: { fr: "📝 Décrire mon besoin", ar: "📝 صف مشروعك", en: "📝 Describe My Need" } }
      ]
    },
    {
      id: "seo_performance",
      weight: 3,
      keywords: ["seo", "google", "referencement", "visibilite", "visible", "vitesse", "rapide", "performance", "mobile", "responsive", "جوجل", "غوغل", "محركات البحث", "سيو", "سرعه", "جوال", "موبايل"],
      reply: {
        fr: "Chaque site est conçu **mobile-first**, léger et optimisé pour le **référencement local (SEO)** : structure HTML sémantique, balises méta propres, chargement rapide et lisibilité soignée sur smartphone comme sur ordinateur.",
        ar: "يُبنى كل موقع بأسلوب **Mobile-First** وبنية نظيفة مهيأة لـ **محركات البحث (SEO المحلي)**: أكواد خفيفة، سرعة تحميل عالية، وعرض مريح على الهاتف والحاسوب.",
        en: "Every site is built **mobile-first** with clean semantic HTML, fast loading, proper metadata, and **local SEO** foundations so clients find you easily on desktop and mobile."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Lancer mon site", ar: "✉️ ابدأ موقعك", en: "✉️ Start My Site" } }
      ]
    },
    {
      id: "hosting_domain",
      weight: 3,
      keywords: ["hebergement", "heberger", "domaine", "nom de domaine", "serveur", "ssl", "https", "mail pro", "email professionnel", "hosting", "domain", "server", "استضافه", "دومين", "نطاق", "سيرفر", "بريد رسمي"],
      reply: {
        fr: "Je vous accompagne pour choisir et configurer votre **nom de domaine** (ex. `.fr` / `.com`), votre **hébergement HTTPS sécurisé** (OVH, Netlify, Render, Azure ou Docker selon le projet) et votre **adresse email professionnelle**. Tout reste enregistré à votre nom.",
        ar: "أساعدك في اختيار وربط **اسم النطاق (Domain)** مثل `.fr` أو `.com`، و**الاستضافة المؤمّنة بـ HTTPS** (عبر OVH أو Netlify أو Render أو Azure أو Docker بحسب المشروع) مع **بريد إلكتروني مهني**، ويكون كل شيء مسجلاً باسمك بالكامل.",
        en: "I help you choose and set up your **domain name** (e.g. `.fr` / `.com`), **HTTPS hosting** (OVH, Netlify, Render, Azure, or Docker), and **professional email** — all registered directly under your own name."
      },
      actions: [
        { href: "#faq", label: { fr: "❓ Voir la FAQ", ar: "❓ الأسئلة الشائعة", en: "❓ View FAQ" } }
      ]
    },
    {
      id: "ownership_code",
      weight: 3,
      keywords: ["proprietaire", "propriete", "appartient", "code source", "droits", "licence", "owner", "ownership", "source code", "ملكيه", "ملكي", "الكود المصدري", "حقوق"],
      reply: {
        fr: "Vous êtes **propriétaire à 100%** dès la livraison : votre **nom de domaine**, votre **hébergement** et l'intégralité du **code source** livré vous appartiennent, sans aucun verrouillage ni abonnement caché.",
        ar: "تمتلك كل شيء **بنسبة 100%** فور التسليم: **اسم النطاق**، **الاستضافة**، و**الكود المصدري الكامل** تكون ملكاً خالصاً لك دون أي قيود أو اشتراكات مخفية.",
        en: "You have **100% ownership** upon delivery: your **domain**, **hosting**, and full **source code** belong entirely to you with zero lock-in."
      },
      actions: [
        { href: "#faq", label: { fr: "❓ Consulter la FAQ", ar: "❓ قراءة الأسئلة الشائعة", en: "❓ Read FAQ" } }
      ]
    },
    {
      id: "maintenance_support",
      weight: 3,
      keywords: ["maintenance", "suivi", "support", "apres", "mise a jour", "modifier", "modification", "bug", "depannage", "evolution", "update", "updates", "fix", "صيانه", "دعم", "تعديل", "تحديث", "بعد التسليم", "مشكله"],
      reply: {
        fr: "Après la mise en ligne, je reste joignable pour les **mises à jour, ajustements ou évolutions** dont vous avez besoin — soit ponctuellement à la demande, soit via un suivi simple défini ensemble.",
        ar: "بعد إطلاق الموقع، أبقى متاحاً لأي **تحديثات أو تعديلات أو تطويرات مستقبلية** تحتاجها — إما عند الطلب أو عبر متابعة دورية مرنة نتفق عليها.",
        en: "After launch, I remain available for **updates, adjustments, or new features** — either on-demand whenever you need them or through a simple follow-up arrangement."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Me contacter", ar: "✉️ تواصل معي", en: "✉️ Contact Me" } }
      ]
    },
    {
      id: "timeline_process",
      weight: 3,
      keywords: ["delai", "delais", "combien de temps", "duree", "etapes", "methode", "processus", "fonctionnement", "comment ca marche", "quand", "timeline", "how long", "process", "steps", "كم يستغرق", "مده", "وقت", "خطوات", "كيف نعمل", "شلون", "طريقة العمل"],
      reply: {
        fr: "Mon fonctionnement en 4 étapes simples :\n1. **Échange gratuit de 30 min** (à Blois ou en visio) pour clarifier votre objectif.\n2. **Devis détaillé & calendrier précis** validés avant tout démarrage.\n3. **Conception & points d'étape réguliers** pour valider chaque écran.\n4. **Mise en ligne sécurisée (HTTPS + RGPD)** et prise en main.\n\n*Les délais varient généralement de quelques jours (site vitrine) à quelques semaines (application ou outil sur mesure).*",
        ar: "طريقة العمل في 4 خطوات واضحة:\n1. **لقاء تمهيدي مجاني (30 دقيقة)** في بلوا أو عن بُعد لفهم احتياجك بدقة.\n2. **عرض سعر مفصل وجدول زمني واضح** قبل البدء.\n3. **تصميم وتطوير مع مراجعات منتظمة** خطوة بخطوة.\n4. **إطلاق مؤمّن (HTTPS + RGPD)** وتسليم كامل.\n\n*تتراوح المدة عادةً من بضعة أيام للمواقع التعريفية إلى بضعة أسابيع للتطبيقات والأدوات المخصصة.*",
        en: "My 4-step workflow:\n1. **Free 30-min discovery call** (in Blois or video) to clarify your goal.\n2. **Clear scope, tailored quote & schedule** approved before work starts.\n3. **Design & iterative builds** with regular previews.\n4. **Secure launch (HTTPS + GDPR)** and full handover.\n\n*Timelines range from a few days for a focused website to a few weeks for custom apps or data tools.*"
      },
      actions: [
        { href: "#contact", label: { fr: "📅 Planifier l'échange gratuit", ar: "📅 احجز اللقاء المجاني", en: "📅 Book Free Call" } }
      ]
    },
    {
      id: "solo_studio",
      weight: 3,
      keywords: ["seul", "agence", "equipe", "freelance", "independant", "interlocuteur", "agency", "team", "solo", "وكاله", "فريق", "شخص واحد", "مستقل", "مباشره"],
      reply: {
        fr: "**YE Creation** est un **studio indépendant** (entreprise individuelle) : vous travaillez **directement avec moi** (Ahmed Yahya Haj Darwish) du premier échange jusqu'à la mise en ligne, sans commercial ni sous-traitance.",
        ar: "**YE Creation** هو **استوديو مستقل** (مؤسسة فردية): تتعامل **معي مباشرةً** (أحمد يحيى حاج درويش) من أول مكالمة وحتى إطلاق المشروع، دون وسطاء أو تحويل لجهات أخرى.",
        en: "**YE Creation** is an **independent sole-proprietor studio**: you work **directly with me** (Ahmed Yahya Haj Darwish) from our first call through launch, with no middlemen."
      },
      actions: [
        { href: "#founder", label: { fr: "👤 En savoir plus sur moi", ar: "👤 تعرّف عليّ أكثر", en: "👤 About Me" } }
      ]
    },
    {
      id: "availability_hiring",
      weight: 3,
      keywords: ["disponible", "disponibilite", "mission", "recruter", "recrutement", "cdi", "cdd", "emploi", "poste", "stage", "alternance", "collaboration", "partenariat", "available", "hire", "hiring", "job", "متاح", "توظيف", "عمل", "شراكه", "تعاون", "متفرغ"],
      reply: {
        fr: "Je suis **actuellement disponible** pour de nouveaux projets clients (création web, outils data, prototypes IA) ainsi que pour des **missions freelance ou collaborations techniques** à Blois, en Centre-Val de Loire ou à distance. Vous pouvez consulter et télécharger mon **CV PDF** directement ici.",
        ar: "أنا **متاح حالياً** لاستقبال مشاريع جديدة (تطوير مواقع، أدوات بيانات، ونماذج ذكاء اصطناعي) وكذلك لـ **المهام المستقلة أو التعاون التقني** في بلوا وعموم فرنسا أو عن بُعد. يمكنك تحميل **السيرة الذاتية (PDF)** مباشرة من الزر أدناه.",
        en: "I am **currently available** for new client projects (websites, data tools, AI prototypes) as well as **freelance missions or technical collaborations** in Blois or remotely. You can download my **CV (PDF)** directly below."
      },
      actions: [
        { href: "assets/Ahmed_Yahya_HAJ_DARWISH_CV.pdf", download: "Ahmed_Yahya_HAJ_DARWISH_CV.pdf", label: { fr: "📄 Télécharger mon CV (PDF)", ar: "📄 تحميل السيرة الذاتية (PDF)", en: "📄 Download CV (PDF)" } },
        { href: "#contact", label: { fr: "✉️ Me proposer un projet", ar: "✉️ تواصل بخصوص مشروع", en: "✉️ Discuss a Project" } }
      ]
    },
    {
      id: "languages",
      weight: 3,
      keywords: ["langue", "langues", "arabe", "anglais", "francais", "trilingue", "multilingue", "bilingue", "traduction", "language", "languages", "arabic", "english", "french", "لغه", "لغات", "عربي", "انجليزي", "فرنسي", "متعدد اللغات"],
      reply: {
        fr: "Je parle **français, anglais et arabe**, et je peux vous accompagner dans la langue qui vous convient. Je réalise également des **sites multilingues** (avec support natif de l'arabe **RTL**, du français et de l'anglais, comme ce site !).",
        ar: "أتحدث **العربية والإنجليزية والفرنسية**، وأرافقك باللغة التي تناسبك. كما أصمم **مواقع متعددة اللغات** بدعم كامل للغة العربية (من اليمين لليسار RTL) والفرنسية والإنجليزية تماماً مثل هذا الموقع.",
        en: "I speak **French, English, and Arabic**, and can work with you in whichever language you prefer. I also build **multilingual websites** with native RTL Arabic, French, and English support — just like this site."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Échanger dans votre langue", ar: "✉️ تواصل بلغتك المفضلة", en: "✉️ Chat in Your Language" } }
      ]
    },
    {
      id: "rgpd_privacy",
      weight: 3,
      keywords: ["rgpd", "gdpr", "cookie", "cookies", "confidentialite", "donnees personnelles", "cnil", "nda", "secret", "securite", "privacy", "security", "خصوصيه", "كوكيز", "امان", "سريه", "حمايه البيانات"],
      reply: {
        fr: "La conformité **RGPD** est intégrée dès le départ :\n• Ce site n'utilise **aucun cookie publicitaire ni traceur tiers** (seul votre thème Jour/Nuit est mémorisé localement).\n• Les projets livrés incluent mentions légales, politique de confidentialité, consentement formulaire explicite et chiffrement **HTTPS**.\n• Vos fichiers et données clients restent strictement confidentiels.",
        ar: "الالتزام بقواعد **RGPD** والخصوصية جزء أساسي من عملي:\n• هذا الموقع لا يستخدم **أي كوكيز إعلانية أو أدوات تتبع خارجية**.\n• كل موقع يُسلّم متضمناً البيانات القانونية، سياسة الخصوصية، موافقة نماذج التواصل وتشفير **HTTPS**.\n• جميع ملفات وبيانات عملائك تبقى بسرية تامة.",
        en: "**GDPR & privacy** are built in from day one:\n• This website uses **zero advertising cookies or third-party trackers**.\n• Delivered sites ship with legal notices, privacy policy, explicit form consent, and **HTTPS**.\n• Client files and business data are kept strictly confidential."
      },
      actions: [
        { href: "#contact", label: { fr: "📝 Formulaire conforme RGPD", ar: "📝 نموذج التواصل الآمن", en: "📝 GDPR Contact Form" } }
      ]
    },
    {
      id: "ai_chatbot_client",
      weight: 3,
      keywords: ["chatbot", "assistant ia", "bot", "gpt", "llm", "automatisation", "automatiser", "ia", "intelligence artificielle", "ai", "automation", "شات بوت", "مساعد ذكي", "روبوت", "اتمته", "ذكاء اصطناعي"],
      reply: {
        fr: "Je conçois des **outils d'automatisation et prototypes d'IA concrets** pour gagner du temps : **assistant/chatbot** intégré à votre site (comme celui-ci), **nettoyage et prévision sur fichiers CSV/Excel (AutoML)**, **extraction automatique de factures (OCR)** ou tri de textes/images.",
        ar: "أطوّر **أدوات أتمتة ونماذج ذكاء اصطناعي عملية** لتوفير وقتك: **مساعد دردشة ذكي (Chatbot)** مدمج في موقعك مثل هذا المساعد، **تنظيف وتحليل ملفات CSV/Excel (AutoML)**، **قراءة الفواتير تلقائياً (OCR)**، أو فرز النصوص والصور.",
        en: "I build practical **AI prototypes and workflow automations** to save you hours: custom **website chatbots** (like this one), **CSV/Excel cleaning & forecasting (AutoML)**, **automated invoice OCR**, and text/image classification."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Voir les projets IA", ar: "📂 استعراض مشاريع IA", en: "📂 View AI Projects" } },
        { href: "#contact", label: { fr: "✉️ Discuter d'un prototype", ar: "✉️ ناقش نموذجك الذكي", en: "✉️ Discuss a Prototype" } }
      ]
    },
    {
      id: "loyol",
      weight: 3,
      keywords: ["loyol", "لويول", "ستاج", "portefeuille", "wallet", "fintech", "comparateur", "محافظ", "مقارن", "linxea", "video", "فيديو"],
      reply: {
        fr: "**Comparateur de portefeuilles numériques** : comparer 8 critères financiers en un coup d'œil (*stage chez Loyol, Blois*). Développé en **JavaScript · API JSON** — la vidéo de démonstration est visible au centre de la page.",
        ar: "**مقارن المحافظ الاستثمارية الرقمية**: مقارنة 8 معايير مالية في لمحة واحدة (*تدريب في شركة Loyol، بلوا*). مطوّر باستخدام **JavaScript · API JSON** ويمكنك مشاهدة الفيديو في منتصف الصفحة.",
        en: "**Digital Portfolio Comparator**: compare 8 financial criteria at a glance (*internship at Loyol, Blois*). Built with **JavaScript · API JSON** — watch the demo video in the center of the page."
      },
      actions: [
        { href: "#loyol-spotlight", label: { fr: "▶ Voir la vidéo Loyol", ar: "▶ مشاهدة الفيديو", en: "▶ Watch Video" } }
      ]
    },
    {
      id: "automl",
      weight: 3,
      keywords: ["automl", "mlflow", "django", "csv", "excel", "tableur", "scikit", "nettoyage", "cleaning", "prevision", "تنظيف", "تعلم الي", "اكسل", "ملف"],
      reply: {
        fr: "**AutoML** : nettoyer un fichier CSV et tester plusieurs modèles de prévision, sans écrire de code (**Django · Scikit-learn · MLflow · Docker**). L'application est déployée en ligne et testable directement !",
        ar: "**AutoML**: تنظيف ملفات CSV واختبار عدة نماذج تنبؤية دون كتابة كود (**Django · Scikit-learn · MLflow · Docker**). التطبيق منشور وحَي ويمكنك تجربته مباشرة!",
        en: "**AutoML**: clean a CSV file and benchmark multiple forecasting models without writing code (**Django · Scikit-learn · MLflow · Docker**). The live app is deployed and ready to try!"
      },
      actions: [
        { href: "https://automl-oakp.onrender.com/", external: true, label: { fr: "🚀 Ouvrir AutoML Live ↗", ar: "🚀 فتح تطبيق AutoML المباشر ↗", en: "🚀 Launch Live AutoML ↗" } },
        { href: "#lab", label: { fr: "🧪 Voir l'aperçu", ar: "🧪 معاينة مبسطة", en: "🧪 View Preview" } }
      ]
    },
    {
      id: "webfloox",
      weight: 3,
      keywords: ["webfloox", "netfloox", "film", "films", "cinema", "movie", "recommandation", "favoris", "ويب فلوكس", "افلام", "سينما", "توصيات"],
      reply: {
        fr: "**Webfloox** est une application web de recherche et de **suggestions de films similaires**, avec comptes utilisateurs, gestion de favoris et une base relationnelle SQL structurée en 8 tables (**Python · SQL · Scikit-learn**).",
        ar: "**Webfloox** تطبيق ويب للبحث عن الأفلام والحصول على **اقتراحات أفلام متشابهة** مع حسابات مستخدمين وقائمة مفضلة وقاعدة بيانات SQL منظمة من 8 جداول (**Python · SQL · Scikit-learn**).",
        en: "**Webfloox** is a web app for movie search and **similarity-based suggestions**, complete with user accounts, favorites, and an 8-table relational SQL database (**Python · SQL · Scikit-learn**)."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Voir Webfloox", ar: "📂 مشاهدة Webfloox", en: "📂 View Webfloox" } }
      ]
    },
    {
      id: "etl_data",
      weight: 3,
      keywords: ["etl", "fastapi", "nba", "postgres", "postgresql", "mongodb", "mongo", "oracle", "sql", "scraping", "data", "tableau de bord", "dashboard", "bi", "بيانات", "قواعد", "استخراج", "لوحه", "تحليل"],
      reply: {
        fr: "**Pipeline ETL** : rassembler 5 sources de données dans une base fiable, avec contrôle RGPD (**FastAPI · PostgreSQL · MongoDB**). Je m'appuie également sur **8 ans d'expérience** sur bases **Oracle** et analyse de données.",
        ar: "**Pipeline ETL**: تجميع 5 مصادر بيانات في قاعدة موثوقة مع فحص توافق RGPD (**FastAPI · PostgreSQL · MongoDB**)، بالاستناد إلى **8 سنوات خبرة** في قواعد بيانات **Oracle** وتحليل البيانات.",
        en: "**ETL Pipeline**: consolidate 5 data sources into a reliable database with GDPR checks (**FastAPI · PostgreSQL · MongoDB**), backed by **8 years' experience** with **Oracle** databases and data analysis."
      },
      actions: [
        { href: "#lab", label: { fr: "🧪 Voir l'exemple ETL", ar: "🧪 عرض مثال ETL", en: "🧪 View ETL Sample" } }
      ]
    },
    {
      id: "smarthome_iot",
      weight: 3,
      keywords: ["smarthome", "smartlast", "iot", "mqtt", "maison", "connectee", "prototype", "jeedom", "domotique", "thermique", "temperature", "capteur", "capteurs", "مباني", "منزل", "حراره", "طاقه", "حساسات", "نموذج اولي"],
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
      keywords: ["ocr", "facture", "factures", "invoice", "azure", "vision", "qr", "scanner", "document", "فواتير", "فاتوره", "قراءه", "ازور", "مستندات"],
      reply: {
        fr: "**Lecture automatique de factures (OCR)** : prototype Python & **Azure Computer Vision** permettant d'extraire montants, lignes et QR codes de factures scannées, de signaler les doublons et d'enregistrer les données en base SQL.",
        ar: "**قراءة الفواتير تلقائياً (OCR)**: نموذج بـ Python و**Azure Computer Vision** لاستخراج المبالغ ورموز QR من الفواتير الممسوحة ضوئياً، وكشف التكرار، وحفظ البيانات في SQL.",
        en: "**Automated Invoice Reader (OCR)**: a Python & **Azure Computer Vision** prototype that extracts totals and QR codes from scanned invoices, flags duplicates, and stores rows in SQL."
      },
      actions: [
        { href: "#projects", label: { fr: "📊 Voir le projet OCR", ar: "📊 مشاهدة مشروع OCR", en: "📊 View OCR Project" } }
      ]
    },
    {
      id: "nlp_voice_cnn",
      weight: 3,
      keywords: ["vocal", "voice", "speech", "roberta", "nlp", "spam", "cnn", "keras", "tensorflow", "mooc", "micro-folies", "musee", "صوتي", "صوت", "رؤيه", "صور", "متحف"],
      reply: {
        fr: "Parmi mes autres réalisations et prototypes :\n• **Requête météo vocale & tri d'images (Prototypes)** : transcription **Azure Speech**, repérage de ville (**XLM-RoBERTa**) et comparaison de 3 modèles **Keras CNN**.\n• **Musée Les Micro-Folies (Blois)** : site réalisé pour la Maison de Bégon.",
        ar: "من الأعمال والنماذج الأخرى:\n• **الاستعلام الصوتي وتصنيف الصور (نماذج أولية)**: تعرف صوتي بـ **Azure Speech**، واستخراج المدن بـ **XLM-RoBERTa**، ومقارنة 3 نماذج **Keras CNN**.\n• **موقع المتحف الرقمي Les Micro-Folies** في مدينة بلوا (Maison de Bégon).",
        en: "Other deliveries and training prototypes include:\n• **Voice Weather Query & Image Sorting (Prototypes)**: **Azure Speech**, city detection (**XLM-RoBERTa**), and 3 **Keras CNN** vision models.\n• **Les Micro-Folies Digital Museum** website built in Blois."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Explorer les 6 projets", ar: "📂 تصفح المشاريع (6)", en: "📂 Browse All 6 Projects" } }
      ]
    },
    {
      id: "tech_stack",
      weight: 3,
      keywords: ["competence", "competences", "stack", "technologie", "technologies", "python", "javascript", "php", "html", "css", "docker", "flask", "streamlit", "skills", "tech", "مهاره", "مهارات", "تقنيات", "لغات برمجه", "بايثون", "جافاسكربت"],
      reply: {
        fr: "Mes principales **compétences techniques** :\n• **Web & UI/UX** : Django, FastAPI, Flask, JavaScript, HTML5/CSS/SCSS, PHP/MySQL, Streamlit.\n• **AutoML & IA** : Scikit-learn, MLflow, Keras, HuggingFace, Azure Vision OCR.\n• **Data & Cloud** : PostgreSQL, Oracle, MongoDB, ETL, MQTT, Docker, Azure.",
        ar: "أبرز **المهارات التقنية**:\n• **الويب والواجهات**: Django، FastAPI، Flask، JavaScript، HTML5/CSS/SCSS، PHP/MySQL، Streamlit.\n• **AutoML والذكاء الاصطناعي**: Scikit-learn، MLflow، Keras، HuggingFace، Azure Vision OCR.\n• **البيانات والسحابة**: PostgreSQL، Oracle، MongoDB، ETL، MQTT، Docker، Azure.",
        en: "Core **technical skills**:\n• **Web & UI/UX**: Django, FastAPI, Flask, JavaScript, HTML5/CSS/SCSS, PHP/MySQL, Streamlit.\n• **AutoML & AI**: Scikit-learn, MLflow, Keras, HuggingFace, Azure Vision OCR.\n• **Data & Cloud**: PostgreSQL, Oracle, MongoDB, ETL, MQTT, Docker, Azure."
      },
      actions: [
        { href: "#founder", label: { fr: "🛠️ Voir les compétences", ar: "🛠️ استعراض المهارات", en: "🛠️ View Skills" } }
      ]
    },
    {
      id: "github_projects",
      weight: 2,
      keywords: ["github", "projet", "projets", "realisation", "realisations", "portfolio", "code", "open-source", "repo", "demo", "demos", "مشاريع", "اعمال", "جيت", "كود", "مستودع", "امثله", "نماذج"],
      reply: {
        fr: "6 projets sont présentés en démonstration sur ce site (code vérifiable sur **github.com/Yayahajdar**) :\n1. **AutoML** (application en ligne Django · Scikit-learn · MLflow · Docker)\n2. **Pipeline ETL** (5 sources · FastAPI · PostgreSQL · MongoDB · RGPD)\n3. **Maison connectée (Prototype)** (Flask · MQTT · Random Forest)\n4. **Webfloox** (suggestions de films · SQL 8 tables)\n5. **Lecture de factures OCR** (Azure Vision)\n6. **Prototypes Vocal & Vision IA**, plus la vidéo **Loyol** (Blois).",
        ar: "يعرض الموقع 6 مشاريع موثقة بالكود على **github.com/Yayahajdar**:\n1. **AutoML** (تطبيق حي بـ Django وScikit-learn وMLflow وDocker)\n2. **Pipeline ETL** (تجميع 5 مصادر مع FastAPI وPostgreSQL وMongoDB وRGPD)\n3. **المنزل المتصل (نموذج أولي Prototype)** بـ Flask وMQTT وRandom Forest\n4. **Webfloox** (البحث واقتراح الأفلام)\n5. **قراءة الفواتير OCR** (Azure Vision)\n6. **نماذج الاستعلام الصوتي والرؤية**، بالإضافة لفيديو **Loyol** (بلوا).",
        en: "6 projects are showcased on this site (source code on **github.com/Yayahajdar**):\n1. **AutoML** (live Django · Scikit-learn · MLflow · Docker app)\n2. **ETL Pipeline** (5 sources · FastAPI · PostgreSQL · MongoDB · GDPR)\n3. **Connected Home (Prototype)** (Flask · MQTT · Random Forest)\n4. **Webfloox** (movie search & suggestions · 8-table SQL)\n5. **Automated Invoice OCR** (Azure Vision)\n6. **Voice & Vision AI Prototypes**, plus the **Loyol** UI demo video."
      },
      actions: [
        { href: "#projects", label: { fr: "📂 Voir les 6 projets", ar: "📂 استعراض المشاريع (6)", en: "📂 View All 6 Projects" } }
      ]
    },
    {
      id: "founder_cv",
      weight: 3,
      keywords: ["ahmed", "yahya", "darwish", "fondateur", "qui", "cv", "resume", "pdf", "telecharger", "download", "parcours", "diplome", "formation", "formations", "experience", "simplon", "microsoft", "al kindi", "cci", "احمد", "يحيي", "درويش", "مؤسس", "من هو", "من انت", "خبره", "شهادات", "تكوين", "سيره", "تحميل", "تنزيل"],
      reply: {
        fr: "**Ahmed Yahya Haj Darwish** — Développeur Web & IA, data analyste à **Blois (41)** :\n• **8 ans** comme informaticien et data analyste à l'hôpital universitaire Al Kindi (Alep).\n• **Formations en France** : titre de Développeur Web et Web Mobile (*CCI Campus Blois, 2023*), puis formation Développeur IA (*École IA Microsoft by Simplon, Tours, 2024-2025*).\n• **Langues** : Français · English · عربي.\n• Premier échange gratuit, en présentiel à Blois ou à distance.",
        ar: "**أحمد يحيى حاج درويش** — مطور ويب وذكاء اصطناعي، محلل بيانات في **بلوا (41)**:\n• **8 سنوات خبرة** كمعلوماتي ومحلل بيانات في مشفى الكندي الجامعي (حلب).\n• **التكوين في فرنسا**: شهادة مطور ويب وتطبيقات جوال (*CCI Campus Blois، 2023*)، ثم تكوين مطور ذكاء اصطناعي (*École IA Microsoft by Simplon، تور، 2024-2025*).\n• **اللغات**: Français · English · عربي.\n• اللقاء الأول مجاني حضورياً في بلوا أو عن بُعد.",
        en: "**Ahmed Yahya Haj Darwish** — Web & AI Developer, Data Analyst in **Blois (41)**:\n• **8 years' experience** as an IT specialist and data analyst at Al Kindi University Hospital (Aleppo).\n• **Training in France**: Web & Mobile Web Developer title (*CCI Campus Blois, 2023*), followed by AI Developer training (*École IA Microsoft by Simplon, Tours, 2024-2025*).\n• **Languages**: Français · English · عربي.\n• Free initial consultation, in person in Blois or remotely."
      },
      actions: [
        { href: "assets/Ahmed_Yahya_HAJ_DARWISH_CV.pdf", download: "Ahmed_Yahya_HAJ_DARWISH_CV.pdf", label: { fr: "📄 Télécharger le CV (PDF)", ar: "📄 تحميل السيرة الذاتية (PDF)", en: "📄 Download CV (PDF)" } },
        { href: "#founder", label: { fr: "👤 Voir le parcours", ar: "👤 عرض المسيرة", en: "👤 View Profile" } }
      ]
    },
    {
      id: "pricing_quote",
      weight: 3,
      keywords: ["prix", "tarif", "tarifs", "cout", "coute", "devis", "budget", "combien", "gratuit", "acompte", "tva", "سعر", "اسعار", "تكلفه", "بكم", "اديش", "قديش", "عرض سعر", "ميزانيه", "مجاني", "price", "pricing", "cost", "quote", "budget", "rate"],
      reply: {
        fr: "Chaque projet fait l'objet d'un **devis personnalisé et détaillé** établi selon votre besoin exact (site web sur mesure, outil data ou prototype IA). **Le premier échange de 30 minutes est gratuit et sans engagement**, avec une réponse sous 24h ouvrées.",
        ar: "يتم إعداد **عرض سعر مخصص ومفصل** بحسب احتياجك الفعلي (موقع ويب، أداة معالجة بيانات، أو نموذج أولي IA). **اللقاء الأول (30 دقيقة) مجاني تماماً ودون التزام**، مع رد خلال 24 ساعة عمل.",
        en: "Every project receives a **tailored, fixed-scope quote** matched to your exact needs (custom website, data tool, or AI prototype). **The initial 30-minute consultation is free**, with a reply within 24 business hours."
      },
      actions: [
        { href: "#contact", label: { fr: "✉️ Demander un devis sur-mesure", ar: "✉️ اطلب عرض سعر مخصص", en: "✉️ Request a Tailored Quote" } }
      ]
    },
    {
      id: "legal_siren",
      weight: 3,
      keywords: ["siren", "siret", "legal", "legales", "mentions", "statut", "entrepreneur", "auto-entrepreneur", "micro-entreprise", "entreprise", "قانوني", "قانونيه", "سجل", "رسمي", "ترخيص", "سيرين"],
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
      keywords: ["ou", "adresse", "ville", "blois", "loir-et-cher", "tours", "orleans", "paris", "france", "distance", "teletravail", "remote", "presentiel", "اين", "وين", "مكان", "مدينه", "بلوا", "فرنسا", "عن بعد", "عنوان", "حضوري", "where", "located", "location", "city"],
      reply: {
        fr: "Je suis basé à **Blois (41000)** dans le **Loir-et-Cher (Centre-Val de Loire)**. Je peux vous rencontrer **en présentiel à Blois** et ses environs, ou travailler **à distance** partout en France et à l'international.",
        ar: "مقري في مدينة **بلوا (Blois 41000)** بوسط فرنسا (**Loir-et-Cher**). يمكننا اللقاء **حضورياً في بلوا** والمناطق القريبة، أو العمل **عن بُعد** في أي مدينة في فرنسا وخارجها.",
        en: "I'm based in **Blois (41000), Loire Valley, France**. We can meet **in person around Blois** or collaborate **remotely** anywhere in France and internationally."
      },
      actions: [
        { href: "#contact", label: { fr: "📍 Prendre contact", ar: "📍 تواصل معي", en: "📍 Get in Touch" } }
      ]
    },
    {
      id: "contact",
      weight: 3,
      keywords: ["contact", "contacter", "email", "mail", "telephone", "numero", "whatsapp", "linkedin", "appeler", "joindre", "rendez", "rdv", "تواصل", "اتصال", "ايميل", "بريد", "هاتف", "رقم", "جوال", "واتساب", "لينكدان", "مكالمه", "موعد", "phone", "call", "reach", "book"],
      reply: {
        fr: "Pour discuter de votre projet (**premier échange gratuit de 30 min**, réponse sous 24h ouvrées), utilisez le **formulaire de contact** ci-dessous (conforme RGPD) ou contactez-moi sur **LinkedIn (`linkedin.com/in/ayhd`)** et **GitHub (`github.com/Yayahajdar`)**.",
        ar: "لمناقشة مشروعك (**اللقاء الأول 30 دقيقة مجاناً** ورد خلال 24 ساعة عمل)، استخدم **نموذج التواصل** أسفل الصفحة (متوافق مع RGPD)، أو تواصل عبر **LinkedIn (`linkedin.com/in/ayhd`)** و**GitHub (`github.com/Yayahajdar`)**.",
        en: "To discuss your project (**free 30-min intro call**, reply within 24 business hours), use the GDPR-compliant **contact form** below or reach out via **LinkedIn (`linkedin.com/in/ayhd`)** and **GitHub (`github.com/Yayahajdar`)**."
      },
      actions: [
        { href: "#contact", label: { fr: "📝 Ouvrir le formulaire", ar: "📝 فتح نموذج التواصل", en: "📝 Open Contact Form" } }
      ]
    },
    {
      id: "thanks",
      weight: 1,
      keywords: ["merci", "super", "parfait", "bravo", "genial", "au revoir", "bonne journee", "شكرا", "يسلمو", "ممتاز", "رائع", "جميل", "يعطيك العافيه", "مع السلامه", "thanks", "thank", "awesome", "great", "bye"],
      reply: {
        fr: "Avec plaisir ! N'hésitez pas si vous avez d'autres questions ou si vous souhaitez réserver votre **premier échange gratuit**.",
        ar: "على الرحب والسعة! يسعدني دائماً مساعدتك، ولا تتردد في طرح أي سؤال آخر أو حجز **اللقاء الأول المجاني**.",
        en: "You're very welcome! Feel free to ask anything else or book your **free initial consultation** anytime."
      },
      actions: [
        { href: "#contact", label: { fr: "🚀 Démarrer un projet", ar: "🚀 ابدأ مشروعك", en: "🚀 Start a Project" } }
      ]
    }
  ];

  const FALLBACK_REPLY = {
    fr: "Bonne question ! Je peux vous renseigner sur mes **offres Web & AutoML**, les **délais**, l'**hébergement & propriété du code**, le **RGPD**, mes **6 projets**, mon **CV** ou un **devis gratuit**. Voulez-vous envoyer votre question directement via le formulaire de contact pour une réponse personnelle sous 24h ?",
    ar: "سؤال جيد! يمكنني إجابتك حول **تصميم المواقع وAutoML**، **مدة التنفيذ وخطوات العمل**، **الاستضافة وملكية الكود**، **RGPD**، **المشاريع الستة**، **السيرة الذاتية** أو **طلب عرض سعر**. هل تود إرسال سؤالك مباشرة عبر نموذج التواصل ليصلك رد شخصي خلال 24 ساعة؟",
    en: "Great question! I can help with **websites & AutoML**, **timelines & workflow**, **hosting & code ownership**, **GDPR**, the **6 demo projects**, my **CV**, or a **tailored quote**. Would you like to send your question directly via the contact form for a personal reply within 24 hours?"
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
        const isPhrase = nkw.includes(" ");
        if (norm.includes(" " + nkw + " ")) {
          score += (isPhrase ? 3.2 : 2) * intent.weight;
        } else if (nkw.length >= 4 && norm.includes(nkw)) {
          score += (isPhrase ? 2.2 : 1.2) * intent.weight;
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
          { href: "#contact", prefill: true, label: { fr: "✉️ Envoyer ma question à Ahmed", ar: "✉️ إرسال سؤالي لأحمد", en: "✉️ Send My Question to Ahmed" } },
          { href: "#projects", label: { fr: "📂 Voir les 6 projets", ar: "📂 استعراض المشاريع (6)", en: "📂 View 6 Projects" } }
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
      scored[1].score >= scored[0].score * 0.72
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
      const d = window.YE_I18N && window.YE_I18N[lang] && window.YE_I18N[lang].chatbot;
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
