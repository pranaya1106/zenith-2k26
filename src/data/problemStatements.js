/**
 * ZENITH 2K26 problem statements, from the organisers' "ZENITH 2K26" problem
 * statement PDF (index HC-01 … BFSI-02). Wording is the document's own.
 * Only obvious typos were fixed (missing "A" in RT-01, a merged list item in
 * RT-02, missing spaces in RT-05, a hyphenation artefact in HC-05).
 *
 * `domain` must match a track `name` in data/site.js (Healthcare, Retail, BFSI).
 *
 * Fields
 *   id, domain, title      identity ("Use Case" in the PDF)
 *   objective              shown on the collapsed card
 *   context                Problem Context
 *   resources[]            Resources & Data Provided
 *   constraints[]          Assumptions & Constraints
 *   deliverables[]         optional: Deliverables & Implementation Fit (BFSI)
 *   outcomeTitle, outcome[]  Expected Outcome (& Deliverables), numbered
 *   stretch                optional: Stretch Goal
 */
export const problemStatements = [
  /* ------------------------------------------------------------ Healthcare */
  {
    id: 'HC-01',
    domain: 'Healthcare',
    title: `OPD Triage Assistant for an Overloaded Government Hospital`,
    objective: `From a short intake form and a free-text complaint, assign a triage priority and recommend the right department, safely.`,
    context: `An outpatient department sees 800 walk-ins a day with two doctors. Patients are seen first-come first-served, so a person with chest pain waits behind 40 people with mild fever. The triage decision today is made by an overworked nurse in 30 seconds.`,
    resources: [
      `30k synthetic intake records: age, sex, vitals (BP, pulse, temp, SpO2), free-text chief complaint, known conditions, medication list.`,
      `Complaint text written the way patients actually speak, translated/transliterated across languages.`,
      `A published 5-level triage scale with clinical definitions (an ESI-style rubric) in the domain primer.`,
      `Hidden labels: correct triage level and correct department, plus a flag for the ~4% of cases that are true emergencies.`,
    ],
    constraints: [
      `No labs, imaging, or ECG available at triage, only the intake form.`,
      `Vitals may be missing or mis-entered (teams must handle 0 BP, temp of 96°C).`,
      `Patients may under-report or over-report symptoms.`,
      `Nurse has ≤60 seconds per patient, so the interface must be near-instant.`,
    ],
    outcomeTitle: `Expected Outcome`,
    outcome: [
      `A triage level (1–5), recommended department, and the red-flag symptoms detected`,
      `Asymmetric safety is the core requirement: under-triaging a true emergency must be penalised ~20× more than over-triaging a mild case. evaluate.py implements this, teams that optimise plain accuracy will score badly, and discovering this is part of the learning`,
      `A mandatory hard-coded escalation rule layer that overrides the model on critical vitals (teams must show these rules)`,
      `Sensitivity/recall on the hidden true-emergency set, reported separately and prominently`,
      `An abstention mechanism: the system may say "cannot assess, send to nurse now" and is rewarded for using it appropriately`,
    ],
    stretch: `Estimate expected wait-time reduction versus the current first-come-first-served baseline using the provided arrival log.`,
  },
  {
    id: 'HC-02',
    domain: 'Healthcare',
    title: `Discharge Summary to Patient-Understandable Care Plan`,
    objective: `Convert a clinical discharge summary into a faithful, plain-language care plan the patient and their family can actually follow, without adding, dropping, or altering any medical instruction.`,
    context: `A patient goes home with a two-page discharge summary full of abbreviations, dosages, and follow up instructions they cannot read. Non-adherence and avoidable readmission follow. In India, add the layer that the patient may not read English.`,
    resources: [
      `2,000 synthetic discharge summaries across common conditions (diabetes, post-op recovery, cardiac, respiratory, maternity), with clinical abbreviations and dosage tables`,
      `A medical abbreviation glossary and a drug reference table (generic name, common brand, dose form)`,
      `50 gold-standard human-written plain-language versions as reference examples`,
      `An evaluation harness that checks whether every medication, dose, frequency, and follow-up date from the source appears in the output`,
    ],
    constraints: [
      `The source summary is clinically correct and complete, nothing may be inferred beyond it`,
      `Target reading level: roughly Class 8`,
      `Assume no access to the patient's full EHR beyond the summary`,
      `Patient may have low literacy, so structure and simplicity matter more than prose quality`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A structured care plan: medicines (what, how much, when, how long), warning signs that mean "return to hospital immediately", diet and activity guidance, and follow-up appointments`,
      `Faithfulness is scored above fluency. evaluate.py runs an extraction check: any dropped medication, altered dose, or invented instruction is a hard penalty`,
      `Output in English plus one Indian language of the team's choice, with the same faithfulness check applied to the translation`,
      `A readability score on the output, reported`,
      `A one-page "fridge sheet" version, the actual artefact a family would use`,
    ],
    stretch: `Generate a spoken audio version for a patient who cannot read, and a 7-day medicine timetable.`,
  },
  {
    id: 'HC-03',
    domain: 'Healthcare',
    title: `Predicting the 30-Day Readmission, And Doing Something About It`,
    objective: `Predict 30-day readmission risk at the moment of discharge, and more importantly, turn that risk into a ranked, resource-constrained intervention list.`,
    context: `A meaningful share of discharged patients bounce back within 30 days. Many of those returns were preventable with a phone call, a medication check, or a follow-up appointment. But a hospital's care coordination team can only reach a handful of patients a day.`,
    resources: [
      `25k synthetic discharge records: demographics, primary and secondary diagnoses (coded), length of stay, prior admissions, procedures, discharge disposition, medication count, key lab values`,
      `Deliberate real-world messiness: ~15% missing labs, inconsistent coding, some duplicate patient records`,
      `Hidden 30-day readmission outcome`,
      `A stated constraint: the care team can call only 50 patients per week`,
    ],
    constraints: [
      `Post-discharge behaviour (whether they filled the prescription, attended follow-up) is unobserved`,
      `Socioeconomic and distance-from-hospital data is unavailable`,
      `Some readmissions are planned/unavoidable, teams should reason about whether these should be excluded`,
      `Missingness may itself be informative (a lab not ordered tells you something)`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A calibrated risk score per patient, calibration is explicitly scored, because a "70%" that means 30% is useless for prioritisation`,
      `evaluate.py score = AUC-PR plus recall@50 (the metric that respects the real constraint), plus a calibration error term`,
      `Per-patient drivers of risk, expressed as something a nurse can act on ("11 medications, no follow-up scheduled, third admission in 6 months")`,
      `A bias audit across age, sex, and payer type, required, not optional. Report performance gaps and describe mitigation`,
      `A one-page "Monday morning call list" for the care team, and a rough estimate of readmissions averted`,
    ],
    stretch: `Recommend a specific intervention type per patient (pharmacist call vs. home visit vs. appointment booking) and justify the mapping.`,
  },
  {
    id: 'HC-04',
    domain: 'Healthcare',
    title: `The Medication Safety Second Pair of Eyes`,
    objective: `Given a patient's consolidated medication list and basic clinical context, flag safety risks with a clear severity and a specific suggested action for the prescriber.`,
    context: `A patient in a district hospital is on medicines prescribed by three different doctors across two years. Nobody has the full list. Dangerous interactions, duplicate therapies, and doses unsafe for the patient's kidney function slip through, especially for elderly patients on 8+ drugs.`,
    resources: [
      `A simplified drug reference of ~500 medicines: generic name, class, common brands, renal-adjustment flag, pregnancy category`,
      `A curated interaction table (~2,000 pairs) with severity`,
      `5,000 synthetic patient records: age, weight, eGFR (kidney function), pregnancy status, diagnoses, and a medication list including handwritten-style brand/generic mix and misspellings`,
      `Hidden labels: the set of true safety issues per patient, and 300 deliberately seeded near-miss cases`,
    ],
    constraints: [
      `The medication list may be incomplete, the system must not claim the list is safe, only that no issue was found in what it saw`,
      `Brand-to-generic mapping must be resolved before checking (this is much of the real difficulty)`,
      `Reference tables are authoritative and complete for this exercise`,
      `No allergy history is available unless present in the record`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A prioritised alert list per patient: issue type (interaction / duplicate therapy / renal dose / contraindication), severity, the drugs involved, and a concrete suggested action`,
      `Alert fatigue is the real enemy and is scored. evaluate.py measures recall on serious issues and penalises low-severity alert volume. A system that flags everything scores near zero, this is the central design lesson`,
      `A fuzzy brand/generic resolution module with a reported match accuracy on the misspelled inputs`,
      `Explicit "confidence and limitations" text shown with every alert, plus a mandatory disclaimer that a clinician decides`,
      `Recall on the 300 seeded near-misses, reported prominently`,
    ],
    stretch: `A deprescribing suggestion for polypharmacy patients, with the reasoning chain shown.`,
  },
  {
    id: 'HC-05',
    domain: 'Healthcare',
    title: `Frontline Health-Worker Companion for Low Connectivity Areas`,
    objective: `Build an assistant that answers frontline health-worker questions from official protocol documents, works offline or on very poor connectivity, and knows when to escalate to a doctor.`,
    context: `An ASHA or ANM worker visits villages with a phone, patchy 2G, and responsibility for maternal, child, and chronic-disease follow-ups across hundreds of households. She needs answers from a protocol book she cannot carry, in her own language, often with no signal at all.`,
    resources: [
      `A corpus of simplified public-health protocol documents: antenatal care schedule, immunisation schedule, danger signs in pregnancy and newborns, malnutrition screening, hypertension and diabetes follow-up, ORS and fever management`,
      `200 realistic worker questions in code-mixed language, with hidden expected answers and hidden "must escalate" flags`,
      `A small offline-capable language model and embedding model, pre-cached`,
      `A synthetic household register of 500 families with due-date and immunisation-due information`,
    ],
    constraints: [
      `Device is a low-end Android phone; assume tight memory and no GPU`,
      `Connectivity may be zero for hours, the core path must work offline`,
      `The worker is a trained paramedical professional, not a doctor, and not a layperson`,
      `No integration with any government system exists`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A working question-answering flow grounded strictly in the provided protocols, with the protocol section cited in every answer`,
      `A demonstrated offline mode, plus a measured footprint: model size, memory use, and response time on a CPU. This is scored, efficiency is a first-class result here, not an afterthought`,
      `A hard-coded danger-sign escalation layer that fires before any model reasoning ("if bleeding in third trimester → refer immediately"). evaluate.py checks 100% detection on the escalation set, anything less than perfect fails this criterion`,
      `A daily visit list generated from the household register: who is due for what, prioritised`,
      `Refusal behaviour on out-of-scope questions ("what dose of this antibiotic?") with a clear redirect to a doctor`,
    ],
    stretch: `Add an offline voice input/output mode in a regional language so the health worker can query protocols hands-free, and auto-generate a compact SMS referral summary that queues offline and sends once 2G connectivity returns.`,
  },

  /* ---------------------------------------------------------------- Retail */
  {
    id: 'RT-01',
    domain: 'Retail',
    title: `The Phantom Stock-Out Detector`,
    objective: `Given daily sales and system inventory, flag SKU-store combinations where the recorded stock is almost certainly wrong, and rank them so a store manager can physically verify only the top 20 each morning.`,
    context: `A store's system says 6 units are in stock, so the item never gets reordered and never shows as out-of-stock online, but the units are actually lost, misplaced, or stolen. The shelf is empty, sales quietly go to zero, and nobody notices for weeks. This is one of retail's most expensive invisible leaks.`,
    resources: [
      `18 months of daily sales for ~800 SKUs across 25 stores (synthetic, with realistic seasonality, promotions, and weekday patterns)`,
      `System-recorded on-hand inventory per SKU-store-day`,
      `A promotion calendar and a store master (size, format, city tier)`,
      `A hidden ground-truth label on ~3% of rows marking real phantom stock-outs (held back from teams; used by evaluate.py)`,
    ],
    constraints: [
      `Sales of exactly zero for N consecutive days while stock is positive is suspicious, they choose N and justify it`,
      `Demand is roughly stable week-over-week unless a promotion or holiday is flagged`,
      `Slow-moving SKUs legitimately have zero-sales days; the model must not drown in these false positives`,
      `No store-level camera, RFID, or staff data exists`,
      `A manager can verify at most 20 SKUs per store per day, the model must respect this budget`,
    ],
    outcomeTitle: `Expected Outcome`,
    outcome: [
      `A ranked daily "go check this shelf" list: store, SKU, confidence, and a one-line reason in plain English`,
      `evaluate.py score = precision@20 per store-day (the metric that actually matters to a manager), plus recall on the hidden labels`,
      `A simple screen or notebook view showing the sales-vs-stock chart for any flagged SKU so the manager trusts the alert`,
      `An estimate of annual rupees recovered, with the arithmetic shown`,
    ],
    stretch: `Distinguish "phantom stock-out" from "misplaced on wrong shelf" from "delisted item" using different signal shapes.`,
  },
  {
    id: 'RT-02',
    domain: 'Retail',
    title: `The Returns Fraud vs. Genuine Grievance Sorter`,
    objective: `Score each incoming return request as auto-approve, inspect, or escalate, using both structured order history and the free-text reason the customer typed.`,
    context: `Online fashion returns run 25–40%. A small fraction are abusive (wardrobing, empty-box, serial returners), but blanket-blocking customers destroys loyalty. Retailers need to separate the abusive few from the genuinely unhappy many and be able to explain the decision.`,
    resources: [
      `60k synthetic return requests: order value, category, discount used, delivery time, customer tenure, prior return rate, payment method`,
      `A free-text customer reason field (multilingual mix: English, Hinglish, transliterated Hindi) deliberately messy, with typos`,
      `Product catalogue with size charts and category`,
      `Hidden labels: abusive, genuine quality issue, genuine fit issue, genuine wrong item`,
    ],
    constraints: [
      `No images are available (so no photo verification)`,
      `Customer text may be honest, exaggerated, or fabricated, text alone is not sufficient evidence`,
      `A false accusation costs far more than a missed fraud: teams must pick and defend a cost ratio (we suggest 1 wrong block ≈ 10 missed frauds)`,
      `Returns policy: 30 days, free returns, no restocking fee`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A three-way routing decision with a calibrated confidence score`,
      `A human-readable justification per decision, citing the specific signals used ("4th return of same size in 60 days; reason text matches prior submissions")`,
      `evaluate.py score = cost-weighted accuracy using the published cost matrix, not raw accuracy`,
      `A fairness check: show that the model does not disproportionately flag new customers, low-value orders, or non-English text, this is a scored requirement`,
      `A "size-chart fix" insight: which products cause the most fit-related returns and should have their size guidance corrected`,
    ],
    stretch: `A suggested resolution message to the customer, tone-matched to the reason category.`,
  },
  {
    id: 'RT-03',
    domain: 'Retail',
    title: `The Conversational Shopping Assistant That Doesn't Lie`,
    objective: `Build a grounded product-discovery assistant over a fixed catalogue that answers natural shopper questions and refuses to answer when the catalogue doesn't support it.`,
    context: `Retailers are rushing to put chatbots on product catalogues. Most of them confidently invent products, prices, and return policies. A hallucinated price is a legal and trust problem, not a cosmetic one.`,
    resources: [
      `A catalogue of 5,000 products: title, description, attributes, price, stock status, category, ratings`,
      `A policy document (returns, shipping, warranty) as plain text`,
      `150 test questions with hidden expected behavior, deliberately including: answerable questions, ambiguous questions, out-of-catalogue questions ("do you sell iPhones?"), and trap questions ("what's the price of the blue running shoe?" when three exist)`,
      `A small embedding model and small instruct model, pre-cached for offline use`,
    ],
    constraints: [
      `Catalogue is the single source of truth; nothing outside it may be asserted`,
      `Prices and stock are current as of the snapshot`,
      `No user account, order history, or payment integration exists`,
      `Shoppers write short, ungrammatical, code-mixed queries`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A working chat interface (notebook, CLI, or simple web page, all score equally)`,
      `Every factual claim must carry a citation to a product ID or policy section`,
      `An explicit refusal / clarification path, teams are scored on correctly saying "I don't have that" and on asking a disambiguating question rather than guessing`,
      `evaluate.py score = groundedness (no unsupported claims), answer helpfulness, and refusal accuracy, with hallucinated prices carrying a heavy penalty`,
      `A latency and token-cost report per query, since the budget is fixed and equal`,
    ],
    stretch: `Handle a multi-turn budget constraint ("under ₹2,000, and I already said I want cotton").`,
  },
  {
    id: 'RT-04',
    domain: 'Retail',
    title: `Demand Forecasting for the New Product With No History`,
    objective: `Forecast first-8-weeks demand for products that have no sales history at all, using only their attributes and the behavior of similar past launches.`,
    context: `Forecasting a product that has sold for two years is a solved textbook problem. The real money is in the new launch, the SKU with zero sales history, where a bad guess means either dead stock in a warehouse or a sold-out launch.`,
    resources: [
      `3 years of weekly sales for ~1,200 discontinued/mature SKUs, including each one's own launch curve`,
      `Rich attributes: category, sub-category, colour, material, price band, brand tier, launch month, marketing spend flag`,
      `150 "new" SKUs with attributes only, and hidden actual first-8-week sales`,
      `Store cluster definitions and a holiday calendar`,
    ],
    constraints: [
      `Analogous past products are a legitimate proxy, teams define the similarity logic`,
      `Marketing spend, if flagged, is applied uniformly in the launch window`,
      `Price stays constant during the first 8 weeks`,
      `No competitor, weather, or social-media data exists`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A weekly forecast for each new SKU, with a prediction interval, not just a point number, buyers need the range`,
      `evaluate.py score = weighted MAPE / WAPE on the hidden actuals, plus a calibration check on the intervals`,
      `A recommended initial buy quantity per SKU that explicitly trades off stock-out cost vs. markdown cost (teams state both costs)`,
      `An explanation of which attributes drove each forecast, a buyer must be able to argue with the number`,
      `A named list of the 10 SKUs the model is least confident about, and why`,
    ],
    stretch: `Allocate the buy quantity across store clusters rather than one national number.`,
  },
  {
    id: 'RT-05',
    domain: 'Retail',
    title: `Turning Store Chatter Into Action: The Voice-of-Store Engine`,
    objective: `Convert a messy multi-source, multilingual feedback stream into a prioritised weekly action list, routed to the right owner.`,
    context: `Head office is drowning in unstructured feedback: customer reviews, app-store comments, store staff WhatsApp notes, complaint tickets. Real operational problems (a broken freezer in one store, a mislabelled allergen, a rude billing counter) are buried in noise and surface weeks late, if ever.`,
    resources: [
      `40k feedback records from four channels with genuinely different writing styles: online reviews, in-app ratings with comments, store-staff shift notes, and call-centre ticket transcripts`,
      `Code-mixed text (English, Hinglish, transliterated Tamil/Marathi) with typos, emojis, and truncation`,
      `Store master and a taxonomy of ~30 operational issue types with the owning function (Store Ops, Supply Chain, Merchandising, Digital, HR)`,
      `Hidden labels on a sample: issue type, severity, and whether it was "actionable"`,
    ],
    constraints: [
      `Feedback is unverified; a single angry review is not proof of a systemic issue`,
      `Volume differs hugely by store size, so raw counts must be normalized`,
      `Anything mentioning safety, allergens, hygiene, or staff misconduct is high-severity by policy, regardless of volume`,
      `No audio is provided (transcripts only)`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `A weekly one-page brief per region: top 5 issues, evidence quotes, affected stores, trend arrow vs last week`,
      `Routing: each issue tagged with owning function and a severity level, with the escalation rule stated`,
      `Emerging-issue detection, the killer feature: flag an issue that is small in absolute volume but rising sharply at one store, before it becomes a national problem`,
      `evaluate.py score = classification quality on hidden labels + detection lead-time on three seeded "planted" incidents hidden in the data (this is where teams genuinely differentiate)`,
      `A precision statement: of the issues you escalated, what fraction were truly actionable`,
    ],
    stretch: `A de-duplication layer so the same incident reported through four channels appears once.`,
  },

  /* ------------------------------------------------------------------ BFSI */
  {
    id: 'BFSI-01',
    domain: 'BFSI',
    title: `Smart Data Masking System for PII Protection`,
    objective: `Security and database engineering: auto-tag sensitive columns from schema and sample rows, then mask query results by user role without changing the stored data.`,
    context: `Banks and financial institutions store vast amounts of sensitive Personally Identifiable Information (PII) and confidential financial records across interconnected database tables. Different internal teams, such as customer support, analysts, auditors, and database administrators need to query the same database, yet exposing raw sensitive fields to every role creates severe privacy and compliance risks. Copying or mutating underlying tables is impractical and error-prone, making dynamic, role-aware query masking essential.`,
    resources: [
      `Fictional bank database consisting of 9 tables (customers, KYC, accounts, cards, ~100k transactions, support tickets, and related entities)`,
      `Database support provided across SQLite, PostgreSQL, and MySQL backends`,
      `All records are strictly synthetic; no real customer data is included.`,
    ],
    constraints: [
      `**AI / ML Requirement:** NO, Regex and rule-based detection by design; NER models are an optional extra`,
      `Underlying raw database tables must remain completely intact and unmodified at all times`,
      `The masking solution must operate cleanly on at least two database backends`,
      `**Technical Scope & Skills:** SQL and database internals (views, proxies, query interception), role-based access control (RBAC), and backend engineering`,
    ],
    deliverables: [
      `**Pack:** "CLI tool, API Postman suite, or low-code Streamlit dashboard"`,
      `**Natural fit:** A role switcher showing the same query masked differently depending on the active user role`,
    ],
    outcomeTitle: `Expected Outcome`,
    outcome: [
      `Accurate automatic sensitivity tagging of columns with correct PII_HIGH and FINANCIAL_CONFIDENTIAL tags derived from schema metadata and sample rows`,
      `Role-based dynamic masking supporting redaction, partial masking (e.g., 4111-XXXX-XXXX-1111), and hashing according to user role`,
      `Verified operation across at least two database backends without altering the underlying stored data`,
      `A complete audit trail logging access and masking activity`,
    ],
  },
  {
    id: 'BFSI-02',
    domain: 'BFSI',
    title: `Intelligent Life Insurance Needs Finder & Digital Advisory Platform`,
    objective: `Full-stack product engineering: build a four-stage customer journey around a financial calculator (Human Life Value / Needs Approach) and rule-based product matching.`,
    context: `Choosing the right life insurance cover and policy type is often confusing for everyday customers, leading to under-insurance, mismatched products, or abandoned purchase journeys. Financial institutions need a clear, structured digital advisory flow that helps customers calculate an appropriate cover amount transparently, compare suitable policy categories, explore premium and tenure trade-offs, and seamlessly connect with a human advisor when they are ready.`,
    resources: [
      `14 fictional insurance products complete with rate tables`,
      `200 synthetic customer profiles with financial goals`,
      `15 advisors with bookable consultation slots`,
    ],
    constraints: [
      `**AI / ML Requirement:** NO, driven by deterministic financial formulas and decision rules; an LLM chat or virtual advisor is optional`,
      `All calculations and product recommendations must be transparent and grounded in the provided rate tables and financial methodologies (HLV and Needs Approach)`,
      `**Technical Scope & Skills:** Web or mobile development, financial maths, UX design, and scheduling integration`,
    ],
    deliverables: [
      `**Pack:** "Web, App, or Streamlit" customer journey`,
      `**Natural fit:** A responsive web app guiding the user smoothly through the four-stage flow`,
    ],
    outcomeTitle: `Expected Outcome & Deliverables`,
    outcome: [
      `Transparent life cover calculation using Human Life Value (HLV) and Needs Approach with a clear visual breakdown`,
      `Sensible, rule-based product mapping across Term, Whole Life, Endowment, and ULIP categories`,
      `Interactive premium and tenure sliders allowing customers to explore options in real time`,
      `A working consultation scheduler enabling customers to book available slots with advisors`,
    ],
  },
]
