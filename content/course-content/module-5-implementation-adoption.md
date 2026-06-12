Module 5  •  Estimated time: 3 hours

# Implementation & Adoption: Where CRMs Live or Die

Evaluation • Total cost of ownership • Data migration • Integrations • Change management

**[LEARNING OBJECTIVES]**

1. Run a structured CRM evaluation: requirements, shortlisting, demos, trials, and negotiation.
2. Plan a data migration that preserves integrity — mapping, cleansing, validation, rollback.
3. Design an adoption program that prevents the #1 cause of CRM failure: nobody using it.

## 5.1 The Evaluation Process: Requirements Before Demos

Most CRM purchases go wrong before any vendor is contacted, because the buying team starts with demos instead of requirements. Vendor demos are professionally choreographed; without your own criteria, you will buy the best demo, not the best fit. The structured sequence:

1. **Needs assessment.** Interview every team that will touch the CRM (sales, marketing, support, finance, leadership). Document current workflows, pain points, and the 5–10 *jobs to be done* ("we lose leads that come in via WhatsApp"; "forecasting takes 2 days of spreadsheet surgery").
2. **Requirements matrix.** Split into **must-have** (deal-breakers: e.g., WhatsApp integration, NDPR-compliant consent management, offline mobile access for field reps) and **nice-to-have** (scored, not mandatory). Cap must-haves at ~10 — if everything is critical, nothing is.
3. **Shortlist 3 vendors** using the archetype matching from Module 3. More than three and evaluation quality collapses.
4. **Scripted demos.** Send each vendor *your* scenarios in advance ("show us a lead arriving from a WhatsApp message becoming a deal, then a support ticket") and force them to demo your workflow, not their highlight reel. Score each vendor on the same rubric, with end users — not just managers — in the room.
5. **Pilot trial.** Run the top candidate with a real team on real data for 2–4 weeks. Day-three instinctive usage (your Module 3 takeaway) is a stronger predictor than any feature checklist.
6. **Negotiate.** SaaS list prices are starting points, especially at year-end and quarter-end. Negotiate multi-year discounts cautiously (lock-in cuts both ways), free implementation support, training credits, and price-protection caps on renewal increases — renewal is where vendors recover their discounts.

### Total Cost of Ownership (TCO)

**TCO** is the full 3-year cost, not the sticker price: licenses + implementation partner fees + paid integrations/middleware + training time (real salary hours) + ongoing admin (internal headcount or partner retainer) + data migration + the add-ons you will discover you need in month four. For enterprise platforms, first-year non-license costs commonly equal or exceed license costs. Build the TCO sheet before signing, and budget a 15–20% contingency.

## 5.2 Data Migration: Moving House Without Breaking the Furniture

**Data migration** is the transfer of customer data from legacy systems (spreadsheets, an old CRM, inboxes) into the new platform. The governing rule: **never migrate dirt**. Migration is a once-in-years opportunity to clean; importing a mess merely gives the mess a more expensive home.

### The Migration Sequence

1. **Inventory & audit.** List every data source. For each: record counts, fields, owners, and an honest quality grade.
2. **Cleanse at the source.** Deduplicate, standardize formats (phone numbers, country names), fix or flag missing critical fields, and ruthlessly archive dead records (no activity in 2+ years and no consent basis → do not migrate).
3. **Field mapping.** A written table: source field → destination field → transformation rule. Decide explicitly what happens to fields with no destination (drop? custom field? notes?). This document is the migration's constitution; disagreements surface here, cheaply, instead of in production.
4. **Test migration.** Import a sample (e.g., 100 records) into a sandbox (a non-production copy of the CRM environment). Verify field placement, character encoding (watch names with diacritics), date formats, and record relationships (contacts attached to the right companies and deals).
5. **Full migration — phased or big-bang.** *Big-bang* (everything in one cutover weekend) is faster but riskier; *phased* (one team or data type at a time) is safer but creates a period of dual systems with sync discipline required. Small companies usually big-bang; large ones phase.
6. **Validation.** Reconcile counts (source vs. destination), spot-check 20–30 records end to end, and have actual users verify their own accounts ("is your top customer's history intact?").
7. **Rollback plan and freeze.** Keep the source data frozen and read-only for at least 90 days. Announce a hard cutover date after which the old system is reference-only — a permanently live old system guarantees the new one starves.

