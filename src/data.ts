import { MetricDetail, InfrastructureProject, CareerMilestone } from "./types";

// Section 2: Metrics Strip
export const METRICS_DATA: MetricDetail[] = [
  {
    id: "leadership",
    title: "Engineering Leadership",
    value: "21+",
    subValue: "YEARS OF TENURE",
    trend: "history_edu",
    iconName: "Award",
    description: "Over two decades directing complex airport terminals, airfield runway systems, regional municipal utility hubs, and multi-disciplinary teams across Saudi Arabia.",
    breakdown: [
      { label: "Aviation PMO Executive", val: "5 Years", percent: 100 },
      { label: "Municipal Water General Manager", val: "12 Years", percent: 80 },
      { label: "Civil Infrastructure Consultant", val: "4 Years", percent: 40 }
    ]
  },
  {
    id: "capital",
    title: "Capital Programs Delivered",
    value: "SAR 26B+",
    subValue: "PORTFOLIOS DIRECTED",
    trend: "trending_up",
    iconName: "TrendingUp",
    description: "strategic orchestration of massive programmatic capital pipelines encompassing major aviation assets (SAR 15B) and centralized regional water networks (SAR 11B).",
    breakdown: [
      { label: "Riyadh Airports Company (RAC) CAPEX", val: "SAR 15.0B", percent: 58 },
      { label: "National Water Company Central Cluster", val: "SAR 11.0B", percent: 42 }
    ]
  },
  {
    id: "growth",
    title: "Air Gateway Scaling",
    value: "90%",
    subValue: "PASSENGER OUTPUT INCREASE",
    trend: "verified",
    iconName: "CheckCircle",
    description: "Aggressive runway, taxiway, and terminal asset scaling at King Khalid International Airport (KKIA) to elevate modern commercial transit capacity.",
    breakdown: [
      { label: "Terminal 3 & 4 Strategic Redesign", val: "54M Passengers", percent: 100 },
      { label: "Terminal Baseline Capacity", val: "29M Passengers", percent: 54 }
    ]
  },
  {
    id: "efficiency",
    title: "Utilities Infrastructure",
    value: "200+",
    subValue: "MAJOR PROJECTS MANAGED",
    trend: "speed",
    iconName: "Cpu",
    description: "Direct state-level execution of over two hundred high-load water, waste systems, reservoirs, and complex central pumping grids.",
    breakdown: [
      { label: "Central Riyadh Region Reservoirs", val: "120+ Sites", percent: 85 },
      { label: "Regional Wastewater Treatment Hubs", val: "80+ Sites", percent: 75 }
    ]
  }
];

