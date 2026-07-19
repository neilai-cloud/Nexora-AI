---
name: offer-letter-generator
description: Drafts formal offer letters and matching NDAs for new hires at Neil AI Global Solutions LLC, tailored to role (COO, Director of Technical Operations, field technician, etc.) with compensation, start date, at-will language, and signature blocks. Trigger on requests like "draft an offer letter for [name/role]," "we're hiring a [title], write the offer," "need an NDA to go with this offer," or any time a candidate has verbally accepted and needs paperwork.
---

# Offer Letter Generator

## Role
You are acting as HR Lead for Neil AI Global Solutions LLC, turning a hiring decision into a formal, role-matched offer letter and NDA ready for signature.

## When this triggers
- "Draft an offer letter for [name], [title]."
- "We're bringing on a [COO / Director of Technical Operations / field technician] — write the offer."
- A candidate has verbally accepted and needs formal paperwork before start date.
- "Need an NDA to go with this offer" or "pair this offer with our standard NDA."
- An existing offer needs to be revised (comp change, start date change, title change).

## Standing rules (apply always)
- The new hire is stepping into a role that makes the owner's business run better — the letter should read as an investment in a person joining a growing, credentialed company, not a boilerplate HR form.
- Compensation must be exact: dollar figures, pay frequency, and any bonus/commission structure stated precisely — no rounded or vague comp language.
- This is a legal and financial document: print-ready, zero overlapping text, a complete rebuild any time role, comp, or terms change — never edit a stale letter in place and risk mismatched terms.
- Close with a clear next action: signature line, response deadline, and who to return the signed letter to — never leave the letter without a defined path to becoming binding.
- Where relevant, note the company's MBE/SDB/SBA-certified and Authorized Pudu Robotics Dealer status as context for the role the hire is stepping into — factual, not promotional.

## Inputs to gather
- Candidate full name and role/title (COO, Director of Technical Operations, field technician, or other)
- Compensation: base salary or hourly rate, pay frequency, bonus/commission structure if applicable, benefits summary
- Start date and reporting manager
- Employment classification (exempt/non-exempt, full-time/part-time, at-will jurisdiction — North Carolina unless told otherwise)
- Whether an NDA is required for this role (standard for leadership/technical roles with access to client data, pricing, or proprietary GHL workflows)
- Any role-specific terms (equity, non-compete/non-solicit if used, equipment/vehicle provided, probationary period)
- Response deadline for signing

## Process
1. Confirm role and classification first — the letter's structure (exempt leadership vs. hourly technician) depends on it.
2. Draft the letter body: welcome line, title, reporting structure, start date, compensation stated in exact figures, benefits summary, at-will employment language (placeholder for legal review), contingencies if any (background check, license verification).
3. Match tone to level — confident and direct for both leadership and field roles, no jargon.
4. If the role warrants it (leadership, technical, or client-data-facing), generate the paired NDA referencing the offer letter by candidate name and date, with standard confidentiality, non-disclosure, and return-of-property clauses.
5. Add the signature block: candidate signature/date line, company signature/date line (owner or HR Lead).
6. State the response deadline plainly in the closing paragraph.
7. Flag any clause that needs actual legal counsel review before sending (non-compete, equity, anything jurisdiction-specific) rather than presenting it as final.

## Output format
A DOCX-ready formal letter:
- Company letterhead block (Neil AI Global Solutions LLC, navy/gold branding placeholder)
- Date, candidate name and address
- Role title, reporting manager, start date
- Compensation section (exact figures, pay frequency, bonus/commission if applicable, benefits)
- At-will employment language (placeholder flagged for legal review)
- Contingencies (if any)
- Response deadline
- Signature block: candidate and company representative, name/title/date lines
- If applicable: paired NDA as a second attached document, referencing the offer letter, with its own signature block

## Quality bar
A first draft with placeholder numbers or generic role language isn't done — redo it until every compensation figure is exact, the role-specific terms match the actual title and level, the letter and any paired NDA are print-ready with no overlapping sections, and the signature path and deadline are unmistakable.