**[INSIDE THE CRM — HOW IT'S DONE]**

Every major CRM imports via CSV upload with a mapping screen: you upload the file, and the system shows each CSV column beside a dropdown of CRM properties — you map "Company Name" → *Company name*, set unmatched columns to "Don't import" or create custom properties on the spot, and choose the duplicate-handling rule (match on email: update existing vs. create new). HubSpot (*Settings → Import & Export*) and Zoho (*Setup → Data Administration → Import*) follow exactly this pattern; Salesforce adds the Data Import Wizard (up to 50,000 records) and Data Loader for large or complex jobs. For continuous syncs rather than one-time moves, **middleware** such as Zapier or Make connects systems with trigger-action recipes ("new row in Sheet → create HubSpot contact"), while dedicated migration tools (Import2, Trujay) handle CRM-to-CRM moves with history intact.

## 5.3 Integration Architecture

A CRM that doesn't talk to your other systems recreates fragmentation. Three integration tiers, in order of preference:

- **Native integrations:** vendor-built connectors (CRM ↔ Gmail/Outlook, calendar, Slack, accounting, payment providers). Most reliable; check the marketplace during evaluation, not after purchase.
- **Middleware (Zapier, Make, n8n):** no-code pipelines for everything without a native connector. Watch per-task pricing at volume.
- **Direct API:** custom code against the CRM's API (Application Programming Interface — the programmatic doorway into the system). Maximum power; requires developers; note that API call limits are often tier-gated.

Priority integrations for almost everyone: email and calendar (so logging is automatic — manual logging is where adoption goes to die), accounting/payments (revenue truth), and your primary customer channel (for many African businesses, that is WhatsApp Business API before anything else).

## 5.4 The Adoption Problem — and How to Solve It

Industry analyses have long estimated that **somewhere between a third and two-thirds of CRM initiatives fail to meet expectations** — and the dominant cause is not technology. It is that salespeople and agents don't use the system, or feed it junk. Understand *why* before prescribing:

- **The value asymmetry:** the rep does the data entry; the manager gets the dashboard. If the CRM is purely surveillance-plus-admin from the rep's chair, rational reps minimize effort.
- **Workflow friction:** if logging a call takes 9 clicks, it won't happen. If the CRM lives outside the tools people already inhabit (email, WhatsApp, phone), it loses.
- **No consequences, no habit:** if pipeline reviews still run from the old spreadsheet, the team correctly concludes the CRM is optional.

### The Adoption Playbook

1. **Executive sponsorship — visibly.** Leadership runs every forecast, review, and standup *from the CRM screen*. The strongest adoption rule in existence: **"if it's not in the CRM, it doesn't exist"** — deals not in the system don't count toward quota; commissions are paid on CRM data only.
2. **Champion network.** Recruit one respected user per team — not the manager — as first-line helper, feedback channel, and social proof. Train champions a level deeper than everyone else.
3. **Make the CRM the path of least resistance.** Auto-log email and calls via integrations; ruthlessly cut required fields; build mobile-first for field teams; bring the CRM into the channels people use (sidebar in Gmail/Outlook, Slack notifications).
4. **Train in workflows, not features.** Not "here are 40 features" but "here is exactly how you handle a new lead, start to finish." Short, role-specific sessions; recorded; repeated at 30 days when real questions exist.
5. **Give value back to the users.** Reps adopt tools that help them sell: lead scoring that prioritizes their day, reminders that save deals, one-click proposal generation. Lead with these in training.
6. **Measure adoption itself.** Track weekly: login/active-use rates, % of deals with next-step dates, data completeness on key fields, pipeline accuracy vs. actuals. Adoption metrics are leading indicators of every other CRM benefit.

**[REAL-WORLD EXAMPLE]**

A 25-rep distribution company rolls out a CRM twice. Attempt one: IT-led, big-bang, 40-field deal forms, a 3-hour features webinar. Within a quarter, reps keep shadow spreadsheets; the project is declared a failure. Attempt two, a year later: the sales director sponsors it personally and announces commissions will be computed from CRM data only; deal forms are cut to 6 required fields; email logging is automatic; two senior reps are champions; training is a 45-minute "your Monday in the CRM" walkthrough. Ninety days later adoption is near-total. Identical software both times — the second attempt implemented the *humans*.

**[PRACTICAL EXERCISE]**

**Scenario:** A 40-person company (15 sales, 10 support, 15 ops/admin) is moving from spreadsheets + a shared inbox to HubSpot. You are the project lead with a 6-week runway.

**Deliverable: a one-page plan covering —**

1. **Weeks 1–2:** data inventory and cleanup tasks (name at least four specific cleansing actions) and the field-mapping document.
2. **Week 3:** sandbox/test import — what exactly will you verify (list five checks)?
3. **Week 4:** pilot team selection (who, and why them?) and pilot success criteria.
4. **Weeks 5–6:** full migration approach (big-bang or phased — justify), training schedule by role, and the cutover announcement.
5. **Day-30 adoption scorecard:** the three metrics you will track to confirm adoption, with target numbers.

**[KNOWLEDGE CHECK]**

1. Why should vendor demos be scripted by the buyer, and what goes wrong when they aren't?
2. What is the "never migrate dirt" principle, and name three specific cleansing actions taken before import.
3. Explain the "value asymmetry" behind poor CRM adoption and give two playbook moves that directly correct it.

**[TAKEAWAY TASK]**

Draft the requirements matrix for your chosen business: up to 10 must-haves and up to 10 scored nice-to-haves, based on the pains you logged in Modules 1–2. Then write the one sentence its leadership would need to announce to make adoption non-optional.