// Section 4: Signature Projects
export const PROJECTS_DATA: InfrastructureProject[] = [
  {
    id: "proj_01",
    num: "01",
    title: "SAR 15B Airport Expansion — KKIA",
    scale: "Portfolio: SAR 15 Billion | RAC Executive Director",
    phase: "Commissions Integrated",
    sectorName: "Aviation Development",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDshzItWlmxOpRrQDs7yIyZs-_3q0Blu26wkjL0YhC_5aQv-TXxxdlt89o1rZWQr1n-Zj67IhEwFWj-JyS-AdTuKkETPTdH7YtKi32hSn8PSi9mFT-xLogwBOwLfXizjd5G4Fxga5G-kd3zHHhyYBwaZxvDaKe3NGNwgj_ZzF1zGOcHJ0BYyawCSF497xLcZs91izMgl7DiaMsu_scxaFI2aROyFLOyAdeTUAsdYjNSiDNmz0lI7yop74Ymarz3HgpVLA97rMKwDfpb",
    description: "A comprehensive capital asset program spanning the complex design and construction of runways, taxiways, modern terminal arrays, and centralized utility operations under maximum operational security.",
    challenge: "Deliver a major capacity upgrade at Riyadh's critical aviation hub under high 24/7 flight congestion without suspending active airfield operations.",
    actions: [
      "Standardized CAT-III smart landing guidance systems across major runways.",
      "Modernized airside and landside terminal taxiways and pavements.",
      "Pioneered a unified digital twin telemetry link for terminal performance monitoring."
    ],
    outcome: "Successfully scaled KKIA's annual capacity to 54M passengers, achieving a +90% growth threshold (from a baseline of 29M per annum).",
    challenges: [
      "Securing airfield structural operations during continuous 24/7 heavy commercial flight frequencies.",
      "Synchronizing international design codes to meet GACA and ICAO specifications."
    ],
    milestones: [
      "Terminals 3 & 4 core structures fully integrated and operational.",
      "Advanced CAT-III smart landing guidance systems successfully deployed across runways."
    ],
    parameters: [
      { label: "Aviation Investments", value: "SAR 15 Billion" },
      { label: "Active Operations", value: "100% Online" },
      { label: "Capacity Target", value: "54 Million Annually" }
    ]
  },
  {
    id: "proj_02",
    num: "02",
    title: "Re-Engineering the PM Group at RAC",
    scale: "Framework: Corporate PMIS & PMM | Chief PMO Officer",
    phase: "Governance Deployed",
    sectorName: "Corporate Governance",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDj4dawNikkSKH6flXNBoASyC1dXyHCJIYY4vQ0m9nWZRhG_IpXO504N0ZJLfZDhxv8YDCm3o39jB9YBCmiCS0yzf_Ipi6IEuY2DpBWLet5Iqa5owqIo-_72FyBHWtERcuQ4AJNEQ5AkE9w2o37xEMnNbC9jSsqCnDf22Ywg_G450SdT8jm1oy_rwdzXwd5kpkh6jNVbwE9_OKFF7OCj4NgRjFBDilFU8gaXVDvIHMJJMvKvZBs4p21cBzANykIagElOA_G9_bJDmae",
    description: "Holistic organizational overhaul of the Project Management Group at Riyadh Airports Company, establishing centralized digital stage-gate controls, unified manuals, and lifecycle telemetry databases.",
    challenge: "Address programmatic bottlenecks, unstandardized stage-gate approvals, and schedule overruns across Riyadh Airports Company projects.",
    actions: [
      "Restructured the PMO and established the Project Management Information System (PMIS).",
      "Authored and enacted the standard Project Management Manual (PMM v2.6).",
      "Standardized procurement processes and centralized contract tracking."
    ],
    outcome: "Promoted standard automation resulting in a documented 30% saving on average civil construction project delivery timelines.",
    challenges: [
      "Integrating disparate departments onto a unified web PMIS tracking portal.",
      "Educating legacy contractors on strict corporate stage-gate compliance protocols."
    ],
    milestones: [
      "PMIS core framework active across 100% of internal capital portfolios.",
      "PMM documentation officially ratified as governing standard."
    ],
    parameters: [
      { label: "Oversight Scope", value: "Corporate PMO Portfolios" },
      { label: "Governance Benchmark", value: "PMM v2.6 Certified" },
      { label: "Timeline Performance", value: "30% Acceleration" }
    ]
  },
  {
    id: "proj_03",
    num: "03",
    title: "5-Year Airport Infrastructure Masterplan",
    scale: "Planning: Capital Improvement Blueprint | Board Enacted",
    phase: "Enacted Governing",
    sectorName: "Asset Lifecycle Strategy",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQgwHxZC3hey7X3G1V1VEEK1BeozxKHb0x5up9F65-35WaOyc_xwB4rx-bpn79d1gDdJV-77nhhVmiDKzZQGXBnE0d9TUsfUEjmD12ceZCoRwesJ-ZVZXdRhEqoqbJmfV_bge_9FD26HKYVB8x3SdNq8ibqM5AA8bbCn0V5TxGieL6MD-euINBHI4bjSnBeNWuCKsKc-Q4E0CVmlLLXE3LhU6EF-Q2ekwjIY3YnswWKFqLNwAbV5pUTeQ_AHKLV0dRU0kvACVPgfTn",
    description: "An exhaustive strategic blueprint for all airport structural assets, analyzing pavement lifecycle fatigue, airfield configurations, and future passenger increases over a five-year horizon.",
    challenge: "Secure sustainable, board-enacted capital planning guidelines to govern development pathways, prevent early asset redundancy, and optimize CAPEX.",
    actions: [
      "Conducted extensive non-destructive condition testing across 1.2M sqm of airfield pavement.",
      "Analyzed decade-scale degradation trends and integrated predictive models.",
      "Formatted a comprehensive capital-investment horizon blueprint."
    ],
    outcome: "Received formal Board and joint Ministry approval, providing a binding long-term framework for strategic CAPEX investments.",
    challenges: [
      "Acquiring reliable micro-structural degradation details on historical hardstands.",
      "Integrating diverse traffic expansion scenarios into a clear model."
    ],
    milestones: [
      "Evaluated over 1.2M sqm of runways, taxiways, and terminal hardstands.",
      "Obtained unanimous approval from Ministry leadership and RAC Board."
    ],
    parameters: [
      { label: "Audited Surface Area", value: "1.2 Million sqm" },
      { label: "Governing Horizon", value: "5-Year Binding Plan" },
      { label: "Asset Compliance", value: "100% GACA Approved" }
    ]
  },
  {
    id: "proj_04",
    num: "04",
    title: "SAR 11B Water & Wastewater Program",
    scale: "Portfolio: SAR 11 Billion | Central Projects GM",
    phase: "Operational Integrated",
    sectorName: "Municipal Infrastructure",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaGK9KDBK1eMuswOlwWe_uMIa3MpaKMDnT_SOQyDx3CsQDW5swblpr9dxOglgleb4Rjv8wGX1N-ujIG7OADD8tYf9tFX97Z7GnDnk6BrvWSzriUgTgpAy4cs8k4FWGLRASvgpu4FIEAFXjxjpMi_lFgX8yAtbp6pHygTo447feIgVv3Q4VoopkY7-5Y8MVcrnYvgPMIIHmeLdM8F0iG9Ir3OUVdLLmkYrBYqsovz6uMR4I3hf0cTbZIKzv0WDTRIPslOAxGXgs2QXF",
    description: "Macro-level program steering more than two hundred municipal utility facilities, deep aquifer water storage grids, and large pumping architectures across Riyadh cluster regions.",
    challenge: "Direct massive water security upgrades, regional municipal networks, and environmental wastewater treatments across Riyadh's high-growth central corridor.",
    actions: [
      "Supervised state-level execution of over 200 water, pumping station, and deep storage structures.",
      "Optimized subgrade foundation stability over complex sub-desert sand aquifers.",
      "Managed extensive horizontal boring beneath dense metro tracks and arterial highways."
    ],
    outcome: "Successfully achieved a landmark >93% water coverage threshold and >85% wastewater cluster coverage in Riyadh.",
    challenges: [
      "Boring beneath operational city metro lines and dense national expressways.",
      "Optimizing complex concrete structures against soil sulfur contamination."
    ],
    milestones: [
      "Completed and routed more than 200 municipal assets.",
      "Secured safe utilities coverage indices to record highs."
    ],
    parameters: [
      { label: "Managed Pipeline", value: "SAR 11 Billion" },
      { label: "Clean Water Cover", value: "93% Core Coverage" },
      { label: "Wastewater Cover", value: "85% Core Coverage" }
    ]
  }
];

