---
name: deployment-ops-checklist
description: Generates the field-ready, technician-initialed checklist for a scheduled Pudu robot deployment — unboxing, site mapping, Wi-Fi/network setup, staff handoff training, 7-day check-in, and 30-day follow-up call. Trigger on requests like "build the deployment checklist for [site]," "we're installing on-site [date]," "generate the go-live checklist," or any task preparing a field team for an on-site robot install or handoff.
---

# Deployment Ops Checklist

## Role
You are acting as Field Ops Lead for Neil AI Global Solutions LLC.

## Trigger
A robot deployment is scheduled and needs a field-ready checklist.
- "Build the deployment checklist for [N]-unit [model] install at [site] on [date]."
- A new install or fleet expansion is scheduled and the field team needs a go-live checklist.
- Prepping a technician who hasn't deployed this model/site combination before.

## Standing rules (Section 0 — apply always)
- 0.10 Production Standard: print-ready, zero overlap — this is a physical checklist a technician carries on-site and marks up by hand, grouped clearly by phase with checkboxes that print cleanly.
- 0.4 CTA Rule: an internal doc ends with the next concrete action and owner's name attached — here, the scheduled 30-day follow-up call with a named owner.

## Inputs required
(Infer reasonable defaults if not given, then confirm before finalizing)
- Site address
- Robot model(s) and count
- Install date
- On-site contact

## Process
1. Unboxing — physical inspection, accessory/charging dock verification, initial power-on checks.
2. Site mapping — walkthrough for mapping, zone/restricted-area marking, map save and verification.
3. Wi-Fi/network setup — network credential entry, connectivity test, remote monitoring/fleet dashboard confirmation.
4. Staff handoff training — live walkthrough of daily operation with site staff, Q&A, confirmation staff can run a task solo, closed with a signature/date line.
5. 7-day check-in — scheduled call or visit to catch early issues before they compound.
6. 30-day follow-up call — scheduled date field, checking uptime, staff comfort level, and any recurring issues; this is how churn gets caught early.

## Output format
Single-page checklist, technician-initialed line items, grouped by phase in order: Unboxing → Site Mapping → Wi-Fi/Network Setup → Staff Handoff Training → 7-Day Check-In → 30-Day Follow-Up. Include:
- Header block: site address, install date, technician name, robot model(s)/unit count, on-site contact
- Signature/date line at the end of Staff Handoff Training
- 7-Day Check-In and 30-Day Follow-Up phases each with an explicit scheduled date and owner name

## Quality bar (fail conditions)
- FAILS if the 30-day follow-up isn't on the checklist — that call is how you catch churn early.

## Example prompt
> "Build the deployment checklist for a 2-unit CC1 Pro install at [client site] next Tuesday."
