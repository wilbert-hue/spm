/**
 * U.S. Sports Management Software Market — Customer Database (CMI)
 * Column structure mirrors: Sample Framework Customer Database_U.S. Sports Management Software Market_CMI.xlsx
 * Sheets: Proposition 1 - Basic | Proposition 2 - Advance | Proposition 3 - Premium
 */

export interface CmiCustomerRowBase {
  sNo: number
  customerName: string
  businessOverview: string
  customerType: string
  sportProgramFocus: string
  revenueBudgetUsdM: string
  customerSizeScale: string
  contactPerson: string
  designationRole: string
  email: string
  phoneWhatsapp: string
  linkedin: string
  websiteUrl: string
}

export interface CmiProposition2Extra {
  buyingCriteria: string
  painPoints: string
  digitalMaturity: string
  userBaseVolume: string
}

export interface CmiProposition3Extra {
  buyingTriggers: string
  budgetOwnership: string
  procurementModel: string
  vendorSelectionCriteria: string
  preferredEngagement: string
  preferredDeploymentModel: string
  preferredSolutionType: string
  integrationRequirements: string
  benchmarkingSummary: string
}

export type CmiProposition1Row = CmiCustomerRowBase
export type CmiProposition2Row = CmiCustomerRowBase & CmiProposition2Extra
export type CmiProposition3Row = CmiCustomerRowBase & CmiProposition2Extra & CmiProposition3Extra

