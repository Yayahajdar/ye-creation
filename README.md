# YE Creation — Site Officiel (IA, Data Engineering & Web Studio)

Site web officiel trilingue (**Français / العربية RTL / English**) créé pour **YE Creation**, fondée par **Ahmed Yahya HAJ DARWISH** à **Blois (41000), France**.

## Identité Visuelle
- **Palette** : Orange vibrant (`#FF6B00` / `#FF8C38`), Noir Obsidienne (`#06070A` / `#13161F`), Argent brossé métallique (`#DDE2EC` / `#BFC6D6`).
- **Support multilingue instantané** : Français par défaut + bascule fluide vers l'Arabe (`dir="rtl"`) et l'Anglais.

## Briques & Projets Réels Intégrés depuis GitHub (`@Yayahajdar`) et le CV
1. **AutoML CSV Platform** (`Yayahajdar/automl`) — Django, DRF, Scikit-learn, MLflow, Docker, Nginx.
2. **Multi-Source ETL & Audit RGPD** (`Yayahajdar/nba`) — FastAPI, 5 sources d'extraction, PostgreSQL + MongoDB, conformité RGPD.
3. **SmartHome IoT & Prédiction Thermique** (`Yayahajdar/smartlast`) — Flask, Apache Kafka, Jeedom API, Dash/Plotly, Random Forest.
4. **Azure Vision Invoice OCR** (`Yayahajdar/IA_projet/ocr`) — Microsoft Azure (France Central), OCR factures & QR codes.
5. **Vocal Weather NLP Assistant** (`Yayahajdar/IA_projet/Vocal-weather`) — Azure Cognitive Speech (`fr-FR`) + HuggingFace `XLM-RoBERTa` NER.
6. **MOOC Predictive BI & Netfloox RecSys** (`Yayahajdar/IA_projet`) — Prédiction de réussite, analyse de sentiments NLP & recommandation Streamlit.
7. **Multi-CNN Computer Vision** (`Yayahajdar/IA_projet/CNN`) — Réseaux convolutifs TensorFlow / Keras (15 classes).
8. **Projets Web Entreprise à Blois** — Comparateur FinTech temps réel **Loyol**, site du musée numérique **Les Micro-Folies** (Maison de Bégon) et architecture PHP/PDO & SCSS (`Yayahajdar/AYHD`).

## Structure des fichiers
```text
ye-creation-website/
├── index.html            # Page principale SEO & responsive
├── assets/
│   └── logo-ye.svg       # Logo vectoriel sur-mesure YE Creation
├── css/
│   └── styles.css        # Design system Orange / Noir / Argent + RTL
└── js/
    ├── i18n.js           # Traductions complètes FR / AR / EN
    ├── projects-data.js  # Données techniques & extraits de code réels GitHub
    └── app.js            # Moteur multilingue, Lab interactif 4 onglets, filtres & devis
```

## Aperçu local rapide
Ouvrez directement `index.html` dans votre navigateur, ou lancez un serveur local :
```bash
cd /Users/ahmedyahyahajdarwish/.gemini/antigravity/scratch/ye-creation-website
python3 -m http.server 8080
```
Puis ouvrez `http://localhost:8080`.

## Déploiement gratuit en 1 minute
- **GitHub Pages** : poussez ce dossier dans un dépôt GitHub (ex: `Yayahajdar/ye-creation`) et activez *Settings → Pages → Deploy from branch `main`*.
- **Netlify / Cloudflare Pages** : glissez-déposez simplement le dossier `ye-creation-website`.
