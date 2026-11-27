/**
 * All website copy lives here. Edit text in this file and the site updates.
 * Placeholders in [SQUARE BRACKETS] must be replaced before going live.
 */

export type PillarId = "systems" | "data" | "automation" | "governance";
export type IconName =
  | "systems"
  | "data"
  | "automation"
  | "governance"
  | "process"
  | "apps"
  | "integration"
  | "workplace"
  | "bi"
  | "managed"
  | "aviation"
  | "logistics"
  | "manpower"
  | "facilities"
  | "manufacturing"
  | "sme"
  | "power"
  | "fabric"
  | "m365"
  | "azure";

export const site = {
  name: "One Solutions",
  // Set NEXT_PUBLIC_SITE_URL to your domain. On Vercel the production URL is used automatically.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  tagline: "Microsoft technology consulting and business transformation",
  description:
    "One Solutions is an independent Microsoft technology consulting and business transformation practice in Dubai, UAE. Enterprise systems, operational intelligence, data engineering and intelligent automation.",
  location: { city: "Dubai", country: "UAE", countryCode: "AE" },
  contact: {
    email: "[EMAIL]",
    phone: "[PHONE]",
    whatsapp: "[WHATSAPP NUMBER]", // digits only with country code, e.g. 9715XXXXXXXX
  },
  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const hero = {
  eyebrow: "Microsoft technology consulting · Dubai, UAE",
  headline: "One partner for your entire business transformation.",
  sub: "Microsoft technology consulting specialising in enterprise systems, operational intelligence, data engineering and intelligent automation.",
  primaryCta: { label: "Book a consultation", href: "/contact" },
  secondaryCta: { label: "Explore services", href: "/services" },
};

export const problem = {
  eyebrow: "The problem",
  heading: "Too many businesses still run on spreadsheets, inboxes and paper.",
  body: [
    "Critical operations live in Excel files, email threads and paper forms. Data is copied by hand. Approvals wait in inboxes. Reports take days and are out of date when they land.",
    "We replace that with connected systems, automated workflows and one trusted source of data.",
  ],
  manual: ["Excel trackers", "Email approvals", "Paper checklists", "Manual reports", "Copy-paste data"],
  automated: ["One business app", "Automated approvals", "Digital forms", "Live dashboards", "Integrated data"],
};

export const pillars: {
  id: PillarId;
  title: string;
  summary: string;
  detail: string;
  icon: IconName;
}[] = [
  {
    id: "systems",
    title: "Business Systems",
    summary: "Design and implement integrated business applications and operational systems.",
    detail: "Custom apps, workforce and operations systems, integrations and digital workplace solutions built on the Microsoft stack.",
    icon: "systems",
  },
  {
    id: "data",
    title: "Data & Intelligence",
    summary: "Build trusted data platforms, analytics infrastructure and management intelligence.",
    detail: "Data engineering, lakehouse and warehouse platforms, KPIs and executive dashboards your leaders can trust.",
    icon: "data",
  },
  {
    id: "automation",
    title: "Automation & AI",
    summary: "Eliminate manual processes and introduce intelligent business workflows.",
    detail: "Approval flows, document processing, reconciliation and AI agents that remove repetitive work.",
    icon: "automation",
  },
  {
    id: "governance",
    title: "Governance & Managed Services",
    summary: "Ensure security, reliability, continuous improvement and long-term platform management.",
    detail: "Platform governance, security, monitoring and ongoing support plans that keep your systems healthy.",
    icon: "governance",
  },
];

export const howWeWork = {
  eyebrow: "How we work",
  heading: "From diagnosis to long-term care.",
  steps: [
    {
      n: "01",
      title: "Consulting",
      body: "Understand the business, diagnose problems and design the solution.",
    },
    {
      n: "02",
      title: "Implementation",
      body: "Build and integrate the solution.",
    },
    {
      n: "03",
      title: "Managed services",
      body: "Monitor, maintain, govern and continuously improve it.",
    },
  ],
};

export const technology = {
  eyebrow: "Technology portfolio",
  heading: "Deep expertise across four Microsoft ecosystems.",
  note: "One Solutions is an independent consultancy. Product names are trademarks of their owners.",
  tiles: [
    {
      title: "Power Platform",
      icon: "power" as IconName,
      body: "Applications, workflows and business automation.",
      tools: ["Power Apps", "Power Automate", "Power BI", "Copilot Studio"],
    },
    {
      title: "Microsoft Fabric",
      icon: "fabric" as IconName,
      body: "Data engineering, analytics and enterprise data platform.",
      tools: ["OneLake", "Data Factory", "Lakehouse", "Warehouse"],
    },
    {
      title: "Microsoft 365",
      icon: "m365" as IconName,
      body: "Collaboration, productivity and document management.",
      tools: ["SharePoint", "Teams", "Excel", "Outlook", "OneDrive"],
    },
    {
      title: "Microsoft Azure",
      icon: "azure" as IconName,
      body: "Cloud infrastructure, integration and enterprise services.",
      tools: ["Azure SQL", "APIs", "Azure services", "Identity"],
    },
  ],
};

export type Industry = {
  slug: string;
  title: string;
  focus: string;
  icon: IconName;
  intro: string;
  problems: string[];
  solutions: string[];
};

export const industries: Industry[] = [
  {
    slug: "aviation",
    title: "Aviation",
    focus: "Ground operations, workforce and SLA intelligence",
    icon: "aviation",
    intro: "Ground handling runs on tight turnarounds and strict SLAs. Every minute and every shift counts.",
    problems: [
      "Shift rosters and attendance tracked in spreadsheets",
      "SLA performance reported days after the fact",
      "Paper checklists for ground and ramp tasks",
      "Data spread across airline, handler and HR systems",
    ],
    solutions: [
      "Workforce management and attendance systems",
      "SLA and performance monitoring dashboards",
      "Digital checklists and document management",
      "Integrated operational data in one platform",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    focus: "Cargo, inventory and operational control",
    icon: "logistics",
    intro: "Cargo and warehouse teams need real-time visibility, not end-of-day reports.",
    problems: [
      "Cargo and shipment status tracked by email",
      "Inventory counts that never match the system",
      "Manual reconciliation of billing and volumes",
      "No single view of operational performance",
    ],
    solutions: [
      "Inventory and procurement management apps",
      "Automated reconciliation workflows",
      "Operational performance dashboards",
      "ERP and finance system integration",
    ],
  },
  {
    slug: "manpower",
    title: "Manpower",
    focus: "Workforce lifecycle, attendance and deployment",
    icon: "manpower",
    intro: "Manpower companies manage thousands of workers across many client sites. Manual processes do not scale.",
    problems: [
      "Employee documents and visas tracked in Excel",
      "Attendance collected on paper from each site",
      "Slow payroll inputs and frequent errors",
      "Little insight into deployment and margins",
    ],
    solutions: [
      "Employee lifecycle management systems",
      "Attendance and payroll management workflows",
      "Workforce analytics and profitability analysis",
      "Document expiry alerts and approval automation",
    ],
  },
  {
    slug: "facilities-management",
    title: "Facilities Management",
    focus: "Workforce, maintenance and service management",
    icon: "facilities",
    intro: "FM teams juggle service requests, maintenance plans and staff across many buildings.",
    problems: [
      "Service requests lost in calls and emails",
      "Planned maintenance tracked on spreadsheets",
      "Inspection reports on paper",
      "Hard to prove SLA compliance to clients",
    ],
    solutions: [
      "CRM and service request systems",
      "Digital inspection forms and checklists",
      "SLA and KPI dashboards for each contract",
      "Notification and escalation automation",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    focus: "Production, inventory and quality analytics",
    icon: "manufacturing",
    intro: "Production data is valuable only when it reaches decision makers fast.",
    problems: [
      "Production figures keyed in by hand",
      "Quality issues found too late",
      "Inventory and procurement out of sync",
      "Reports built manually every week",
    ],
    solutions: [
      "Production and quality analytics in Power BI",
      "Inventory and procurement applications",
      "Data pipelines from plant and ERP systems",
      "Exception and variance monitoring",
    ],
  },
  {
    slug: "general-smes",
    title: "General SMEs",
    focus: "Finance, HR, procurement and business workflows",
    icon: "sme",
    intro: "Growing businesses need enterprise-grade processes without enterprise-grade complexity.",
    problems: [
      "Approvals by email and WhatsApp",
      "HR and finance records in separate files",
      "No clear view of business performance",
      "Microsoft 365 licences paid for but underused",
    ],
    solutions: [
      "Multi-level approval automation",
      "HR, finance and procurement workflows",
      "Executive management dashboards",
      "SharePoint, Teams and Microsoft 365 solutions",
    ],
  },
];

export type Service = {
  id: string;
  n: number;
  title: string;
  label?: string;
  pillar: PillarId;
  icon: IconName;
  intro: string;
  items: string[];
  technology?: string;
  highlight?: boolean;
};

export const services: Service[] = [
  {
    id: "business-process",
    n: 1,
    title: "Business Process & Digital Transformation",
    label: "Strategic consulting",
    pillar: "systems",
    icon: "process",
    intro:
      "We map how your business really works today and design how it should work tomorrow. Every technology decision starts from a clear, agreed process.",
    items: [
      "Business process analysis (AS-IS / TO-BE)",
      "Business process re-engineering",
      "Digital transformation strategy",
      "Operational workflow standardization",
      "Business requirements analysis",
      "Process mapping and documentation (BPMN / Visio)",
      "Digital operating model design",
      "Operational efficiency assessment",
    ],
  },
  {
    id: "business-applications",
    n: 2,
    title: "Business Applications & Systems Development",
    pillar: "systems",
    icon: "apps",
    intro:
      "We build business applications that fit your operations, not the other way round. Your teams get one place to capture, approve and track their work.",
    items: [
      "Custom business application development",
      "Workforce management systems",
      "Employee lifecycle management",
      "Attendance and payroll management workflows",
      "Inventory and procurement management",
      "Operations management systems",
      "Document and checklist management",
      "CRM and service request systems",
      "Approval and compliance management systems",
    ],
    technology: "Power Apps, Dataverse, SharePoint, Microsoft 365",
  },
  {
    id: "workflow-automation",
    n: 3,
    title: "Workflow Automation & AI Solutions",
    pillar: "automation",
    icon: "automation",
    intro:
      "We remove repetitive manual work with reliable automated workflows. Where it adds value, we bring in AI to read documents, validate data and assist your teams.",
    items: [
      "Business process automation",
      "Multi-level approval automation",
      "Email and notification automation",
      "Document processing automation",
      "Data extraction and validation",
      "Automated reconciliation",
      "AI-assisted business workflows",
      "Intelligent document processing",
      "Microsoft Copilot integration",
      "AI agents for business processes",
    ],
    technology: "Power Automate, Copilot Studio, AI Builder, Microsoft 365",
  },
  {
    id: "data-engineering",
    n: 4,
    title: "Data Engineering & Analytics",
    label: "Core specialization",
    pillar: "data",
    icon: "data",
    highlight: true,
    intro:
      "Data engineering is our core specialization. We build the pipelines, models and platforms that turn scattered data into one trusted foundation for decisions.",
    items: [
      "Enterprise data architecture",
      "Data integration and engineering",
      "ETL / ELT pipeline development",
      "Data warehouse and lakehouse solutions",
      "Data modelling",
      "Data transformation",
      "SQL database solutions",
      "Data quality and validation frameworks",
      "Master data management",
      "Enterprise data governance",
    ],
    technology: "Microsoft Fabric, SQL, Power Query, OneLake, Data Factory",
  },
  {
    id: "business-intelligence",
    n: 5,
    title: "Business Intelligence & Decision Intelligence",
    pillar: "data",
    icon: "bi",
    intro:
      "We give leaders the numbers they need, when they need them. Dashboards, KPIs and automated reports replace manual spreadsheets and guesswork.",
    items: [
      "Executive management dashboards",
      "Operational performance dashboards",
      "Financial analytics",
      "Workforce analytics",
      "KPI development and standardization",
      "SLA and performance monitoring",
      "Profitability analysis",
      "Predictive analytics",
      "Forecasting and trend analysis",
      "Automated management reporting",
      "Exception and variance monitoring",
    ],
    technology: "Power BI, Microsoft Fabric, DAX, SQL",
  },
  {
    id: "enterprise-integration",
    n: 6,
    title: "Enterprise Integration & Architecture",
    pillar: "systems",
    icon: "integration",
    intro:
      "We connect the systems you already own so data flows without re-keying. The result is a clean architecture with a single source of truth.",
    items: [
      "ERP integration",
      "HRMS integration",
      "Finance system integration",
      "API integration",
      "Microsoft 365 ecosystem integration",
      "Cross-platform data synchronization",
      "Enterprise application architecture",
      "Centralized data architecture",
      "Single source of truth implementation",
    ],
  },
  {
    id: "digital-workplace",
    n: 7,
    title: "Microsoft 365 & Digital Workplace Solutions",
    pillar: "systems",
    icon: "workplace",
    intro:
      "We turn Microsoft 365 into a real digital workplace. Documents, knowledge and collaboration become organized, searchable and governed.",
    items: [
      "SharePoint intranet development",
      "SharePoint document management",
      "Microsoft Teams collaboration solutions",
      "Digital forms and business portals",
      "Document lifecycle management",
      "Knowledge management systems",
      "SOP and policy management",
      "Microsoft 365 workflow integration",
    ],
  },
  {
    id: "governance-security",
    n: 8,
    title: "Enterprise Governance, Security & Compliance",
    pillar: "governance",
    icon: "governance",
    intro:
      "We put the right controls around your platforms so they stay secure as they grow. Clear governance lets you scale with confidence.",
    items: [
      "Power Platform governance",
      "Environment management",
      "Role-based access control",
      "Data access governance",
      "Application lifecycle management (ALM)",
      "Development and deployment governance",
      "Audit trail implementation",
      "Data retention frameworks",
      "Security and compliance assessment",
      "Platform monitoring and optimization",
    ],
  },
  {
    id: "managed-services",
    n: 9,
    title: "Managed Services & Continuous Improvement",
    label: "Recurring support plans",
    pillar: "governance",
    icon: "managed",
    intro:
      "We stay with you after go-live. Our support plans keep your apps, workflows and data platforms running, and improving, month after month.",
    items: [
      "Power Platform administration",
      "Power BI and Fabric support",
      "Application maintenance",
      "Workflow monitoring",
      "Data pipeline monitoring",
      "Dashboard maintenance",
      "Performance optimization",
      "Governance reviews",
      "Technical support",
      "Monthly operational intelligence reviews",
      "Continuous process improvement",
    ],
  },
];

export const cta = {
  heading: "Let's automate what slows you down.",
  body: "Tell us about your operations. We will show you where the time goes and how to get it back.",
  button: { label: "Start the conversation", href: "/contact" },
};

export const about = {
  eyebrow: "About One Solutions",
  positioning:
    "An independent Microsoft technology consulting and business transformation practice specializing in enterprise systems, operational intelligence, data engineering and intelligent automation.",
  story: [
    "One Solutions was built from the operations floor, not the boardroom. Our background is in real operations in Dubai: aviation ground services, cargo and manpower supply.",
    "We have seen how much time is lost to spreadsheets, paper forms and email approvals. We have also seen what changes when the right systems and data are in place.",
    "That experience shapes how we work. We start with the process and the people, then choose the technology. Every solution must make daily operations simpler.",
  ],
  mission:
    "To give every business, large or small, connected systems, trusted data and intelligent automation, so their people can focus on work that matters.",
  values: [
    { title: "Operations first", body: "We solve real operational problems, not technology for its own sake." },
    { title: "Honest advice", body: "As an independent practice, we recommend what is right for you." },
    { title: "Built to last", body: "Governed, documented and supported solutions that grow with you." },
    { title: "Simple by design", body: "If your team cannot use it easily, it is not finished." },
  ],
  founder: {
    name: "[FOUNDER NAME]",
    role: "Founder",
    photo: "[FOUNDER PHOTO]",
    bio: "[FOUNDER BIO — short paragraph about the founder's operations and technology background.]",
  },
};

export const contactPage = {
  heading: "Book a consultation.",
  sub: "Tell us a little about your business. We will get back to you shortly.",
  successTitle: "Message received.",
  successBody: "Thank you. We will be in touch shortly.",
};