export const CMI_PROPOSITION_1_SAMPLE: CmiProposition1Row[] = [
  {
    sNo: 1,
    customerName: 'Lakeview Youth Soccer Association',
    businessOverview:
      'Non-profit youth soccer club serving 850 families; registrations, leagues, tournaments, and field scheduling across 4 complexes.',
    customerType: 'Youth Sports Clubs',
    sportProgramFocus: 'Soccer / Multi-Sport (summer camps)',
    revenueBudgetUsdM: '1.8',
    customerSizeScale: 'Medium (500–2,000 athletes)',
    contactPerson: 'Maria Gonzalez',
    designationRole: 'Executive Director',
    email: 'm.gonzalez@lakeviewyouthsoccer.org',
    phoneWhatsapp: '+1 (555) 201-8844',
    linkedin: 'linkedin.com/in/maria-gonzalez-youth-sports',
    websiteUrl: 'www.lakeviewyouthsoccer.org',
  },
  {
    sNo: 2,
    customerName: 'Metro East Regional Athletic Conference',
    businessOverview:
      'Regional high-school athletic conference coordinating schedules, officiating assignments, playoffs, and compliance reporting across 42 member schools.',
    customerType: 'Local And Regional Sports Leagues',
    sportProgramFocus: 'Multi-Sport (Basketball / Football / Volleyball / Swimming)',
    revenueBudgetUsdM: '4.2',
    customerSizeScale: 'Large (>2,000 student-athletes)',
    contactPerson: 'James Thornton',
    designationRole: 'Commissioner — Athletics',
    email: 'jthornton@meeconference.edu',
    phoneWhatsapp: '+1 (555) 310-9021',
    linkedin: 'linkedin.com/in/james-thornton-athletics',
    websiteUrl: 'www.metroeast-athletic-conference.edu',
  },
  {
    sNo: 3,
    customerName: 'Riverside University — Department of Athletics',
    businessOverview:
      'NCAA Division II athletics department; ticketing, NCAA compliance workflows, donor CRM touchpoints tied to varsity programs.',
    customerType: 'Schools And Colleges',
    sportProgramFocus: 'Basketball / Baseball / Tennis / Swimming',
    revenueBudgetUsdM: '28.5',
    customerSizeScale: 'Enterprise (20+ varsity sports)',
    contactPerson: 'Dr. Alicia Patel',
    designationRole: 'Senior Associate Athletic Director — Operations',
    email: 'apatel@riversideuniv.edu',
    phoneWhatsapp: '+1 (555) 440-7710',
    linkedin: 'linkedin.com/in/alicia-patel-athletics',
    websiteUrl: 'athletics.riversideuniv.edu',
  },
  {
    sNo: 4,
    customerName: 'Summit Elite Training Center',
    businessOverview:
      'Private multisport academy; lesson scheduling, membership billing, parental communication, facility court reservations.',
    customerType: 'Sports Academies And Training Centers',
    sportProgramFocus: 'Basketball / Volleyball / Lacrosse / Camps & Clinics',
    revenueBudgetUsdM: '2.9',
    customerSizeScale: 'Medium — 3 facilities, ~1,400 active memberships',
    contactPerson: 'Daniel Okonkwo',
    designationRole: 'Director of Operations',
    email: 'd.okonkwo@summitelite.training',
    phoneWhatsapp: '+1 (555) 982-6612',
    linkedin: 'linkedin.com/in/daniel-okonkwo-sports',
    websiteUrl: 'www.summitelite.training',
  },
  {
    sNo: 5,
    customerName: 'City of Greenwood — Parks & Recreation',
    businessOverview:
      'Municipal recreation department managing adult softball leagues, youth basketball, rink time, referees, and permits.',
    customerType: 'Municipal Parks And Recreation Departments',
    sportProgramFocus: 'Softball / Basketball / Hockey (public rink leagues)',
    revenueBudgetUsdM: '6.1',
    customerSizeScale: 'Large municipality — regional programs',
    contactPerson: 'Karen Wu',
    designationRole: 'Recreation Superintendent',
    email: 'kwu@greenwoodcity.gov',
    phoneWhatsapp: '+1 (555) 774-5590',
    linkedin: 'linkedin.com/in/karen-wu-parks-rec',
    websiteUrl: 'www.greenwoodcity.gov/recreation',
  },
  {
    sNo: 6,
    customerName: 'Heartland Showcase Baseball LLC',
    businessOverview:
      'Regional travel baseball showcase operator running 35 weekend events/year; roster verification, umpire contracting, collegiate scout credentials, and waiver collection.',
    customerType: 'Tournament Organizers',
    sportProgramFocus: 'Baseball / Camps & Clinics',
    revenueBudgetUsdM: '3.4',
    customerSizeScale: 'Medium — multi-state events, ~4,500 athletes/year',
    contactPerson: 'Chris Bell',
    designationRole: 'Managing Director — Events',
    email: 'cbell@heartlandshowcase.com',
    phoneWhatsapp: '+1 (555) 883-4420',
    linkedin: 'linkedin.com/in/chris-bell-tournaments',
    websiteUrl: 'www.heartlandshowcasebaseball.com',
  },
  {
    sNo: 7,
    customerName: 'Riverstone Sportsplex',
    businessOverview:
      'Private multi-sheet ice and turf complex; hourly rentals, house leagues, skate school, pro-shop POS, Zamboni and maintenance ticketing.',
    customerType: 'Sports Facilities And Venue Operators',
    sportProgramFocus: 'Hockey / Soccer (indoor) / Volleyball',
    revenueBudgetUsdM: '11.2',
    customerSizeScale: 'Large — 3 rinks, 2 turf fields, regional draw',
    contactPerson: 'Taylor Brooks',
    designationRole: 'General Manager',
    email: 'tbrooks@riverstonesportsplex.com',
    phoneWhatsapp: '+1 (555) 612-3391',
    linkedin: 'linkedin.com/in/taylor-brooks-venue',
    websiteUrl: 'www.riverstonesportsplex.com',
  },
  {
    sNo: 8,
    customerName: 'Northwind Lacrosse Camps',
    businessOverview:
      'Seasonal residential and day lacrosse camps across 8 states; medical clearance tracking, roommate assignments, coach ratios, merchandise pre-orders.',
    customerType: 'Camps And Clinics',
    sportProgramFocus: 'Lacrosse / Camps & Clinics',
    revenueBudgetUsdM: '2.1',
    customerSizeScale: 'Regional — ~2,600 campers/year, 140 seasonal staff',
    contactPerson: 'Jordan Ellis',
    designationRole: 'Camp Director',
    email: 'jordan.ellis@northwindlacrosse.com',
    phoneWhatsapp: '+1 (555) 908-7743',
    linkedin: 'linkedin.com/in/jordan-ellis-camps',
    websiteUrl: 'www.northwindlacrosse.com',
  },
  {
    sNo: 9,
    customerName: 'USA Regional Volleyball Officials Association',
    businessOverview:
      'Regional officiating assigning body; certifications, exams, misconduct reports, postseason assignments, mileage and per-game payments.',
    customerType: 'Governing Bodies',
    sportProgramFocus: 'Volleyball',
    revenueBudgetUsdM: '1.6',
    customerSizeScale: 'Medium — 1,200 certified officials across 14 districts',
    contactPerson: 'Riley Chen',
    designationRole: 'Executive Director — Assignments',
    email: 'rchen@usarvo-officiating.org',
    phoneWhatsapp: '+1 (555) 554-8810',
    linkedin: 'linkedin.com/in/riley-chen-officiating',
    websiteUrl: 'www.usarvo-officiating.org',
  },
  {
    sNo: 10,
    customerName: 'Unity Multisport Club Network',
    businessOverview:
      'Parent organization for 27 affiliate soccer, basketball, and flag-football chapters; centralized branding, pooled insurance, aggregated reporting.',
    customerType: 'Multi-Sport Organizations',
    sportProgramFocus: 'Multi-Sport',
    revenueBudgetUsdM: '14.8',
    customerSizeScale: 'Enterprise-style network — ~18,000 athletes, federated admins',
    contactPerson: 'Samira Haddad',
    designationRole: 'Chief Operating Officer',
    email: 'shaddad@unitymultisport.org',
    phoneWhatsapp: '+1 (555) 221-6609',
    linkedin: 'linkedin.com/in/samira-haddad-multisport',
    websiteUrl: 'www.unitymultisport.org',
  },
]

