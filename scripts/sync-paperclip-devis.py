#!/usr/bin/env python3
"""
YE Creation — Cloud Devis Inbox -> Local Paperclip AI Agent Sync Bridge
Zero external dependencies (Python 3 standard library only).

Usage:
  1. Copy .env.paperclip.example to .env.paperclip and fill in your values.
  2. Discover your local Paperclip Company ID & Agent IDs:
       python3 scripts/sync-paperclip-devis.py --discover
  3. Run once:
       python3 scripts/sync-paperclip-devis.py
  4. Run continuously (polls every 30s):
       python3 scripts/sync-paperclip-devis.py --watch --interval 30
"""

import argparse
import json
import os
import re
import smtplib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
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
        "User-Agent": "YE-Creation-Paperclip-Sync/1.0",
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


def discover_paperclip(base_url: str, api_key: str) -> None:
    base = base_url.rstrip("/")
    print(f"Checking local Paperclip at {base} ...")
    _, companies = http_json(f"{base}/api/companies", headers=paperclip_headers(api_key))
    if isinstance(companies, dict):
        companies = companies.get("companies") or companies.get("items") or companies.get("data") or []
    if not companies:
        print("No companies found. Make sure Paperclip is running and PAPERCLIP_API_KEY is valid (if auth is enabled).")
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
                aid = ag.get("id")
                aname = ag.get("name") or "(unnamed)"
                arole = ag.get("role") or ag.get("title") or ""
                print(f"  - Agent: {aname} ({arole}) -> PAPERCLIP_AGENT_ID={aid}")
        except Exception as exc:
            print(f"  (Could not list agents: {exc})")


def detect_client_language(message: str, ui_lang: str) -> tuple:
    msg = (message or "").strip()
    if re.search(r"[\u0600-\u06FF]", msg):
        return "ar", "Arabic (ar) — dir=\"rtl\""
    low = " " + msg.lower() + " "
    en_hits = sum(1 for w in (" the ", " for ", " and ", " with ", " website", " shop", " need ", " want ", " hello", " hi ", " please", " project") if w in low)
    fr_hits = sum(1 for w in (" le ", " la ", " les ", " pour ", " avec ", " site ", " besoin", " bonjour", " merci", " devis", " projet", " souhait") if w in low)
    if en_hits > fr_hits and en_hits >= 1:
        return "en", "English (en) — dir=\"ltr\""
    if fr_hits > en_hits and fr_hits >= 1:
        return "fr", "French (fr) — dir=\"ltr\""
    lang_map = {
        "fr": ("fr", "French (fr) — dir=\"ltr\""),
        "ar": ("ar", "Arabic (ar) — dir=\"rtl\""),
        "en": ("en", "English (en) — dir=\"ltr\""),
    }
    return lang_map.get((ui_lang or "fr").lower(), ("fr", "French (fr) — dir=\"ltr\""))


def build_issue_markdown(devis: dict) -> str:
    _, lang_label = detect_client_language(devis.get("message", ""), devis.get("lang", "fr"))
    return "\n".join([
        f"## Incoming Devis Request (`{devis.get('id', 'N/A')}`)",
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
        "### Agent Instructions (Devis et facturation)",
        "1. Analyse the client's request and summarize the concrete scope, deliverables, exclusions, and timeline.",
        "2. Prepare a complete **BROUILLON (draft)** quote structure (lots, estimated hours/days, deposit & payment terms, legal EI info).",
        "3. List 2–4 short clarifying questions if anything is missing.",
        "4. Once finished, mark this issue **done** — our **Commercial et marketing** agent will automatically pick up your draft quote to draft the client email in **{lang_label}** and wait for Ahmed Yahya's explicit approval before sending.".format(lang_label=lang_label),
    ])


