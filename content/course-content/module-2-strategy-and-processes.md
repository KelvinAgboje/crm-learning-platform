Module 2  •  Estimated time: 3 hours

# CRM Strategy & Core Processes

Lead scoring • Sales pipelines • Marketing automation • Service ticketing

**[LEARNING OBJECTIVES]**

1. Design a lead scoring model combining demographic fit and behavioral engagement signals.
2. Build a multi-stage sales pipeline with clear entry/exit criteria for each stage.
3. Construct a marketing automation workflow and a customer service ticketing/escalation process from scratch.

## 2.1 The Lead Lifecycle: A Shared Vocabulary

Before processes can be automated, sales and marketing must agree on definitions. The standard funnel vocabulary:

| Term | Definition | Owned By |
| --- | --- | --- |
| **Visitor** | Anonymous person interacting with your website or content | Marketing |
| **Lead** | Identified person — you have at least their contact details | Marketing |
| **MQL** (Marketing Qualified Lead) | A lead whose profile and behavior suggest genuine potential, per agreed criteria | Marketing → handoff |
| **SQL** (Sales Qualified Lead) | A lead sales has vetted and accepted as worth active pursuit | Sales |
| **Opportunity** | An SQL with a concrete potential deal: defined need, budget conversation underway | Sales |
| **Customer** | Signed, paid, onboarding begins | Sales → Success |

The most expensive ambiguity in revenue operations is a fuzzy MQL→SQL handoff. When marketing celebrates "500 MQLs" that sales considers junk, both teams optimize for the wrong things. The fix is a written **Service Level Agreement (SLA)** between the teams: marketing commits to a defined MQL standard; sales commits to contacting every MQL within a fixed time (commonly 24 hours — speed matters enormously, as contact rates collapse within hours of an inquiry).

## 2.2 Lead Scoring

**Lead scoring** is a numerical system that ranks leads by their likelihood to buy, so sales effort flows to the best prospects first. Scores combine two dimensions:

- **Explicit (fit) scoring** — who they are: industry, company size, job title, location, budget. These are firmographic attributes (the company-level equivalent of demographics).
- **Implicit (behavioral) scoring** — what they do: pages visited, emails opened, pricing page views, demo requests, webinar attendance, content downloads.

### Designing a Scoring Model

1. **Define your Ideal Customer Profile (ICP)** — the type of customer that closes fastest, stays longest, and pays most. Study your best 20 existing customers for patterns.
2. **Assign fit points.** Example: target industry +15; company size 50–500 employees +10; decision-maker title +15; outside serviceable region −20 (negative scores are essential).
3. **Assign behavior points by intent level.** Visiting the pricing page (+15) signals far more intent than opening a newsletter (+2). A demo request might be +30.
4. **Apply decay.** Behavior from 60 days ago means little. Most systems reduce behavioral scores over time (e.g., −10 points after 30 days of inactivity) so scores reflect *current* intent.
5. **Set the threshold.** A common pattern: 100-point scale, MQL at ≥70. Then *validate*: do leads above 70 actually convert at a meaningfully higher rate? If not, recalibrate.

**[REAL-WORLD EXAMPLE]**

A B2B payroll software company scores a lead: HR Director (+15) at a 200-person logistics firm (+10) in their target region (+5) who attended a webinar (+10), visited pricing twice (+30), and requested a demo (+30) = 100 points → instant MQL, routed to a senior rep within the hour. Meanwhile a student (−15) who downloaded one whitepaper (+5) sits at −10 and receives only automated nurture emails. Without scoring, both leads would have landed in the same queue — and the rep might have called the student first simply because that lead arrived earlier.

