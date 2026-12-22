import type { JobContent } from "./types";

/** Location for roles deployed to client sites anywhere in the country. */
export const ACROSS_INDIA = "Across India";

/**
 * Section 6.34 — tabs by category, filters by location / company / skill.
 *
 * These are the live office vacancies from the recruitment plan HR supplied on
 * 2026-10-01. Only the roles marked "recruitment required" are published:
 * positions already held or in process stay off the site, and the plan's
 * candidate names and internal hiring status are never published.
 */
export const JOB_CATEGORIES = [
  "Corporate",
  "Technical",
] as const;

export const jobs: JobContent[] = [
  {
    slug: "head-hr-ahmedabad",
    title: "Head HR",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "5+ years",
    skill: "Human Resources",
    salary: "₹50,000 per month",
    description:
      "Lead the whole HR function for the group — recruitment, payroll, compliance and industrial relations — across office and site teams.",
    requirements: [
      "5+ years of HR experience",
      "Service industry background only",
      "Able to lead the complete HR team",
    ],
    applyEmail: "admin@aquafacility.com",
    featured: true,
  },
  {
    slug: "senior-hr-executive-ahmedabad",
    title: "Sr. HR Executive",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "3+ years",
    skill: "Payroll & Compliance",
    salary: "₹40,000 per month",
    description:
      "Run payroll, statutory compliance and recruitment for a multi-site workforce, working with site supervisors on documentation and records.",
    requirements: [
      "3+ years of HR experience",
      "Good knowledge of payroll processing",
      "Compliance and statutory work",
      "Recruitment experience",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "accounts-head-ahmedabad",
    title: "Accounts Head",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "5+ years",
    skill: "Accounts & Finance",
    salary: "₹50,000 per month",
    description:
      "Lead the accounts team and own the books, closings, statutory payments and reporting for the group.",
    requirements: [
      "Minimum 5 years of experience",
      "Able to lead the accounts team",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "in-house-auditor-ahmedabad",
    title: "In-house Auditor",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "3+ years",
    skill: "Audit",
    salary: "No bar for the right candidate",
    description:
      "Audit the group's accounts, controls and site billing in-house, and report findings to management.",
    requirements: [
      "Minimum 3 years of experience",
      "Inter CA, CS or CA may apply",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "purchase-executive-ahmedabad",
    title: "Purchase Executive",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Purchase & Supply Chain",
    salary: "₹30,000 per month",
    description:
      "Handle purchasing for site operations — uniforms, shoes, PPE and machines — from vendor selection to delivery at site.",
    requirements: [
      "2–3 years of purchase experience",
      "Able to handle uniform, shoes, PPE and machine purchase",
    ],
    applyEmail: "admin@aquafacility.com",
    active: false,
  },
  {
    slug: "tender-proposal-executive-ahmedabad",
    title: "Tender & Proposal Executive",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "2+ years",
    skill: "Tendering & Business Development",
    description:
      "Manage the full tender and proposal process for Government, PSU and private sector clients — finding opportunities, analysing tender documents and eligibility, preparing technical and commercial bids, submitting online and offline, and following up until the contract is awarded.",
    requirements: [
      "Any graduate or postgraduate; Commerce, Business Administration, Management or Engineering preferred",
      "Minimum 2 years in tendering, bid management or techno-commercial proposals",
      "Hands-on with e-tendering portals such as GeM, nProcure, CPPP, IREPS and SAP Ariba",
      "BOQ preparation, manpower costing, EMD and bank guarantee knowledge",
      "Excellent English reading, good writing, and strong Excel, Word and PowerPoint",
      "Facility management, industrial services, security, catering or tender consultancy background preferred",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "pa-to-md-in-office-ahmedabad",
    title: "Personal Assistant to MD (in-office)",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "As per candidate",
    skill: "Executive Support",
    salary: "₹35,000 per month",
    description:
      "Work closely with the Managing Director on day-to-day coordination, follow-ups and office management.",
    requirements: [
      "Excellent communication",
      "Street-smart, practical approach",
      "Comfortable working closely with the MD",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "pa-to-md-out-office-ahmedabad",
    title: "Personal Assistant to MD (out-office)",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "As per candidate",
    skill: "Client Coordination",
    salary: "₹50,000 per month",
    description:
      "Travel with the Managing Director and handle client communication and coordination outside the office.",
    requirements: [
      "Presentable and well-spoken",
      "Comfortable with regular travel",
      "Client communication experience",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "project-coordinator-om-industrial-utilities",
    title: "Project Coordinator – O&M of Industrial Utilities",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "5–8 years",
    skill: "Industrial Utilities O&M",
    description:
      "Plan, mobilise and run operation and maintenance of industrial utilities at client sites — compressors, cooling towers, chillers and HVAC, pumps, DG sets, boilers, ETP/STP and RO/DM plants, and fire systems — coordinating HR, procurement, site supervisors and clients.",
    requirements: [
      "Diploma or B.E. in Mechanical, Electrical or Instrumentation Engineering",
      "5–8 years in industrial operation and maintenance projects",
      "Manpower planning, site mobilisation and shift rostering",
      "Troubleshooting and preventive maintenance of utility systems",
      "Managing site supervisors, technicians and client coordination",
      "Daily and monthly MIS, project and cost reporting",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "hr-project-administration-officer-om-industrial-utilities",
    title: "HR & Project Administration Officer – O&M of Industrial Utilities",
    category: "Corporate",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: "Ahmedabad, Gujarat",
    employmentType: "Full-time",
    experience: "4–6 years",
    skill: "Recruitment & Project Administration",
    description:
      "Own recruitment, manpower mobilisation, payroll, site HR administration, procurement coordination and client-invoicing documentation for industrial utilities O&M projects, working with the Project Coordinator, site supervisors and Finance.",
    requirements: [
      "Bachelor's degree in HR, Business Administration, Commerce or related field",
      "4–6 years in recruitment, HR operations and project administration",
      "Technical recruitment for industrial O&M and multi-location projects",
      "Payroll, attendance, joining formalities and statutory deductions (PF, ESIC, PT, TDS)",
      "Compiling invoice supporting documents and coordinating with Finance and Procurement",
      "Recruitment, payroll and site administration MIS reporting",
    ],
    applyEmail: "admin@aquafacility.com",
  },

  /* Structural steel fabrication trades, from the technical manpower job
     descriptions supplied on 2026-12-22. */
  {
    slug: "fabricator-across-india",
    title: "Fabricator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Fabrication",
    description:
      "Carry out structural steel fabrication, fit-up and assembly to approved engineering drawings and specifications.",
    requirements: [
      "ITI Fitter / Fabrication or equivalent trade experience",
      "Reads fabrication and assembly drawings",
      "Measuring, marking, gas cutting, drilling, grinding and edge preparation",
      "Fit-up with clamps, jigs and fixtures, holding alignment and tolerances",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "assistant-fabricator-across-india",
    title: "Asst. Fabricator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Fabrication",
    description:
      "Support the fabrication team with marking, cutting, grinding, fit-up and material handling under work instructions.",
    requirements: [
      "ITI, 10th pass or relevant trade experience (semi-skilled)",
      "Basic measurement, grinding and material identification",
      "Safe use of hand tools and portable power tools",
      "Joint preparation, spatter cleaning and material shifting",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "mig-welder-across-india",
    title: "MIG Welder",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Welding",
    description:
      "Perform MIG/MAG (GMAW) welding of structural steel components to the approved Welding Procedure Specification (WPS).",
    requirements: [
      "ITI Welder or trade certification",
      "Reads welding symbols, joint details and WPS",
      "Fillet, butt and groove welding in qualified positions",
      "Sets current, voltage, wire feed and shielding gas",
      "Recognises visible weld defects such as cracks, porosity and undercut",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "cnc-operator-across-india",
    title: "CNC Operator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "CNC Processing",
    description:
      "Operate CNC cutting, drilling and structural steel processing machines to drawing requirements.",
    requirements: [
      "ITI, Diploma or CNC training",
      "CNC plasma, oxy-fuel, drilling or beam processing machines",
      "Reads cutting drawings and loads approved programs and nesting files",
      "Sets machine origin, parameters and offsets; checks first piece and finished dimensions",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "saw-welder-across-india",
    title: "SAW Welder",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Welding",
    description:
      "Carry out submerged arc welding (SAW) of built-up beams, columns, girders and heavy structural steel assemblies.",
    requirements: [
      "ITI Welder or SAW training",
      "Automatic or semi-automatic SAW equipment, carriage or gantry",
      "Longitudinal welding of built-up H-beams and I-beams",
      "Flux handling, WPS parameters, preheat and interpass temperature control",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "tack-operator-across-india",
    title: "Tack Operator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Beam Assembly",
    description:
      "Position, align and tack weld structural components before final welding.",
    requirements: [
      "ITI Welder or relevant trade experience",
      "Beam assembly and tack welding equipment",
      "Aligns web plates, flange plates and sections to fabrication drawings",
      "Maintains root gap, squareness and dimensional accuracy",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "machine-operator-across-india",
    title: "Machine Operator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Machine Shop",
    description:
      "Operate conventional and semi-automatic structural fabrication machines.",
    requirements: [
      "ITI or machine operation training",
      "Shearing, bandsaw, radial drilling, hydraulic press, rolling, punching or edge milling machines",
      "Sets tools, dies, fixtures and machine parameters",
      "Dimensional checks, daily pre-use checks and machine safety",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "industrial-painter-across-india",
    title: "Painter",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Surface Coating",
    description:
      "Apply specified protective coating systems to fabricated structural steel components.",
    requirements: [
      "Industrial painting trade experience",
      "Airless spray, conventional spray, brush and roller application",
      "Mixes primer, intermediate and finish coats in specified proportions",
      "Wet and dry film thickness (WFT/DFT) measurement",
      "Safe handling of paints and solvents",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "blaster-across-india",
    title: "Blaster",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Surface Preparation",
    description:
      "Prepare structural steel surfaces by abrasive or shot blasting to the specified cleanliness and profile.",
    requirements: [
      "Industrial blasting trade experience",
      "Abrasive blasting or automatic shot blasting equipment",
      "Surface preparation grades such as Sa 2, Sa 2½ and Sa 3",
      "Correct use of respiratory and blasting protection",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "electrician-across-india",
    title: "Electrician",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Electrical Maintenance",
    description:
      "Carry out preventive and breakdown electrical maintenance of fabrication plant equipment.",
    requirements: [
      "ITI Electrician or applicable authorization",
      "Motors, starters, contactors, relays, control panels and VFDs",
      "Fault finding on CNC machines, welding machines, cranes and compressors",
      "Reads electrical drawings and uses test instruments; knowledge of PLC and SCADA",
      "Follows electrical isolation, LOTO and permit procedures",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "maintenance-fitter-across-india",
    title: "Maintenance Fitter",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Mechanical Maintenance",
    description:
      "Carry out preventive maintenance and breakdown repairs on fabrication machinery and associated equipment.",
    requirements: [
      "ITI Fitter or Mechanical trade",
      "Bearings, shafts, gears, couplings, chains and drive systems",
      "Alignment, levelling, lubrication and part replacement",
      "Hydraulic and pneumatic fault attendance",
      "Follows isolation and LOTO procedures",
    ],
    applyEmail: "admin@aquafacility.com",
  },
  {
    slug: "crane-operator-across-india",
    title: "Crane Operator",
    category: "Technical",
    company: "Aqua Facility Services Pvt. Ltd.",
    location: ACROSS_INDIA,
    employmentType: "Full-time",
    experience: "2–3 years",
    skill: "Material Handling",
    description:
      "Operate EOT and overhead cranes for safe movement of structural steel and fabricated components.",
    requirements: [
      "Crane operation training and competency certification",
      "EOT crane operation by pendant, remote or cabin controls",
      "Pre-use checks of hooks, ropes, brakes, limit switches and emergency stop",
      "Works to rigger signals and within safe working load",
    ],
    applyEmail: "admin@aquafacility.com",
  },
];

export const getJob = (slug: string) => jobs.find((j) => j.slug === slug);

/** The headline vacancy pinned above the board, if any role is flagged. */
export const getFeaturedJob = (list: JobContent[] = jobs) =>
  list.find((j) => j.featured);

/**
 * Employee development — the stages a person actually passes through at Aqua,
 * described as process rather than as benefits copy. Nothing here asserts an
 * outcome that is not part of the documented deployment process.
 */
export const employeeDevelopment = [
  {
    stage: "Induction",
    title: "Trained before the first shift",
    body: "Safety orientation, site induction and role briefing happen before deployment, so nobody learns the standard on the job.",
  },
  {
    stage: "Skilling",
    title: "Equipment and method training",
    body: "Mechanised equipment, chemical handling and standard work methods are taught and re-certified rather than assumed from prior experience.",
  },
  {
    stage: "Supervision",
    title: "A named supervisor and a review cadence",
    body: "Every site carries a supervision layer with an escalation route, so performance is discussed regularly instead of only at incident time.",
  },
  {
    stage: "Progression",
    title: "Associate to supervisor to site lead",
    body: "Supervisory and site-management roles are filled from within wherever the skill and record support it, across every group company.",
  },
  {
    stage: "Documentation",
    title: "Employment on record",
    body: "Onboarding, attendance, payroll and statutory documentation are maintained through the process, not assembled at audit time.",
  },
  {
    stage: "Recognition",
    title: "An employer brand that is assessed",
    body: "Aqua's people practices were assessed externally for The Gujarat State Best Employer Brand Awards 2026.",
  },
];
