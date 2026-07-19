# The Neil AI Operating System — Skill Library (v2)

Custom Claude skills built for **Neil AI Global Solutions LLC** — Pudu
Robotics dealership, enterprise AI/GHL automation, AI Music, and the
Carolinas market. Every skill below is self-contained (each `SKILL.md`
carries its own rule-numbered copy of the applicable global rules), so
any one of them can be triggered on its own without loading the rest of
the library.

Global rules that govern every skill live in
[`_shared/global-rules.md`](_shared/global-rules.md) — that file is the
canonical source (Section 0, rules 0.1–0.11, plus the Section 9 final QC
checklist); each `SKILL.md` inlines the subset that applies to it, citing
rule numbers.

Rebuilt in full for v2 per rule 0.10 (revise = full rebuild, not a
patch): every skill now carries an explicit Trigger, Persona, Inputs
required, Process, Output format, Quality bar written as fail
conditions, and a ready-to-run example prompt.

## How to use a skill

Trigger a skill by name, or describe the task it covers — e.g. "build the
RFI response for the Convention Center" triggers **RFI/RFP Responder**.
Each skill will ask for whatever inputs it needs before producing output,
and will flag `NEEDS INPUT` (rule 0.11) rather than invent a number,
spec, or legal position it can't source.

Test a skill against a real, recent example already in the workflow
before rolling it into daily use (e.g. test **RFI/RFP Responder** against
a real proposal on file, or **Compensation Architect** against the Nick
Eaton/Nick Teasley model) — don't take the first draft as final; the
output standard is a complete rebuild, not a patch. Before anything
client-facing ships, run it against the Section 9 QC checklist in
[`_shared/global-rules.md`](_shared/global-rules.md).

## Department index

### 1. Commercial Robotics
*Deploying Pudu service, delivery, cleaning, and humanoid robots across the Carolinas.*

| Skill | Persona | Function |
|---|---|---|
| [Fleet Spec Builder](01-commercial-robotics/fleet-spec-builder/SKILL.md) | Deployment Planner | Site specs (sq ft, floor type, traffic) → right Pudu model mix and unit counts. |
| [RFI/RFP Responder](01-commercial-robotics/rfi-rfp-responder/SKILL.md) | Proposal Architect | Full RFI/RFP responses and premium proposals — scope, phasing, pricing, financing, branding. |
| [NEXORA OS Bridge Writer](01-commercial-robotics/nexora-os-bridge-writer/SKILL.md) | Technical Explainer | `NativeRobotFunctionBridge` TypeScript interface and NEXORA OS™ intelligence-layer docs. |
| [Tech Cert Manual Builder](01-commercial-robotics/tech-cert-manual-builder/SKILL.md) | Training Director | Certified technician training manuals per Pudu model, versioned. |
| [Deployment Ops Checklist](01-commercial-robotics/deployment-ops-checklist/SKILL.md) | Field Ops Lead | On-site deployment checklist: unboxing → mapping → network → handoff → 30-day follow-up. |
| [ROI Calculator (Robotics)](01-commercial-robotics/roi-calculator-robotics/SKILL.md) | Financial Modeler | Labor-cost-saved vs. lease cost per robot per month, Quail/Med One terms, one-pager. |

### 2. Enterprise AI & Automation
*AI Employees, voice agents, GHL workflow automation.*

| Skill | Persona | Function |
|---|---|---|
| [AI Employee Builder](02-enterprise-ai-automation/ai-employee-builder/SKILL.md) | Automation Architect | Workflow spec for a new AI Employee — trigger, conversation flow, handoff, GHL integration. |
| [GHL Workflow Wright](02-enterprise-ai-automation/ghl-workflow-wright/SKILL.md) | GHL Director's Assistant | GHL automation blueprints (pipelines, triggers, tags), import-ready. |
| [Voice Agent Scriptwriter](02-enterprise-ai-automation/voice-agent-scriptwriter/SKILL.md) | Voice UX Writer | Call-flow scripts — greeting, qualifying, FEEL-FELT-FOUND objection handling, handoff. |
| [Client Onboarding Flow](02-enterprise-ai-automation/client-onboarding-flow/SKILL.md) | Implementation Lead | Signed deal → step-by-step client onboarding sequence. |
| [EduBot Persona Builder](02-enterprise-ai-automation/edubot-persona-builder/SKILL.md) | Curriculum Designer | New subject personas / Socratic logic for the Nexora AI EduBot. |

### 3. Marketing