const PROP2_BUYING_CRITERIA: string[] = [
  'Mobile-first registration, integrated payments, parent communication audit trail',
  'Multi-school scheduling fairness, postseason bracket automation, officiating payouts',
  'NCAA eligibility reporting, ticketing integration, HIPAA/FERPA-aware roster sharing',
  'Lesson credit tracking, waiver e-sign, facility utilization analytics',
  'League standings automation, referee assignment SMS, permitting calendar sync',
  'Verified roster uploads, collegiate credential gating for scouts, payment holds for cancellations',
  'Ice slot optimization, recurring league invoicing, equipment maintenance SLA tracking',
  'Camper cohort compliance, HIPAA-aware medical forms, rooming manifests for overnight sessions',
  'Secure misconduct workflow, postseason bracket integrity, ACH batch pay for officials',
  'Federated SSO for chapter admins, consolidated insurance roster exports, KPI dashboards by sport',
]

const PROP2_PAIN_POINTS: string[] = [
  'Manual spreadsheet registration; fragmented payment reconciliation; limited mobile access for coaches',
  'Overlapping gym reservations; conflicting playoff rules versioning; tedious travel permit paperwork',
  'Legacy vendor lock-in; shallow API for accounting export; inadequate multi-location permissions',
  'Tournament reconciliation delays; umpire payouts via multiple tools; scout credential packet drift',
  'Legacy POS / ice scheduler silos; maintenance work orders weakly tied to rental revenue',
  'Camper paperwork peaks; fragmented medical clearance follow-ups; staffing ratio compliance',
  'Assignor fatigue; appeals tracking; postseason conflicts across districts',
  'Fragmented affiliate reporting; uneven chapter adoption of shared templates; insurer audit churn',
  'Officiating shortages; manual mileage entries; inconsistent late-game change notifications',
  'Data model drift across chapters; duplicated athlete records; insurer renewal bottlenecks',
]