def handoff_completed_devis_to_secretaire(pc_url: str, pc_company: str, pc_key: str, secretaire_id: str) -> int:
    if not secretaire_id:
        return 0

    _, issues = http_json(
        f"{pc_url}/api/companies/{pc_company}/issues",
        method="GET",
        headers=paperclip_headers(pc_key),
    )
    if isinstance(issues, dict):
        issues = issues.get("issues") or issues.get("items") or issues.get("data") or []

    existing_email_refs = set()
    ref_pattern = re.compile(r"YE-\d{8}-[A-Z0-9]+")

    for iss in issues:
        title = iss.get("title") or ""
        if title.startswith("[Email à valider]"):
            m = ref_pattern.search(title)
            if m:
                existing_email_refs.add(m.group(0))

    handed_off = 0
    for iss in issues:
        title = iss.get("title") or ""
        if not title.startswith("[Devis ") or iss.get("status") != "done":
            continue
        m = ref_pattern.search(title)
        if not m:
            continue
        ref = m.group(0)
        if ref in existing_email_refs:
            continue

        issue_id = iss.get("id")
        if not issue_id:
            continue

        # Fetch Devis et facturation's draft quote comment
        _, comments = http_json(
            f"{pc_url}/api/issues/{issue_id}/comments",
            method="GET",
            headers=paperclip_headers(pc_key),
        )
        if isinstance(comments, dict):
            comments = comments.get("comments") or comments.get("items") or []

        devis_draft = ""
        for c in reversed(comments):
            if c.get("authorAgentId") and (c.get("body") or "").strip():
                devis_draft = c.get("body").strip()
                break

        if not devis_draft:
            continue

        client_part = title.split("—", 1)[-1].strip() if "—" in title else "Client"
        email_desc = "\n".join([
            f"## Préparation d'e-mail client — EN ATTENTE DE VALIDATION (`{ref}`)",
            "",
            f"Le devis **BROUILLON** a été préparé par **Devis et facturation** (Issue source : `{issue_id}`).",
            "",
            "### Demande initiale du client",
            (iss.get("description") or "—")[:1800],
            "",
            "---",
            "### Devis BROUILLON préparé par Devis et facturation",
            devis_draft[:4500],
            "",
            "---",
            "### Instructions pour Commercial et marketing (E-mail client entrant — PAS de prospection)",
            "1. NE FAIS PAS de recherche web ni de prospection : le client et son adresse e-mail sont déjà ci-dessus.",
            "2. **Langue obligatoire = langue du client** (vérifie `Preferred Language` ET la langue du `Client Message` : **Français**, **English**, ou **العربية**). Rédige 100 % de l'e-mail (Objet, salutation, tableau du devis, questions, bouton, signature) dans CETTE langue exacte. Si le client écrit en arabe, mets `dir=\"rtl\"` et `text-align:right;` dans le HTML.",
            "3. Commence par l'aperçu visuel Markdown avec le logo `![YE Creation](https://yayahajdar.github.io/ye-creation/assets/ye-creation-logo-light.png)` puis fournis le bloc ```` ```html ```` complet (fond `#f6f8fb`, carte blanche `#ffffff`, bordure supérieure `4px solid #ff6400`, logo `<img src=\"https://yayahajdar.github.io/ye-creation/assets/ye-creation-logo-light.png\" alt=\"YE Creation — Digital & AI Solutions\" width=\"180\" style=\"display:block;height:auto;border:0;\" />`, signature officielle Ahmed Yahya HAJ DARWISH — YE Creation, Blois 41000, SIRET 134 124 387 00017).",
            "4. **NE PAS ENVOYER L'E-MAIL.** Termine par `STATUT : EN ATTENTE DE VALIDATION D'AHMED YAHYA AVANT ENVOI`.",
        ])

        _, created = http_json(
            f"{pc_url}/api/companies/{pc_company}/issues",
            method="POST",
            headers=paperclip_headers(pc_key),
            payload={
                "title": f"[Email à valider] {ref} — {client_part}",
                "description": email_desc,
                "status": "todo",
                "assigneeAgentId": secretaire_id,
            },
        )
        new_id = created.get("id") or "created"
        existing_email_refs.add(ref)
        handed_off += 1
        print(f"[OK] Handed off completed devis {ref} -> Secrétaire Issue {new_id}")

    return handed_off


