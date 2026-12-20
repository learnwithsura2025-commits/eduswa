#!/usr/bin/env python3
"""Weekly automated check of all Tamil Nadu university official websites.

Fetches each university's official portal/admissions page, strips HTML to text,
detects 2027 date mentions and INR fee mentions, compares SHA-256 hashes against
the previous Sunday snapshot, and updates:
  - data/university_snapshots.json
  - public/data/tn_colleges.json
  - public/data/change_alerts.json
  - public/data/sync_status.json

Never fails the whole workflow if a single site blocks bots or times out.
"""
from __future__ import annotations

import hashlib
import html
import json
import re
import ssl
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UNIV_SEED = ROOT / "data" / "tn_universities_master.json"
OVERRIDES_JSON = ROOT / "data" / "tn_overrides.json"
SNAPSHOT_JSON = ROOT / "data" / "university_snapshots.json"
OUT_JSON = ROOT / "public" / "data" / "tn_colleges.json"
ALERTS_JSON = ROOT / "public" / "data" / "change_alerts.json"
STATUS_JSON = ROOT / "public" / "data" / "sync_status.json"

IST = timezone(timedelta(hours=5, minutes=30))
MONTHS = r"(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)"
DATE_RE = re.compile(rf"\b(?:\d{{1,2}}(?:st|nd|rd|th)?\s+{MONTHS}\s+2027|{MONTHS}\s+\d{{1,2}}(?:st|nd|rd|th)?,?\s+2027)\b", re.I)
FEE_RE = re.compile(r"(?:₹|Rs\.?\s?|INR\s?)[\d,]+(?:\.\d{1,2})?(?:\s*(?:lakh|lakhs|L))?", re.I)
OPEN_RE = re.compile(r"\b(admissions?\s+open|apply\s+now|last\s+date|registration\s+open|counselling)\b", re.I)


def strip_html(raw: str) -> str:
    raw = re.sub(r"<(script|style|noscript)[^>]*>[\s\S]*?</\1>", " ", raw, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", raw)
    text = html.unescape(text)
    return re.sub(r"\s+", " ", text).strip()


def fetch_page(url: str, timeout: int = 12) -> tuple[str | None, str]:
    ctx = ssl.create_default_context()
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (compatible; EduSwaBot/1.0; +https://eduswa.illamdigital.com)",
            "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            ctype = resp.headers.get("Content-Type", "")
            if "pdf" in ctype.lower():
                return None, "pdf_link"
            body = resp.read(350_000).decode("utf-8", errors="replace")
            return strip_html(body), "ok"
    except urllib.error.HTTPError as exc:
        return None, f"http_{exc.code}"
    except Exception:
        return None, "unreachable"


def unique_trim(items: list[str], limit: int = 5) -> list[str]:
    seen = set()
    out = []
    for it in items:
        norm = re.sub(r"\s+", " ", it.strip())
        key = norm.lower()
        if key not in seen:
            seen.add(key)
            out.append(norm)
        if len(out) >= limit:
            break
    return out


def main() -> None:
    now_ist = datetime.now(IST)
    now_str = now_ist.strftime("%d %b %Y, %I:%M %p IST")

    # Load master universities + existing overrides
    by_code: dict[str, dict] = {}
    if UNIV_SEED.exists():
        for u in json.loads(UNIV_SEED.read_text(encoding="utf-8")):
            by_code[u["aisheCode"]] = u
    if OVERRIDES_JSON.exists():
        for ov in json.loads(OVERRIDES_JSON.read_text(encoding="utf-8")):
            by_code[ov["aisheCode"]] = {**by_code.get(ov["aisheCode"], {}), **ov}

    # Load existing directory (keeps all 369+ TNEA colleges!)
    colleges: dict[str, dict] = {}
    if OUT_JSON.exists():
        for item in json.loads(OUT_JSON.read_text(encoding="utf-8")):
            colleges[item["aisheCode"]] = item

    snapshots: dict[str, dict] = {}
    if SNAPSHOT_JSON.exists():
        try:
            snapshots = json.loads(SNAPSHOT_JSON.read_text(encoding="utf-8"))
        except Exception:
            snapshots = {}

    alerts: list[dict] = []
    reachable = 0
    changed = 0

    for code, uni in by_code.items():
        portal = uni.get("portal", "").strip()
        rec = {**colleges.get(code, {}), **uni}
        prev_snap = snapshots.get(code, {})

        if portal.startswith("http"):
            text, status = fetch_page(portal)
            if text:
                reachable += 1
                dates_found = unique_trim(DATE_RE.findall(text), 6)
                fees_found = unique_trim(FEE_RE.findall(text), 4)
                open_hits = unique_trim([m.group(1) for m in OPEN_RE.finditer(text)], 3)
                digest = hashlib.sha256(
                    (" | ".join(dates_found) + " || " + " | ".join(fees_found) + " || " + " | ".join(open_hits)).encode("utf-8")
                ).hexdigest()[:16]

                prev_digest = prev_snap.get("digest")
                is_changed = bool(prev_digest and prev_digest != digest)
                if is_changed:
                    changed += 1
                    alerts.append({
                        "aisheCode": code,
                        "name": rec["name"],
                        "portal": portal,
                        "detectedAtIST": now_str,
                        "dates2027": dates_found,
                        "feesFound": fees_found,
                        "signals": open_hits,
                    })

                snapshots[code] = {
                    "lastCheckedIST": now_str,
                    "portalStatus": status,
                    "digest": digest,
                    "dates2027": dates_found,
                    "feesFound": fees_found,
                    "signals": open_hits,
                }

                rec["lastCheckedIST"] = now_str
                rec["portalStatus"] = "live"
                if dates_found or fees_found:
                    auto_parts = []
                    if dates_found:
                        auto_parts.append("2027 dates seen: " + ", ".join(dates_found[:3]))
                    if fees_found:
                        auto_parts.append("Fees seen: " + ", ".join(fees_found[:2]))
                    rec["autoSignal"] = " • ".join(auto_parts)
                if is_changed:
                    rec["updatedThisWeek"] = True
            else:
                snapshots[code] = {**prev_snap, "lastCheckedIST": now_str, "portalStatus": status}
                rec["lastCheckedIST"] = now_str
                rec["portalStatus"] = status

        colleges[code] = rec

    records = sorted(
        colleges.values(),
        key=lambda r: (r.get("priority", 9999), r.get("name", "").lower()),
    )

    OUT_JSON.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")
    SNAPSHOT_JSON.write_text(json.dumps(snapshots, ensure_ascii=False, indent=2), encoding="utf-8")
    ALERTS_JSON.write_text(json.dumps(alerts, ensure_ascii=False, indent=2), encoding="utf-8")

    prev_status = {}
    if STATUS_JSON.exists():
        try:
            prev_status = json.loads(STATUS_JSON.read_text(encoding="utf-8"))
        except Exception:
            pass

    status_out = {
        **prev_status,
        "lastSyncedIST": now_str,
        "lastSyncedISO": now_ist.isoformat(),
        "schedule": "Every Sunday at 07:30 AM IST",
        "totalColleges": len(records),
        "universitiesTracked": len(by_code),
        "universityPortalsLive": reachable,
        "universityChangesThisWeek": changed,
        "state": "Tamil Nadu",
    }
    STATUS_JSON.write_text(json.dumps(status_out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(status_out, indent=2))


if __name__ == "__main__":
    main()