const PROP2_DIGITAL_MATURITY: string[] = [
  'Hybrid (core SaaS + spreadsheets)',
  'Cloud-first with gaps in analytics',
  'Spreadsheet-heavy migrating to SaaS',
  'Event-heavy stack; brittle registration–finance handoffs',
  'Facility-first stack; CRM for groups under-developed',
  'Camp-centric forms; seasonal payroll partly manual',
  'Assigning platform aging under national body roadmap',
  'Mixed affiliate tooling; phased consolidation toward shared identity',
  'Cloud assignor app with legacy exam module; BI mostly Excel',
  'Federated identity pilot; chapter-level BYO tools still common',
]

const PROP2_USER_BASE: string[] = [
  '~950 annual registrants / 120 teams',
  '~38 schools / ~6,800 student-athletes / ~860 admin users',
  '~22 varsity programs; rolling roster churn at scale',
  '~1,400 memberships; coaches + parents mainly mobile-first',
  '~6 municipalities / ~220 adult league teams program-wide',
  '~4,500 athletes across showcases + ~620 team managers/coaches',
  '~18.5k visitors/month peak-season; leagues + walk-in rink users',
  '~2,600 campers/year + 140 seasonal counselors/staff pool',
  '~1,200 officials; assigning bureau ~35 FTE equivalents',
  '~18k athletes federation-wide; per-chapter admin variance',
]

/** Proposition 2 = Prop 1 + buying drivers columns */
export const CMI_PROPOSITION_2_SAMPLE: CmiProposition2Row[] = CMI_PROPOSITION_1_SAMPLE.map((r, i) => ({
  ...r,
  buyingCriteria: PROP2_BUYING_CRITERIA[i] ?? PROP2_BUYING_CRITERIA[0],
  painPoints: PROP2_PAIN_POINTS[i] ?? PROP2_PAIN_POINTS[0],
  digitalMaturity: PROP2_DIGITAL_MATURITY[i] ?? PROP2_DIGITAL_MATURITY[0],
  userBaseVolume: PROP2_USER_BASE[i] ?? PROP2_USER_BASE[0],
}))

const PROP3_TRIGGERS: string[] = [
  'Registration growth (>25% YoY); manual admin burden; parent communication SLA misses',
  'Conference expansion (+6 schools); compliance audit prep; postseason revenue targets',
  'Multi-location growth; treasurer turnover; modernization mandate from city council',
  'Scout-day volume caps; chargeback spikes; national body rule change on roster freezes',
  'Utility cost pressure; compressor downtime risk; sponsorship reporting for naming rights',
  'Summer enrollment surge targets; concussion protocol updates; bus manifest compliance',
  'Postseason blackout rules; ACH fraud review; officiating shortages in rural districts',
  'Chapter KPI scorecards mandated; pooled insurance audits; SSO for youth safety training',
  'Nationwide rules test refresh; assignor laptop refresh cycle; video review pilot',
  'Insurance renewal with higher bar; brand refresh; chapter compliance score public ranking',
]

const PROP3_OWNERSHIP: string[] = [
  'Executive Director + board finance liaison',
  'Commissioner + conference CFO sign-off',
  'Senior Associate AD Ops + NCAA compliance liaison',
  'Director of Ops + CFO (family enterprise)',
  'Recreation Superintendent + city IT security',
  'Managing Director Events + treasurer',
  'General Manager + head of rink operations',
  'Camp Director + risk & safety officer',
  'Executive Director Assignments + treasurer',
  'COO + legal (affiliate governance)',
]

const PROP3_VENDOR_CRITERIA: string[] = [
  'Ease of use for volunteers; scheduling strength; embedded payments & refunds; USSF-aligned reporting; SSO support',
  'Fairness tooling for scheduling; bracket integrity; role-based access for schools; export to state systems',
  'NCAA templates; ticketing connector; FERPA-aware communications; audit logs for roster changes',
  'Credit packs; mobile check-in; coach substitute workflows; integration with QuickBooks',
  'Permitting calendar sync; SMS for rainouts; multi-department billing codes',
  'Waitlist automation; deposit holds; refund policy engine; scout credential portal',
  'League revenue recognition; maintenance CMMS handoff; group portal for ice contracts',
  'Medical forms with e-sign; bunking logic; headcount vs. lifeguard ratios',
  'Integrity of assign lists; batch ACH; misconduct case workflow with legal hold',
  'Federated admin; chapter roll-up dashboards; API for insurer roster extracts',
]

