#!/usr/bin/env python3
"""Sync all Tamil Nadu colleges into public/data/tn_colleges.json.

Sources (checked in order):
1. AISHE_CSV_URL environment variable (direct CSV URL for automated Sunday runs).
2. Local raw CSV dropped at data/aishe_tn_raw.csv (e.g., downloaded from
   AIKosh or dashboard.aishe.gov.in — Open Government License, India).
3. Existing public/data/tn_colleges.json (so Sunday runs never wipe data if
   an upstream download is temporarily unavailable).

Always merges curated 2027-28 overrides from data/tn_overrides.json so
verified deadlines, fees, exam dates, and official portals are preserved.
"""
from __future__ import annotations

import csv
import io
import json
import os
import re
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW_CSV = ROOT / "data" / "aishe_tn_raw.csv"
OVERRIDES_JSON = ROOT / "data" / "tn_overrides.json"
OUT_JSON = ROOT / "public" / "data" / "tn_colleges.json"
STATUS_JSON = ROOT / "public" / "data" / "sync_status.json"

IST = timezone(timedelta(hours=5, minutes=30))


def pick(row: dict[str, str], *candidates: str) -> str:
    norm = {re.sub(r"[^a-z0-9]", "", k.lower()): (v or "").strip() for k, v in row.items() if k}
    for c in candidates:
        key = re.sub(r"[^a-z0-9]", "", c.lower())
        if key in norm and norm[key]:
            return norm[key]
    return ""


def infer_discipline(name: str, university: str, college_type: str) -> str:
    blob = f"{name} {university} {college_type}".lower()
    if any(k in blob for k in ["medical", "mbbs", "dental", "siddha", "ayurved", "homeo", "unani", "m.g.r. medical"]):
        if "nursing" in blob:
            return "Nursing"
        if "pharmac" in blob:
            return "Pharmacy"
        return "Medical & Allied"
    if "nursing" in blob:
        return "Nursing"
    if "pharmac" in blob:
        return "Pharmacy"
    if "architect" in blob or "planning" in blob:
        return "Architecture"
    if "design" in blob or "fashion" in blob:
        return "Design"
    if "law" in blob or "legal" in blob:
        return "Law"
    if "maritime" in blob or "nautical" in blob or "marine" in blob:
        return "Maritime"
    if "agricult" in blob or "horticult" in blob or "veterinary" in blob or "fisheries" in blob:
        return "Agriculture"
    if "polytechnic" in blob:
        return "Polytechnic"
    if "education" in blob or "teachers education" in blob or "b.ed" in blob:
        return "Education (B.Ed)"
    if any(k in blob for k in ["engineering", "technology", "anna university", "iit ", "nit "]):
        return "Engineering"
    if any(k in blob for k in ["commerce", "management", "business", "mba"]):
        return "Commerce & Mgmt"
    if any(k in blob for k in ["arts", "science", "women", "govt.", "government college"]):
        return "Arts & Science"
    return "Other UG/PG"


def infer_route(discipline: str, name: str) -> str:
    blob = f"{discipline} {name}".lower()
    if any(k in blob for k in ["iit ", "nit ", "iiit ", "medical", "dental", "mbbs", "architecture"]):
        return "National Exam"
    if discipline == "Engineering":
        return "State Board / TNEA"
    return "Board Merit / Entrance"


