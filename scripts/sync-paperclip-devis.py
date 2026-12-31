#!/usr/bin/env python3
"""
YE Creation — Full Autonomous Multi-Agent Paperclip Orchestrator & Gmail Reply Bridge
Zero external dependencies (Python 3 standard library only).

Workflow:
  1. New Devis from Website (Cloudflare KV)
     -> Routes to Technical Specialist (Web / Automatisation IA / Assistance informatique)
     -> Auto-handoff to Devis et facturation (Devis BROUILLON)
     -> Auto-handoff to Commercial et marketing (Branded HTML email in FR/EN/AR + Live Preview Link)
     -> Waits for Ahmed Yahya's human approval ("موافق" / "APPROUVÉ") -> Sends via Gmail SMTP!

  2. Client Replies to Email (Gmail IMAP on ycreation.admin@gmail.com)
     -> Detects genuine client reply, strips quoted thread, detects FR/EN/AR
     -> Smart Router assigns directly to the right Specialist Agent
        (Devis et facturation / Web / Automatisation IA / Assistance informatique / Gestion et fiscalité / Commercial)
     -> Auto-handoff to Commercial et marketing (Branded HTML reply + Live Preview Link)
     -> Waits for Ahmed Yahya's human approval ("موافق" / "APPROUVÉ") -> Sends reply in SAME Gmail thread!
"""

import argparse
import email
import imaplib
import json
import os
import re
import smtplib
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from email.header import decode_header
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import parseaddr
from pathlib import Path


def load_env_file(env_path: Path) -> None:
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = val


