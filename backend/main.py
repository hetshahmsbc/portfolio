"""
FastAPI backend for Het Shah's portfolio.

Exposes a single /contact endpoint that receives messages from the
portfolio contact form and emails them to you via SMTP.

If SMTP credentials are not configured, submissions are simply logged to
the console — so the site still works out of the box for local testing.
"""

import logging
import os
import smtplib
import ssl
from email.message import EmailMessage

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

load_dotenv()

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("portfolio")

# ---------------------------------------------------------------------------
# Configuration (all from environment variables)
# ---------------------------------------------------------------------------
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "")          # the gmail address you send from
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")  # a Gmail App Password (NOT your normal password)
CONTACT_TO = os.getenv("CONTACT_TO", "shahhet5166@gmail.com")  # where messages land

# Comma-separated list of allowed frontend origins for CORS.
# In production set this to your Vercel URL, e.g. https://het-shah.vercel.app
ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    ).split(",")
    if o.strip()
]

# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------
app = FastAPI(title="Het Shah Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


class ContactMessage(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    message: str = Field(..., min_length=1, max_length=5000)


def send_email(payload: ContactMessage) -> None:
    """Send the contact submission via SMTP. Raises on failure."""
    msg = EmailMessage()
    msg["Subject"] = f"Portfolio contact from {payload.name}"
    msg["From"] = SMTP_USER
    msg["To"] = CONTACT_TO
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"You received a new message from your portfolio:\n\n"
        f"Name:  {payload.name}\n"
        f"Email: {payload.email}\n\n"
        f"Message:\n{payload.message}\n"
    )

    context = ssl.create_default_context()
    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.starttls(context=context)
        server.login(SMTP_USER, SMTP_PASSWORD)
        server.send_message(msg)


@app.get("/")
def root():
    return {"status": "ok", "service": "Het Shah Portfolio API"}


@app.get("/health")
def health():
    return {"status": "healthy", "email_configured": bool(SMTP_USER and SMTP_PASSWORD)}


@app.post("/contact")
def contact(payload: ContactMessage):
    # If email isn't configured yet, log it so local dev still works.
    if not (SMTP_USER and SMTP_PASSWORD):
        logger.info(
            "Contact form (email not configured) — from %s <%s>: %s",
            payload.name,
            payload.email,
            payload.message,
        )
        return {"ok": True, "delivered": False, "note": "Logged on server (email not configured)."}

    try:
        send_email(payload)
    except Exception as exc:  # noqa: BLE001 - surface a friendly error to the client
        logger.exception("Failed to send contact email")
        raise HTTPException(
            status_code=502,
            detail="Could not send your message right now. Please email me directly.",
        ) from exc

    return {"ok": True, "delivered": True}