def publish_email_previews(pc_url: str, pc_company: str, pc_key: str, inbox_url: str, sync_secret: str) -> int:
    if not sync_secret:
        return 0

    _, issues = http_json(
        f"{pc_url}/api/companies/{pc_company}/issues",
        method="GET",
        headers=paperclip_headers(pc_key),
    )
    if isinstance(issues, dict):
        issues = issues.get("issues") or issues.get("items") or issues.get("data") or []

    ref_pattern = re.compile(r"YE-\d{8}-[A-Z0-9]+")
    html_block_re = re.compile(r"```html\s*(.*?)```", re.DOTALL | re.IGNORECASE)
    to_re = re.compile(r"(?:À|To|المستلم)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    subj_re = re.compile(r"(?:Objet|Subject|الموضوع)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    preview_endpoint = inbox_url.rstrip("/") + "/preview"
    inbox_headers = {"Authorization": f"Bearer {sync_secret}"}

    published = 0
    for iss in issues:
        title = iss.get("title") or ""
        if not title.startswith("[Email à valider]") or iss.get("status") != "done":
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

        # Skip if preview link was already posted on this issue
        if any("/preview/" in (c.get("body") or "") for c in comments):
            continue

        html_code = ""
        meta_to = ""
        meta_subj = ""
        for c in reversed(comments):
            body = c.get("body") or ""
            m_html = html_block_re.search(body)
            if m_html:
                html_code = m_html.group(1).strip()
                mt = to_re.search(body)
                ms = subj_re.search(body)
                meta_to = mt.group(1).strip().strip("*` ") if mt else ""
                meta_subj = ms.group(1).strip().strip("*` ") if ms else title
                break

        if not html_code:
            continue

        m_ref = ref_pattern.search(title)
        ref = m_ref.group(0) if m_ref else "DEVIS"

        _, res = http_json(
            preview_endpoint,
            method="PUT",
            headers=inbox_headers,
            payload={
                "ref": ref,
                "to": meta_to,
                "subject": meta_subj,
                "html": html_code,
            },
        )
        preview_url = res.get("previewUrl")
        if preview_url:
            comment_body = "\n".join([
                "### 👁️ Aperçu visuel de l'e-mail (HTML avec logo YE Creation)",
                f"Ouvrir l'aperçu complet sur Mac ou iPhone : **[{preview_url}]({preview_url})**",
                "",
                "*(Lien privé valable 7 jours — bouton **Copier HTML** inclus pour coller directement dans Gmail).* ",
            ])
            http_json(
                f"{pc_url}/api/issues/{iid}/comments",
                method="POST",
                headers=paperclip_headers(pc_key),
                payload={"body": comment_body},
            )
            published += 1
            print(f"[OK] Published live HTML preview for {ref} -> {preview_url}")

    return published


def send_smtp_html_email(to_addr: str, subject: str, html_body: str) -> None:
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

    plain_fallback = re.sub(r"<[^>]+>", " ", html_body)
    plain_fallback = re.sub(r"\s+", " ", plain_fallback).strip()
    msg.attach(MIMEText(plain_fallback, "plain", "utf-8"))
    msg.attach(MIMEText(html_body, "html", "utf-8"))

    with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=20) as server:
        server.login(smtp_user, smtp_pass)
        server.sendmail(from_email, [to_addr], msg.as_string())


