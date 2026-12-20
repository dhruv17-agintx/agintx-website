export type KillerProduct = {
  number: string;
  name: string;
  painPoint: string;
  workflow: string;
  impact: string;
};

export type IndustryVertical = {
  slug: string;
  prefix: string;          // 3-letter prefix: "fin-agintx", "med-agintx", etc.
  name: string;            // e.g. "Financial Services"
  tagline: string;
  acv: string;             // e.g. "$120K/yr SaaS + Setup"
  rawAcv: number;          // numeric value for sorting/aggregation
  rolloutPhase: string;    // "Days 1–30 (Core)", "Days 31–60 (Expansion)", "Days 61–90 (Full Suite)"
  color: string;           // theme accent
  icon: string;
  pdfKillerSolution: string;
  corePainPoint: string;
  buyerPersona: string;
  products: KillerProduct[];
  codeSnippet: string;
};

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    slug: "financial-services",
    prefix: "fin-agintx",
    name: "Financial Services",
    tagline: "Review suspicious transfers, check ownership records and prepare filings for your compliance team.",
    acv: "$120K/yr SaaS + Setup",
    rawAcv: 120000,
    rolloutPhase: "Days 1–30 (Core)",
    color: "#00E5FF",
    icon: "🏦",
    pdfKillerSolution: "Autonomous Regulatory Compliance & AML Risk Scraper",
    corePainPoint:
      "Global financial institutions spend hundreds of millions on manual compliance review while suffering 95%+ false-positive rates and severe FINRA/SEC/OCC enforcement penalties.",
    buyerPersona: "Chief Compliance Officer (CCO) & Head of Financial Crime",
    products: [
      {
        number: "01",
        name: "Suspicious transfer alerts",
        painPoint: "False positives make it harder to spot transfers that need a closer look.",
        workflow: "AgintX follows payments across multiple accounts in live SWIFT and Fedwire data and flags unusual patterns.",
        impact: "85% reduction in false-positive AML alerts.",
      },
      {
        number: "02",
        name: "Suspicious activity reports",
        painPoint: "Writing the narrative for a single FinCEN report can take up to six hours.",
        workflow: "The agent pulls transaction histories and customer verification records into a draft SAR for review.",
        impact: "Drafts audit-ready SARs in under 90 seconds.",
      },
      {
        number: "03",
        name: "Sanctions and PEP screening",
        painPoint: "A watchlist can change between scheduled checks.",
        workflow: "The agent monitors OFAC, EU and UN lists throughout the day and checks customer names for spelling and pronunciation variants.",
        impact: "Zero-latency sanction updates across 10M+ accounts.",
      },
      {
        number: "04",
        name: "Cross-border wire checks",
        painPoint: "A formatting error can cause a bank to reject a wire.",
        workflow: "Before submission, the agent checks MT and MX messages and flags issues in the ISO 20022 remittance data.",
        impact: "99.8% straight-through processing for foreign payments.",
      },
      {
        number: "05",
        name: "SEC and FINRA disclosures",
        painPoint: "Teams can spend months coordinating the figures for Forms 10-Q, 10-K and ADV.",
        workflow: "The agent compares risk data from each department with the latest requirements and drafts a single filing.",
        impact: "Cuts disclosure drafting cycles by 70%.",
      },
      {
        number: "06",
        name: "Commercial loan covenants",
        painPoint: "A quarterly statement can reveal a breach months after it happened.",
        workflow: "The agent reads financial data from the borrower’s ERP and flags debt service coverage or debt-to-equity ratios outside the agreed limits.",
        impact: "Proactive default prevention 45 days earlier.",
      },
      {
        number: "07",
        name: "Beneficial ownership",
        painPoint: "Several layers of holding companies can obscure who owns a business.",
        workflow: "AgintX traces ownership through company registries in more than 60 jurisdictions and flags stakes above the reporting threshold.",
        impact: "Instant KYC/KYB entity structure resolution.",
      },
      {
        number: "08",
        name: "Trade surveillance",
        painPoint: "A series of orders can look unusual even when each trade falls below the alert threshold.",
        workflow: "The agent compares Level 2 order book depth with cancellation rates to flag possible spoofing or quote stuffing.",
        impact: "Real-time market abuse alerts with full reconstructive replay.",
      },
      {
        number: "09",
        name: "Model risk reviews",
        painPoint: "Independent reviews of quantitative risk models can require costly outside help.",
        workflow: "For SR 11-7 reviews, the agent examines assumptions, runs stress tests and checks predictions against historical outcomes.",
        impact: "Reduces annual model audit costs by 60%.",
      },
      {
        number: "10",
        name: "Portfolio mandate checks",
        painPoint: "Market movements can push an account outside the client’s investment mandate.",
        workflow: "AgintX checks allocations against concentration, liquidity and ESG limits as prices change.",
        impact: "100% adherence to customized institutional IPS agreements.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// fin-agintx: Autonomous Regulatory Compliance & AML Risk Scraper
const amlAgent = await client.agents.create({
  name: "fin-aml-screener",
  model: "gpt-4o",
  vertical: "financial-services",
  enclave: "soc2-type2-compliant",
  tools: ["ofac-sanctions-stream", "swift-iso20022", "fincen-sar-builder"],
});

const report = await amlAgent.run({
  entityId: "CORP-884920",
  wireBatchId: "BATCH-US-2026-X11",
  riskThreshold: "high",
});

console.log(report.sarDraftGenerated); // true
console.log(report.riskScore);          // 0.04 (clear)
console.log(report.auditCertificate);   // "FIN-AUD-2026-8812"`,
  },
  {
    slug: "healthcare-pharma",
    prefix: "med-agintx",
    name: "Healthcare & Pharma",
    tagline: "Match claims to payments, check patient coverage and bring trial records from different sites into a common format.",
    acv: "$250K/yr Enterprise Tier",
    rawAcv: 250000,
    rolloutPhase: "Days 1–30 (Core)",
    color: "#00D68F",
    icon: "🏥",
    pdfKillerSolution: "HIPAA-Secure Clinical Trial Data Harmonization Engine",
    corePainPoint:
      "Clinical trials are delayed by 8–14 months due to incompatible EHR schemas (FHIR, HL7, CDISC), while hospitals suffer massive revenue leakage from manual claims appeals.",
    buyerPersona: "VP Clinical Operations & Chief Information Officer (CIO)",
    products: [
      {
        number: "01",
        name: "Clinical trial data across sites",
        painPoint: "A trial with more than 50 sites can receive the same clinical measure in dozens of formats.",
        workflow: "The agent converts HL7 and FHIR records into consistent CDISC SDTM and ADaM datasets.",
        impact: "Shortens FDA submission prep by 6 months.",
      },
      {
        number: "02",
        name: "Coverage and patient cost estimates",
        painPoint: "A patient may find out about a coverage issue only after a visit.",
        workflow: "At scheduling, the agent checks eligibility through X12 270/271 transactions and estimates copays and coinsurance.",
        impact: "40% reduction in upfront patient collection drop-off.",
      },
      {
        number: "03",
        name: "Claim reconciliation",
        painPoint: "A single underpayment can be hard to find in a large batch of remittances.",
        workflow: "AgintX matches each line on an 837 claim to its 835 payment and flags differences from the contracted rate.",
        impact: "Recovers 3–5% in uncollected net patient revenue.",
      },
      {
        number: "04",
        name: "Appeals for denied claims",
        painPoint: "A filing deadline can pass while the billing team gathers supporting records.",
        workflow: "The agent reads CARC and RARC denial codes, collects the relevant documents and drafts an appeal.",
        impact: "45% increase in denial overturn rate.",
      },
      {
        number: "05",
        name: "Telehealth licenses and payments",
        painPoint: "A clinician, patient and billing office may be in different states.",
        workflow: "The agent checks the clinician’s license for the visit and allocates revenue to the relevant states.",
        impact: "Instant compliance for nationwide telehealth networks.",
      },
      {
        number: "06",
        name: "Lab billing",
        painPoint: "A lab result can arrive without a corresponding charge.",
        workflow: "AgintX matches results from the lab system to billing codes and posts validated charges to Epic or Cerner.",
        impact: "Eliminates 98% of unbilled outpatient lab tests.",
      },
      {
        number: "07",
        name: "Specialty pharmacy benefits",
        painPoint: "Patients may need prior authorization and help covering the cost of a prescription.",
        workflow: "The agent checks benefits and applicable manufacturer copay cards to estimate the patient’s share.",
        impact: "Reduces time-to-first-dose from 18 days to 48 hours.",
      },
      {
        number: "08",
        name: "Dental claim attachments",
        painPoint: "A missing X-ray or periodontal chart can delay a dental claim.",
        workflow: "The agent checks the attachments required for each procedure code before the claim goes to the clearinghouse.",
        impact: "Achieves 92% first-pass clean claim rate for dental chains.",
      },
      {
        number: "09",
        name: "Risk adjustment across payers",
        painPoint: "A chronic condition documented last year may be missing from this year’s claims.",
        workflow: "AgintX compares Medicare Advantage claims across payers and points reviewers to gaps in HCC coding.",
        impact: "Averages +0.18 RAF score improvement across panels.",
      },
      {
        number: "10",
        name: "Patient access through FHIR",
        painPoint: "Member records may still sit in older payer systems.",
        workflow: "A FHIR US Core 3.1.1 gateway connects those records to patient access APIs for CMS-9115-F reporting needs.",
        impact: "100% compliance with federal interoperability rules.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// med-agintx: Clinical Trial Harmonization Engine
const trialAgent = await client.agents.create({
  name: "med-clinical-harmonizer",
  model: "claude-3-5-sonnet",
  vertical: "healthcare-pharma",
  compliance: ["HIPAA", "FDA-21-CFR-Part-11", "CDISC"],
  tools: ["fhir-converter", "phi-deidentifier", "sdtm-builder"],
});

const trialData = await trialAgent.run({
  protocolId: "PH-ONC-2026-03",
  sourceEHR: "s3://clinical-raw/site-042/fhir_bundles.tar.gz",
  targetStandard: "CDISC-SDTM-v2.1",
});

console.log(trialData.phiRedacted);     // 100% verified
console.log(trialData.mappedSubjects);  // 1,420 subjects
console.log(trialData.fdaReady);        // true`,
  },
  {
    slug: "real-estate",
    prefix: "cre-agintx",
    name: "Real Estate (PropTech)",
    tagline: "Check a property’s income, leases and zoning restrictions before you make an offer.",
    acv: "$96K/yr per Portfolio",
    rawAcv: 96000,
    rolloutPhase: "Days 1–30 (Core)",
    color: "#FFB020",
    icon: "🏢",
    pdfKillerSolution: "Automated Commercial Underwriting & Zoning AI",
    corePainPoint:
      "Private equity real estate firms spend 3 to 6 weeks manually parsing unstructured rent rolls, operating statements, and municipal zoning ordinances to underwrite single deals.",
    buyerPersona: "Head of Acquisitions & Managing Director of Real Estate",
    products: [
      {
        number: "01",
        name: "Commercial property underwriting",
        painPoint: "Analysts can spend more than 40 hours building a cash flow model for one property.",
        workflow: "The agent groups expenses from the trailing 12 months and models how different loan terms affect projected cash flow.",
        impact: "Reduces underwriting cycle from 3 weeks to 3 hours.",
      },
      {
        number: "02",
        name: "Zoning and development limits",
        painPoint: "A parcel map alone won’t tell you how much floor space or parking a site allows.",
        workflow: "AgintX checks county parcel data against local zoning rules to calculate permitted density.",
        impact: "Instant development capacity feasibility analysis.",
      },
      {
        number: "03",
        name: "Rent rolls and lease dates",
        painPoint: "Owners often send rent rolls in different spreadsheet formats.",
        workflow: "The agent puts start dates, rent increases, renewal options and tenant reimbursements into consistent columns.",
        impact: "Normalizes 10,000+ tenant lines with 99.7% accuracy.",
      },
      {
        number: "04",
        name: "Commercial lease review",
        painPoint: "A co-tenancy clause can reduce rent when an anchor tenant leaves.",
        workflow: "The agent extracts terms covering occupancy, exclusivity, early termination and subletting from office and retail leases.",
        impact: "Surfaces unmitigated lease risks before closing.",
      },
      {
        number: "05",
        name: "Environmental site assessments",
        painPoint: "A finding that affects a purchase may occupy just one paragraph in a lengthy Phase I report.",
        workflow: "AgintX checks site assessments against historical aerial images and spill records for recognized environmental conditions.",
        impact: "Identifies contamination liabilities instantly.",
      },
      {
        number: "06",
        name: "Construction loan draws",
        painPoint: "Before releasing funds, a lender needs evidence of completed work and lien waivers.",
        workflow: "The agent compares the contractor’s payment request with the architect’s inspection report and signed waivers.",
        impact: "Accelerates construction draw funding by 75%.",
      },
      {
        number: "07",
        name: "Tenant application review",
        painPoint: "Different screening criteria across properties make decisions difficult to audit.",
        workflow: "The agent checks rental history and debt-to-income ratios against the same documented criteria for each application.",
        impact: "100% Fair Housing Act compliance guarantee.",
      },
      {
        number: "08",
        name: "Property tax appeals",
        painPoint: "An assessment can exceed the value of similar properties nearby.",
        workflow: "AgintX compares local valuations and drafts an appeal that identifies the differences.",
        impact: "Recovers an average of $45K/building in tax overcharges.",
      },
      {
        number: "09",
        name: "Portfolio energy reporting",
        painPoint: "Portfolio managers need comparable energy records for GRESB and ENERGY STAR reporting.",
        workflow: "The agent sends readings from utility meters to EPA Portfolio Manager for use in disclosures.",
        impact: "Zero-touch annual GRESB benchmark submissions.",
      },
      {
        number: "10",
        name: "Title restrictions",
        painPoint: "An easement discovered late in a purchase can change what a buyer can build.",
        workflow: "The agent locates Schedule B-II exceptions on parcel maps so the buyer can review restrictions earlier.",
        impact: "Eliminates closing delays due to title surprises.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// cre-agintx: Automated Underwriting & Zoning AI
const underwritingAgent = await client.agents.create({
  name: "cre-underwriter",
  model: "gpt-4o",
  vertical: "real-estate",
  tools: ["rentroll-parser", "gis-zoning-lookup", "dcf-calculator"],
});

const deal = await underwritingAgent.run({
  propertyType: "Multifamily-Class-B",
  address: "1420 Brickell Ave, Miami, FL",
  files: ["rent_roll.xlsx", "t12_operating.pdf"],
  targetIrr: 0.16,
});

console.log(deal.maxBuildableUnits); // 240 units (Zoning T6-24-O)
console.log(deal.underwrittenNOI);   // $2,410,500
console.log(deal.recommendedBid);     // $41,200,000`,
  },
  {
    slug: "energy-utilities",
    prefix: "nrg-agintx",
    name: "Energy & Utilities",
    tagline: "Use meter readings, equipment history and weather forecasts to plan maintenance and respond to outages.",
    acv: "$300K/yr Enterprise Grid",
    rawAcv: 300000,
    rolloutPhase: "Days 31–60 (Expansion)",
    color: "#00E5FF",
    icon: "⚡",
    pdfKillerSolution: "Smart Grid Predictive Maintenance & Outage Forecasting",
    corePainPoint:
      "Utilities face catastrophic outage liabilities, wildfire lawsuits, and extreme weather grid collapse while transformer replacement lead times exceed 120 weeks.",
    buyerPersona: "VP Grid Operations & Chief System Operator",
    products: [
      {
        number: "01",
        name: "Storm outage forecasts",
        painPoint: "Unexpected equipment failures can add days to storm recovery.",
        workflow: "AgintX combines local weather forecasts with historical transformer loads to identify likely failure points.",
        impact: "Cuts customer outage minutes by 35%.",
      },
      {
        number: "02",
        name: "Substation alarms",
        painPoint: "Frequent SCADA alerts can bury signs that a transformer is overheating.",
        workflow: "The agent separates short fluctuations from sustained changes in temperature.",
        impact: "Prevents major substation burnouts before occurrence.",
      },
      {
        number: "03",
        name: "NERC CIP audit records",
        painPoint: "Auditors need configuration and access records for individual assets and patch cycles.",
        workflow: "The agent keeps an inventory of equipment alongside configuration changes and perimeter access logs.",
        impact: "Zero non-compliance fines on biennial NERC audits.",
      },
      {
        number: "04",
        name: "Renewable power curtailment",
        painPoint: "Transmission limits can force wind and solar operators to cut output during peak production.",
        workflow: "AgintX models dynamic line ratings to estimate available transmission capacity.",
        impact: "Reduces renewable curtailment by 22%.",
      },
      {
        number: "05",
        name: "Battery storage schedules",
        painPoint: "Some trading schedules wear out grid batteries faster than others.",
        workflow: "The agent compares battery health with day-ahead electricity prices when planning charge and discharge cycles.",
        impact: "Extends BESS asset lifetime by 3.5 years.",
      },
      {
        number: "06",
        name: "Trees near power lines",
        painPoint: "Branches growing toward transmission lines can increase fire risk.",
        workflow: "The agent compares satellite imagery and drone LiDAR scans to identify sections that need trimming.",
        impact: "Eliminates high-risk wildfire ignition triggers.",
      },
      {
        number: "07",
        name: "Demand response during extreme weather",
        painPoint: "Heat waves and freezes can leave utilities with little reserve capacity.",
        workflow: "AgintX sends demand reduction signals to participating thermostats, EV chargers and industrial equipment.",
        impact: "Dispatches 500+ MW of peak relief in seconds.",
      },
      {
        number: "08",
        name: "Grid connection studies",
        painPoint: "Proposed energy projects can wait five years for an interconnection study.",
        workflow: "The agent runs power flow and short-circuit studies for proposed solar and storage sites.",
        impact: "Speeds up initial interconnection review by 80%.",
      },
      {
        number: "09",
        name: "Meter discrepancies",
        painPoint: "Unmetered water or power use can go unnoticed across a large service area.",
        workflow: "The agent compares readings at the feeder with the sum of downstream customer meters.",
        impact: "Uncovers millions in unmetered utility consumption.",
      },
      {
        number: "10",
        name: "Renewable energy credits",
        painPoint: "Duplicate entries can cause two buyers to claim the same energy production.",
        workflow: "AgintX creates a verifiable hourly record of carbon-free generation for the credit ledger.",
        impact: "Guarantees 24/7 matching for green corporate buyers.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// nrg-agintx: Predictive Maintenance & Grid Outage Forecaster
const gridAgent = await client.agents.create({
  name: "nrg-outage-predictor",
  model: "gemini-1.5-pro",
  vertical: "energy-utilities",
  tools: ["scada-telemetry", "noaa-storm-radar", "nerc-cip-logger"],
  realtime: true,
});

const assessment = await gridAgent.run({
  controlZone: "PJM-EASTERN-CORRIDOR",
  weatherAlert: "Category 2 Hurricane approaching",
  transformerAssets: 480,
});

console.log(assessment.failureProbability); // High risk on 4 units
console.log(assessment.dispatchWorkOrder);   // Crew pre-staged at Substation 14
console.log(assessment.nercAuditStatus);     // Compliant`,
  },
  {
    slug: "manufacturing",
    prefix: "mfg-agintx",
    name: "Manufacturing",
    tagline: "Spot slowdowns on the line, catch defects and schedule maintenance before a tool breaks.",
    acv: "$180K/yr per Plant",
    rawAcv: 180000,
    rolloutPhase: "Days 31–60 (Expansion)",
    color: "#FF5252",
    icon: "🏭",
    pdfKillerSolution: "Computer Vision Supply Chain Bottleneck Detector",
    corePainPoint:
      "Unplanned line micro-stoppages (30–90 seconds) and silent yield degradation cost industrial plants millions, while legacy MES and ERP tools lack visual root-cause diagnostics.",
    buyerPersona: "VP of Manufacturing Operations & Plant General Manager",
    products: [
      {
        number: "01",
        name: "Assembly line delays",
        painPoint: "Small delays at one station add up over a shift.",
        workflow: "The agent measures conveyor travel times from overhead video and identifies where parts start to queue.",
        impact: "+4.8% Overall Equipment Effectiveness (OEE) gain.",
      },
      {
        number: "02",
        name: "Visual defect inspection",
        painPoint: "Fine cracks and weld defects can be difficult to see during a long shift.",
        workflow: "The agent checks parts for surface flaws smaller than a millimeter and groups defects by type.",
        impact: "Reduces customer defect escapes to under 5 PPM.",
      },
      {
        number: "03",
        name: "Discontinued parts",
        painPoint: "When a sole supplier retires a component, production can stall.",
        workflow: "AgintX monitors component lifecycle records and suggests compatible replacements.",
        impact: "Zero production shutdowns from parts obsolescence.",
      },
      {
        number: "04",
        name: "Cutting tool wear",
        painPoint: "A worn bit can break mid-cut and ruin an expensive blank.",
        workflow: "The agent analyzes changes in the sound of a CNC machine or robot to estimate tool wear.",
        impact: "Saves $250K/yr per production cell in tooling damage.",
      },
      {
        number: "05",
        name: "Supplier lead times",
        painPoint: "An outdated lead time in SAP can leave a plant short of parts or carrying too much stock.",
        workflow: "The agent measures actual delivery times and adjusts safety stock in the materials plan.",
        impact: "30% reduction in working capital locked in inventory.",
      },
      {
        number: "06",
        name: "Protective equipment checks",
        painPoint: "Supervisors can’t see every active work zone at once.",
        workflow: "AgintX reviews camera feeds for missing hard hats, safety glasses and high-visibility clothing.",
        impact: "Zero OSHA safety non-conformance citations.",
      },
      {
        number: "07",
        name: "Lot traceability",
        painPoint: "Incomplete batch records can force a recall of unaffected products.",
        workflow: "The agent links raw material barcodes to finished serial numbers so teams can identify the affected lots.",
        impact: "Pinpoints recall scope to specific 50-unit batches.",
      },
      {
        number: "08",
        name: "Shift scheduling",
        painPoint: "A single absence can leave a machine without a qualified operator.",
        workflow: "The agent rearranges the roster around operator certifications and production priorities.",
        impact: "Eliminates shift changeover idle time.",
      },
      {
        number: "09",
        name: "Engineering changes",
        painPoint: "A revised drawing can make parts already in stock unusable.",
        workflow: "AgintX compares CAD revisions, identifies affected parts and estimates the cost of scrap.",
        impact: "Speeds ECO implementation cycle by 65%.",
      },
      {
        number: "10",
        name: "Quality audit records",
        painPoint: "A supplier may need to collect calibration certificates from multiple plants for one audit.",
        workflow: "The agent gathers machine logs, gauge studies and nonconformance reports for ISO 9001 and IATF 16949 reviews.",
        impact: "Audit-ready quality dossier generated in minutes.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// mfg-agintx: Computer Vision Bottleneck Detector
const mfgAgent = await client.agents.create({
  name: "mfg-line-vision",
  model: "gemini-1.5-flash",
  vertical: "manufacturing",
  multimodal: true,
  tools: ["camera-rtsp-stream", "mes-connector", "plc-actuator"],
});

const report = await mfgAgent.run({
  plantId: "PLANT-DETROIT-02",
  lineId: "ASSEMBLY-CHASSIS-04",
  targetOEE: 0.88,
});

console.log(report.bottleneckNode);   // "Station 12: Torque nutrunner delay"
console.log(report.dwellVariance);    // +42 seconds vs benchmark
console.log(report.alertSentToPLC);   // true`,
  },
  {
    slug: "logistics-supply-chain",
    prefix: "log-agintx",
    name: "Logistics & Supply Chain",
    tagline: "Compare freight routes, catch delays and check carrier invoices against agreed rates.",
    acv: "$150K/yr Enterprise",
    rawAcv: 150000,
    rolloutPhase: "Days 31–60 (Expansion)",
    color: "#7C4DFF",
    icon: "🚢",
    pdfKillerSolution: "Autonomous Multi-Modal Freight Route Optimizer",
    corePainPoint:
      "Global 3PLs and shippers bleed 7–12% margin on ocean container demurrage penalties, spot rate volatility, and disconnected EDI 204/214 updates.",
    buyerPersona: "VP Global Logistics & Chief Supply Chain Officer (CSCO)",
    products: [
      {
        number: "01",
        name: "Freight route planning",
        painPoint: "When a port is congested, switching to air freight can be expensive.",
        workflow: "AgintX compares rail, local trucking and connecting ocean routes against the delivery deadline.",
        impact: "18% average reduction in landed freight costs.",
      },
      {
        number: "02",
        name: "Port fees and pickup timing",
        painPoint: "Containers left at a terminal after the free pickup period start accruing fees.",
        workflow: "Vessel tracking data helps the agent predict gate delays and dispatch a bonded carrier.",
        impact: "82% reduction in port detention and demurrage penalties.",
      },
      {
        number: "03",
        name: "Late shipments",
        painPoint: "A dispatcher may learn about a breakdown hours after a truck has stopped moving.",
        workflow: "The agent checks EDI 214 updates and offers the load to a backup carrier if the delivery is at risk.",
        impact: "Protects 98%+ On-Time-In-Full (OTIF) ratings.",
      },
      {
        number: "04",
        name: "Spot and contract rates",
        painPoint: "The price of a spot shipment can fall below a negotiated rate.",
        workflow: "AgintX compares current DAT and Freightos quotes with contract rates before a dispatcher books the load.",
        impact: "Captures 12% savings during soft freight cycles.",
      },
      {
        number: "05",
        name: "Customs classification",
        painPoint: "An incorrect tariff code can hold up a shipment at customs.",
        workflow: "The agent reads commercial invoices and explains why it selected each ten-digit HTS code.",
        impact: "Eliminates border customs inspection delays.",
      },
      {
        number: "06",
        name: "Refrigerated freight",
        painPoint: "A loss of power can spoil a refrigerated load in transit.",
        workflow: "If temperature sensors report a problem, the agent dispatches the nearest available refrigeration technician.",
        impact: "Saves $4M+ annually in spoiled perishable shipments.",
      },
      {
        number: "07",
        name: "Dock appointments",
        painPoint: "A truck that arrives before a bay is free may incur detention charges.",
        workflow: "Trailer GPS updates let the agent adjust unloading appointments as drivers approach.",
        impact: "Reduces driver dock turn time from 150m to 35m.",
      },
      {
        number: "08",
        name: "Border transfers",
        painPoint: "A missing customs filing or a late transfer driver can leave freight waiting at the border.",
        workflow: "AgintX coordinates electronic manifests with brokers and schedules drivers at US, Canadian and Mexican crossings.",
        impact: "Halves border transit turnaround times.",
      },
      {
        number: "09",
        name: "Freight invoice review",
        painPoint: "A carrier might bill the same fuel surcharge twice.",
        workflow: "The agent compares each charge with the rate confirmation and bill of lading, including fees for wait time.",
        impact: "Recovers 4.2% of total freight spend in billing errors.",
      },
      {
        number: "10",
        name: "Shipping emissions",
        painPoint: "A single shipment can travel by truck, train and ship, each with a different emissions profile.",
        workflow: "AgintX calculates Scope 3 emissions for each leg using tonne-kilometers and the GLEC framework.",
        impact: "100% verified Scope 3 shipping disclosures.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// log-agintx: Multi-Modal Freight Optimizer
const logisticsAgent = await client.agents.create({
  name: "log-freight-optimizer",
  model: "gpt-4o",
  vertical: "logistics-supply-chain",
  tools: ["ais-vessel-tracker", "edi-204-engine", "freightos-spot-rates"],
});

const route = await logisticsAgent.run({
  origin: "Port of Shanghai (CNSHA)",
  destination: "Chicago Distribution Center (ORD)",
  cargo: "Electronics (40ft High Cube x 12)",
  slaDeadline: "2026-11-14",
});

console.log(route.optimalMode);      // "Ocean to Tacoma + Intermodal Rail to Chicago"
console.log(route.demurrageRisk);    // Zero (pre-cleared at rail ramp)
console.log(route.savingsVsAir);     // $84,200 saved`,
  },
  {
    slug: "legal-compliance",
    prefix: "leg-agintx",
    name: "Legal & Compliance",
    tagline: "Review contract changes against your legal team’s playbook and track dates that need attention.",
    acv: "$100K/yr per Firm",
    rawAcv: 100000,
    rolloutPhase: "Days 31–60 (Expansion)",
    color: "#FF4081",
    icon: "⚖️",
    pdfKillerSolution: "Cross-Jurisdiction Contract Redlining & Risk Engine",
    corePainPoint:
      "Enterprise deal closures are paralyzed for weeks by manual legal redlining, while global organizations struggle to enforce cross-border compliance (GDPR, EU AI Act, US state laws).",
    buyerPersona: "General Counsel & Partner at AmLaw 100 Firm",
    products: [
      {
        number: "01",
        name: "Contract redlines",
        painPoint: "Legal teams often negotiate the same terms across vendor agreements.",
        workflow: "AgintX checks each clause against your playbook and suggests approved alternatives for terms such as unlimited liability.",
        impact: "Cuts contract review time by 75%.",
      },
      {
        number: "02",
        name: "Acquisition due diligence",
        painPoint: "A change-of-control clause in one of thousands of contracts can affect a deal.",
        workflow: "The agent ranks clauses in the data room by risk and highlights restrictions such as noncompete terms.",
        impact: "Completes Phase 1 diligence in 48 hours vs 3 weeks.",
      },
      {
        number: "03",
        name: "Changes to approved terms",
        painPoint: "A sales agreement may include a custom service commitment that legal never approved.",
        workflow: "AgintX compares signed contracts with authorized templates and lists the differences.",
        impact: "Eliminates rogue legal liabilities across sales contracts.",
      },
      {
        number: "04",
        name: "Discovery review",
        painPoint: "Some documents relevant to a subpoena may also contain privileged communications.",
        workflow: "The agent ranks responsive documents and flags possible attorney-client privilege for counsel to review.",
        impact: "Reduces e-discovery document review costs by 70%.",
      },
      {
        number: "05",
        name: "Annual corporate filings",
        painPoint: "Subsidiaries often have different filing dates in each state.",
        workflow: "The agent tracks registered agent notices, prepares board resolutions and submits annual filings.",
        impact: "Zero entity loss-of-good-standing occurrences.",
      },
      {
        number: "06",
        name: "Outside counsel invoices",
        painPoint: "Block billing and unapproved staffing can make legal bills difficult to verify.",
        workflow: "AgintX checks each line in a LEDES 98B invoice against billing rules before payment.",
        impact: "Recovers 8–12% in unauthorized legal fee overcharges.",
      },
      {
        number: "07",
        name: "Patent research",
        painPoint: "An earlier patent may cover part of a proposed claim.",
        workflow: "The agent searches USPTO, EPO and WIPO records for relevant prior art and potential restrictions.",
        impact: "Doubles first-action patent allowance rate.",
      },
      {
        number: "08",
        name: "Vendor privacy agreements",
        painPoint: "An agreement may omit terms covering international data transfers.",
        workflow: "AgintX checks standard contractual clauses and identifies which subcontractors the vendor discloses.",
        impact: "100% compliance with international data privacy laws.",
      },
      {
        number: "09",
        name: "Export review",
        painPoint: "Technical documents may need review before teams share them overseas.",
        workflow: "The agent checks documents against the Commerce Control List and US Munitions List for an ITAR or EAR review.",
        impact: "Prevents severe federal export control criminal penalties.",
      },
      {
        number: "10",
        name: "Renewal deadlines",
        painPoint: "A lease can renew automatically if the tenant misses the notice period.",
        workflow: "AgintX tracks notice dates and prepares cancellation letters for certified mail.",
        impact: "Eliminates unwanted multi-year auto-renewals.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// leg-agintx: Cross-Jurisdiction Contract Redlining Engine
const legalAgent = await client.agents.create({
  name: "leg-contract-redliner",
  model: "claude-3-5-sonnet",
  vertical: "legal-compliance",
  tools: ["playbook-enforcer", "jurisdiction-rules", "docx-differ"],
});

const redline = await legalAgent.run({
  contractPath: "vendor_msa_draft_v3.docx",
  jurisdiction: "Delaware / UK English",
  firmPlaybook: "corporate_standard_2026",
  maxIndemnityCap: "12_months_fees",
});

console.log(redline.redlinesApplied);  // 14 critical changes made
console.log(redline.riskScore);        // Reduced from High to Low
console.log(redline.docxDownloadUrl);  // "s3://legal-redlines/msa_signed.docx"`,
  },
  {
    slug: "b2b-saas-tech",
    prefix: "sas-agintx",
    name: "B2B SaaS & Tech",
    tagline: "Move customer data into your product, troubleshoot integrations and see which accounts need help.",
    acv: "$72K/yr Usage Tier",
    rawAcv: 72000,
    rolloutPhase: "Days 61–90 (Full Suite)",
    color: "#00E5FF",
    icon: "💻",
    pdfKillerSolution: "Automated Customer Data Migration & Onboarding Agent",
    corePainPoint:
      "Enterprise customer onboarding takes 60–90 days due to messy legacy CSV exports, schema mismatches, and bespoke integration hurdles—stalling Time-to-Value (TTV) and driving early churn.",
    buyerPersona: "VP of Customer Success & VP of Engineering",
    products: [
      {
        number: "01",
        name: "Customer data migration",
        painPoint: "A new customer’s database rarely uses your field names.",
        workflow: "The agent matches fields by meaning and converts records to the format your product expects.",
        impact: "Cuts customer time-to-first-value from 60 days to 48 hours.",
      },
      {
        number: "02",
        name: "Duplicate records",
        painPoint: "Two exports may list the same customer under slightly different names.",
        workflow: "AgintX finds likely duplicates and cleans up malformed records before import.",
        impact: "Zero dirty data imported on Go-Live day.",
      },
      {
        number: "03",
        name: "Changes in account activity",
        painPoint: "A customer may stop using key features long before the next account review.",
        workflow: "The agent tracks daily users and feature usage and alerts the account team when activity drops.",
        impact: "40% reduction in first-year customer churn.",
      },
      {
        number: "04",
        name: "Single sign-on setup",
        painPoint: "A mismatch between identity fields can delay a customer’s launch.",
        workflow: "The agent tests SAML assertions and helps IT teams correct attribute mappings in Okta or Azure AD.",
        impact: "Reduces SSO setup time from 2 weeks to 15 minutes.",
      },
      {
        number: "05",
        name: "Failed webhooks",
        painPoint: "A missed webhook can leave the customer’s copy of a record out of date.",
        workflow: "AgintX checks delivery responses, rebuilds invalid payloads and spaces out retries.",
        impact: "99.99% webhook delivery reliability.",
      },
      {
        number: "06",
        name: "SOC 2 and ISO evidence",
        painPoint: "Engineers often collect the same screenshots for every audit.",
        workflow: "The agent gathers records of GitHub branch protection, AWS multifactor authentication and laptop encryption.",
        impact: "Hands-off, continuous SOC 2 audit compliance.",
      },
      {
        number: "07",
        name: "Usage billing",
        painPoint: "Some API calls may never reach the billing system.",
        workflow: "AgintX compares raw usage events with Stripe invoice lines and reports any difference.",
        impact: "Recovers 3–7% in unbilled usage revenue.",
      },
      {
        number: "08",
        name: "Developer support",
        painPoint: "A support ticket may contain little more than a request ID.",
        workflow: "The agent uses that ID to trace the request, reproduce the error in a sandbox and suggest a code change.",
        impact: "65% instant resolution rate on technical support tickets.",
      },
      {
        number: "09",
        name: "Quarterly business reviews",
        painPoint: "An account manager can spend more than ten hours preparing one customer review.",
        workflow: "AgintX combines usage, return on investment and benchmark comparisons in a Keynote or PDF presentation.",
        impact: "100% automated QBR generation for all enterprise accounts.",
      },
      {
        number: "10",
        name: "Kubernetes deployment",
        painPoint: "Customers can have different cluster requirements even on the same cloud provider.",
        workflow: "The agent checks prerequisites on AWS EKS or Google GKE and generates Helm charts for the customer’s environment.",
        impact: "Flawless on-premise private VPC deployments in hours.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// sas-agintx: Data Migration & Onboarding Agent
const onboardingAgent = await client.agents.create({
  name: "sas-onboarding-migrator",
  model: "gpt-4o",
  vertical: "b2b-saas-tech",
  tools: ["csv-schema-mapper", "dedupe-engine", "db-importer"],
});

const migration = await onboardingAgent.run({
  customerId: "CUST-ACME-ENTERPRISE",
  sourceDump: "salesforce_legacy_export.csv",
  targetSchema: "agintx_crm_v2",
});

console.log(migration.matchedColumns); // 48 of 48 mapped
console.log(migration.dedupedRows);    // 1,842 duplicates resolved
console.log(migration.status);         // "Migration completed in 4 minutes"`,
  },
  {
    slug: "retail-ecommerce",
    prefix: "rtl-agintx",
    name: "Retail & E-Commerce",
    tagline: "Keep inventory and prices consistent across stores, and catch discounts that would put an order below cost.",
    acv: "$84K/yr Enterprise",
    rawAcv: 84000,
    rolloutPhase: "Days 61–90 (Full Suite)",
    color: "#FF9100",
    icon: "🛍️",
    pdfKillerSolution: "Dynamic Omnichannel Pricing & Inventory Sync Agent",
    corePainPoint:
      "Retailers juggle Shopify, Amazon, and physical ERPs; unaligned pricing triggers Amazon buy-box suppression, stockouts destroy organic rank, and sudden overstock causes margin-killing fire sales.",
    buyerPersona: "VP of E-Commerce & Chief Commercial Officer (CCO)",
    products: [
      {
        number: "01",
        name: "Pricing across channels",
        painPoint: "A competitor’s discount can change who wins the Amazon Buy Box before the next price review.",
        workflow: "AgintX estimates how demand responds to price changes and adjusts prices within the limits you set.",
        impact: "14% increase in Buy Box share with protected margin floors.",
      },
      {
        number: "02",
        name: "Inventory updates",
        painPoint: "Two shoppers can buy the last unit through different storefronts.",
        workflow: "The agent updates Amazon, Shopify and other storefronts from warehouse records at intervals under a second.",
        impact: "Zero stockout cancellations across marketplaces.",
      },
      {
        number: "03",
        name: "Stock transfers",
        painPoint: "One store can run out of a popular size while another has several left.",
        workflow: "Sales by location help the agent recommend which stores should transfer stock and how much to send.",
        impact: "Reduces inventory carrying costs by 18%.",
      },
      {
        number: "04",
        name: "Product listings",
        painPoint: "Writing descriptions for 10,000 seasonal products can take months.",
        workflow: "AgintX turns manufacturer specifications into titles, feature lists and search terms for each storefront.",
        impact: "Instant catalog launch with 25% higher organic search traffic.",
      },
      {
        number: "05",
        name: "Clearance pricing",
        painPoint: "A late markdown can leave a retailer with unsold seasonal stock.",
        workflow: "The agent estimates when stock will sell out and schedules discounts in steps of 10% to 20%.",
        impact: "+11% higher gross recovery on liquidated inventory.",
      },
      {
        number: "06",
        name: "Unusual returns",
        painPoint: "A return may contain a different item from the one that shipped.",
        workflow: "AgintX checks serial numbers, package weights and return history for discrepancies.",
        impact: "Prevents $1.2M annually in fraudulent return payouts.",
      },
      {
        number: "07",
        name: "Retailer deductions",
        painPoint: "A retailer may deduct fees for missing labels or late shipments.",
        workflow: "The agent matches delivery paperwork and warehouse photos to the disputed charge and submits a response.",
        impact: "Recovers 68% of disputed retail chargeback penalties.",
      },
      {
        number: "08",
        name: "Combined discounts",
        painPoint: "Two valid coupons used together can drop a price below wholesale cost.",
        workflow: "AgintX tests coupon combinations against minimum margins before the promotion starts.",
        impact: "Eliminates catastrophic coupon-stacking margin leakage.",
      },
      {
        number: "09",
        name: "Supplier delivery times",
        painPoint: "Customers still expect an order on time when a supplier ships it directly.",
        workflow: "The agent tracks supplier confirmations and reroutes orders when a supplier misses the agreed deadline.",
        impact: "Ensures 99.2% on-time fulfillment for dropship catalogs.",
      },
      {
        number: "10",
        name: "Abandoned carts",
        painPoint: "A flat discount can give away more margin than an order allows.",
        workflow: "The agent uses browsing history and the order’s margin to select an offer.",
        impact: "22% lift in abandoned checkout recoveries.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// rtl-agintx: Dynamic Pricing & Inventory Sync Agent
const pricingAgent = await client.agents.create({
  name: "rtl-pricing-engine",
  model: "gpt-4o",
  vertical: "retail-ecommerce",
  tools: ["amazon-sp-api", "shopify-inventory", "competitor-scraper"],
});

const sync = await pricingAgent.run({
  sku: "APPAREL-JKT-004",
  costOfGoods: 42.00,
  minMarginFloor: 0.35,
  competitorPrice: 79.99,
});

console.log(sync.optimizedPrice);    // $78.95 (Maintains 46% margin)
console.log(sync.buyBoxStatus);      // Won (98% probability)
console.log(sync.inventoryReserved); // 450 units synced across channels`,
  },
  {
    slug: "education-edtech",
    prefix: "edu-agintx",
    name: "Education & EdTech",
    tagline: "Check transfer credits, gather accreditation records and identify students who could use support.",
    acv: "$60K/yr Institution",
    rawAcv: 60000,
    rolloutPhase: "Days 61–90 (Full Suite)",
    color: "#00D68F",
    icon: "🎓",
    pdfKillerSolution: "Automated Credential Verification & Compliance Hub",
    corePainPoint:
      "Universities and EdTech platforms expend massive registrar labor manually validating transcripts, processing state professional licensure CE credits, and preparing high-stakes Title IV compliance audits.",
    buyerPersona: "University Provost, Dean of Academic Affairs & Chief Registrar",
    products: [
      {
        number: "01",
        name: "International transcripts",
        painPoint: "Transfer credit reviews for international applicants can take four to six weeks.",
        workflow: "AgintX translates syllabi, converts grades and maps credit hours to local courses.",
        impact: "Reduces evaluation turnaround from 30 days to 5 minutes.",
      },
      {
        number: "02",
        name: "Professional license renewals",
        painPoint: "A missing continuing education record can delay a renewal.",
        workflow: "The agent checks certificates and accreditation details before reporting hours to state boards.",
        impact: "100% on-time licensure renewal compliance.",
      },
      {
        number: "03",
        name: "Title IV and IPEDS reporting",
        painPoint: "Financial aid and enrollment records may disagree at reporting time.",
        workflow: "AgintX checks enrollment, Pell Grant payments and graduation figures for discrepancies.",
        impact: "Zero federal financial aid compliance sanctions.",
      },
      {
        number: "04",
        name: "Transfer credit decisions",
        painPoint: "Applicants want to know which credits will count before they enroll.",
        workflow: "The agent compares catalog descriptions and approves courses that meet equivalency criteria.",
        impact: "Boosts transfer student matriculation by 28%.",
      },
      {
        number: "05",
        name: "Accreditation evidence",
        painPoint: "A ten-year review can require records from dozens of departments.",
        workflow: "AgintX collects faculty CVs, learning assessments and committee minutes for HLC or SACSCOC reviews.",
        impact: "Generates comprehensive accreditation self-study dossiers automatically.",
      },
      {
        number: "06",
        name: "Student outreach",
        painPoint: "Advisors may miss a drop in participation between progress reports.",
        workflow: "The agent checks submission patterns and quiz scores in Canvas or Blackboard and alerts advisors when a student may need help.",
        impact: "Increases freshman retention by 7.4%.",
      },
      {
        number: "07",
        name: "Tenure review files",
        painPoint: "Teaching records, grants and service hours often live in separate systems.",
        workflow: "AgintX compiles citations, student evaluations and grants in the institution’s review format.",
        impact: "Streamlines faculty promotion and tenure reviews.",
      },
      {
        number: "08",
        name: "Accessible course materials",
        painPoint: "A course may include unreadable PDFs or videos with incomplete captions.",
        workflow: "The agent checks readings for screen reader compatibility and reviews video captions for accessibility issues.",
        impact: "100% ADA / Section 508 accessibility compliance.",
      },
      {
        number: "09",
        name: "Research grant expenses",
        painPoint: "A lab purchase may fall outside the budget a funding agency approved.",
        workflow: "AgintX matches purchase orders to budget justifications for NSF and NIH grants.",
        impact: "Prevents grant disallowance and federal clawbacks.",
      },
      {
        number: "10",
        name: "Graduate employment outcomes",
        painPoint: "Phone surveys can miss graduates who change jobs or contact details.",
        workflow: "The agent checks public professional profiles against placement records for alumni reporting.",
        impact: "94% verified alumni career placement audit tracking.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// edu-agintx: Credential Verification & Compliance Hub
const eduAgent = await client.agents.create({
  name: "edu-credential-verifier",
  model: "gpt-4o",
  vertical: "education-edtech",
  tools: ["transcript-ocr", "wes-grading-scale", "title-iv-validator"],
});

const evaluation = await eduAgent.run({
  applicantId: "STU-INTL-9021",
  foreignInstitution: "University of Delhi",
  degreeAwarded: "Bachelor of Technology in Computer Science",
  transcriptFile: "delhi_transcript_official.pdf",
});

console.log(evaluation.usGpaEquivalent);   // 3.82 (Validated)
console.log(evaluation.creditsTransferred); // 94 credit hours
console.log(evaluation.accreditedStatus);   // Verified via NAAC Grade A+`,
  },
  {
    slug: "rfp-intelligence",
    prefix: "rfp-agintx",
    name: "RFP Intelligence & Procurement",
    tagline: "Decide which bids to pursue, check the requirements and draft a response your team can review.",
    acv: "$140K/yr Enterprise Suite",
    rawAcv: 140000,
    rolloutPhase: "Phase 1 (Infrastructure & MVP)",
    color: "#00E5FF",
    icon: "📑",
    pdfKillerSolution: "Autonomous RFP Ingestion & Parsing Engine",
    corePainPoint:
      "The Request for Proposal (RFP) lifecycle remains one of the most resource-intensive bottlenecks: enterprise bidding teams spend 200+ hours per submission manually reviewing 100-page specs, cross-checking compliance matrices, and risking disqualification from expired opportunities or non-compliant clauses.",
    buyerPersona: "VP of Bid Management, Head of Government Affairs & Chief Commercial Officer",
    products: [
      {
        number: "01",
        name: "Read an RFP",
        painPoint: "Requirements may be spread across a portal, a PDF and several Word attachments.",
        workflow: "AgintX separates tables from narrative sections, preserves the document structure and indexes the requirements for search and export.",
        impact: "Shreds 150-page RFPs into structured requirements in 45 seconds.",
      },
      {
        number: "02",
        name: "Decide whether to bid",
        painPoint: "One mandatory requirement can rule out a bid after weeks of work.",
        workflow: "The agent compares the RFP with past wins, technical capacity, service commitments and margin targets before recommending whether to proceed.",
        impact: "Generates definitive Go/No-Go verdict with win probability in under 5 minutes.",
      },
      {
        number: "03",
        name: "Find current proposal material",
        painPoint: "An old proposal may still list an expired certificate or an outdated specification.",
        workflow: "AgintX finds approved material by product and date and inserts the relevant passages into the draft.",
        impact: "100% verified compliance responses without manual copy-pasting.",
      },
      {
        number: "04",
        name: "Compare pricing options",
        painPoint: "A team needs to know how much room it has to adjust its price.",
        workflow: "The agent uses past bids, market benchmarks and the scope of work to compare fixed fees, time and materials, and value-based pricing.",
        impact: "Maximizes win rates while protecting target 40%+ gross margins.",
      },
      {
        number: "05",
        name: "Coordinate proposal reviews",
        painPoint: "When several departments edit attachments, it’s hard to tell which version is current.",
        workflow: "Teams share a draft with section owners, deadline reminders and a record of each edit.",
        impact: "Eliminates version control conflicts across cross-functional teams.",
      },
      {
        number: "06",
        name: "Review contract terms",
        painPoint: "An RFP may ask for liability or privacy terms outside company policy.",
        workflow: "AgintX flags exceptions and suggests fallback language your legal team has already approved.",
        impact: "Guarantees zero non-conforming contract liabilities.",
      },
      {
        number: "07",
        name: "Draft an executive summary",
        painPoint: "A detailed technical response can bury the answer to the buyer’s main question.",
        workflow: "The agent reads the introduction and scoring criteria, then drafts three paragraphs addressing the buyer’s priorities.",
        impact: "Consistently achieves top qualitative scores from evaluation committees.",
      },
      {
        number: "08",
        name: "Draw diagrams and schedules",
        painPoint: "A late change to the technical plan can leave a diagram out of date.",
        workflow: "AgintX turns specifications into system diagrams, flowcharts and Gantt charts in Mermaid or SVG format.",
        impact: "Generates embeddable technical architecture diagrams in seconds.",
      },
      {
        number: "09",
        name: "Use feedback from past bids",
        painPoint: "A buyer’s debrief often stays in the inbox of the person who attended.",
        workflow: "The agent connects evaluator feedback to bid outcomes and uses it to improve which material comes up in future searches.",
        impact: "+26% cumulative win-rate improvement year-over-year.",
      },
      {
        number: "10",
        name: "Share a proposal with a buyer",
        painPoint: "A large email attachment gives the bid team little insight into what a buyer reads.",
        workflow: "A branded portal tracks engagement and gives buyers a secure link to pricing calculators, walkthroughs and electronic signatures.",
        impact: "Tracks buyer engagement dwell time and speeds contract execution by 3x.",
      },
    ],
    codeSnippet: `import { AgintX } from "@agintx/sdk";

const client = new AgintX({ apiKey: process.env.AGINTX_API_KEY });

// rfp-agintx: Autonomous RFP Ingestion, Compliance Matrix & Auto-Draft
const rfpAgent = await client.agents.create({
  name: "rfp-intelligence-suite",
  model: "claude-3-5-sonnet",
  vertical: "rfp-intelligence",
  tools: [
    "rfp-parser-pgvector",
    "compliance-matrix-scorer",
    "pricing-simulator",
    "legal-redline-guardian"
  ],
});

const analysis = await rfpAgent.run({
  solicitationFile: "s3://procurement-docs/ENTERPRISE_CLOUD_RFP_2026.pdf",
  companyCapabilities: ["SOC2-Type-II", "FedRAMP-High", "HIPAA", "Multi-Agent-CAE"],
  filterExpired: true,
  targetMarginFloor: 0.42,
});

console.log(analysis.goNoGoScore);      // 94/100 (RECOMMENDATION: GO)
console.log(analysis.complianceMatrix); // 142/142 mandatory requirements verified
console.log(analysis.pricingModel);     // Value-based: $4,850,000 (46% gross margin)
console.log(analysis.executiveSummary); // 3-paragraph tailored buyer pitch generated`,
  },
];

export const TOTAL_ACV_VALUE = INDUSTRY_VERTICALS.reduce((sum, v) => sum + v.rawAcv, 0);

export function getIndustryVertical(slug: string): IndustryVertical | undefined {
  return INDUSTRY_VERTICALS.find((v) => v.slug === slug);
}
