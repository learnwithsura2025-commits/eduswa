# EduSwa Admissions Planner

**Live URL (planned):** `https://eduswa.illamdigital.com`  
**Repository:** `https://github.com/learnwithsura2025-commits/eduswa`  
**Scope:** India Undergraduate (UG) Admissions — 2027–28 cycle (schema-ready for PG expansion)

## Structure
- `public/index.html` — Single-file frontend prototype (Open Access browsing + Google SSO freemium gates).
- `public/data/chennai_engineering_2027_28.csv` — Priority Chennai engineering admissions seed data (2027–28).
- `docs/eduswa_naming_and_monetization.md` — Brand decisions, Freemium tier matrix, and rollout phases.
- `docs/whatsapp_summary.txt` — Copy-paste WhatsApp summary for Chennai Engineering Admissions (2027–28).
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration serving `./public`.

## Deployment (Cloudflare Workers with Static Assets)
1. In Cloudflare Dashboard → **Workers & Pages** → **Create** → import `learnwithsura2025-commits/eduswa`.
2. Production branch: `main` | Build command: *(blank)* | Deploy command: `npx wrangler deploy`.
3. Attach custom domain: `eduswa.illamdigital.com`.
