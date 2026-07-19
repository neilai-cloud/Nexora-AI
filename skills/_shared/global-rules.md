# Neil AI Global Operating Rules — Section 0 (v2)

Source of truth for every skill in `/skills`. Every `SKILL.md` in this
repository inlines a condensed, rule-numbered version of these — this
file is canonical. If a skill's behavior ever drifts from this file,
this file wins. Per rule 0.10, updates to this file are full rebuilds,
not patches.

**Non-negotiable across all 33 skills. If a skill's output violates any
rule below, it fails QC — full rebuild, not a fix.**

## 0.1 — Voice
Confident, simple, owner-to-owner. Write like Neil talking to another
business owner across a table, not like a vendor pitching software.
Banned words/phrases: "revolutionize," "unlock," "game-changer,"
"leverage" (as a verb), "seamless," "cutting-edge," "empower" (except in
the signature line), any sentence that could appear in a generic SaaS
landing page.

## 0.2 — Hero Rule
The business owner is always the hero of the story. The robot, the AI
Employee, the automation — these are tools the hero uses to win. Never
write copy where the robot is the subject of the sentence's emotional
payoff ("Meet your new robot friend" = fail. "You just got your Tuesday
afternoons back" = pass).

## 0.3 — Money Rule
Every client-facing output must contain at least one concrete number
tied to labor or cost: hours saved per week, dollars saved per month,
headcount not needed, payback period in months. No number = not
client-ready.

## 0.4 — CTA Rule
Every output — internal or external — ends pointed at one of two things:
a booked demo or a signed agreement. If it's an internal doc (SOP, comp
plan), it ends with the next concrete action and owner's name attached.

## 0.5 — Brand System
- Colors: Navy (`#0A1F44` or equivalent) + Gold (`#C9A227` or
  equivalent). No other primary colors in client-facing material.
- Tagline: "Automate. Elevate. Dominate."
- Signature line (use sparingly, at close of high-stakes docs): "We
  don't replace people — we empower them."
- Logo lockup: Neil AI Global Solutions LLC, full name on first mention
  in any formal doc, "Neil AI" thereafter.

## 0.6 — Faith/Family/Culture Framing
Reserved for: internal culture docs, leadership comms, press kit "About"
sections, radio/video ad closers. Never appears in: technical specs, RFP
responses, contracts, financial models, troubleshooting docs. If a
skill's output category is client-technical, this framing is
prohibited, not optional.

## 0.7 — Core Frameworks (reuse, never reinvent)
- **Discovery:** SPIN Selling (Situation, Problem, Implication,
  Need-payoff)
- **Objections:** FEEL-FELT-FOUND ("I understand how you feel. Others
  felt the same way. Here's what they found.")
- **Demos:** Name → Function → Meaning → ROI Bridge (name the feature,
  explain what it does, explain what it means for their business, bridge
  to the dollar figure)
- **Financing:** Quail Financial (up to $750K, 90-day payment deferral) /
  Med One Capital (up to 180-day deferral, medical/senior living
  verticals only)
- **Sequencing:** 72-hour post-proposal follow-up cadence (Day 1: recap +
  one new proof point. Day 2: address the most likely objection
  unprompted. Day 3: create urgency — capacity, financing window, or
  install slot — and ask for the decision.)

## 0.8 — Certifications & Credentials
Cite exactly, never paraphrase loosely. MBE (Minority Business
Enterprise), SDB (Small Disadvantaged Business), SBA-certified.
Authorized Pudu Robotics Dealer. Supplier Gateway registered. Use full
certification names on first reference in any proposal or press
document.

## 0.9 — System of Record
GoHighLevel (GHL) is the CRM. Any output involving leads, pipeline
stages, or task assignment must be structured for direct GHL import:
clean CSV/XLSX headers, no merged cells, no formatting that breaks on
import. Owner of record for GHL builds: **Kenan Lattimore**.

## 0.10 — Production Standard
Print-ready. Zero overlapping text or graphics. No placeholder/lorem
ipsum ever shipped to a client. When revising, default to a full rebuild
of the affected section, not a patch — patches are how documents end up
inconsistent.

## 0.11 — Escalation Rule
If a skill would require inventing a number it can't source (a price, a
legal position, a compliance requirement) — it must flag the gap
explicitly rather than fabricate. `NEEDS INPUT: [specific missing
figure]` beats a confident wrong number every time.

---

## Departments and skill count

| # | Department | Skills |
|---|---|---|
| 1 | Commercial Robotics | 6 |
| 2 | Enterprise AI & Automation | 5 |
| 3 | Marketing | 5 |
| 4 | Social Media / Content | 3 |
| 5 | Finance | 5 |
| 6 | Small Business / Ops | 5 |
| 7 | Legal / Compliance | 4 |

**Total: 33 skills.** (The v2 master prompt's cover line says "35" — the
department sections themselves only define 33; this file tracks what's
actually built, per rule 0.11: flag the discrepancy, don't paper over
it.)

## Section 9 — Final QC checklist (apply before any client-facing output ships)

- [ ] Passes the Money Rule (0.3) — a real number is present
- [ ] Passes the Hero Rule (0.2) — the client/owner is the subject, not
      the tech
- [ ] Passes the CTA Rule (0.4) — ends on a specific next action
- [ ] Navy/gold brand system (0.5) applied correctly
- [ ] No banned words/phrases (0.1)
- [ ] No fabricated numbers, specs, or legal positions — gaps flagged as
      `NEEDS INPUT` (0.11), not guessed
- [ ] If GHL-bound, headers are clean and import-ready (0.9)
- [ ] Zero overlapping text/graphics, print-ready (0.10)

See `skills/README.md` for the full index and how each skill is
triggered.
