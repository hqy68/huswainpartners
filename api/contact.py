"""
Booking / inquiry endpoint — Python Serverless Function on Vercel.

POST /api/contact  (JSON body)
  { name, email, role, school, event, message, website (honeypot) }

Optional environment variables (set in Vercel → Project → Settings → Environment Variables):
  AGENTMAIL_API_KEY   API key from the AgentMail dashboard (https://agentmail.to)
  AGENTMAIL_INBOX_ID  AgentMail inbox that sends the notification, e.g. hu-2768@agentmail.to
  CONTACT_TO_EMAIL    Address(es) that receive inquiries; comma-separate multiple addresses

Without these, inquiries are validated and written to the function logs
(viewable in the Vercel dashboard), so the form still works out of the box.
"""

from http.server import BaseHTTPRequestHandler
import json
import os
import re
import html
import urllib.request
import urllib.error
import urllib.parse

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MAX_LEN = {"name": 100, "email": 200, "role": 40, "school": 150, "event": 150, "message": 3000}


def validate(data):
    errors = {}
    clean = {}
    for field, limit in MAX_LEN.items():
        value = str(data.get(field, "") or "").strip()
        if len(value) > limit:
            errors[field] = f"Must be under {limit} characters."
        clean[field] = value[:limit]

    if len(clean["name"]) < 2:
        errors["name"] = "Please enter your name."
    if not EMAIL_RE.match(clean["email"]):
        errors["email"] = "Please enter a valid email."
    if len(clean["message"]) < 10:
        errors["message"] = "Tell us a little more (10+ characters)."
    return clean, errors


def send_email(inquiry):
    """Email the inquiry to CONTACT_TO_EMAIL via AgentMail. Returns True if sent."""
    api_key = os.environ.get("AGENTMAIL_API_KEY")
    inbox_id = os.environ.get("AGENTMAIL_INBOX_ID")
    # One or more recipients, comma-separated: "a@example.com, b@example.com"
    to_addrs = [a.strip() for a in os.environ.get("CONTACT_TO_EMAIL", "").split(",") if a.strip()]
    if not api_key or not inbox_id or not to_addrs:
        return False

    rows = "".join(
        f"<tr><td style='padding:4px 12px 4px 0;vertical-align:top'><b>{html.escape(k.title())}</b></td>"
        f"<td style='white-space:pre-wrap'>{html.escape(v) or '—'}</td></tr>"
        for k, v in inquiry.items()
    )
    text = "New inquiry from the Hu & Swain Partners website\n\n" + "\n".join(
        f"{k.title()}: {v or '—'}" for k, v in inquiry.items()
    ) + "\n\nReply to this email to respond directly to them."
    payload = {
        "to": to_addrs,
        "reply_to": [inquiry["email"]],
        "subject": f"New DECA coaching inquiry — {inquiry['name']}",
        "text": text,
        "html": (
            "<h2>New inquiry from the Hu &amp; Swain Partners website</h2>"
            f"<table>{rows}</table>"
            "<p style='color:#666'>Reply to this email to respond directly to them.</p>"
        ),
        "labels": ["website-inquiry"],
    }
    url = f"https://api.agentmail.to/v0/inboxes/{urllib.parse.quote(inbox_id, safe='')}/messages/send"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return 200 <= resp.status < 300
    except urllib.error.HTTPError as exc:
        print("[inquiry] AgentMail error:", exc.code, exc.read()[:500].decode("utf-8", "replace"))
        return False


class handler(BaseHTTPRequestHandler):
    def _json(self, status, body):
        raw = json.dumps(body).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        self._json(200, {"ok": True, "service": "Hu & Swain Partners contact API"})

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
            if length > 20_000:
                return self._json(413, {"ok": False, "error": "Payload too large."})
            data = json.loads(self.rfile.read(length) or b"{}")
            if not isinstance(data, dict):
                raise ValueError
        except (ValueError, json.JSONDecodeError):
            return self._json(400, {"ok": False, "error": "Invalid JSON."})

        # Honeypot: bots fill hidden fields; silently accept and drop.
        if str(data.get("website", "")).strip():
            return self._json(200, {"ok": True})

        inquiry, errors = validate(data)
        if errors:
            return self._json(422, {"ok": False, "error": "Please fix the highlighted fields.", "fields": errors})

        print("[inquiry]", json.dumps(inquiry))
        try:
            emailed = send_email(inquiry)
        except (urllib.error.URLError, TimeoutError) as exc:
            print("[inquiry] email failed:", exc)
            emailed = False

        return self._json(200, {"ok": True, "emailed": emailed})