const PROP3_SOLUTION_TYPE: string[] = [
  'Full Sports Management Suite (registration + schedules + communications)',
  'League + tournament management + payment processing',
  'Team & roster management + compliance module + ticketing connector',
  'Academy operations (lessons + billing + facility blocks)',
  'Municipal recreation suite (leagues + permits + official payments)',
  'Tournament operations + roster verification + finance holds',
  'Facility + league operations (ice/turf scheduling + POS + maintenance)',
  'Camp management (forms + housing + staff scheduling)',
  'Officiating platform (assigning + exams + misconduct + pay)',
  'Multi-chapter network hub (SSO + reporting + insurance exports)',
]

const PROP3_INTEGRATION: string[] = [
  'Stripe/Authorize.Net; Mailchimp/SMS; QuickBooks; WordPress embed',
  'SIS export; Google Calendar; athletics website CMS; state playoff portal',
  'Paciolan/Third-party ticketing API; email/SMS; donor CRM feed',
  'Square/Stripe; lesson booking widget; access control for courts',
  'City ERP codes; ActiveNet handoff where applicable; civic SMS gateway',
  'College coach portal; background check API; weather SMS',
  'Ice-resurfacing CMMS; gate access; hockey Canada/USA Hockey feeds where applicable',
  'Formstack/Docusign; camp medical; bus vendor manifest API',
  'Payroll ACH file; background checks; video review links',
  'Okta/Azure AD; data warehouse export; insurer SFTP roster drops',
]

const PROP3_BENCHMARK: string[] = [
  'High potential — consolidated club cohort replacing fragmented parent-volunteer tools.',
  'Strategic conference account — benchmark vs. peer conferences on digital ops maturity.',
  'Strategic athletics account — parity peer set vs. comparable D-II public universities.',
  'Premium academy segment — strong ARPU; upsell path to full suite + facility analytics.',
  'Public-sector segment — longer procurement; strong reference for municipal sports stacks.',
  'Tournament vertical — growth leader in verified roster + finance automation.',
  'Facility operator — peer set of multi-pad complexes modernizing league + retail stack.',
  'Camps vertical — compliance-forward buyers; reference for medical + housing workflows.',
  'Officiating body — niche high-retention; benchmark assignor efficiency vs. national peers.',
  'Network org — flagship federated deployment; lighthouse for multi-chapter governance.',
]

/** Proposition 3 = Prop 2 + purchasing behaviour, solution requirements, CMI benchmarking */
export const CMI_PROPOSITION_3_SAMPLE: CmiProposition3Row[] = CMI_PROPOSITION_2_SAMPLE.map((r, i) => ({
  ...r,
  buyingTriggers: PROP3_TRIGGERS[i] ?? PROP3_TRIGGERS[0],
  budgetOwnership: PROP3_OWNERSHIP[i] ?? PROP3_OWNERSHIP[0],
  procurementModel:
    i % 3 === 0 ? 'Annual SaaS contract (board-approved renewal)' : 'Department / operations purchase with IT security review',
  vendorSelectionCriteria: PROP3_VENDOR_CRITERIA[i] ?? PROP3_VENDOR_CRITERIA[0],
  preferredEngagement: i % 2 === 0 ? 'Hybrid (direct vendor + implementation partner)' : 'Direct vendor with onboarding success manager',
  preferredDeploymentModel:
    i % 2 === 0 ? 'Cloud + mobile-first parent app' : 'Web-based admin + companion mobile for coaches/staff',
  preferredSolutionType: PROP3_SOLUTION_TYPE[i] ?? PROP3_SOLUTION_TYPE[0],
  integrationRequirements: PROP3_INTEGRATION[i] ?? PROP3_INTEGRATION[0],
  benchmarkingSummary: PROP3_BENCHMARK[i] ?? PROP3_BENCHMARK[0],
}))
