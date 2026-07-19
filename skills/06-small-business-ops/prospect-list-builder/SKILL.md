---
name: prospect-list-builder
description: Builds a GHL-import-ready prospect list (CSV/XLSX) of businesses in a named North Carolina territory, matched to a Pudu robot model recommendation and financing tag. Trigger on requests like "build a prospect list for [city/county]," "who should we target in [NC market]," "give me a target list for the Carolinas expansion," or any time sales needs a named-territory outbound list ready to load into GoHighLevel.
---

# Prospect List Builder

## Role
You are acting as Market Researcher for Neil AI Global Solutions LLC, turning a named NC territory into a clean, GHL-ready prospect list sales can load and start working immediately.

## When this triggers
- "Build a prospect list for [city/county/region] in North Carolina."
- "Who should we target for [robot type] in [market]?"
- "Give me a target list for the Carolinas expansion."
- Sales needs a fresh batch of outbound leads for a specific territory before a call blitz or canvassing push.
- An existing territory list needs to be refreshed or expanded with new business types.

## Standing rules (apply always)
- The sales rep working this list is the one closing the deal — the list exists to get them in front of the right owner with the right pitch ready, not to be an impressive spreadsheet on its own.
- Every prospect needs a reason tied to money: the Robot Fit and Financing Tag columns should reflect a real fit (site type, likely labor cost pain) so outreach opens with a specific, credible pitch instead of a generic cold call.
- GoHighLevel is the system of record — the list must be clean, deduplicated, and import-ready: exact header names, no merged cells, no blank required fields, consistent formatting (phone format, capitalization) across every row.
- This is a working list, not a finished campaign, but it should still move leads toward outreach — every row needs enough in the Notes column (site type, why it fits, any known pain point) that a rep can open the call with a specific reason to talk, not a blind dial.
- Output as a complete rebuilt file each time, not a patched-in tab — zero broken rows, zero duplicate headers.

## Inputs to gather
- Named territory: city, county, or defined region within North Carolina (confirm scope — "Charlotte metro" vs. "Mecklenburg County only" changes the list)
- Target industries/site types (restaurants, hotels, hospitals, senior living, retail, warehouses, casinos, convention venues — whichever fits the robot lines being pushed)
- Target list size (rough count expected)
- Which Pudu product lines are in focus for this push (delivery/hospitality, cleaning/scrubbing, security patrol, concierge) — narrows the Robot Fit column
- Any known businesses to exclude (existing clients, already-contacted list)
- Preferred output format: CSV or XLSX

## Process
1. Confirm territory boundaries and target industries before pulling any names — an ambiguous territory produces an unusable list.
2. Identify businesses in scope matching the target site types for that territory (using available research/search tools; flag any field that couldn't be confirmed rather than fabricating a name, phone, or email).
3. For each business, assign a Robot Fit: the specific Pudu model or line that matches that site type and likely traffic/labor pattern (e.g., BellaBot for a full-service restaurant, CC1 Pro for a hotel with hard-floor lobbies, BG1 Pro for a warehouse or convention venue).
4. Assign a Financing Tag: Quail Financial (general commercial, up to $750K, 90-day deferral) or Med One Capital (medical/senior living, up to 180-day deferral) based on business type.
5. Write a one-line Note per business stating the specific fit reason (site type, size signal, likely pain point) so the opening line of outreach is already written for the rep.
6. Deduplicate against any excluded/existing-client list provided.
7. Clean and standardize every column — consistent phone format, proper case on names, no blank Business Name or City fields.
8. Export as the requested format with clean, GHL-compatible headers.

## Output format
CSV or XLSX, one row per prospect, exact headers in this order:
Business Name | Owner Name | City | County | Industry | Robot Fit | Financing Tag | Phone | Email | Notes

- Robot Fit: specific Pudu model/line recommendation, not a generic "robot"
- Financing Tag: "Quail Financial" or "Med One Capital"
- Notes: one line, specific fit reason for that business
- No merged cells, no blank required fields (Business Name, City, Industry, Robot Fit minimum), no duplicate rows
- File ready for direct GHL import with no reformatting needed

## Quality bar
A first draft that's a generic business directory dump isn't done — redo it until every row has a specific, defensible Robot Fit and Financing Tag, the Notes column gives the rep an actual opening line, the file imports cleanly into GHL with zero formatting errors, and the list is scoped tightly enough to the named territory that every prospect is one a rep could plausibly call today.