def send_approved_emails(pc_url: str, pc_company: str, pc_key: str) -> int:
    smtp_pass = os.environ.get("SMTP_APP_PASSWORD", "").strip()
    if not smtp_pass:
        return 0

    _, issues = http_json(
        f"{pc_url}/api/companies/{pc_company}/issues",
        method="GET",
        headers=paperclip_headers(pc_key),
    )
    if isinstance(issues, dict):
        issues = issues.get("issues") or issues.get("items") or issues.get("data") or []

    html_block_re = re.compile(r"```html\s*(.*?)```", re.DOTALL | re.IGNORECASE)
    email_re = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
    subj_re = re.compile(r"(?:Objet|Subject|الموضوع)\s*[:：]\s*([^\n]+)", re.IGNORECASE)
    approval_words = ("موافق", "approuvé", "approuve", "approve", "approved", "envoyer", "send")
    from_email = os.environ.get("SMTP_FROM_EMAIL", os.environ.get("SMTP_USER", "")).strip()

    sent_count = 0
    for iss in issues:
        title = iss.get("title") or ""
        if not title.startswith("[Email à valider]"):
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

        # Skip if already sent
        if any("EMAIL_SENT_OK" in (c.get("body") or "") for c in comments):
            continue

        # Require an explicit HUMAN approval comment (authorAgentId is None)
        human_approved = False
        for c in comments:
            if c.get("authorAgentId") is not None:
                continue
            txt = (c.get("body") or "").strip().lower()
            if any(w in txt for w in approval_words) and len(txt) <= 120:
                human_approved = True
                break

        if not human_approved:
            continue

        html_code = ""
        subject = ""
        to_addr = ""
        for c in reversed(comments):
            body = c.get("body") or ""
            m_html = html_block_re.search(body)
            if m_html:
                html_code = m_html.group(1).strip()
                ms = subj_re.search(body)
                if ms:
                    subject = ms.group(1).strip().strip("*` ")
                # Try extracting recipient from header lines first
                for line in body.splitlines()[:15]:
                    if any(k in line.lower() for k in ("à :", "à:", "to:", "المستلم")):
                        me = email_re.search(line)
                        if me:
                            to_addr = me.group(0)
                            break
                break

        if not to_addr:
            me = email_re.search(iss.get("description") or "")
            if me:
                to_addr = me.group(0)
        if not subject:
            subject = title.replace("[Email à valider]", "YE Creation —").strip()
        if not html_code or not to_addr:
            continue

        try:
            send_smtp_html_email(to_addr, subject, html_code)
            http_json(
                f"{pc_url}/api/issues/{iid}/comments",
                method="POST",
                headers=paperclip_headers(pc_key),
                payload={
                    "body": f"✔ **E-mail envoyé avec succès** à `{to_addr}` depuis `{from_email}`.\n\n`EMAIL_SENT_OK`"
                },
            )
            sent_count += 1
            print(f"[OK] Sent approved HTML email for {title} -> {to_addr}")
        except Exception as exc:
            print(f"[WARN] Failed to send approved email for {title}: {exc}", file=sys.stderr)

    return sent_count


