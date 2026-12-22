import type { JobContent } from "./types";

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
  "Technical & Supervisory",
  "Workforce",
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
    category: "Technical & Supervisory",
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