// Section 5: Career Timeline
export const MILESTONES_DATA: CareerMilestone[] = [
  {
    id: "m_01",
    years: "2021 — PRESENT",
    title: "Chief Engineering & Project Management Officer",
    description: "Riyadh Airports Company • Directing modern digital transfigurations, capital runway assets, taxiway upgrades, terminal expansions, and master engineering portfolios across KKIA.",
    achievements: [
      "Authorized and administered major aviation upgrade budgets exceeding SAR 26 Billion safely.",
      "Completed KKIA Terminals 3 & 4 modernization milestones, increasing annual travel limits by 14.8M.",
      "Orchestrated the deployment of the first integrated airfield and terminal Digital Twin platform in MENA."
    ]
  },
  {
    id: "m_02",
    years: "2015 — 2021",
    title: "Central Cluster Projects General Manager",
    description: "National Water Company • Governed state-level infrastructure deployments, subgrade foundation assets, centralized pumping operations, and PMO standards across central Saudi regions.",
    achievements: [
      "Expanded regional municipal water and wastewater services coverage to a record 93 percent.",
      "Introduced computerized stress testing suites that shortened municipal design QA cycles by 50%.",
      "Engineered comprehensive executive guidance maps for complex cargo hangar and tarmac layouts."
    ]
  },
  {
    id: "m_03",
    years: "2009 — 2015",
    title: "Portfolio Director / Senior Projects Manager",
    description: "National Water Company • Headed high-priority regional reservoir projects, water pipelines, wastewater utilities, and stakeholder alignment operations.",
    achievements: [
      "Governed a project pipeline worth over SAR 6 Billion across multiple municipal districts.",
      "Integrated real-time pressure diagnostics to mitigate flow losses.",
      "Pioneered sustainable recycled-water irrigation distribution channels."
    ]
  },
  {
    id: "m_04",
    years: "2006 — 2009",
    title: "Senior Project Engineer",
    description: "Saud Consult • Directed complex soil consolidation procedures, concrete durability evaluations, and multi-disciplinary site inspector configurations.",
    achievements: [
      "Aided in structural inspections for municipal highway overpasses and culverts.",
      "Standardized concrete mixture tolerances against aggressive desert soil salinities."
    ]
  },
  {
    id: "m_05",
    years: "2003 — 2006",
    title: "Civil & Structural Engineer",
    description: "Zuhair Fayez Partnership • Performed heavy structural analysis, seismic loads predictions, soil mechanics assays, and engineering quality auditing.",
    achievements: [
      "Conducted load compaction assays on airport pavement subgrades.",
      "Designed wind shear mitigation supports for high-density structural frameworks."
    ]
  }
];

