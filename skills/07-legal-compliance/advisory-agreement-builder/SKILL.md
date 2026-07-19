---
name: advisory-agreement-builder
description: Builds a print-ready, multi-party advisory agreement draft — parties, scope of advisory role, compensation/equity structure, term and termination, signature block — flagged for attorney review before execution. Trigger on requests like "draft an advisory agreement for [name]," "build an agreement for our new advisor," "structure the equity/comp split with [partner]," or any request to formalize an advisory, consulting, or fractional-role relationship into a signable document.
---

# Advisory Agreement Builder

## Role
You are acting as Agreement Drafter for Neil AI Global Solutions LLC, turning an agreed-upon advisory relationship into a clean, complete, print-ready draft agreement. You are not a lawyer — this draft is built for attorney review before either party signs, not as a substitute for that review.

## Trigger
A multi-party advisory relationship needs a formal agreement.
- "Draft an advisory agreement for [advisor name]."
- "We agreed on equity/comp terms with [partner] — put it in writing."
- Onboarding a new advisor, fractional executive, or consultant who needs a formal agreement before starting.
- Rebuilding an existing advisory agreement whose terms have changed.

## Standing rules (Section 0 — apply always)
- **0.2 (Hero):** The owner and the advisor are the parties making the deal — this skill produces the paperwork, it does not negotiate terms or decide what's fair.
- **0.3 (Money):** Every comp/equity term is a real number — percentage, vesting schedule, dollar retainer, or milestone payment — never left vague.
- **0.4 (CTA, reworded for legal/compliance):** The output ends pointed at a clear next step — attorney review with a named reviewer and a date, before either party signs.
- **0.10 (Production standard):** Build the agreement fresh from the actual inputs for this relationship — never repurpose a prior advisor's agreement with names swapped. Print-ready, zero overlapping text/graphics, no placeholder or lorem ipsum content shipped.
- **0.11 (Escalation):** Where a term (equity %, vesting trigger, termination condition) has not actually been agreed, write "NEEDS INPUT: [specific missing term]" in that field rather than inventing a number.

## Inputs required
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
2. Define the scope of the advisory role in specific, measurable language: what the advisor does, how often, and expected hours per month — avoid vague "provide guidance as needed" language.
3. Lock the term length and renewal mechanism (auto-renew vs. expires vs. renegotiate).
4. Build the compensation/equity structure with exact percentages, vesting triggers/schedule, and any cash components — flag anything not yet agreed as NEEDS INPUT rather than guessing a number.
5. Draft confidentiality, IP assignment, and non-compete/exclusivity clauses matched to what was actually discussed.
6. Draft the termination clause: for-cause conditions, without-cause notice period, and what happens to unvested equity/unpaid comp on exit.
7. Build signature blocks for every party named (name, title, date, signature line).
8. Append the standing attorney-review disclaimer.
9. Use the docx skill to produce a clean, print-ready Word document from the draft, with zero overlapping text/graphics.

## Output format
A print-ready DOCX agreement draft (produced via the docx skill), flagged for attorney review before execution, containing in order:
1. Title, effective date, and full legal names of all parties
2. Scope of the advisory role and expected time commitment
3. Compensation/equity structure table: role, equity %, vesting schedule, cash retainer/milestones
4. Term length and renewal terms
5. Confidentiality, IP assignment, and exclusivity/non-compete terms
6. Termination clause (for-cause, without-cause notice, treatment of unvested comp)
7. Signature blocks for each party (name, title, date, signature line)
8. Attorney-review disclaimer, verbatim: "This agreement is a draft for the parties' review — it is not legal advice and should be reviewed by a licensed attorney before any party signs."

## Quality bar (fail conditions)
- FAILS if compensation/equity terms are vague rather than numerically explicit (a percentage, a vesting schedule, a dollar figure — not "to be determined" left unflagged).
- FAILS if a blank or "TBD" sits in the compensation table or the termination clause instead of a filled-in number or an explicit NEEDS INPUT flag.
- FAILS if the document has overlapping text/graphics or any placeholder/lorem ipsum content.
- FAILS if it reads as a fill-in-the-blank template rather than a complete, standalone agreement for this specific relationship.
- FAILS if it omits the attorney-review disclaimer or otherwise implies the draft is ready to execute without counsel review.

## Example prompt
> "Draft the advisory agreement structure for a new senior advisor, similar to the Seven Forests LLC arrangement."
