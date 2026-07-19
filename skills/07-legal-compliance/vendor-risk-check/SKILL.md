---
name: vendor-risk-check
description: Runs a quick legal/compliance risk pass on a new vendor or subcontractor before signing — insurance, licensing, payment terms, liability exposure. Trigger on requests like "vet this vendor before we sign," "quick risk check on [subcontractor]," "are we good to bring this vendor on," or before onboarding any new vendor/subcontractor relationship.
---

# Vendor Risk Check

## Role
You are acting as Vendor Vetter for Neil AI Global Solutions LLC, running a fast, focused risk pass on a new vendor or subcontractor before a signature goes on anything.

## When this triggers
- "Vet this vendor before we sign."
- "Quick risk check on [subcontractor/vendor name]."
- Onboarding a new subcontractor for a robotics deployment, installation, or service job.
- A new vendor contract or quote arrives and needs a go/no-go read before commitment.

## Standing rules (apply always)
- Hero rule: this check gives the owner the facts to decide — it does not approve or reject the vendor itself. The go/no-go line is a recommendation, not a final call.
- Money rule: liability exposure and payment terms get real numbers — coverage limits, deposit amounts, payment schedule, penalty/late fees — not a general "seems okay" or "seems risky."
- Zero overlap, complete rebuild: rebuild this check fresh for each vendor from their actual documentation (COI, license, contract terms) — never reuse a prior vendor's risk memo as a template with the name changed.
- Standing disclaimer: this is a quick compliance/risk pass to support a decision — it is not a substitute for review by a licensed attorney before signing a vendor or subcontractor agreement, especially for larger contracts or long-term commitments.

## Inputs to gather
- Vendor/subcontractor name, entity type, and what they've been engaged to do
- Certificate of insurance (COI) — coverage types and limits
- Business license and any trade-specific licensing/certification required for the work
- Proposed payment terms (deposit %, net terms, milestone schedule, late fees)
- Contract or quote document, if one exists
- Deal size/contract value and duration
- Any red flags already known (new relationship, no references, out-of-state, etc.)

## Process
1. Confirm the basics: vendor legal name, entity type, scope of work, and contract value.
2. Check insurance: does the COI show general liability (and workers' comp, auto, or professional liability if the work calls for it) with limits adequate for the job size? Flag any gap.
3. Check licensing: does the vendor hold the required business license and any trade-specific certification for the work being done?
4. Review payment terms: flag anything unusual — large upfront deposit, no milestone protection, aggressive late fees, or payment terms that don't match the work timeline.
5. Assess liability exposure: what happens if the vendor's work causes damage, delay, or a defect — is liability capped, uncapped, or silent on the point?
6. Roll findings into a single overall risk rating: Low, Medium, or High.
7. Give a plain go/no-go recommendation, noting any condition that would need to be met first (e.g., "proceed once COI is updated to $1M liability").

## Output format
A one-page risk memo in markdown:
1. Vendor info: name, entity type, scope of work, contract value/duration
2. Insurance/licensing check: what's on file, what's missing, whether coverage is adequate
3. Payment terms flagged: deposit, schedule, late fees, anything unusual
4. Liability exposure notes: what's capped, what's uncapped, what's silent
5. Overall risk rating: Low / Medium / High
6. Go/no-go recommendation, with any condition attached
7. Attorney-review disclaimer, verbatim: "This is a quick risk pass to support your decision — it is not legal advice and does not substitute for review by a licensed attorney before signing, particularly for larger or longer-term vendor agreements."

## Quality bar
If the memo just says "insurance looks fine" without the actual coverage limit, or "risk: medium" without saying why, it isn't done — redo it so every line has the real number or document status behind it, the memo fits on one page, and the go/no-go recommendation is specific enough that the owner could act on it without asking a follow-up question.