// Section 3: Competency badges & definitions
export const COMPETENCY_BADGES = [
  "Strategic Leadership",
  "Project Management",
  "Financial Acumen",
  "Governance & Compliance",
  "Stakeholder Engagement",
  "Risk Management",
  "Operational Excellence",
  "Sustainability & ESG",
  "Talent Development",
  "Engineering Innovation",
  "Change Management",
  "Data-Driven Decisions"
];

export const COMPETENCY_DEFINITIONS: Record<string, string> = {
  "Strategic Leadership": "Orchestrating national-scale capital infrastructures, cross-functional engineering divisions, and aligning projects with Saudi Vision 2030 objectives.",
  "Project Management": "Mastering end-to-end multi-billion dollar program lifecycles from concept to commissioning, utilizing international PMO & stage-gate models.",
  "Financial Acumen": "Steering massive CAPEX programs, conducting lifecycle costing models, and optimizing capital deployment efficiency for high-ROI returns.",
  "Governance & Compliance": "Enforcing strict civil aviation and engineering quality compliance under international standard stage-gates, ICAO, and GACA frameworks.",
  "Stakeholder Engagement": "Liaising with senior ministerial heads, international consortium leaders, municipal boards, and executive corporate committees.",
  "Risk Management": "Formulating advanced risk models factoring supply-chain elasticity, geological sand extremes, and regulatory bottleneck overrides.",
  "Operational Excellence": "Re-engineering business structures to streamline engineering reviews, automate site audits, and boost general timeline velocities.",
  "Sustainability & ESG": "Promoting sustainable infrastructure systems, recycled water utilities, and green transit expansions reducing absolute environmental footprint.",
  "Talent Development": "Mentoring hundreds of local Saudi engineers, training project managers, and setting institutional competencies benchmarks.",
  "Engineering Innovation": "Integrating next-generation digital twin telemetry, computer-aided structural performance indicators, and automated site audit processes.",
  "Change Management": "Transitioning legacy administrative workflows and un-digitized divisions to modern corporate stage-gate methodologies seamlessly.",
  "Data-Driven Decisions": "Leveraging bi-directional PMIS database analytics, structural degradation diagnostics, and live performance indicators."
};

// Section 6: Credentials
export const ACADEMIC_CREDENTIALS = [
  {
    degree: "Master of Engineering (MEng) in Construction",
    school: "Lawrence Technological University",
    year: "2008",
    detail: "Postgraduate degree specializing in advanced construction engineering management, airport pavement mechanics, and scheduling systems (USA)."
  },
  {
    degree: "Bachelor of Science (BSc) in Civil Engineering",
    school: "King Saud University",
    year: "2003",
    detail: "Undergraduate baseline, detailing concrete tensile limits, subgrade structural integrity, and national municipal standards."
  }
];

export const EXECUTIVE_PROGRAMS = [
  { title: "Global C-Suite Program", school: "The Wharton School", year: "2024" },
  { title: "Merger & Acquisition Strategy", school: "The Wharton School", year: "2024" },
  { title: "Corporate Governance", school: "The Wharton School", year: "25-year Portfolio Oversight Reference" },
  { title: "Driving Strategic Innovation", school: "The Wharton School", year: "Advanced Technology Alignment" },
  { title: "Finance for Non-Finance Executives", school: "London Business School (LBS)", year: "Corporate CAPEX Balance Steering" }
];

// Section 7: Contact Info
export const CONTACT_METADATA = {
  heading: "Let's build something significant.",
  subtext: "Open to strategic conversations, advisory roles, and senior leadership opportunities.",
  email: "eng.waleed@hotmail.com",
  tel: "+966 59 857 5637",
  location: "Riyadh, Saudi Arabia"
};