def http_json(url: str, method: str = "GET", headers=None, payload=None, timeout: int = 20):
    req_headers = {
        "Accept": "application/json",
        "User-Agent": "YE-Creation-Paperclip-Sync/2.0",
    }
    if headers:
        req_headers.update(headers)
    data = None
    if payload is not None:
        data = json.dumps(payload).encode("utf-8")
        req_headers["Content-Type"] = "application/json"

    req = urllib.request.Request(url, data=data, headers=req_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8")
            return resp.status, (json.loads(raw) if raw.strip() else {})
    except urllib.error.HTTPError as exc:
        err_body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {exc.code} on {method} {url}: {err_body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"Connection failed on {method} {url}: {exc.reason}") from exc


def paperclip_headers(api_key: str) -> dict:
    headers = {}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    return headers


def get_agent_roster() -> dict:
    return {
        "direction": os.environ.get("PAPERCLIP_DIRECTION_AGENT_ID", "").strip(),
        "web": os.environ.get("PAPERCLIP_WEB_AGENT_ID", "").strip(),
        "ai": os.environ.get("PAPERCLIP_AI_AGENT_ID", "").strip(),
        "assistance": os.environ.get("PAPERCLIP_ASSISTANCE_AGENT_ID", "").strip(),
        "devis": os.environ.get("PAPERCLIP_AGENT_ID", "").strip(),
        "fiscal": os.environ.get("PAPERCLIP_FISCAL_AGENT_ID", "").strip(),
        "commercial": os.environ.get("PAPERCLIP_SECRETAIRE_AGENT_ID", "").strip(),
    }


def detect_client_language(message: str, ui_lang: str = "fr") -> tuple:
    msg = (message or "").strip()
    if re.search(r"[\u0600-\u06FF]", msg):
        return "ar", 'Arabic (ar) — dir="rtl"'
    low = " " + msg.lower() + " "
    en_hits = sum(
        1
        for w in (
            " the ", " for ", " and ", " with ", " website", " shop", " need ",
            " want ", " hello", " hi ", " please", " project", " price", " quote", " thank"
        )
        if w in low
    )
    fr_hits = sum(
        1
        for w in (
            " le ", " la ", " les ", " pour ", " avec ", " site ", " besoin",
            " bonjour", " merci", " devis", " projet", " souhait", " prix", " tarif"
        )
        if w in low
    )
    if en_hits > fr_hits and en_hits >= 1:
        return "en", 'English (en) — dir="ltr"'
    if fr_hits > en_hits and fr_hits >= 1:
        return "fr", 'French (fr) — dir="ltr"'
    lang_map = {
        "fr": ("fr", 'French (fr) — dir="ltr"'),
        "ar": ("ar", 'Arabic (ar) — dir="rtl"'),
        "en": ("en", 'English (en) — dir="ltr"'),
    }
    return lang_map.get((ui_lang or "fr").lower(), ("fr", 'French (fr) — dir="ltr"'))


def classify_specialist(text: str, service: str = "", for_reply: bool = False) -> tuple:
    """Return (role_key, human_label) by scoring intent directly from the client's message."""
    blob = f"{service} {text}".lower() if not for_reply else (text or "").lower()

    rules = [
        ("fiscal", "Gestion et fiscalité", 3, (
            "عقود", "العقود", "عقد", "العقد", "اتفاقية", "توقيع", "أوراق رسمية", "قانوني", "ضريبة",
            "contrat", "contrats", "signer", "signature", "contract", "contracts", "agreement",
            "siret", "siren", "tva", "urssaf", "rgpd", "gdpr", "mentions légales", "juridique", "legal"
        )),
        ("ai", "Automatisation IA", 2, (
            "ذكاء", "أتمتة", "تلقائي", "شات", "بوت", "بيانات", "تحليل", "ocr", "قراءة فواتير",
            "ia", "ai", "automat", "chatbot", "bot", "csv", "data", "workflow", "scraping", "ml", "python", "fastapi"
        )),
        ("assistance", "Assistance informatique", 2, (
            "مساعدة", "دعم تقني", "مشكلة", "عطل", "تدريب", "شرح", "برنامج", "حاسوب", "كمبيوتر", "تثبيت",
            "assistance", "dépannage", "bug", "erreur", "formation", "logiciel", "ordinateur",
            "troubleshoot", "install", "training", "excel"
        )),
        ("devis", "Devis et facturation", 2, (
            "سعر", "أسعار", "تكلفة", "ميزانية", "خصم", "تخفيض", "عرض سعر", "دفعة", "عربون", "دفع", "فاتورة", "فواتير", "يورو", "€",
            "موافق على العرض", "موافق", "أوافق", "ماذا افعل", "ماذا أفعل", "كيف نبدأ", "الخطوة التالية", "نبدأ العمل",
            "prix", "tarif", "devis", "facture", "acompte", "paiement", "réduction", "remise", "budget",
            "j'accepte", "je valide", "comment procéder", "prochaine étape",
            "price", "cost", "quote", "invoice", "discount", "payment", "i accept", "next step", "what do i do"
        )),
        ("web", "Web", 2, (
            "موقع", "صفحة", "صفحات", "تصميم", "لون", "ألوان", "متجر", "منتجات", "ألبسة", "ملابس", "نطاق", "دومين", "استضافة",
            "هاتف", "موبايل", "لوجو", "شعار", "تطبيق", "أندرويد", "آيفون", "ويدجت",
            "site", "page", "design", "couleur", "boutique", "shop", "portfolio", "domaine", "hébergement",
            "seo", "mobile", "logo", "app", "android", "ios", "widget", "website", "color", "store", "vitrine", "e-commerce"
        )),
        ("commercial", "Commercial et marketing", 2, (
            "موعد", "مكالمة", "اتصال", "اجتماع", "فيديو", "زيارة",
            "rdv", "rendez-vous", "appel", "visio", "réunion", "call", "meeting", "schedule"
        )),
    ]

    best_role = None
    best_label = None
    best_score = 0
    for role_key, label, weight, keywords in rules:
        hits = sum(1 for k in keywords if k in blob)
        if hits > 0:
            score = hits * weight
            if score > best_score:
                best_score = score
                best_role = role_key
                best_label = label

    if best_role:
        if not for_reply and best_role == "commercial":
            return "devis", "Devis et facturation"
        return best_role, best_label

    if for_reply:
        return "commercial", "Commercial et marketing"
    return "devis", "Devis et facturation"


def discover_paperclip(base_url: str, api_key: str) -> None:
    base = base_url.rstrip("/")
    print(f"Checking local Paperclip at {base} ...")
    _, companies = http_json(f"{base}/api/companies", headers=paperclip_headers(api_key))
    if isinstance(companies, dict):
        companies = companies.get("companies") or companies.get("items") or companies.get("data") or []
    if not companies:
        print("No companies found.")
        return
    for comp in companies:
        cid = comp.get("id") or comp.get("companyId")
        cname = comp.get("name") or "(unnamed)"
        print(f"\nCompany: {cname}\n  PAPERCLIP_COMPANY_ID={cid}")
        try:
            _, agents = http_json(f"{base}/api/companies/{cid}/agents", headers=paperclip_headers(api_key))
            if isinstance(agents, dict):
                agents = agents.get("agents") or agents.get("items") or agents.get("data") or []
            for ag in agents:
                print(f"  - Agent: {ag.get('name')} ({ag.get('role')}) -> ID={ag.get('id')}")
        except Exception as exc:
            print(f"  (Could not list agents: {exc})")


def build_technical_brief(devis: dict, specialist_label: str) -> str:
    _, lang_label = detect_client_language(devis.get("message", ""), devis.get("lang", "fr"))
    return "\n".join([
        f"## Demande entrante à cadrer techniquement (`{devis.get('id', 'N/A')}`)",
        "",
        f"- **Client:** {devis.get('name', '—')}",
        f"- **Email:** {devis.get('email', '—')}",
        f"- **Profile:** {devis.get('profile', '—')}",
        f"- **Requested Service:** {devis.get('service', '—')}",
        f"- **Timeline:** {devis.get('timeline', '—')}",
        f"- **Preferred Language:** {lang_label}",
        f"- **Country:** {devis.get('country') or '—'}",
        f"- **Submitted At:** {devis.get('createdAt', '—')}",
        "",
        "### Client Message",
        devis.get("message", "—"),
        "",
        "---",
        f"### Instructions pour {specialist_label} (Cadrage technique)",
        "1. Définis le périmètre technique concret (livrables, stack/outils recommandés, exclusions importantes).",
        "2. Estime la charge de travail réaliste (en heures ou jours) et le délai de réalisation.",
        "3. Liste 2 à 3 questions techniques essentielles à poser au client si besoin.",
        "4. Clôture en **done** — **Devis et facturation** recevra automatiquement ton cadrage pour établir le devis chiffré, puis **Commercial et marketing** préparera l'e-mail client pour validation d'Ahmed Yahya.",
    ])


def build_devis_brief(ref: str, original_desc: str, tech_notes: str = "", specialist_label: str = "") -> str:
    parts = [
        f"## Préparation du Devis BROUILLON (`{ref}`)",
        "",
        "### Demande initiale du client",
        original_desc[:2200],
    ]
    if tech_notes:
        parts.extend([
            "",
            "---",
            f"### Cadrage technique préparé par {specialist_label or 'le pôle technique'}",
            tech_notes[:3000],
        ])
    parts.extend([
        "",
        "---",
        "### Instructions pour Devis et facturation",
        "1. Appuie-toi sur la demande client et le cadrage technique ci-dessus pour préparer un **Devis BROUILLON** structuré (prestations, tarifs HT/TTC, mention `TVA non applicable, art. 293 B du CGI`, délais, acompte, validité).",
        "2. Liste 2–3 questions courtes si nécessaire pour finaliser le prix exact.",
        "3. Clôture en **done** — **Commercial et marketing** prendra le relais automatiquement pour rédiger l'e-mail client dans la langue exacte du client et attendre la validation d'Ahmed Yahya.",
    ])
    return "\n".join(parts)


def get_all_issues(pc_url: str, pc_company: str, pc_key: str) -> list:
    _, issues = http_json(
        f"{pc_url}/api/companies/{pc_company}/issues",
        method="GET",
        headers=paperclip_headers(pc_key),
    )
    if isinstance(issues, dict):
        issues = issues.get("issues") or issues.get("items") or issues.get("data") or []
    return issues


def get_latest_agent_comment(pc_url: str, issue_id: str, pc_key: str) -> str:
    _, comments = http_json(
        f"{pc_url}/api/issues/{issue_id}/comments",
        method="GET",
        headers=paperclip_headers(pc_key),
    )
    if isinstance(comments, dict):
        comments = comments.get("comments") or comments.get("items") or []
    for c in reversed(comments):
        if c.get("authorAgentId") and (c.get("body") or "").strip():
            return c.get("body").strip()
    return ""


def handoff_technical_to_devis(pc_url: str, pc_company: str, pc_key: str, roster: dict, issues: list) -> int:
    devis_id = roster.get("devis")
    if not devis_id:
        return 0

    ref_re = re.compile(r"YE-\d{8}-[A-Z0-9]+")
    existing_devis_refs = set()
    for iss in issues:
        t = iss.get("title") or ""
        if t.startswith("[Devis "):
            m = ref_re.search(t)
            if m:
                existing_devis_refs.add(m.group(0))

    handed = 0
    for iss in issues:
        t = iss.get("title") or ""
        if not t.startswith("[Analyse technique ") or iss.get("status") not in ("done", "in_review"):
            continue
        m = ref_re.search(t)
        if not m or m.group(0) in existing_devis_refs:
            continue
        ref = m.group(0)
        tech_notes = get_latest_agent_comment(pc_url, iss["id"], pc_key)
        if not tech_notes:
            continue

        suffix = t.split("]", 1)[-1].strip() if "]" in t else ref
        spec_label = "le pôle technique"
        aid = iss.get("assigneeAgentId")
        if aid == roster.get("web"):
            spec_label = "Web"
        elif aid == roster.get("ai"):
            spec_label = "Automatisation IA"
        elif aid == roster.get("assistance"):
            spec_label = "Assistance informatique"

        desc = build_devis_brief(ref, iss.get("description") or "", tech_notes, spec_label)
        _, created = http_json(
            f"{pc_url}/api/companies/{pc_company}/issues",
            method="POST",
            headers=paperclip_headers(pc_key),
            payload={
                "title": f"[Devis {ref}] {suffix}",
                "description": desc,
                "status": "todo",
                "assigneeAgentId": devis_id,
            },
        )
        existing_devis_refs.add(ref)
        handed += 1
        print(f"[OK] Handed off technical analysis {ref} ({spec_label}) -> Devis et facturation ({created.get('id')})")

    return handed


PLACEHOLDER_DOMAINS = ("example.com", "example.org", "example.net", "test.com", "invalid", "localhost")
ZW_RE = re.compile(r"[\u200b-\u200f\u202a-\u202e\ufeff]")
EMAIL_RE = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")


def is_placeholder_email(addr: str, own_email: str = "") -> bool:
    if not addr or "@" not in addr:
        return True
    low = addr.strip().lower()
    if own_email and low == own_email.strip().lower():
        return True
    domain = low.split("@", 1)[-1]
    return domain in PLACEHOLDER_DOMAINS or any(domain.endswith("." + d) for d in PLACEHOLDER_DOMAINS)


def find_real_client_info(tag: str, issues: list, own_email: str = "") -> dict:
    """Recover authoritative Client Name, Email, and Preferred Language from sibling issues with the same ref."""
    info = {"name": "", "email": "", "lang": ""}
    if not tag:
        return info
    ref_code = tag.replace("REPLY-", "").split("-")[0] if tag.startswith("REPLY-") else tag
    # Prioritize [Analyse technique] and [Réponse client] which always carry raw incoming headers
    ordered = sorted(
        issues,
        key=lambda i: (
            0 if (i.get("title") or "").startswith("[Analyse technique") else
            1 if (i.get("title") or "").startswith("[Réponse client") else
            2
        ),
    )
    for iss in ordered:
        title = iss.get("title") or ""
        desc = ZW_RE.sub("", iss.get("description") or "")
        if tag not in title and tag not in desc and ref_code not in title:
            continue
        if not info["email"]:
            for m in EMAIL_RE.finditer(desc):
                cand = m.group(0)
                if not is_placeholder_email(cand, own_email):
                    info["email"] = cand
                    break
        if not info["name"]:
            mn = re.search(r"\*\*Client:\*\*\s*([^\n]+)", desc)
            if mn:
                info["name"] = mn.group(1).strip()
        if not info["lang"]:
            ml = re.search(r"\*\*Preferred Language:\*\*\s*([^\n]+)", desc)
            if ml:
                info["lang"] = ml.group(1).strip()
        if info["email"] and info["name"] and info["lang"]:
            break
    return info


APPROVAL_PROJECT_NAME = "✉️ إيميلات بانتظار الموافقة"
_cached_approval_project_id = ""


def ensure_approval_project(pc_url: str, pc_company: str, pc_key: str) -> str:
    global _cached_approval_project_id
    if _cached_approval_project_id:
        return _cached_approval_project_id
    try:
        _, projects = http_json(
            f"{pc_url}/api/companies/{pc_company}/projects",
            method="GET",
            headers=paperclip_headers(pc_key),
        )
        if isinstance(projects, dict):
            projects = projects.get("projects") or projects.get("items") or []
        for p in projects:
            if (p.get("name") or "").strip() == APPROVAL_PROJECT_NAME:
                _cached_approval_project_id = p.get("id") or ""
                return _cached_approval_project_id
        _, created = http_json(
            f"{pc_url}/api/companies/{pc_company}/projects",
            method="POST",
            headers=paperclip_headers(pc_key),
            payload={
                "name": APPROVAL_PROJECT_NAME,
                "description": "جميع الإيميلات الجاهزة للمعاينة والموافقة قبل الإرسال التلقائي للعملاء.",
                "status": "in_progress",
                "color": "#ff6400",
            },
        )
        _cached_approval_project_id = created.get("id") or ""
    except Exception as exc:
        print(f"[WARN] Could not ensure approval project: {exc}", file=sys.stderr)
    return _cached_approval_project_id


def handoff_completed_work_to_commercial(
    pc_url: str, pc_company: str, pc_key: str, roster: dict, issues: list, approval_project_id: str = ""
) -> int:
    comm_id = roster.get("commercial")
    if not comm_id:
        return 0

    tag_re = re.compile(r"(?:YE-\d{8}-[A-Z0-9]+|REPLY-[A-Z0-9-]+)")
    existing_email_tags = set()
    for iss in issues:
        t = iss.get("title") or ""
        if t.startswith("[Email à valider]"):
            m = tag_re.search(t)
            if m:
                existing_email_tags.add(m.group(0))

    handed = 0
    for iss in issues:
        t = iss.get("title") or ""
        if iss.get("status") not in ("done", "in_review"):
            continue
        is_devis = t.startswith("[Devis ")
        is_reply = t.startswith("[Réponse client ")
        if not (is_devis or is_reply):
            continue

        # If Commercial et marketing itself already handled a [Réponse client], skip loop if it already wrote HTML
        m = tag_re.search(t)
        if not m or m.group(0) in existing_email_tags:
            continue
        tag = m.group(0)
        work_output = get_latest_agent_comment(pc_url, iss["id"], pc_key)
        if not work_output:
            continue

        own_email = os.environ.get("SMTP_FROM_EMAIL", os.environ.get("SMTP_USER", "")).strip()
        real_info = find_real_client_info(tag, issues, own_email)
        client_part = real_info["name"] or (t.split("—", 1)[-1].strip() if "—" in t else "Client")
        src_desc = iss.get("description") or ""
        header_title = (
            f"## Préparation d'e-mail client — EN ATTENTE DE VALIDATION (`{tag}`)"
            if is_devis
            else f"## Réponse à l'e-mail du client — EN ATTENTE DE VALIDATION (`{tag}`)"
        )
        section_lbl = (
            "### Devis BROUILLON préparé par Devis et facturation"
            if is_devis
            else "### Réponse technique / métier préparée par l'équipe"
        )

        client_header_lines = []
        if real_info["name"] or real_info["email"] or real_info["lang"]:
            client_header_lines = [
                "### Coordonnées exactes du client (OBLIGATOIRE — ne jamais inventer `@example.com`)",
                f"- **Client:** {real_info['name'] or client_part}",
                f"- **Email:** {real_info['email'] or '(voir ci-dessous)'}",
                f"- **Preferred Language:** {real_info['lang'] or '(détecter depuis le message)'}",
                "",
            ]

        m_exact_msg = re.search(r"###\s*(?:Message du client|Client Message)\s*\n+(.+?)(?:\n###|\n---|\Z)", src_desc, re.DOTALL | re.IGNORECASE)
        exact_msg_lines = []
        if m_exact_msg:
            exact_msg = m_exact_msg.group(1).strip()[:800]
            exact_msg_lines = [
                "### 💬 Message EXACT du client (LIS CECI EN PREMIER et réponds directement à cette demande !)",
                f"> {exact_msg}",
                "",
            ]

        email_desc = "\n".join([
            header_title,
            "",
            *exact_msg_lines,
            *client_header_lines,
            "### Contexte & informations du client",
            src_desc[:2000],
            "",
            "---",
            section_lbl,
            work_output[:4500],
            "",
            "---",
            "### Instructions pour Commercial et marketing (E-mail client entrant — PAS de prospection)",
            "1. NE FAIS PAS de recherche web ni de prospection : le client et son adresse e-mail sont déjà ci-dessus.",
            "2. **Langue obligatoire = langue du client** (vérifie `Preferred Language` ET la langue du message client : **Français**, **English**, ou **العربية**). Rédige 100 % de l'e-mail **Y COMPRIS `Objet :`** dans CETTE langue exacte.",
            "3. **FIDÉLITÉ STRICTE AU DOSSIER :** NE JAMAIS inventer de services supplémentaires non demandés (ex. ne jamais ajouter « Automatisation IA » sur un projet de site web !). Si le client a accepté l'offre et demande la suite (`ماذا افعل الان` / `next steps`), explique clairement les prochaines étapes concrètes (1. تأكيد العرض وتوقيع العقد، 2. دفع العربون 30 % بالمبلغ الدقيق، 3. إرسال المحتوى/البدء بالتنفيذ) sans inventer un nouveau tableau de prix.",
            "4. Commence par l'en-tête (`À : <email>`, `Objet : <dans la langue du client, sans BROUILLON>`) + aperçu Markdown avec `![YE Creation](https://yayahajdar.github.io/ye-creation/assets/ye-creation-logo-light.png)`, puis fournis le corps HTML propre dans un bloc ```` ```html ```` (sans `À:` ni `Objet:` ni `[BROUILLON]` dedans — le système applique automatiquement le cadre officiel YE Creation avec logo, prix sur une ligne, bouton CTA et signature SIRET).",
            "5. **NE PAS ENVOYER L'E-MAIL.** Termine par `STATUT : EN ATTENTE DE VALIDATION D'AHMED YAHYA AVANT ENVOI`.",
        ])

        issue_payload = {
            "title": f"[Email à valider] {tag} — {client_part}",
            "description": email_desc,
            "status": "todo",
            "assigneeAgentId": comm_id,
        }
        if approval_project_id:
            issue_payload["projectId"] = approval_project_id

        _, created = http_json(
            f"{pc_url}/api/companies/{pc_company}/issues",
            method="POST",
            headers=paperclip_headers(pc_key),
            payload=issue_payload,
        )
        existing_email_tags.add(tag)
        handed += 1
        print(f"[OK] Handed off {tag} -> Commercial et marketing ({created.get('id')})")

    return handed


def polish_branded_email_html(raw_html: str, ref: str, lang: str = "fr") -> str:
    """Wrap and polish the agent's HTML into a consistent, luxury YE Creation email layout."""
    body = (raw_html or "").strip()
    m_body = re.search(r"<body[^>]*>(.*?)</body>", body, re.DOTALL | re.IGNORECASE)
    if m_body:
        body = m_body.group(1).strip()

    body = re.sub(
        r"<(p|div)[^>]*>\s*(?:<strong[^>]*>)?\s*(?:إلى|الموضوع|À|To|Objet|Subject)\s*[:：].*?</\1>",
        "",
        body,
        flags=re.DOTALL | re.IGNORECASE,
    )
    body = re.sub(r"<img[^>]*ye-creation-logo[^>]*>", "", body, flags=re.IGNORECASE)
    body = re.sub(r"\s*[\(\[]\s*BROUILLON\s*[\)\]]\s*", " ", body, flags=re.IGNORECASE)
    # Fail-safe: never allow hallucinated personal name variants — use company name YE Creation
    body = re.sub(r"يحيى\s+حيدر", "YE Creation", body)
    body = re.sub(r"\bYahya\s+Ha[iy]dar\b", "YE Creation", body, flags=re.IGNORECASE)

    body = re.sub(
        r"<table\b[^>]*>",
        '<table width="100%" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;margin:18px 0 22px;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">',
        body,
        flags=re.IGNORECASE,
    )
    body = re.sub(
        r"<th\b([^>]*)>",
        '<th\\1 style="background:#fff7f2;color:#9a3412;font-weight:700;font-size:13px;padding:11px 14px;border-bottom:2px solid #fed7aa;">',
        body,
        flags=re.IGNORECASE,
    )
    body = re.sub(
        r"<td\b([^>]*)>",
        '<td\\1 style="padding:11px 14px;border-bottom:1px solid #eef2f7;font-size:13.5px;line-height:1.65;color:#1e293b;vertical-align:top;">',
        body,
        flags=re.IGNORECASE,
    )
    body = re.sub(
        r"(\d[\d\s.,]*\s?€)",
        r'<span style="white-space:nowrap;direction:ltr;unicode-bidi:isolate;font-weight:700;color:#ea580c;">\1</span>',
        body,
    )

    is_ar = lang == "ar" or bool(re.search(r"[\u0600-\u06FF]", body))
    is_en = (not is_ar) and (lang == "en")
    dir_attr = "rtl" if is_ar else "ltr"
    align = "right" if is_ar else "left"
    badge_txt = f"المرجع {ref}" if is_ar else (f"Ref. {ref}" if is_en else f"Réf. {ref}")
    cta_txt = (
        "الرد على هذه الرسالة أو حجز مكالمة مجانية (30 دقيقة)"
        if is_ar
        else (
            "Reply to this email or book a free 30-min call"
            if is_en
            else "Répondre à cet e-mail ou fixer un appel gratuit (30 min)"
        )
    )
    sign_name = "YE Creation"
    sign_role = (
        "حلول رقمية وذكاء اصطناعي — مؤسسة فردية (Entrepreneur individuel)"
        if is_ar
        else (
            "Digital & AI Solutions — Sole Proprietorship"
            if is_en
            else "Solutions Digitales & IA — Entrepreneur individuel"
        )
    )
    sign_legal = (
        "بلوا (41000)، فرنسا • SIRET 134 124 387 00017 • TVA non applicable, art. 293 B du CGI"
        if is_ar
        else "Blois (41000), France • SIRET 134 124 387 00017 • TVA non applicable, art. 293 B du CGI"
    )
    from_email = os.environ.get("SMTP_FROM_EMAIL", "ycreation.admin@gmail.com").strip()

    return f"""<!DOCTYPE html>
<html lang="{'ar' if is_ar else ('en' if is_en else 'fr')}" dir="{dir_attr}">
<body style="margin:0;padding:24px 12px;background:#f3f6fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Tahoma,Arial,sans-serif;color:#0f172a;">
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 12px 32px rgba(15,23,42,0.08);" dir="{dir_attr}">
    <tr>
      <td style="height:5px;background:linear-gradient(90deg,#ff6400,#ff944d);font-size:0;line-height:0;">&nbsp;</td>
    </tr>
    <tr>
      <td style="padding:22px 28px 18px;border-bottom:1px solid #f1f5f9;">
        <table width="100%" cellpadding="0" cellspacing="0" border="0">
          <tr>
            <td style="text-align:{align};vertical-align:middle;">
              <img src="https://yayahajdar.github.io/ye-creation/assets/ye-creation-logo-light.png" alt="YE Creation — Digital &amp; AI Solutions" width="176" style="display:block;height:auto;border:0;" />
            </td>
            <td style="text-align:{'left' if is_ar else 'right'};vertical-align:middle;">
              <span style="display:inline-block;padding:5px 12px;border-radius:999px;background:#fff4ed;border:1px solid #fed7aa;color:#c2410c;font-size:11.5px;font-weight:700;white-space:nowrap;">{badge_txt}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:26px 28px 18px;text-align:{align};font-size:14.5px;line-height:1.78;color:#1e293b;">
        {body}
        <div style="text-align:center;margin:26px 0 10px;">
          <a href="mailto:{from_email}?subject={urllib.parse.quote(badge_txt)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#ff6400;color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;box-shadow:0 6px 18px rgba(255,100,0,0.28);">{cta_txt}</a>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:18px 28px;background:#f8fafc;border-top:1px solid #e5e9f2;text-align:{align};">
        <div style="font-size:13.5px;font-weight:700;color:#0f172a;margin-bottom:2px;">{sign_name}</div>
        <div style="font-size:12.5px;color:#475569;margin-bottom:4px;">{sign_role}</div>
        <div style="font-size:11.5px;color:#64748b;line-height:1.5;">
          {sign_legal}<br />
          <a href="https://yayahajdar.github.io/ye-creation/" style="color:#ea580c;text-decoration:none;font-weight:600;">yayahajdar.github.io/ye-creation</a>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>"""


PRICE_NEGOTIATION_KEYWORDS = (
    "ارخص", "أرخص", "تخفيض", "خصم", "سعر اقل", "سعر أقل", "سعر افضل", "سعر أفضل",
    "غالي", "مرتفع", "نقص السعر", "خفض السعر", "تعديل السعر", "ميزانيتي", "ميزانية",
    "moins cher", "remise", "réduction", "reduction", "baisser", "trop cher", "geste commercial", "mon budget",
    "cheaper", "discount", "lower price", "too expensive", "better price", "my budget", "budget ",
    "alerte écart de prix", "alerte écart de prices", "écart de prix",
)


def detect_price_negotiation_alert(desc: str, draft_comment: str, html_code: str) -> tuple:
    """Detect if the client asked for a cheaper price/discount and extract client message + price comparison."""
    clean_desc = ZW_RE.sub("", desc or "")
    clean_draft = ZW_RE.sub("", draft_comment or "")
    clean_html = ZW_RE.sub("", html_code or "")

    client_msg = ""
    m_msg = re.search(r"###\s*(?:Message EXACT du client|Message du client)\s*\n+(.+?)(?:\n###|\n---|\Z)", clean_desc, re.DOTALL | re.IGNORECASE)
    if m_msg:
        client_msg = " ".join(m_msg.group(1).lstrip("> ").strip().split())[:260]

    combined_low = f"{client_msg}\n{clean_desc}\n{clean_draft}".lower()
    is_price_alert = any(k in combined_low for k in PRICE_NEGOTIATION_KEYWORDS)

    # Extract previous price ONLY from the same reference's Historique section (never mix new response or other dossiers)
    price_re = re.compile(r"\d[\d\s.,]*\s?€")
    m_hist = re.search(r"###\s*Historique du dossier[^\n]*\n+(.+?)(?:\n###|\n---|\Z)", clean_desc, re.DOTALL | re.IGNORECASE)
    hist_text = m_hist.group(1) if m_hist else ""
    if not hist_text:
        m_dev = re.search(r"###\s*Devis BROUILLON[^\n]*\n+(.+?)(?:\n###|\n---|\Z)", clean_desc, re.DOTALL | re.IGNORECASE)
        hist_text = m_dev.group(1) if m_dev else ""
    prev_prices = sorted(set(p.strip() for p in price_re.findall(hist_text)))[:4]
    new_prices = sorted(set(p.strip() for p in price_re.findall(re.sub(r"<[^>]+>", " ", clean_html))))[:4]

    parts = []
    if is_price_alert:
        parts.append("🚨 العميل طلب سعراً أرخص / تفاوضاً على السعر — يُرجى مراجعة السعر قبل الموافقة!")
    if client_msg:
        parts.append(f"💬 رسالة العميل: «{client_msg}»")
    if prev_prices or new_prices:
        prev_str = " / ".join(prev_prices) if prev_prices else "—"
        new_str = " / ".join(new_prices) if new_prices else "—"
        parts.append(f"💶 السعر السابق: {prev_str}  ←  السعر المقترح في المسودة: {new_str}")

    return is_price_alert, client_msg, "\n".join(parts)


def send_approval_notifications(
    ref: str,
    to_addr: str,
    subject: str,
    preview_url: str,
    issue_ident: str = "",
    is_price_alert: bool = False,
    alert_summary: str = "",
) -> None:
    """Send an instant macOS notification banner + Gmail alert (for iPhone & Mac) when an email awaits approval."""
    # 1. Native macOS notification with sound
    try:
        safe_to = (to_addr or "العميل").replace('"', "'")
        safe_ref = (ref or "YE").replace('"', "'")
        if is_price_alert:
            notif_title = "🚨 YE Creation — العميل طلب سعراً أرخص!"
            notif_body = f"تفاوض سعر مع {safe_to} ({safe_ref}) — افتح Inbox للمراجعة قبل الإرسال"
        else:
            notif_title = "YE Creation — بانتظار موافقتك"
            notif_body = f"إيميل جاهز إلى {safe_to} ({safe_ref}) — افتح Inbox في Paperclip للموافقة"
        script = f'display notification "{notif_body}" with title "{notif_title}" sound name "Glass"'
        subprocess.run(["osascript", "-e", script], check=False, timeout=5)
    except Exception:
        pass

    # 2. Instant Gmail notification to admin inbox (pings iPhone + Mac immediately)
    try:
        admin_email = os.environ.get("NOTIFY_EMAIL", "").strip() or os.environ.get("SMTP_USER", "").strip()
        smtp_pass = os.environ.get("SMTP_APP_PASSWORD", "").strip()
        if not admin_email or not smtp_pass:
            return
        iphone_inbox = "https://mac-mini-de-yahya.tailad6adb.ts.net:3100/YCR/inbox"
        mac_inbox = "http://localhost:3100/YCR/inbox"
        task_path = f"/YCR/issues/{issue_ident}" if issue_ident else "/YCR/inbox"
        iphone_task = f"https://mac-mini-de-yahya.tailad6adb.ts.net:3100{task_path}"
        bar_bg = "linear-gradient(90deg,#dc2626,#f97316)" if is_price_alert else "linear-gradient(90deg,#ff6400,#ff944d)"
        alert_box = ""
        if alert_summary:
            box_bg = "#fef2f2" if is_price_alert else "#fff7ed"
            box_border = "#fecaca" if is_price_alert else "#fed7aa"
            box_color = "#991b1b" if is_price_alert else "#9a3412"
            alert_html_lines = "<br />".join(
                line.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                for line in alert_summary.splitlines()
            )
            alert_box = f"""<div style="margin:0 0 16px;padding:12px 14px;border-radius:10px;background:{box_bg};border:1px solid {box_border};color:{box_color};font-size:13.5px;font-weight:600;line-height:1.7;">{alert_html_lines}</div>"""

        badge_lbl = (
            f"🚨 تنبيه تفاوض على السعر — YE Creation ({ref})"
            if is_price_alert
            else f"🔔 إشعار موافقة — YE Creation ({ref})"
        )
        heading = (
            f"العميل ({to_addr or 'العميل'}) طلب سعراً أرخص!"
            if is_price_alert
            else f"إيميل جاهز للإرسال إلى {to_addr or 'العميل'}"
        )
        email_subj = (
            f"🚨 [تفاوض على السعر!] العميل يطلب سعراً أرخص — {to_addr or 'العميل'} ({ref})"
            if is_price_alert
            else f"🔔 [بانتظار موافقتك] إيميل جاهز إلى {to_addr or 'العميل'} ({ref})"
        )

        html_alert = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl">
<body style="margin:0;padding:20px;background:#f3f6fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Tahoma,Arial,sans-serif;color:#0f172a;">
  <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:14px;border:1px solid #e2e8f0;overflow:hidden;">
    <div style="height:5px;background:{bar_bg};"></div>
    <div style="padding:22px 24px;text-align:right;line-height:1.7;">
      <div style="font-size:12px;font-weight:700;color:{'#dc2626' if is_price_alert else '#ea580c'};margin-bottom:6px;">{badge_lbl}</div>
      <h2 style="margin:0 0 12px;font-size:18px;color:#0f172a;">{heading}</h2>
      {alert_box}
      <p style="margin:0 0 16px;font-size:14px;color:#475569;"><strong>الموضوع:</strong> {subject}</p>
      <div style="margin:18px 0;">
        <a href="{preview_url}" style="display:inline-block;padding:11px 18px;margin:0 0 10px 8px;border-radius:10px;background:#0f172a;color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">👁️ معاينة الإيميل بالشعار</a>
        <a href="{iphone_inbox}" style="display:inline-block;padding:11px 18px;margin:0 0 10px 8px;border-radius:10px;background:#ff6400;color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;">✅ افتح Inbox للموافقة (آيفون)</a>
        <a href="{mac_inbox}" style="display:inline-block;padding:11px 18px;margin:0 0 10px 8px;border-radius:10px;background:#f1f5f9;color:#0f172a;font-size:13.5px;font-weight:700;text-decoration:none;">💻 افتح Inbox (الكمبيوتر)</a>
      </div>
      <p style="margin:14px 0 0;font-size:12.5px;color:#64748b;">رابط المهمة المباشر: <a href="{iphone_task}" style="color:#ea580c;">{issue_ident or 'Paperclip'}</a> — اضغط <strong>Approve</strong> في Inbox أو اكتب السعر الذي تريده في التعليق قبل الموافقة.</p>
    </div>
  </div>
</body>
</html>"""
        send_smtp_html_email(admin_email, email_subj, html_alert)
    except Exception as exc:
        print(f"[WARN] Admin notification alert failed: {exc}", file=sys.stderr)


def publish_email_previews(
    pc_url: str,
    pc_company: str,
    pc_key: str,
    inbox_url: str,
    sync_secret: str,
    issues: list,
    approval_project_id: str = "",
    roster: dict = None,
) -> int:
    if not sync_secret:
        return 0

    tag_re = re.compile(r"(?:YE-\d{8}-[A-Z0-9]+|REPLY-[A-Z0-9-]+)")
    html_block_re = re.compile(r"```(?:html)?\s*(<[^>]+>.*?)```", re.DOTALL | re.IGNORECASE)
    to_re = re.compile(r"(?:À|To|المستلم|إلى)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    subj_re = re.compile(r"(?:Objet|Subject|الموضوع)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    preview_endpoint = inbox_url.rstrip("/") + "/preview"
    inbox_headers = {"Authorization": f"Bearer {sync_secret}"}
    own_email = os.environ.get("SMTP_FROM_EMAIL", os.environ.get("SMTP_USER", "")).strip()

    published = 0
    for iss in issues:
        title = iss.get("title") or ""
        if not title.startswith("[Email à valider]") or iss.get("status") not in ("done", "in_review", "blocked"):
            continue
        iid = iss.get("id")
        if not iid:
            continue

        _, comments = http_json(
            f"{pc_url}/api/issues/{iid}/comments",
            method="GET",
            headers=paperclip_headers(pc_key),
        )
        if isinstance(comments, dict):
            comments = comments.get("comments") or comments.get("items") or []

        comments_sorted = sorted(comments, key=lambda c: c.get("createdAt") or "")
        approval_words = (
            "موافق", "ارسل", "أرسل", "إرسال", "اعتمد",
            "approuvé", "approuve", "approve", "approved", "envoyer", "send",
        )
        last_agent_ts = ""
        last_human_edit_ts = ""
        last_preview_ts = ""
        last_html_ts = ""
        html_code = ""
        meta_to = ""
        meta_subj = ""
        draft_comment_body = ""

        for c in comments_sorted:
            ts = c.get("createdAt") or ""
            raw_body = c.get("body") or ""
            body = ZW_RE.sub("", raw_body)
            if "/preview/" in body:
                last_preview_ts = ts
                continue
            if "EMAIL_SENT_OK" in body:
                continue
            if c.get("authorAgentId"):
                last_agent_ts = ts
                m_html = html_block_re.search(body)
                if m_html:
                    last_html_ts = ts
                    draft_comment_body = body
                    html_code = m_html.group(1).strip()
                    mt = to_re.search(body)
                    ms = subj_re.search(body)
                    raw_to = mt.group(1).strip().strip("*` ") if mt else ""
                    me = EMAIL_RE.search(raw_to)
                    meta_to = me.group(0) if me else raw_to
                    meta_subj = ms.group(1).strip().strip("*` ") if ms else title
            else:
                txt_low = body.strip().lower()
                is_pure_approval = any(w in txt_low for w in approval_words) and len(txt_low) <= 140
                if txt_low and not is_pure_approval:
                    last_human_edit_ts = ts

        # If Ahmed Yahya wrote an edit instruction (e.g. "اعرض عليه ١٠٠٠ يورو"), wake Commercial et marketing immediately!
        if last_human_edit_ts and last_human_edit_ts > last_agent_ts:
            comm_id = (roster or {}).get("commercial") or iss.get("assigneeAgentId")
            if comm_id:
                try:
                    http_json(
                        f"{pc_url}/api/issues/{iid}",
                        method="PATCH",
                        headers=paperclip_headers(pc_key),
                        payload={"status": "todo", "assigneeAgentId": comm_id},
                    )
                    http_json(
                        f"{pc_url}/api/agents/{comm_id}/wakeup",
                        method="POST",
                        headers=paperclip_headers(pc_key),
                        payload={"reason": "issue_comment", "payload": {"issueId": iid}},
                    )
                    print(f"[OK] Woke Commercial et marketing for human edit on {iss.get('identifier') or iid}")
                except Exception as exc:
                    print(f"[WARN] Could not wake Commercial for edit on {iid}: {exc}", file=sys.stderr)
            continue

        if not html_code or (last_preview_ts and last_html_ts <= last_preview_ts):
            continue

        m_ref = tag_re.search(title)
        ref = m_ref.group(0) if m_ref else "YE"
        if is_placeholder_email(meta_to, own_email):
            real_info = find_real_client_info(ref, issues, own_email)
            if real_info["email"]:
                meta_to = real_info["email"]
        clean_subj = re.sub(r"\s*[\(\[]\s*BROUILLON\s*[\)\]]\s*", " ", meta_subj, flags=re.IGNORECASE).strip()
        polished_html = polish_branded_email_html(html_code, ref)

        _, res = http_json(
            preview_endpoint,
            method="PUT",
            headers=inbox_headers,
            payload={
                "ref": ref,
                "to": meta_to,
                "subject": clean_subj or meta_subj,
                "html": polished_html,
            },
        )
        preview_url = res.get("previewUrl")
        if preview_url:
            is_price_alert, _client_msg, alert_summary = detect_price_negotiation_alert(
                iss.get("description") or "", draft_comment_body, html_code
            )
            comment_lines = ["---"]
            if is_price_alert:
                comment_lines.append(f"## 🚨 تنبيه تفاوض على السعر! إيميل مقترح إلى `{meta_to or 'العميل'}`")
            else:
                comment_lines.append(f"## ✉️ الإيميل جاهز للإرسال إلى `{meta_to or 'العميل'}`")
            if alert_summary:
                comment_lines.append("")
                for ln in alert_summary.splitlines():
                    comment_lines.append(f"> {ln}")
            comment_lines.extend([
                "",
                f"1. 👁️ **معاينة الإيميل الكامل بالشعار قبل الإرسال:** **[اضغط هنا للمعاينة]({preview_url})**",
                "2. ✅ **لإرسال الإيميل فعلياً الآن:** اضغط **`Approve`** في `Inbox` أو اكتب هنا كلمة **`موافق`** *(أو `APPROUVÉ`)* وسيُرسل تلقائياً خلال 30 ثانية.",
                "3. ✏️ **إذا أردت تعديل السعر أو النص:** اكتب السعر أو التعديل المطلوب هنا أولاً، ثم وافق بعد ظهور النسخة المحدثة.",
                "---",
            ])
            comment_body = "\n".join(comment_lines)
            http_json(
                f"{pc_url}/api/issues/{iid}/comments",
                method="POST",
                headers=paperclip_headers(pc_key),
                payload={"body": comment_body},
            )
            patch_body = {"status": "in_review"}
            if approval_project_id:
                patch_body["projectId"] = approval_project_id
            http_json(
                f"{pc_url}/api/issues/{iid}",
                method="PATCH",
                headers=paperclip_headers(pc_key),
                payload=patch_body,
            )
            # Create a native Paperclip Board Approval so it lights up the top Inbox badge with a 1-click Approve button!
            try:
                comm_id = (roster or {}).get("commercial") or iss.get("assigneeAgentId")
                ap_title = (
                    f"🚨 تفاوض على السعر! إرسال إيميل إلى {meta_to or 'العميل'} ({ref})"
                    if is_price_alert
                    else f"✉️ إرسال إيميل إلى {meta_to or 'العميل'} ({ref})"
                )
                ap_summary_lines = []
                if alert_summary:
                    ap_summary_lines.append(alert_summary)
                ap_summary_lines.append(f"الموضوع: {clean_subj or meta_subj}")
                ap_summary_lines.append(f"👁️ معاينة بالشعار: {preview_url}")
                ap_summary_lines.append("اضغط Approve لإرسال الإيميل فوراً إلى العميل (أو افتح المهمة لتعديل السعر).")
                http_json(
                    f"{pc_url}/api/companies/{pc_company}/approvals",
                    method="POST",
                    headers=paperclip_headers(pc_key),
                    payload={
                        "type": "request_board_approval",
                        "requestedByAgentId": comm_id,
                        "issueIds": [iid],
                        "payload": {
                            "title": ap_title,
                            "summary": "\n".join(ap_summary_lines),
                            "previewUrl": preview_url,
                            "to": meta_to,
                            "subject": clean_subj or meta_subj,
                            "issueId": iid,
                        },
                    },
                )
            except Exception as exc:
                print(f"[WARN] Could not create Paperclip native approval for {ref}: {exc}", file=sys.stderr)

            # Fire instant macOS desktop notification + Gmail alert (for iPhone & Mac)
            send_approval_notifications(
                ref=ref,
                to_addr=meta_to,
                subject=clean_subj or meta_subj,
                preview_url=preview_url,
                issue_ident=iss.get("identifier") or "",
                is_price_alert=is_price_alert,
                alert_summary=alert_summary,
            )
            published += 1
            print(f"[OK] Published live HTML preview + Inbox approval + alert for {ref} -> {preview_url}")

    return published


def send_smtp_html_email(to_addr: str, subject: str, html_body: str, reply_to_msgid: str = "") -> None:
    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com").strip()
    smtp_port = int(os.environ.get("SMTP_PORT", "465").strip() or "465")
    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_APP_PASSWORD", "").replace(" ", "").strip()
    from_email = os.environ.get("SMTP_FROM_EMAIL", smtp_user).strip()
    from_name = os.environ.get("SMTP_FROM_NAME", "YE Creation").strip()

    if not smtp_user or not smtp_pass:
        raise RuntimeError("SMTP_USER or SMTP_APP_PASSWORD not configured in .env.paperclip")

    msg = MIMEMultipart("alternative")
    msg["From"] = f"{from_name} <{from_email}>"
    msg["To"] = to_addr
    msg["Subject"] = subject
    msg["Reply-To"] = from_email
    if reply_to_msgid:
        msg["In-Reply-To"] = reply_to_msgid
        msg["References"] = reply_to_msgid

    plain_fallback = re.sub(r"<[^>]+>", " ", html_body)
    plain_fallback = re.sub(r"\s+", " ", plain_fallback).strip()
    msg.attach(MIMEText(plain_fallback, "plain", "utf-8"))
    msg.attach(MIMEText(html_body, "html", "utf-8"))

    with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=20) as server:
        server.login(smtp_user, smtp_pass)
        server.sendmail(from_email, [to_addr], msg.as_string())


def send_approved_emails(pc_url: str, pc_company: str, pc_key: str, issues: list) -> int:
    smtp_pass = os.environ.get("SMTP_APP_PASSWORD", "").strip()
    if not smtp_pass:
        return 0

    html_block_re = re.compile(r"```(?:html)?\s*(<[^>]+>.*?)```", re.DOTALL | re.IGNORECASE)
    zw_re = re.compile(r"[\u200b-\u200f\u202a-\u202e\ufeff]")
    email_re = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
    subj_re = re.compile(r"(?:Objet|Subject|الموضوع)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    msgid_re = re.compile(r"Original-Message-ID:\s*(<[^>]+>)", re.IGNORECASE)
    approval_words = (
        "موافق", "ارسل", "أرسل", "إرسال", "اعتمد",
        "approuvé", "approuve", "approve", "approved", "envoyer", "send"
    )
    from_email = os.environ.get("SMTP_FROM_EMAIL", os.environ.get("SMTP_USER", "")).strip()

    # Load Paperclip native approvals so clicking the 1-click "Approve" button in Inbox also triggers sending!
    approvals_by_issue = {}
    try:
        _, approvals_list = http_json(
            f"{pc_url}/api/companies/{pc_company}/approvals",
            method="GET",
            headers=paperclip_headers(pc_key),
        )
        if isinstance(approvals_list, dict):
            approvals_list = approvals_list.get("approvals") or approvals_list.get("items") or []
        for ap in approvals_list or []:
            ap_payload = ap.get("payload") or {}
            ap_iid = ap_payload.get("issueId")
            if ap_iid:
                approvals_by_issue.setdefault(ap_iid, []).append(ap)
    except Exception:
        pass

    sent_count = 0
    for iss in issues:
        title = iss.get("title") or ""
        if not any(
            title.startswith(p)
            for p in ("[Email à valider]", "[Envoi validé]", "[Réponse client", "[Devis ")
        ):
            continue
        iid = iss.get("id")
        if not iid:
            continue

        _, comments = http_json(
            f"{pc_url}/api/issues/{iid}/comments",
            method="GET",
            headers=paperclip_headers(pc_key),
        )
        if isinstance(comments, dict):
            comments = comments.get("comments") or comments.get("items") or []

        # Order chronologically by createdAt so we can support resending AFTER an edit + new approval
        comments_sorted = sorted(comments, key=lambda c: c.get("createdAt") or "")
        last_sent_ts = ""
        last_approval_ts = ""
        last_html_ts = ""
        html_code = ""
        subject = ""
        to_addr = ""

        for c in comments_sorted:
            ts = c.get("createdAt") or ""
            body = zw_re.sub("", c.get("body") or "")
            if "EMAIL_SENT_OK" in body:
                last_sent_ts = ts
                continue

            m_html = html_block_re.search(body)
            if m_html:
                last_html_ts = ts
                html_code = m_html.group(1).strip()
                # Reset recipient & subject for each new draft so previous recipients never bleed over
                new_to = ""
                ms = subj_re.search(body)
                if ms:
                    subject = ms.group(1).strip().strip("*` ")
                for line in body.splitlines()[:22]:
                    if any(k in line.lower() for k in ("à :", "à:", "to:", "المستلم", "إلى")):
                        me = email_re.search(line)
                        if me:
                            new_to = me.group(0)
                            break
                if not new_to:
                    # Also check the first 4 lines (e.g. "إليك نص البريد للعميل فؤاد (fouadftean@gmail.com)")
                    me = email_re.search("\n".join(body.splitlines()[:6]))
                    if me and me.group(0).lower() != from_email.lower():
                        new_to = me.group(0)
                if new_to:
                    to_addr = new_to

            if c.get("authorAgentId") is None:
                txt = body.strip().lower()
                if any(w in txt for w in approval_words) and len(txt) <= 140:
                    last_approval_ts = ts

        # Check if user clicked the native 1-click "Approve" button in Paperclip Inbox!
        issue_approvals = approvals_by_issue.get(iid, [])
        has_pending_approval = any(ap.get("status") == "pending" for ap in issue_approvals)
        if has_pending_approval and iss.get("status") == "blocked":
            try:
                http_json(
                    f"{pc_url}/api/issues/{iid}",
                    method="PATCH",
                    headers=paperclip_headers(pc_key),
                    payload={"status": "in_review"},
                )
            except Exception:
                pass
        for ap in issue_approvals:
            if ap.get("status") == "approved":
                ap_ts = ap.get("decidedAt") or ap.get("updatedAt") or ap.get("createdAt") or ""
                if ap_ts > last_approval_ts:
                    last_approval_ts = ap_ts

        # Only send if there is a fresh human approval AFTER the last sent confirmation (and HTML exists)
        if not html_code or not last_approval_ts or last_approval_ts <= last_sent_ts:
            continue
        # If an email was already sent once on this issue, require a newer HTML draft before resending
        if last_sent_ts and last_html_ts <= last_sent_ts:
            continue

        desc_txt = ZW_RE.sub("", iss.get("description") or "")
        m_ref = re.search(r"(?:YE-\d{8}-[A-Z0-9]+|REPLY-[A-Z0-9-]+)", title)
        ref = m_ref.group(0) if m_ref else "YE"
        if is_placeholder_email(to_addr, from_email):
            to_addr = ""
            for me in email_re.finditer(desc_txt):
                if not is_placeholder_email(me.group(0), from_email):
                    to_addr = me.group(0)
                    break
        if is_placeholder_email(to_addr, from_email):
            real_info = find_real_client_info(ref, issues, from_email)
            if real_info["email"]:
                to_addr = real_info["email"]
        if not subject:
            subject = title.replace("[Email à valider]", "YE Creation —").strip()
        subject = re.sub(r"\s*[\(\[]\s*BROUILLON\s*[\)\]]\s*", " ", subject, flags=re.IGNORECASE).strip()
        if not html_code or is_placeholder_email(to_addr, from_email):
            continue

        m_mid = msgid_re.search(desc_txt)
        reply_to_msgid = m_mid.group(1).strip() if m_mid else ""
        polished_html = polish_branded_email_html(html_code, ref)

        try:
            send_smtp_html_email(to_addr, subject, polished_html, reply_to_msgid=reply_to_msgid)
            http_json(
                f"{pc_url}/api/issues/{iid}/comments",
                method="POST",
                headers=paperclip_headers(pc_key),
                payload={
                    "body": f"✔ **E-mail envoyé avec succès** à `{to_addr}` depuis `{from_email}`.\n\n`EMAIL_SENT_OK`"
                },
            )
            http_json(
                f"{pc_url}/api/issues/{iid}",
                method="PATCH",
                headers=paperclip_headers(pc_key),
                payload={"status": "done"},
            )
            # Also clear any still-pending native approval card in Inbox if user approved via comment ("موافق")
            for ap in issue_approvals:
                if ap.get("status") == "pending" and ap.get("id"):
                    try:
                        http_json(
                            f"{pc_url}/api/approvals/{ap['id']}/approve",
                            method="POST",
                            headers=paperclip_headers(pc_key),
                            payload={"decisionNote": "Approved via comment & sent automatically"},
                        )
                    except Exception:
                        pass
            sent_count += 1
            print(f"[OK] Sent approved HTML email for {title} -> {to_addr}")
        except Exception as exc:
            print(f"[WARN] Failed to send approved email for {title}: {exc}", file=sys.stderr)

    return sent_count


def decode_mime_header(value: str) -> str:
    if not value:
        return ""
    parts = decode_header(value)
    out = []
    for chunk, charset in parts:
        if isinstance(chunk, bytes):
            out.append(chunk.decode(charset or "utf-8", errors="replace"))
        else:
            out.append(str(chunk))
    return "".join(out).strip()


def extract_clean_email_body(msg) -> str:
    text = ""
    if msg.is_multipart():
        for part in msg.walk():
            ctype = part.get_content_type()
            disp = str(part.get("Content-Disposition") or "")
            if ctype == "text/plain" and "attachment" not in disp.lower():
                payload = part.get_payload(decode=True)
                if payload:
                    text = payload.decode(part.get_content_charset() or "utf-8", errors="replace")
                    break
        if not text:
            for part in msg.walk():
                if part.get_content_type() == "text/html":
                    payload = part.get_payload(decode=True)
                    if payload:
                        html = payload.decode(part.get_content_charset() or "utf-8", errors="replace")
                        text = re.sub(r"<[^>]+>", " ", html)
                        break
    else:
        payload = msg.get_payload(decode=True)
        if payload:
            text = payload.decode(msg.get_content_charset() or "utf-8", errors="replace")

    # Strip quoted reply lines so the agent sees the client's fresh reply cleanly
    clean_lines = []
    for line in text.splitlines():
        s = line.strip()
        if s.startswith(">"):
            continue
        if re.match(r"^(On .+ wrote:|Le .+ a écrit\s*:|في .+ كتب)", s, re.IGNORECASE):
            break
        clean_lines.append(line)
    return "\n".join(clean_lines).strip()[:3000]


def build_ref_history_summary(pc_url: str, pc_key: str, ref: str, issues: list) -> str:
    """Gather previous quotes & prices for the same YE-... reference so agents spot price discrepancies."""
    if not ref:
        return ""
    ref_code = ref.replace("REPLY-", "")
    matches = []
    price_re = re.compile(r"\d[\d\s.,]*\s?€")
    for iss in issues:
        t = iss.get("title") or ""
        if ref_code not in t:
            continue
        iid = iss.get("id")
        if not iid:
            continue
        comment = get_latest_agent_comment(pc_url, iid, pc_key)
        prices = sorted(set(m.strip() for m in price_re.findall(comment)))[:8]
        price_str = ", ".join(prices) if prices else "—"
        matches.append(f"- **{iss.get('identifier') or ''} {t}** (`{iss.get('status')}`) — Prix mentionnés : {price_str}")
    if not matches:
        return ""
    return "\n".join(matches[:6])


def poll_gmail_client_replies(pc_url: str, pc_company: str, pc_key: str, roster: dict, issues: list) -> int:
    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_APP_PASSWORD", "").replace(" ", "").strip()
    if not smtp_user or not smtp_pass:
        return 0

    state_file = Path(__file__).resolve().parent / ".processed-gmail-ids.json"
    try:
        processed = set(json.loads(state_file.read_text(encoding="utf-8"))) if state_file.exists() else set()
    except Exception:
        processed = set()

    blocked_senders = (
        smtp_user.lower(),
        "no-reply", "noreply", "mailer-daemon", "postmaster@",
        "accounts.google.com", "googlecommunityteam", "cloudflare",
        "github.com", "netlify.com", "newsletter", "notifications@",
    )

    routed = 0
    try:
        with imaplib.IMAP4_SSL("imap.gmail.com", 993, timeout=15) as imap:
            imap.login(smtp_user, smtp_pass)
            imap.select("INBOX")
            # Check recent messages (even if already read on phone), deduplicated by Message-ID
            since_date = time.strftime("%d-%b-%Y", time.gmtime(time.time() - 86400 * 2))
            status, data = imap.search(None, "SINCE", since_date)
            if status != "OK" or not data or not data[0]:
                return 0

            msg_nums = data[0].split()[-15:]  # Check up to 15 newest emails from last 48h
            for num in msg_nums:
                st, raw_data = imap.fetch(num, "(BODY.PEEK[])")
                if st != "OK" or not raw_data or not isinstance(raw_data[0], tuple):
                    continue
                msg = email.message_from_bytes(raw_data[0][1])

                msg_id = (msg.get("Message-ID") or f"uid-{num.decode()}").strip()
                if msg_id in processed:
                    continue

                from_name, from_email = parseaddr(decode_mime_header(msg.get("From") or ""))
                from_low = from_email.lower()
                if not from_email or any(b in from_low for b in blocked_senders):
                    processed.add(msg_id)
                    continue
                if msg.get("List-Unsubscribe") or (msg.get("Auto-Submitted") or "").lower() not in ("", "no"):
                    processed.add(msg_id)
                    continue

                subject = decode_mime_header(msg.get("Subject") or "(Sans objet)")
                body = extract_clean_email_body(msg)
                if len(body) < 2:
                    processed.add(msg_id)
                    continue

                # Only process genuine client replies (Re:/Fwd:/In-Reply-To/YE- ref/REPLY- ref)
                is_reply_thread = bool(
                    msg.get("In-Reply-To")
                    or re.search(r"(?:YE-\d{8}-[A-Z0-9]+|REPLY-[A-Z0-9-]+)", subject + " " + body)
                    or re.match(r"^\s*(re|رد|tr|fwd|المرجع|réf\.|ref\.)\s*[:：\s]", subject, re.IGNORECASE)
                )
                if not is_reply_thread:
                    continue

                _, lang_label = detect_client_language(body, "fr")
                # Classify strictly from the client's reply BODY (never polluted by old Subject words!)
                role_key, spec_label = classify_specialist(body, for_reply=True)
                target_agent = roster.get(role_key) or roster.get("commercial") or roster.get("devis")
                if not target_agent:
                    continue

                m_ye = re.search(r"YE-\d{8}-[A-Z0-9]+", subject + " " + body)
                m_rep = re.search(r"REPLY-([A-Z0-9]+)", subject + " " + body)
                full_ref = m_ye.group(0) if m_ye else (m_rep.group(0) if m_rep else "")
                base_code = m_ye.group(0).split("-")[-1] if m_ye else (m_rep.group(1) if m_rep else "")
                uniq = hex(abs(hash(msg_id)))[2:6].upper()
                tag = f"REPLY-{base_code}-{uniq}" if base_code else f"REPLY-{uniq}"
                sender_label = from_name.strip() or from_email.split("@")[0]
                history_md = build_ref_history_summary(pc_url, pc_key, base_code or full_ref, issues)

                desc = "\n".join([
                    f"## Réponse e-mail reçue du client (`{tag}`)",
                    "",
                    f"- **Client:** {sender_label}",
                    f"- **Email:** {from_email}",
                    f"- **Reference:** {full_ref or tag}",
                    f"- **Original Subject:** {subject}",
                    f"- **Original-Message-ID:** {msg_id}",
                    f"- **Preferred Language:** {lang_label}",
                    f"- **Routed Specialist:** {spec_label}",
                    "",
                    "### Message du client",
                    body,
                    "",
                    "### Historique du dossier & prix précédemment proposés",
                    history_md or "(Aucun historique précédent trouvé)",
                    "",
                    "---",
                    f"### Instructions obligatoires pour {spec_label}",
                    "1. **🚨 CONTRÔLE STRICT DU PRIX** : Compare tout montant mentionné par le client avec les prix précédemment proposés dans l'historique ci-dessus. Si le prix cité par le client est **INFÉRIEUR ou DIFFÉRENT** de notre dernier devis, affiche en tout premier lieu une alerte très visible **`🚨 ALERTE ÉCART DE PRIX`** pour Ahmed Yahya (Client dit X € vs Notre devis Y €) et propose deux options (accepter ou rappeler poliment le tarif convenu).",
                    "2. **📄 SI LE CLIENT DEMANDE UN CONTRAT (`عقد` / `عقود` / `contrat`)** : Rédige **intégralement** le **Contrat de prestation de services (BROUILLON)** (Parties + SIRET 134 124 387 00017, Objet, Prix & acompte 30 %, Délais, Propriété intellectuelle, RGPD, Signatures) directement dans ta réponse — ne te contente jamais de dire qu'un contrat est prêt sans le rédiger !",
                    "3. Clôture en **done** — **Commercial et marketing** rédigera automatiquement l'e-mail HTML final dans la langue du client et attendra la validation d'Ahmed Yahya (`موافق` / `APPROUVÉ`) avant tout envoi.",
                ])

                _, created = http_json(
                    f"{pc_url}/api/companies/{pc_company}/issues",
                    method="POST",
                    headers=paperclip_headers(pc_key),
                    payload={
                        "title": f"[Réponse client {tag}] {spec_label} — {sender_label}",
                        "description": desc,
                        "status": "todo",
                        "assigneeAgentId": target_agent,
                    },
                )
                imap.store(num, "+FLAGS", "\\Seen")
                processed.add(msg_id)
                routed += 1
                print(f"[OK] Routed client Gmail reply from {from_email} -> {spec_label} ({created.get('id')})")
    except Exception as exc:
        print(f"[WARN] Gmail IMAP poll skipped: {exc}", file=sys.stderr)
    finally:
        try:
            state_file.write_text(json.dumps(list(processed)[-500:]), encoding="utf-8")
        except Exception:
            pass

    return routed


_last_cloud_poll_ts = 0.0


def sync_once(force_cloud: bool = False) -> int:
    global _last_cloud_poll_ts
    inbox_url = os.environ.get("DEVIS_INBOX_URL", "https://ye-creation-devis.ye-creation.workers.dev/api/devis").rstrip("/")
    sync_secret = os.environ.get("DEVIS_SYNC_SECRET", "").strip()
    pc_url = os.environ.get("PAPERCLIP_URL", "http://localhost:3100").rstrip("/")
    pc_key = os.environ.get("PAPERCLIP_API_KEY", "").strip()
    pc_company = os.environ.get("PAPERCLIP_COMPANY_ID", "").strip()
    pc_project = os.environ.get("PAPERCLIP_PROJECT_ID", "").strip()
    cloud_interval = int(os.environ.get("CLOUD_POLL_INTERVAL", "120").strip() or "120")
    roster = get_agent_roster()

    if not pc_company:
        raise RuntimeError("Missing PAPERCLIP_COMPANY_ID in .env.paperclip")

    # Step 1: Pull new website devis from Cloudflare KV (every 120s — <1% of free KV read quota, 0 KV.list calls!)
    synced = 0
    now_ts = time.time()
    if sync_secret and (force_cloud or (now_ts - _last_cloud_poll_ts >= cloud_interval)):
        _last_cloud_poll_ts = now_ts
        try:
            inbox_headers = {"Authorization": f"Bearer {sync_secret}"}
            _, inbox_data = http_json(inbox_url, method="GET", headers=inbox_headers)
            items = inbox_data.get("items") or []
            for entry in items:
                blob_key = entry.get("key")
                devis = entry.get("data") or {}
                if not blob_key:
                    continue

                role_key, spec_label = classify_specialist(devis.get("message", ""), devis.get("service", ""), for_reply=False)
                target_agent = roster.get(role_key) or roster.get("devis")
                if role_key in ("web", "ai", "assistance") and target_agent:
                    issue_title = f"[Analyse technique {devis.get('id', '')}] {devis.get('service', 'Projet')} — {devis.get('name', 'Client')}".strip()
                    issue_desc = build_technical_brief(devis, spec_label)
                else:
                    issue_title = f"[Devis {devis.get('id', '')}] {devis.get('service', 'Projet')} — {devis.get('name', 'Client')}".strip()
                    issue_desc = build_devis_brief(devis.get("id", "YE"), build_technical_brief(devis, "Devis et facturation"))
                    target_agent = roster.get("devis")

                issue_payload = {
                    "title": issue_title,
                    "description": issue_desc,
                    "status": "todo",
                }
                if target_agent:
                    issue_payload["assigneeAgentId"] = target_agent
                if pc_project:
                    issue_payload["projectId"] = pc_project

                _, created = http_json(
                    f"{pc_url}/api/companies/{pc_company}/issues",
                    method="POST",
                    headers=paperclip_headers(pc_key),
                    payload=issue_payload,
                )
                print(f"[OK] Routed new devis {devis.get('id')} ({devis.get('name')}) -> {spec_label} ({created.get('id')})")

                del_url = f"{inbox_url}?key={urllib.parse.quote(blob_key, safe='')}"
                http_json(del_url, method="DELETE", headers=inbox_headers)
                synced += 1
        except Exception as exc:
            print(f"[WARN] Cloud devis poll skipped: {exc}", file=sys.stderr)

    # Fetch company issues first so Gmail reply routing has full quote/price history
    issues = get_all_issues(pc_url, pc_company, pc_key)

    # Step 2: Poll Gmail IMAP for client replies -> Route to right Specialist Agent (with price history)
    replied = 0
    try:
        replied = poll_gmail_client_replies(pc_url, pc_company, pc_key, roster, issues)
        if replied:
            issues = get_all_issues(pc_url, pc_company, pc_key)
    except Exception as exc:
        print(f"[WARN] Gmail IMAP poll error: {exc}", file=sys.stderr)

    # Step 3: Technical Specialist done -> Devis et facturation
    to_devis = 0
    try:
        to_devis = handoff_technical_to_devis(pc_url, pc_company, pc_key, roster, issues)
    except Exception as exc:
        print(f"[WARN] Technical->Devis handoff error: {exc}", file=sys.stderr)

    approval_project_id = ensure_approval_project(pc_url, pc_company, pc_key)

    # Step 4: Devis done OR Specialist client reply done -> Commercial et marketing (branded HTML email)
    to_comm = 0
    try:
        to_comm = handoff_completed_work_to_commercial(pc_url, pc_company, pc_key, roster, issues, approval_project_id)
    except Exception as exc:
        print(f"[WARN] Work->Commercial handoff error: {exc}", file=sys.stderr)

    # Step 5: Publish 1-click live HTML preview link inside Paperclip + Inbox approval + notifications
    previews = 0
    try:
        previews = publish_email_previews(pc_url, pc_company, pc_key, inbox_url, sync_secret, issues, approval_project_id, roster)
    except Exception as exc:
        print(f"[WARN] Preview publish error: {exc}", file=sys.stderr)

    # Step 6: Send any HTML email explicitly approved by Ahmed Yahya ("موافق" / "ارسل" / "APPROUVÉ")
    sent = 0
    try:
        sent = send_approved_emails(pc_url, pc_company, pc_key, issues)
    except Exception as exc:
        print(f"[WARN] Approved email send error: {exc}", file=sys.stderr)

    return synced + replied + to_devis + to_comm + previews + sent


def main() -> None:
    parser = argparse.ArgumentParser(description="YE Creation Autonomous Multi-Agent Paperclip & Gmail Bridge")
    parser.add_argument("--discover", action="store_true", help="List local Paperclip companies and agents")
    parser.add_argument("--watch", action="store_true", help="Continuously orchestrate devis, handoffs & replies")
    parser.add_argument("--interval", type=int, default=30, help="Polling interval in seconds (default: 30)")
    parser.add_argument("--env", type=str, default="", help="Optional path to .env.paperclip")
    args = parser.parse_args()

    repo_root = Path(__file__).resolve().parent.parent
    env_candidates = [Path(args.env)] if args.env else [
        repo_root / ".env.paperclip",
        Path.cwd() / ".env.paperclip",
    ]
    for candidate in env_candidates:
        load_env_file(candidate)

    if args.discover:
        discover_paperclip(
            os.environ.get("PAPERCLIP_URL", "http://localhost:3100"),
            os.environ.get("PAPERCLIP_API_KEY", ""),
        )
        return

    if not args.watch:
        count = sync_once()
        print(f"Done. Processed {count} action(s).")
        return

    print(f"YE Creation Multi-Agent Orchestrator running every {args.interval}s -> {os.environ.get('PAPERCLIP_URL', 'http://localhost:3100')}")
    while True:
        try:
            count = sync_once()
            if count:
                print(f"Processed {count} autonomous action(s).")
        except Exception as exc:
            print(f"[WARN] Sync tick failed: {exc}", file=sys.stderr)
        time.sleep(max(5, args.interval))


if __name__ == "__main__":
    main()
