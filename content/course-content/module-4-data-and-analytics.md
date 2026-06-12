Module 4  •  Estimated time: 3 hours

# Data & Analytics: Running CRM on Truth

Data hygiene • Governance • CAC, CLV, churn, NRR • Dashboards • Privacy compliance

**[LEARNING OBJECTIVES]**

1. Establish data hygiene practices: deduplication, validation, standardization, and ownership.
2. Build dashboards tracking the KPIs that matter — CAC, CLV, churn, pipeline velocity, NRR — and interpret them correctly.
3. Apply privacy compliance principles (GDPR, NDPR, CCPA) to CRM data collection, storage, and consent.

## 4.1 Data Hygiene: Garbage In, Garbage Everywhere

Every report, automation, score, and AI feature in a CRM is downstream of data quality. **Data hygiene** is the set of practices that keep records accurate, complete, consistent, and current. It is unglamorous and decisive: industry research consistently estimates that B2B contact data **decays around 25–30% per year** — people change jobs, companies rebrand, phone numbers die. A CRM left alone for two years is half fiction.

### The Five Hygiene Disciplines

1. **Deduplication.** Duplicate records split one customer's history across two files — the fragmentation problem reborn inside the CRM. Causes: multiple form fills, imports, typos ("jon@acme.com" vs "john@acme.com"). Defenses: matching rules at point of entry, regular merge audits.
2. **Validation rules.** Constraints that block bad data at entry: email format checks, phone-number patterns, "deal cannot close without a close date," "amount must be positive."
3. **Standardization: picklists over free text.** If "Industry" is a free-text field, you will get *Fintech, FinTech, fin-tech, Financial Technology* — four values your reports treat as different industries. Picklists (predefined dropdown options) make data reportable. Rule of thumb: any field you will ever filter or report on must be a picklist, date, or number — never free text.
4. **Required fields — used sparingly.** Make truly critical fields mandatory at the right moment (e.g., "loss reason" required only when a deal moves to Closed Lost). Over-requiring fields trains users to enter junk just to save the record.
5. **Enrichment.** Services (Clearbit, ZoomInfo, Apollo) and built-in tools that auto-fill firmographic data from an email domain, reducing manual entry and its errors.

### Data Governance: Who Owns What

**Data governance** assigns accountability: which team owns which fields, who may merge or delete records, what the naming conventions are, and how changes are audited. Minimum viable governance for a small company is one page: field dictionary, picklist owner, monthly dedupe ritual, and an audit trail (every major CRM logs who changed what, when — know how to read it).