**[INSIDE THE CRM — HOW IT'S DONE]**

In HubSpot, you open *Settings → Properties → Lead Score*, then add positive and negative criteria as rules ("Job title contains 'Director' → +15"; "Visited /pricing → +15"). The score recalculates automatically as contact data and behavior change. In Salesforce, scoring typically runs through Einstein Lead Scoring (AI-driven) or custom formula fields combined with Flow automations. In Zoho CRM, *Setup → Automation → Scoring Rules* lets you attach points to field values and touchpoints (email opens, call outcomes). In every platform, the pattern is the same: **criterion → point value → threshold → action** (e.g., "when score ≥ 70, change lifecycle stage to MQL and notify sales").

## 2.3 Sales Pipeline Architecture

A **sales pipeline** is the visual, stage-by-stage representation of every active deal, from first contact to closed. It is the single most-used view in any sales CRM, usually displayed as a kanban board (columns of cards, one column per stage, one card per deal).

### Designing Stages That Mean Something

Weak pipelines have vague stages ("In progress," "Working"). Strong pipelines define each stage by **verifiable exit criteria** — something the *customer* did, not something the rep feels. A robust B2B example:

| Stage | Exit Criteria (to advance) | Typical Win Probability |
| --- | --- | --- |
| 1. Qualification | Need, budget range, and decision process confirmed in a real conversation | 10% |
| 2. Discovery / Demo | Demo delivered to the actual decision-maker; success criteria agreed | 25% |
| 3. Proposal | Written proposal sent and acknowledged | 50% |
| 4. Negotiation | Pricing/terms under active discussion; legal or procurement engaged | 75% |
| 5. Closed Won / Closed Lost | Contract signed — or definitive no (always record the loss reason) | 100% / 0% |

### The Three Pipeline Health Metrics

- **Conversion rate per stage:** what fraction of deals advance from each stage to the next. A collapse at one stage (e.g., 80% of deals die at Proposal) diagnoses exactly where the process is broken.
- **Pipeline velocity:** how fast deals move. Slowing velocity predicts revenue misses months in advance. A common formula: (number of deals × average deal size × win rate) ÷ sales cycle length.
- **Weighted forecast:** each deal's value multiplied by its stage probability, summed. A ₦10M deal at Proposal (50%) contributes ₦5M to forecast. This converts optimism into math.

**[INSIDE THE CRM — HOW IT'S DONE]**

In practice, a sales rep lives in the pipeline board. In Pipedrive or HubSpot, you drag a deal card from "Demo" to "Proposal"; the CRM timestamps the move (feeding velocity metrics), may prompt for required fields ("expected close date," "deal value"), and can trigger automations (e.g., generate a proposal task, notify the manager for deals above a value threshold). Managers configure **rotting alerts** — deals untouched for X days turn red — so stalled deals can't hide.

## 2.4 Marketing Automation Workflows

**Marketing automation** is software-executed communication that responds to customer behavior without manual effort. Every automation, in every platform, is built from the same three primitives:

1. **Trigger** — the event that starts the workflow (form submitted, cart abandoned, tag added, date reached).
2. **Condition** — branching logic that personalizes the path (Is this a new or existing customer? Did they open the last email? Is their score above 50?).
3. **Action** — what the system does (send email, wait 2 days, send WhatsApp/SMS, update a field, notify a human, create a task).

### The Workhorse Workflows

- **Welcome / onboarding sequence:** triggered by signup; a series of emails over 1–2 weeks driving the user to first value. The highest-ROI automation almost every business should have.
- **Drip / nurture campaign:** a paced sequence of educational content for leads not yet ready to buy, keeping you present until they are.
- **Abandoned cart / abandoned signup:** triggered when a started action isn't completed; typically a reminder at 1 hour, 24 hours, and 72 hours.
- **Re-engagement:** triggered by inactivity (e.g., 60 days no login); a "we miss you" sequence — and if it fails, automatic list cleaning to protect email deliverability.

**[REAL-WORLD EXAMPLE]**

An online furniture retailer builds one workflow: *Trigger* — cart abandoned. *Condition 1* — cart value above ₦200,000? If yes, branch to "high-value": wait 1 hour, send reminder; wait 24 hours, send an email offering a free design consultation call (a human touch reserved for big carts). If no, standard branch: reminder at 1 hour, 5% discount code at 48 hours. *Condition 2* — purchase completed at any point? Exit the workflow immediately (critical — nothing destroys trust like a discount email arriving after the customer already paid full price). This single workflow recovers 8–12% of abandoned carts, on autopilot, forever.

**[INSIDE THE CRM — HOW IT'S DONE]**

In HubSpot (*Automation → Workflows*), ActiveCampaign, or Zoho (*Setup → Automation → Workflow Rules* or the visual *Journey Builder*), you work on a visual canvas: choose an enrollment trigger, then drag blocks onto the canvas — delay blocks ("wait 2 days"), if/then branch blocks, and action blocks (send email, set property, create task, send internal notification). Two settings beginners miss: **re-enrollment rules** (can the same person enter this workflow twice?) and **goal/exit criteria** (the condition that pulls someone out, like making a purchase). Always test with your own email address before activating.

## 2.5 Customer Service Ticketing

Service is the retention side of CRM. A **ticket** is a tracked unit of customer need — a question, complaint, or request — with an owner, a status, a priority, and a deadline. Ticketing replaces the chaos of shared inboxes, where requests are answered twice, or worse, never.

### Anatomy of a Service Operation

- **Intake:** every channel (email, chat, WhatsApp, phone, social) funnels into one queue, each request becoming a ticket attached to the customer's CRM record.
- **Triage & routing:** tickets are categorized (billing, technical, complaint) and routed — by round-robin, by skill, or by customer tier (enterprise accounts to senior agents).
- **SLAs (Service Level Agreements):** committed response and resolution times by priority. Example: Urgent — first response in 1 hour, resolution in 8; Normal — response in 8 hours, resolution in 3 days. The CRM tracks the countdown on every ticket and flags breaches.
- **Escalation:** rule-based promotion of at-risk tickets — e.g., "if priority = Urgent and no response in 45 minutes, alert team lead"; "if customer replies 3+ times on one ticket, escalate to tier 2."
- **Measurement:** **CSAT** (customer satisfaction — usually a 1–5 rating after resolution), first response time, resolution time, and one-touch resolution rate.

**[INSIDE THE CRM — HOW IT'S DONE]**

A customer emails support@. Zendesk creates ticket #4512, auto-tagged "billing" by keyword rules, priority Normal, and assigns it round-robin to Agent Ada. Ada opens the ticket and sees, in the right-hand panel, the customer's full history: plan, past tickets, last NPS score. She replies using a macro (a saved response template), the customer answers, she resolves it, and Zendesk automatically sends the CSAT survey. If she had needed engineering, she would have changed status to "On-hold," linked an internal task, and the SLA clock would track the handoff. Every step is timestamped and reportable.

**[PRACTICAL EXERCISE]**

**Scenario:** You run revenue operations for "Stackpay," a B2B SaaS selling expense-management software to companies of 20–500 employees in West Africa. Sales reps complain that half their leads are students and tiny shops.

**Your task:** design a 100-point scoring rubric.

1. Choose **5 fit attributes** (e.g., company size, job title, industry, country) and **5 behaviors** (e.g., pricing page visit, demo request, webinar attendance). Assign point values to each — including at least **two negative scores**.
2. Define the MQL threshold and write 2–3 sentences justifying it.
3. Define one **decay rule** for stale behavior.
4. Stress-test: score three fictional leads against your rubric — one obvious buyer, one student, one ambiguous middle case — and check the model ranks them sensibly. If the student scores as an MQL, fix the model.

**[KNOWLEDGE CHECK]**

1. What is the difference between an MQL and an SQL, and why does a fuzzy handoff between them damage both marketing and sales?
2. Name the three primitives of every marketing automation workflow and give a concrete example of each for an abandoned-cart scenario.
3. A pipeline shows healthy deal counts but deals sit in "Proposal" for an average of 45 days versus 12 days historically. What metric has degraded, and what would you investigate first?

**[TAKEAWAY TASK]**

For your chosen business from Module 1: (a) sketch its sales pipeline (or service pipeline if it's support-led) with 4–6 stages, writing one verifiable exit criterion per stage; and (b) identify the single automation workflow that would recover the most lost revenue or save the most time — write out its trigger, two conditions, and actions.