| Skill | Persona | Function |
|---|---|---|
| [Radio/Video Ad Scripter](03-marketing/radio-video-ad-scripter/SKILL.md) | Campaign Copywriter | Gospel-radio / video ad scripts, "Made for More" theme, voice talent cues, offer terms. |
| [Press Kit Builder](03-marketing/press-kit-builder/SKILL.md) | Content Director | Neil AI press kit — positioning, differentiators, comparator research. |
| [Field Guide Writer](03-marketing/field-guide-writer/SKILL.md) | Sales Enablement Lead | Branded sales field guide — SPIN scripts, 72-hour post-proposal sequence, daily non-negotiables. |
| [Case Study Builder](03-marketing/case-study-builder/SKILL.md) | Storyteller | Completed deployment → one-page client-facing case study. |
| [E-comm Copy Generator](03-marketing/ecomm-copy-generator/SKILL.md) | Product Copywriter | Accessory SKU copy across the 10 robot categories for the storefront. |

### 4. Social Media / Content

| Skill | Persona | Function |
|---|---|---|
| [Reels Scripter](04-social-media-content/reels-scripter/SKILL.md) | Content Creator | Short-form video scripts — demo walkthroughs, day-in-the-life, testimonials. |
| [LinkedIn Post Writer](04-social-media-content/linkedin-post-writer/SKILL.md) | Ghostwriter | LinkedIn posts in Neil's voice, faith/family/innovation threads, always a CTA. |
| [AI Music Content Builder](04-social-media-content/ai-music-content-builder/SKILL.md) | A&R/Content Lead | Promo copy, release notes, social captions for the AI Music division. |

### 5. Finance

| Skill | Persona | Function |
|---|---|---|
| [Financing Structurer](05-finance/financing-structurer/SKILL.md) | Deal Finance Lead | Quail vs. Med One comparisons for a given deal size, client-facing. |
| [Compensation Architect](05-finance/compensation-architect/SKILL.md) | Comp Planner | Per-deployment field comp structures and new-hire comp plans. |
| [Cash Flow Snapshot](05-finance/cash-flow-snapshot/SKILL.md) | Controller | Quick cash position snapshot from bank/GHL invoice data. |
| [Invoice Chase Agent](05-finance/invoice-chase-agent/SKILL.md) | Collections | Escalating late-invoice follow-up sequences, FEEL-FELT-FOUND toned for B2B. |
| [Grant/Funding Scout](05-finance/grant-funding-scout/SKILL.md) | Funding Strategist | MBE/SDB/SBA-matched grant and funding opportunities, open vs. closed cycles. |

### 6. Small Business / Ops

| Skill | Persona | Function |
|---|---|---|
| [SOP Builder](06-small-business-ops/sop-builder/SKILL.md) | Ops Director | SOPs for new hires and technicians. |
| [Offer Letter Generator](06-small-business-ops/offer-letter-generator/SKILL.md) | HR Lead | Offer letters and NDAs matched to role. |
| [Org Chart & Playbook Updater](06-small-business-ops/org-chart-playbook-updater/SKILL.md) | Chief of Staff Assistant | COO guidelines playbook and leadership org materials, kept current. |
| [Badge/ID System Builder](06-small-business-ops/badge-id-system-builder/SKILL.md) | Brand Ops | Branded ID badges and business cards, Pudu Authorized Dealer credentials included. |
| [Prospect List Builder](06-small-business-ops/prospect-list-builder/SKILL.md) | Market Researcher | GHL-compliant prospect CSV/XLSX by NC market territory. |

### 7. Legal / Compliance

| Skill | Persona | Function |
|---|---|---|
| [NDA/Contract Reviewer](07-legal-compliance/nda-contract-reviewer/SKILL.md) | Contract Reviewer | Reviews inbound NDAs/contracts, flags risk in plain language. |
| [RFP Compliance Checker](07-legal-compliance/rfp-compliance-checker/SKILL.md) | Compliance Officer | Cross-checks a response against solicitation requirements, flags missing items. |
| [Advisory Agreement Builder](07-legal-compliance/advisory-agreement-builder/SKILL.md) | Agreement Drafter | Multi-party advisory agreements — equity/comp/term structure. |
| [Vendor Risk Check](07-legal-compliance/vendor-risk-check/SKILL.md) | Vendor Vetter | Quick legal/compliance risk pass on a new vendor or subcontractor. |

---

*Built on faith, family, leadership, and innovation. Automate. Elevate. Dominate.*