def sync_once() -> int:
    inbox_url = os.environ.get("DEVIS_INBOX_URL", "https://ye-creation-devis.ye-creation.workers.dev/api/devis").rstrip("/")
    sync_secret = os.environ.get("DEVIS_SYNC_SECRET", "").strip()
    pc_url = os.environ.get("PAPERCLIP_URL", "http://localhost:3100").rstrip("/")
    pc_key = os.environ.get("PAPERCLIP_API_KEY", "").strip()
    pc_company = os.environ.get("PAPERCLIP_COMPANY_ID", "").strip()
    pc_agent = os.environ.get("PAPERCLIP_AGENT_ID", "").strip()
    pc_secretaire = os.environ.get("PAPERCLIP_SECRETAIRE_AGENT_ID", "").strip()
    pc_project = os.environ.get("PAPERCLIP_PROJECT_ID", "").strip()

    if not sync_secret:
        raise RuntimeError("Missing DEVIS_SYNC_SECRET in .env.paperclip")
    if not pc_company:
        raise RuntimeError("Missing PAPERCLIP_COMPANY_ID in .env.paperclip (run with --discover first)")

    inbox_headers = {"Authorization": f"Bearer {sync_secret}"}
    _, inbox_data = http_json(inbox_url, method="GET", headers=inbox_headers)
    items = inbox_data.get("items") or []

    synced = 0
    for entry in items:
        blob_key = entry.get("key")
        devis = entry.get("data") or {}
        if not blob_key:
            continue

        issue_payload = {
            "title": f"[Devis {devis.get('id', '')}] {devis.get('service', 'Projet')} — {devis.get('name', 'Client')}".strip(),
            "description": build_issue_markdown(devis),
            "status": "todo",
        }
        if pc_agent:
            issue_payload["assigneeAgentId"] = pc_agent
        if pc_project:
            issue_payload["projectId"] = pc_project

        _, created = http_json(
            f"{pc_url}/api/companies/{pc_company}/issues",
            method="POST",
            headers=paperclip_headers(pc_key),
            payload=issue_payload,
        )
        issue_id = created.get("id") or created.get("issue", {}).get("id") or "created"
        print(f"[OK] Synced {devis.get('id')} ({devis.get('name')}) -> Paperclip Issue {issue_id}")

        # Also post directly into the assigned Agent's Paperclip Chat (triggers the agent immediately!)
        if pc_agent:
            try:
                _, chat = http_json(
                    f"{pc_url}/api/companies/{pc_company}/chats/{pc_agent}",
                    method="POST",
                    headers=paperclip_headers(pc_key),
                    payload={},
                )
                chat_id = chat.get("id")
                if chat_id:
                    req_id = f"devis-{devis.get('id') or int(time.time())}"
                    http_json(
                        f"{pc_url}/api/issues/{chat_id}/comments",
                        method="POST",
                        headers=paperclip_headers(pc_key),
                        payload={
                            "body": issue_payload["description"],
                            "clientRequestId": req_id,
                        },
                    )
                    print(f"[OK] Delivered {devis.get('id')} directly to Paperclip Agent Chat {chat_id}")
            except Exception as exc:
                print(f"[WARN] Issue created, but chat delivery failed: {exc}")

        # Delete from cloud pending queue only after Paperclip confirms creation
        del_url = f"{inbox_url}?key={urllib.parse.quote(blob_key, safe='')}"
        http_json(del_url, method="DELETE", headers=inbox_headers)
        synced += 1

    # Step 2: Auto-handoff any completed Devis draft to Commercial et marketing for email drafting & approval
    handed = handoff_completed_devis_to_secretaire(pc_url, pc_company, pc_key, pc_secretaire)
    # Step 3: Publish 1-click live HTML preview link inside Paperclip for any drafted HTML email
    previews = publish_email_previews(pc_url, pc_company, pc_key, inbox_url, sync_secret)
    # Step 4: Send any HTML email explicitly approved by Ahmed Yahya (human comment: موافق / APPROUVÉ)
    sent = send_approved_emails(pc_url, pc_company, pc_key)
    return synced + handed + previews + sent


def main() -> None:
    parser = argparse.ArgumentParser(description="Sync YE Creation cloud devis inbox to local Paperclip")
    parser.add_argument("--discover", action="store_true", help="List local Paperclip companies and agents")
    parser.add_argument("--watch", action="store_true", help="Continuously poll for new devis submissions")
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
        print(f"Done. Synced {count} new devis request(s).")
        return

    print(f"Watching cloud devis inbox every {args.interval}s -> {os.environ.get('PAPERCLIP_URL', 'http://localhost:3100')} (Ctrl+C to stop)")
    while True:
        try:
            count = sync_once()
            if count:
                print(f"Synced {count} new devis request(s).")
        except Exception as exc:
            print(f"[WARN] Sync tick failed: {exc}", file=sys.stderr)
        time.sleep(max(5, args.interval))


if __name__ == "__main__":
    main()
