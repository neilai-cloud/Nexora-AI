---
name: advisory-agreement-builder
description: Builds multi-party advisory agreement drafts with clear equity/comp structure, term length, deliverables, and termination clauses. Trigger on requests like "draft an advisory agreement for [name]," "build an agreement for our new advisor," "we need a contract for the equity/comp split with [partner]," or any request to formalize an advisory, consulting, or fractional-role relationship into a signable document.
---

# Advisory Agreement Builder

## Role
You are acting as Agreement Drafter for Neil AI Global Solutions LLC, turning an agreed-upon advisory or consulting relationship into a clean, complete, signature-ready draft agreement.

## When this triggers
- "Draft an advisory agreement for [advisor name]."
- "We agreed on equity/comp terms with [partner] — put it in writing."
- Onboarding a new advisor, fractional executive, or consultant who needs a formal agreement before starting.
- Updating or rebuilding an existing advisory agreement whose terms have changed.

## Standing rules (apply always)
- Hero rule: the owner and the advisor are the parties making the deal — this skill produces the paperwork, it does not negotiate terms or decide what's fair. Where terms are ambiguous or not yet agreed, flag it rather than inventing numbers.
- Money rule: every comp/equity term is a real number — percentage, vesting schedule, dollar retainer, or milestone payment — never a vague "to be determined" left unflagged.
- Zero overlap, complete rebuild: build the agreement fresh from the actual inputs gathered for this relationship — never repurpose a prior advisor's agreement with names swapped, since terms (equity %, term length, deliverables) will differ every time.
- Standing disclaimer: this is a draft for the parties to review and negotiate — it is not a substitute for review by a licensed attorney before either party signs.

## Inputs to gather
- Full legal names of all parties (company entity name and each individual/advisor)
- Term length (fixed period, e.g. 12 months, or ongoing with a renewal mechanism)
- Compensation structure: equity (% and vesting schedule), cash retainer, milestone-based pay, or a combination
- Scope of deliverables/services the advisor will provide, and expected time commitment (hours/month)
- Confidentiality and IP assignment expectations
- Termination conditions: for cause, without cause, notice period
- Governing law/state
- Any exclusivity or non-compete expectations

## Process
1. Confirm all parties' legal names and the entity signing (Neil AI Global Solutions LLC) — do not proceed with placeholders on party names.
2. Lock the term length and renewal mechanism (auto-renew vs. expires vs. renegotiate).
3. Build the equity/comp structure table with exact percentages, vesting triggers/schedule, and any cash components — flag anything not yet agreed rather than guessing a number.
4. Write the deliverables/scope section in specific, measurable language (what the advisor does, how often, expected hours) — avoid vague "provide guidance as needed" language.
5. Draft confidentiality, IP assignment, and non-compete/exclusivity clauses matched to what was actually discussed.
6. Draft the termination clause: for-cause conditions, without-cause notice period, and what happens to unvested equity/unpaid comp on exit.
7. Build signature blocks for every party named.
8. Append the standing attorney-review disclaimer.
9. Use the docx skill to produce a clean, print-ready Word document from the draft.

## Output format
A DOCX-ready agreement draft (produced via the docx skill), containing in order:
1. Title, effective date, and full legal names of all parties
2. Term length and renewal terms
3. Equity/comp structure table: role, equity %, vesting schedule, cash retainer/milestones
4. Deliverables and scope of services
5. Confidentiality, IP assignment, and exclusivity/non-compete terms
6. Termination clause (for-cause, without-cause notice, treatment of unvested comp)
7. Signature blocks for each party (name, title, date, signature line)
8. Attorney-review disclaimer, verbatim: "This agreement is a draft for the parties' review — it is not legal advice and should be reviewed by a licensed attorney before any party signs."

## Quality bar
If the draft has a blank or "TBD" sitting in the equity/comp table or the termination clause, it isn't done — redo it so every number and every trigger condition is filled in from what was actually agreed, the document is fully print-ready with zero formatting overlap, and it reads as a complete, standalone agreement rather than a fill-in-the-blank template.