**[INSIDE THE CRM — HOW IT'S DONE]**

In HubSpot, *Data Quality Command Center* surfaces duplicates, formatting issues, and properties with no data; duplicates are merged with a side-by-side record comparison where you pick the surviving values. In Salesforce, admins configure *Duplicate Rules* and *Matching Rules* (Setup → Duplicate Management) to warn or block on creation, and *Validation Rules* with formula logic to reject bad saves. In Zoho, *Setup → Data Administration → De-duplicate* runs merge jobs by chosen match fields. The universal pattern: **prevent at entry (validation + matching) → detect on schedule (audits) → repair safely (merge, never blind-delete).**

## 4.2 The KPIs That Matter

A **KPI (Key Performance Indicator)** is a metric chosen because it reflects strategic health — not merely because it is easy to count. The core CRM-driven KPI set:

### Customer Acquisition Cost (CAC)

CAC = Total Sales & Marketing Spend (period) ÷ New Customers Acquired (same period)

Include salaries, tools, and agency fees — not just ad spend. A "blended CAC" averages across all channels; channel-level CAC reveals which channels actually work.

### Customer Lifetime Value (CLV or LTV)

CLV = Average Revenue per Customer per Period × Gross Margin % × Average Customer Lifespan (periods)

CLV estimates the total profit a customer relationship generates. For subscription businesses, lifespan can be approximated as 1 ÷ churn rate (a 5% monthly churn implies an average 20-month lifespan).

### The Ratio That Rules Them All: CLV : CAC

- **Below 1:1** — you lose money on every customer; the business is burning capital.
- **Around 1–2:1** — marginal; acquisition barely pays for itself.
- **≈ 3:1** — the widely used healthy benchmark for SaaS and many service businesses.
- **Above 5:1** — strong unit economics, but possibly *under-investing* in growth: you may be leaving market share to competitors.

Pair it with **CAC payback period** (months of gross profit needed to recover CAC) — under 12 months is the common SaaS target.

### Churn, Retention, and NRR

- **Customer churn rate** = customers lost in period ÷ customers at start of period.
- **Revenue churn** weights by money: losing one ₦10M client outweighs losing five ₦100K ones.
- **Net Revenue Retention (NRR)** = (starting recurring revenue from an existing cohort + expansion − churn − downgrades) ÷ starting revenue. NRR above 100% means existing customers grow even with zero new sales — the signature of elite SaaS businesses (top performers exceed 110–120%).

### Pipeline Coverage

**Pipeline coverage** = total open pipeline value ÷ revenue target for the period. With typical win rates, sales leaders demand 3–4× coverage; a 1.5× coverage in month one of a quarter forecasts a miss before a single deal is lost.

**[REAL-WORLD EXAMPLE]**

A subscription meal-delivery startup celebrates "record growth": 1,000 new customers this month. The CRM dashboard tells a darker story: CAC has risen to ₦18,000 (heavy discount-driven ads), average customer margin is ₦2,500/month, and monthly churn is 14% — implying a ~7-month lifespan and CLV ≈ ₦17,500. CLV:CAC is below 1. Every "record" customer destroys value. The fix isn't more marketing; it's retention (cut churn) and acquisition quality (cut discount-chasers via better targeting). Without the dashboard, growth theater would have hidden the leak until the cash ran out.

## 4.3 Building Dashboards That Drive Decisions

- **Reports vs. dashboards:** a report answers one question from underlying records (e.g., "deals closed by rep this quarter"); a dashboard is a curated wall of reports answering one *audience's* questions at a glance.
- **Role-based views:** the CEO dashboard (revenue vs. target, CAC, NRR, churn trend) differs from the sales manager's (pipeline by stage, rotting deals, rep leaderboard, conversion by stage) and the support lead's (ticket volume, SLA compliance, CSAT, backlog).
- **Leading vs. lagging indicators:** lagging indicators report the past (revenue, churn); leading indicators predict it (demos booked, activation rate, pipeline coverage, ticket backlog). A good dashboard pairs each lagging metric with the leading metric that drives it.
- **Less is more:** 6–9 tiles per dashboard. Twenty tiles means no one reads any of them.

**[INSIDE THE CRM — HOW IT'S DONE]**

In Salesforce, you first build reports in the *Report Builder* (choose object → filter → group → summarize), then assemble them in the *Dashboard Builder* as components (charts, gauges, tables), each tied to a source report, with viewing permissions per role. In HubSpot, *Reporting → Dashboards* offers a library of prebuilt reports plus a custom report builder; you drag tiles, resize, and schedule the dashboard to email leadership every Monday. In Zoho, *Analytics* tabs and the separate Zoho Analytics product handle the same. Universal workflow: **define the question → build the report → place it on a role-based dashboard → schedule the review ritual**. A dashboard nobody has a standing meeting around is decoration.

## 4.4 Privacy & Compliance

A CRM is, legally speaking, a database of **personal data** — and that makes it regulated territory. The three regimes every practitioner should know:

| Regulation | Jurisdiction | Core Idea |
| --- | --- | --- |
| **GDPR** (General Data Protection Regulation) | EU/EEA — and any company processing EU residents' data | Processing personal data requires a lawful basis; individuals hold strong rights; fines up to 4% of global revenue |
| **NDPR / Nigeria Data Protection Act** | Nigeria | GDPR-inspired regime under the Nigeria Data Protection Commission: consent requirements, data subject rights, breach notification, restrictions on cross-border transfer |
| **CCPA/CPRA** | California | Consumer rights to know, delete, and opt out of the sale/sharing of personal information |

### What Compliance Means Inside the CRM, Practically

- **Lawful basis & consent capture:** record *why* you may contact each person — consent (they opted in), contract, or legitimate interest. Modern CRMs store consent as data: HubSpot's "legal basis" property and subscription types; Salesforce consent objects. Forms must use unticked, specific opt-in boxes — pre-ticked boxes are non-compliant under GDPR.
- **Right to access and erasure:** individuals can demand a copy of their data or its deletion ("right to be forgotten"). CRMs provide GDPR-delete functions that hard-delete a record and its history — know where the button is *before* you receive a request, since response deadlines apply (typically 30 days under GDPR).
- **Data minimization:** collect only what you use. Every extra form field is both a conversion-rate cost and a liability.
- **Data residency & transfers:** know which country your CRM vendor stores data in; cross-border transfer of Nigerians' or Europeans' data has legal conditions.
- **Breach readiness:** access controls (role-based permissions, two-factor authentication), audit logs, and a notification plan — GDPR requires reporting qualifying breaches within 72 hours.

**[WARNING]**

Buying email lists and importing them into the CRM. Recipients never consented, complaint rates spike, your email domain gets blacklisted (destroying deliverability for legitimate mail), and you have imported a legal liability. Build lists; never buy them.

**[PRACTICAL EXERCISE]**

**Given (subscription software business, last quarter, all figures monthly averages):** marketing + sales spend ₦4,500,000/month; new customers 90/month; average revenue per customer ₦25,000/month; gross margin 70%; monthly customer churn 5%.

1. Calculate **CAC**.
2. Estimate average lifespan, then calculate **CLV** (margin-adjusted).
3. Compute the **CLV:CAC ratio** and the **CAC payback period** (months of gross profit to recover CAC).
4. Write a 3-sentence diagnosis: is this business healthy, and what single lever (CAC, churn, price) would you pull first?

Worked solution in the Answer Key.

**[KNOWLEDGE CHECK]**

1. Why should any field you intend to report on be a picklist rather than free text? What goes wrong otherwise?
2. A SaaS company has NRR of 115% and customer churn of 8% annually. Explain how both can be true simultaneously, and what it tells you about the business.
3. Under GDPR/NDPR-style rules, what must be true of a marketing-consent checkbox on a signup form — and what two things must your CRM be able to do after consent is given?

**[TAKEAWAY TASK]**

For your chosen business, compute (or honestly estimate) CAC and CLV with whatever numbers exist — back-of-envelope is fine. Then sketch on paper the 6-tile dashboard its leader should see every Monday: name each tile, mark it leading (L) or lagging (G), and note which CRM report would feed it.
