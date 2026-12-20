# EduSwa Admissions Planner — Naming, Freemium & Monetization Guide

## 1. Brand Decision
- **Selected Brand Name:** EduSwa Admissions Planner (`eduswa.illamdigital.com`)
- **Current Scope:** Undergraduate (UG) Admissions — 2027–28 cycle (India)
- **Future Expansion:** Postgraduate (PG) Admissions (keep schema ready with `level: "UG" | "PG"`)

## 2. Freemium Tier Structure

| Feature / Capability | Free Open Access (Guest) | Free Account (Google SSO: `eduswa.illamdigital.com`) | EduSwa Plus (Paid Tier) |
| :--- | :--- | :--- | :--- |
| **College & Exam Directory** | Browse states, disciplines, boards, exam/registration dates & official links | Same + synced across sessions | Same + weekly change alerts & priority updates |
| **Calendar & List Views** | Explore full master calendar and filtered list | Same + switch to **Selected / Filtered Calendar** | Same + multi-track conflict flags (overlapping exams/deadlines) |
| **Marks & Budget Matcher** | Basic filter by state, board, discipline, fees & max budget | Saves default student profile (planned/actual marks & budget) | Side-by-side comparison & multi-year total cost breakdown (academic + hostel) |
| **Saved Filter Presets** | Not saved (resets on refresh) | Up to **3 saved filter presets** | **Unlimited saved presets** + parent/student shareable view |
| **Reminders & Calendar Sync** | View dates only | Up to **5 custom reminders** + `.ics` / calendar export | **Unlimited reminders** + advance deadline nudges |
| **UG / PG Scope** | UG catalog open | UG workspace saved | **UG + PG** full access (when PG launches) |

## 3. Practical Rollout Phases
1. **Phase 1 — Open Discovery & SSO Workspace (Launch Now):** Keep browsing, filtering, and date/link lookups completely open with zero sign-up wall. Trigger Google SSO (`eduswa.illamdigital.com`) only when a user clicks to Save Filter, Add Reminder, or open their Selected Calendar.
2. **Phase 2 — Clear Free Caps & Upgrade Triggers:** Keep the free SSO tier useful while placing natural limits on saved presets, reminders, and deeper cost/comparison tools.
3. **Phase 3 — Indian Checkout & PG Readiness:** Support UPI and standard Indian payment flows once Plus goes live, and structure data with `level: "UG" | "PG"` so PG can be added cleanly.

## 4. Product Requirements Checklist
- **All-India Filters:** State, Discipline (Engineering, Medical, Arts & Science, Commerce, Architecture, Design, Law), Board/Quota (CBSE, State Board, ICSE, National Exam), College Type.
- **Marks Matcher:** Planned vs. Actual Board % and Entrance Percentile/Score vs. prior cutoffs (Safe Match, Target, Reach/Dream, Above Cutoff).
- **Budget & Total Cost:** Academic fees + Hostel/Boarding fees toggle (Day Scholar vs. Hostel) and max annual family budget filter.
- **Weekly Sync:** Weekly refresh cadence with last-synced timestamps and official portal source links.
- **Deployment:** Static/SPA deploy on `eduswa.illamdigital.com` with Google Identity Services (`client_id`) OAuth SSO.