def normalize_row(row: dict[str, str]) -> dict | None:
    state = pick(row, "State", "state_name", "state")
    if state and "tamil" not in state.lower():
        return None
    name = pick(row, "Name of the Institution", "Institution Name", "College Name", "name")
    if not name:
        return None
    aishe = pick(row, "AISHE Code", "aishe_code", "code")
    district = pick(row, "District", "district_name", "district") or "Tamil Nadu"
    university = pick(row, "Affiliated University Name", "University Name", "affiliation", "university") or ""
    management = pick(row, "Management", "management") or "Not specified"
    college_type = pick(row, "College Type", "institution_type", "type") or "Affiliated College"
    year_est = pick(row, "Year of Establishment", "year_established", "founded", "est_year")
    location = pick(row, "Location", "location_type")
    discipline = infer_discipline(name, university, college_type)
    route = infer_route(discipline, name)

    return {
        "aisheCode": aishe or f"TN-{re.sub(r'[^A-Z0-9]', '', name.upper())[:16]}",
        "priority": 9999,
        "name": name,
        "state": "Tamil Nadu",
        "district": district,
        "discipline": discipline,
        "management": management,
        "collegeType": college_type,
        "university": university,
        "yearEstablished": year_est,
        "location": location,
        "route": route,
        "level": "UG",
        "applyBy": "Check official portal",
        "exam": "TNEA / University counselling" if discipline == "Engineering" else "Confirm on official portal",
        "academicL": None,
        "hostelL": None,
        "portal": "",
        "notes": "Imported from AISHE directory; dates/fees pending verification",
        "verifiedDate": "",
    }


def load_csv_text() -> tuple[str | None, str]:
    url = os.environ.get("AISHE_CSV_URL", "").strip()
    if url:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "EduSwa-Weekly-Sync/1.0"})
            with urllib.request.urlopen(req, timeout=60) as resp:
                return resp.read().decode("utf-8-sig", errors="replace"), f"AISHE_CSV_URL ({url})"
        except Exception as exc:
            print(f"Warning: failed to download AISHE_CSV_URL: {exc}")

    if RAW_CSV.exists():
        return RAW_CSV.read_text(encoding="utf-8-sig", errors="replace"), f"local:{RAW_CSV.name}"

    return None, "overrides-only"


def main() -> None:
    OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    previous: dict[str, dict] = {}
    if OUT_JSON.exists():
        try:
            for item in json.loads(OUT_JSON.read_text(encoding="utf-8")):
                previous[item["aisheCode"]] = item
        except Exception:
            pass

    merged: dict[str, dict] = dict(previous)
    csv_text, source_label = load_csv_text()
    imported_count = 0

    if csv_text:
        reader = csv.DictReader(io.StringIO(csv_text))
        for row in reader:
            rec = normalize_row(row)
            if not rec:
                continue
            key = rec["aisheCode"]
            if key in merged:
                # Preserve any already-curated fields while updating directory metadata
                existing = merged[key]
                for field in ("name", "district", "university", "management", "collegeType", "yearEstablished", "location"):
                    if rec.get(field):
                        existing[field] = rec[field]
            else:
                merged[key] = rec
            imported_count += 1

    # Always apply curated overrides last
    if OVERRIDES_JSON.exists():
        overrides = json.loads(OVERRIDES_JSON.read_text(encoding="utf-8"))
        for ov in overrides:
            code = ov["aisheCode"]
            base = merged.get(code, {})
            merged[code] = {**base, **ov}

    records = sorted(
        merged.values(),
        key=lambda r: (r.get("priority", 9999), r.get("name", "").lower()),
    )

    new_count = sum(1 for r in records if r["aisheCode"] not in previous)
    updated_count = sum(
        1 for r in records if r["aisheCode"] in previous and previous[r["aisheCode"]] != r
    )

    OUT_JSON.write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf-8")

    now_ist = datetime.now(IST)
    status = {
        "lastSyncedIST": now_ist.strftime("%d %b %Y, %I:%M %p IST"),
        "lastSyncedISO": now_ist.isoformat(),
        "schedule": "Every Sunday at 07:30 AM IST",
        "source": source_label,
        "totalColleges": len(records),
        "csvRowsProcessed": imported_count,
        "newThisSync": new_count,
        "updatedThisSync": updated_count,
        "state": "Tamil Nadu",
    }
    STATUS_JSON.write_text(json.dumps(status, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(status, indent=2))


if __name__ == "__main__":
    main()
