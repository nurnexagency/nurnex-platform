export type HomeLocale = "en" | "az" | "ru" | "tr" | "ar" | "de" | "es";

export type ServiceCardId =
  | "discovery"
  | "powerbi-exec"
  | "workflow"
  | "powerbi-rescue"
  | "coe"
  | "azure-pipelines"
  | "databricks"
  | "snowflake"
  | "ingestion"
  | "copilot"
  | "power-apps"
  | "training"
  | "retainer"
  | "ml"
  | "applied-ai"
  | "legacy"
  | "website"
  | "mobile";

export const SERVICE_CARD_IDS: ServiceCardId[] = [
  "discovery",
  "powerbi-exec",
  "workflow",
  "powerbi-rescue",
  "coe",
  "azure-pipelines",
  "databricks",
  "snowflake",
  "ingestion",
  "copilot",
  "power-apps",
  "training",
  "retainer",
  "ml",
  "applied-ai",
  "legacy",
  "website",
  "mobile",
];

export type ServiceCardDict = {
  name: string;
  shortDesc: string;
  fullDesc: string;
  includes: string[];
  forWhom: string;
  timeline: string;
};

export type HomeDict = {
  common: {
    motto: string;
    learnMore: string;
    built: string;
    liveProduct: string;
    confidential: string;
    ongoingSupport: string;
    seeDetails: string;
    partnerPortal: string;
  };
  about: {
    eyebrow: string;
    title: string;
    stats: { value: string; label: string }[];
    values: { title: string; desc: string }[];
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    liveProduct: string;
    built: string;
    ongoingSupport: string;
    confidential: string;
    referenceNda: string;
    projects: {
      client: string;
      category: string;
      title: string;
      description: string;
      stack: string[];
      support: string[];
      links: { label: string }[];
      note?: string;
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    intro: string;
    seeDetails: string;
    collapse: string;
    governanceTitle: string;
    governance: { name: string; desc: string }[];
    ctaBody: string;
    cta: string;
    phases: {
      num: string;
      tag: string;
      title: string;
      summary: string;
      details: string[];
    }[];
  };
  ambassador: {
    eyebrow: string;
    title: string;
    body: string;
    roles: { title: string; desc: string }[];
    perks: string[];
    regionsLabel: string;
    regions: string[];
    form: {
      applyTitle: string;
      applyIntro: string;
      fullName: string;
      email: string;
      phone: string;
      country: string;
      city: string;
      languages: string;
      languagesPlaceholder: string;
      linkedin: string;
      linkedinPlaceholder: string;
      background: string;
      backgroundPlaceholder: string;
      source: string;
      consentBefore: string;
      consentLink: string;
      consentAfter: string;
      submit: string;
      sending: string;
    };
    successTitle: string;
    successBody: string;
    errorBefore: string;
    errorAfter: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    items: string[];
  };
  map: {
    eyebrow: string;
    title: string;
    cities: { name: string; region: string; coverage: string }[];
  };
  servicesUi: {
    learnMore: string;
    includesLabel: string;
    forWhomLabel: string;
    timelineLabel: string;
    closeLabel: string;
  };
  serviceCards: Record<ServiceCardId, ServiceCardDict>;
};

const en: HomeDict = {
  common: {
    motto: "Find your true north.",
    learnMore: "Learn More →",
    built: "Built",
    liveProduct: "Live Product",
    confidential: "Confidential",
    ongoingSupport: "Ongoing Microsoft Support",
    seeDetails: "See details",
    partnerPortal: "Partner Portal"
  },
  about: {
    eyebrow: "Our Edge",
    title: "Why Nurnex",
    stats: [
      {
        value: "5",
        label: "Regional Hubs"
      },
      {
        value: "15",
        label: "Service Lines"
      },
      {
        value: "5",
        label: "Industries Served"
      },
      {
        value: "1",
        label: "USA Headquarters"
      }
    ],
    values: [
      {
        title: "Enterprise Architecture",
        desc: "US enterprise-grade delivery quality — governed data models, proper security, and scalable foundations — without Big-4 overhead."
      },
      {
        title: "Microsoft, AI + Digital Products",
        desc: "Power BI, Power Platform, Azure, AI and machine learning, and legacy modernization — plus websites and iOS & Android apps when you need the full stack."
      },
      {
        title: "Cross-Border Delivery",
        desc: "Headquartered in the USA with hubs across Europe, the Middle East, and Western Asia — we deliver where your business operates."
      },
      {
        title: "Fixed-Price Clarity",
        desc: "Every engagement starts with a Discovery Sprint. You get a clear scope, fixed price, and no surprises — before any major build begins."
      },
      {
        title: "Supervised Quality",
        desc: "Senior-led architecture with review gates at every stage. Your solutions are built to last, not patched together by juniors."
      },
      {
        title: "Enablement Focus",
        desc: "We don't just build — we train your team so solutions stick after we leave. Knowledge transfer is part of every engagement."
      }
    ]
  },
  work: {
    eyebrow: "Selected Work",
    title: "Selected Digital Products & Microsoft Delivery",
    intro: "Live product websites and iOS apps we shipped, plus anonymized Microsoft analytics and automation delivery. Android / Google Play builds are available on request alongside iOS.",
    liveProduct: "Live Product",
    built: "Built",
    ongoingSupport: "Ongoing Microsoft Support",
    confidential: "Confidential",
    referenceNda: "Reference available under NDA on request.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Education · STEM",
        title: "Website + iOS App + Microsoft Support",
        description: "End-to-end digital product delivery for a robotics and coding academy: a production website for programs and enrollment, plus a mobile app on the App Store for applications, billing, and family workflows.",
        stack: [
          "Website",
          "iOS App",
          "Enrollment",
          "Stripe Billing",
          "Firebase"
        ],
        support: [
          "Workflow & Approval Automation",
          "Power BI Executive Dashboards"
        ],
        links: [
          {
            label: "Live Website"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Education · Chess",
        title: "iOS Training App + Ongoing Analytics Support",
        description: "A family-safe chess training app for young players — puzzles, memory drills, session tracking, and academy enrollment flows — published on the App Store and backed by Microsoft analytics and automation support.",
        stack: [
          "iOS App",
          "Training Modules",
          "Local Progress",
          "Enrollment"
        ],
        support: [
          "Workflow & Approval Automation",
          "Power BI Executive Dashboards"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "AI · OCR",
        title: "Product Website",
        description: "Live product website for Voiceido — OCR AI that helps people capture, read, and understand information around them. From capture to intelligent analysis, with clear paths to add the Chrome extension and download for Mac, and privacy-first positioning for what stays on-device.",
        stack: [
          "Website",
          "Product Positioning",
          "Chrome CTA",
          "Mac Download"
        ],
        support: [],
        links: [
          {
            label: "Live Website"
          }
        ]
      },
      {
        client: "Regional Operations Client",
        category: "Microsoft · Analytics",
        title: "Power BI Executive Suite + Approval Automation",
        description: "Anonymized engagement for a multi-entity operations team: governed Power BI executive dashboards replaced spreadsheet reporting, with Power Automate approval workflows and documented handoff so leadership trusts a single source of truth.",
        stack: [
          "Power BI",
          "Data Modeling",
          "Row-Level Security",
          "Power Automate"
        ],
        support: [
          "Managed Support Retainer",
          "Bi-Weekly Health Reviews"
        ],
        links: [],
        note: "Client name withheld under NDA. Outcomes: trusted monthly KPIs and audit-ready approval trails."
      }
    ]
  },
  process: {
    eyebrow: "Our Methodology",
    title: "How We Work",
    intro: "Every engagement follows a proven six-phase methodology — from first introduction through long-term support. You can start via a regional Ambassador or email us directly; both routes enter the same process. Click any phase for details.",
    seeDetails: "See details",
    collapse: "Collapse",
    governanceTitle: "Governance & Transparency Stack",
    governance: [
      {
        name: "Documentation",
        desc: "Written as We Build, Yours to Keep"
      },
      {
        name: "Project Board",
        desc: "Every Task & Change Tracked"
      },
      {
        name: "Bi-Weekly Reviews",
        desc: "Client Alignment Meetings"
      },
      {
        name: "Review Gates",
        desc: "QA-Controlled Deployments"
      }
    ],
    ctaBody: "Every deliverable, every decision, every line of documentation — yours to keep, regardless of engagement length.",
    cta: "Start With a Discovery Call",
    phases: [
      {
        num: "01",
        tag: "INITIATION",
        title: "Ambassador or Direct Intake",
        summary: "Start with a Nurnex Ambassador in your region — or email us directly. Both paths lead to the same discovery process.",
        details: [
          "Prefer a local partner? Your ambassador provides a confidential briefing on our capabilities and gathers context so the first technical call is already focused.",
          "Prefer to go direct? Email consulting@nurnex.com (or use Email Us to Schedule on this site) — we open the same Discovery Sprint path without an intermediary.",
          "Either way, you get a dedicated liaison through the engagement so communication stays clear between your team and ours."
        ]
      },
      {
        num: "02",
        tag: "DIAGNOSIS",
        title: "Discovery & Deep Dive",
        summary: "A structured first call to map your challenges — followed by a two-week preliminary discovery with temporary access to your environment.",
        details: [
          "The first call is diagnostic: we identify problems, pain points, and the gap between your current state and desired outcomes.",
          "Nurnex requests temporary, scoped access to relevant systems. Our team conducts a methodical assessment — no guesswork.",
          "Within two weeks, we deliver a comprehensive preliminary findings report covering technical debt, quick wins, and strategic opportunities."
        ]
      },
      {
        num: "03",
        tag: "PROPOSAL",
        title: "Full Offer & Architecture",
        summary: "We present a fixed-scope proposal: the complete picture, project timeline, team composition, tooling, and delivery methodology.",
        details: [
          "A formal proposal meeting covers the full solution architecture, milestones, deliverables, and the exact team members who will support your project.",
          "You see the complete picture: project timeline, bi-weekly client check-ins, escalation paths, and how we measure success at each stage.",
          "We outline how quality is governed: one project board for every task, comment, and change request, and documentation for every finding — fully transparent."
        ]
      },
      {
        num: "04",
        tag: "EXECUTION",
        title: "Build, Review, Deliver",
        summary: "A supervised delivery cycle with a dedicated Project Manager, QA Analyst, and bi-weekly client meetings — nothing ships without review gates.",
        details: [
          "Every project is led by a Project Manager who owns the schedule and a QA Analyst who controls every change before it reaches your environment.",
          "Bi-weekly meetings with your team ensure alignment. Your ambassador stays the direct bridge — no chasing emails or waiting for updates.",
          "All work is documented as we build. Every task, comment, and decision lives on the project board — creating a complete audit trail you own."
        ]
      },
      {
        num: "05",
        tag: "HANDOVER",
        title: "Complete Ownership Transfer",
        summary: "Everything we built, documented, and tracked becomes yours — a full project board and documentation, written as we build and handed over to you.",
        details: [
          "On completion, you receive the full documentation: architecture decisions, runbooks, configuration guides, and lessons learned.",
          "Your project board with every task, status change, comment, and resolution is handed over — a complete project history for audit or future reference.",
          "Knowledge transfer sessions ensure your internal team can operate, modify, and extend everything independently."
        ]
      },
      {
        num: "06",
        tag: "CONTINUITY",
        title: "Retainer & Long-Term Support",
        summary: "Choose ongoing managed support or on-call maintenance — your systems stay healthy, your documentation stays current, your team stays enabled.",
        details: [
          "Monthly retainer options give you dedicated support hours for enhancements, monitoring, and proactive health checks.",
          "On-call maintenance is available for organizations that prefer pay-per-incident flexibility — with priority SLA response times.",
          "Whether short-term or long-term, every client retains full access to all documentation, configurations, and project artifacts — forever."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Partner With Us",
    title: "Become a Nurnex Ambassador",
    body: "Well connected in your country? Represent Nurnex locally, open doors for organizations that need our services, and be the bridge between them and our team.",
    roles: [
      {
        title: "Represent Nurnex",
        desc: "Be our trusted local face in your country — with businesses, schools, and public-sector organizations."
      },
      {
        title: "Open the Right Doors",
        desc: "Introduce organizations that need dashboards, automation, websites, or apps, and set up the first meeting."
      },
      {
        title: "Be the Bridge",
        desc: "Join key meetings, translate when needed, and keep communication flowing between clients and our team."
      },
      {
        title: "Bring Client Wishes to Us",
        desc: "Pass on questions, concerns, and new requests so every client relationship keeps moving forward."
      }
    ],
    perks: [
      "Paid for your client work, plus bonuses for new clients you bring",
      "No fees, no daily hours, no sales targets",
      "Our team handles all technical work, proposals, and pricing",
      "Onboarding, catalogue, and message templates provided"
    ],
    regionsLabel: "Currently welcoming",
    regions: [
      "UAE & GCC",
      "Azerbaijan",
      "Turkey",
      "Poland & EU",
      "Central Asia"
    ],
    form: {
      applyTitle: "Apply to join",
      applyIntro: "Tell us about yourself. We'll follow up with the full program details.",
      fullName: "Full name",
      email: "Email",
      phone: "Phone / WhatsApp",
      country: "Country",
      city: "City",
      languages: "Languages",
      languagesPlaceholder: "e.g. English, Arabic",
      linkedin: "LinkedIn profile",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Your background and the organizations you know",
      backgroundPlaceholder: "Your experience, industries, and the kinds of companies or institutions in your network.",
      source: "How did you hear about us?",
      consentBefore: "I agree that Nurnex may contact me about the Ambassador Program, as described in the",
      consentLink: "Privacy Policy",
      consentAfter: ".",
      submit: "Submit Application",
      sending: "Sending…"
    },
    successTitle: "Application received",
    successBody: "Thank you. We review every application personally and will reply by email within a few working days.",
    errorBefore: "Something went wrong. Please try again, or email us at",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Sector Expertise",
    title: "Industries We Serve",
    items: [
      "Financial Services",
      "Healthcare",
      "Education",
      "Logistics",
      "Government"
    ]
  },
  map: {
    eyebrow: "Global Presence",
    title: "Where We Operate",
    cities: [
      {
        name: "Boston",
        region: "USA Headquarters",
        coverage: "Americas & global operations"
      },
      {
        name: "Warsaw",
        region: "Europe Hub",
        coverage: "EU & Northern Europe"
      },
      {
        name: "Istanbul",
        region: "Turkey Hub",
        coverage: "Turkey, Balkans & Eastern Mediterranean"
      },
      {
        name: "Baku",
        region: "Western Asia Hub",
        coverage: "Caucasus & Central Asia"
      },
      {
        name: "Dubai",
        region: "Middle East Hub",
        coverage: "GCC & MENA region"
      }
    ]
  },
  servicesUi: {
    learnMore: "Learn More →",
    includesLabel: "What's Included",
    forWhomLabel: "Who It's For",
    timelineLabel: "Typical Timeline",
    closeLabel: "Close",
  },
  serviceCards: {
    discovery: {
      name: "Discovery & Roadmap Sprint",
      shortDesc: "Rapid assessment of your data landscape with a prioritized transformation roadmap.",
      fullDesc: "A focused 1-week engagement where we assess your current Microsoft environment, interview key stakeholders, and deliver a prioritized roadmap with architecture recommendations and a fixed-price quote for implementation.\n\nWe dig into your existing M365 tenant, data sources, and application landscape to identify the highest-ROI opportunities. You walk away with a clear, actionable plan — not a 100-page report that gathers dust.",
      includes: [
        "Stakeholder interviews",
        "M365 / data / apps assessment",
        "Prioritized use-case backlog ranked by ROI",
        "Architecture and licensing sketch",
        "90-day implementation roadmap"
      ],
      forWhom: "CTOs, IT Directors, Digital Transformation leads",
      timeline: "1–2 weeks"
    },
    "powerbi-exec": {
      name: "Power BI Executive Dashboards",
      shortDesc: "Real-time analytics and KPI dashboards that drive executive decision-making.",
      fullDesc: "Replace scattered Excel reports with a single source of truth. We design and build governed Power BI dashboards that leadership actually trusts — with proper data modeling, security, and automated refresh.\n\nFrom KPI discovery through to production deployment, we build dashboards that answer real business questions and update automatically so you never have to chase numbers again.",
      includes: [
        "KPI discovery workshop",
        "Semantic data model",
        "3–8+ dashboard pages",
        "Row-level security",
        "Automated refresh",
        "Documentation and handoff training"
      ],
      forWhom: "CFOs, COOs, department heads, BI managers",
      timeline: "3–12 weeks depending on scope"
    },
    workflow: {
      name: "Workflow & Approval Automation",
      shortDesc: "Power Automate flows that eliminate manual processes and accelerate approvals.",
      fullDesc: "Eliminate email-chain approvals and manual tracking. We map your processes and build automated workflows with full audit trails, notifications, and SLA tracking using Power Automate and Dataverse.\n\nWhether it's expense approvals, onboarding workflows, or procurement chains, we replace manual handoffs with reliable, auditable automation that your compliance team will love.",
      includes: [
        "Process mapping",
        "Automated approval flows",
        "SharePoint / Dataverse integration",
        "Notifications and SLA tracking",
        "Admin documentation"
      ],
      forWhom: "Operations, HR, Finance, IT departments",
      timeline: "2–12 weeks depending on complexity"
    },
    "powerbi-rescue": {
      name: "Power BI / Excel Rescue",
      shortDesc: "Fix broken reports, optimize slow models, and migrate legacy Excel workflows.",
      fullDesc: "Your existing reports are slow, broken, or nobody trusts the numbers. We diagnose the root cause, refactor the data model, optimize DAX, fix refresh issues, and hand back a performant, documented solution.\n\nWe've rescued dashboards that took 45 minutes to refresh and turned them into sub-minute experiences. If your team has lost faith in the data, we restore it.",
      includes: [
        "Performance diagnosis",
        "Model and DAX refactoring",
        "Refresh optimization",
        "Usage documentation"
      ],
      forWhom: "Teams with broken or slow existing Power BI / massive Excel",
      timeline: "1–5 weeks"
    },
    coe: {
      name: "Power Platform CoE & Governance",
      shortDesc: "Center of Excellence setup with DLP policies, environment strategy, and monitoring.",
      fullDesc: "Prevent shadow IT chaos. We design and implement a Center of Excellence framework so your organization can scale Power Platform adoption safely — with proper environments, security policies, and citizen-developer guardrails.\n\nFrom DLP policies to ALM pipelines, we put the scaffolding in place that lets innovation happen without exposing your organization to risk.",
      includes: [
        "Environment strategy",
        "DLP policies",
        "ALM / pipeline setup",
        "Monitoring dashboards",
        "Citizen-developer policy",
        "Admin training"
      ],
      forWhom: "CIOs, IT governance, regulated industries",
      timeline: "4–14 weeks"
    },
    "azure-pipelines": {
      name: "Azure Data Pipelines",
      shortDesc: "End-to-end data engineering on Azure: ingestion, transformation, and warehousing.",
      fullDesc: "Connect siloed data sources into a reliable, governed data platform. We build production-grade pipelines using Azure Data Factory, Synapse, or Fabric — with monitoring, CI/CD, and documentation.\n\nWhether you need a lakehouse, a star-schema warehouse, or a hybrid approach, we architect and deliver pipelines that run unattended and alert you before problems become outages.",
      includes: [
        "Pipeline architecture design",
        "ADF / Synapse / Fabric implementation",
        "Lakehouse / warehouse pattern",
        "Monitoring and alerting",
        "Basic CI/CD"
      ],
      forWhom: "Data engineering teams, IT departments",
      timeline: "6 weeks – 6 months"
    },
    databricks: {
      name: "Databricks Lakehouse Analytics",
      shortDesc: "Unified data engineering, analytics, and ML on Azure Databricks with Delta Lake.",
      fullDesc: "Combine data engineering, data science, and business analytics on a single, open platform. We design and implement Databricks lakehouses on Azure — with medallion architecture, Unity Catalog governance, and optimized Spark jobs that turn raw data into trusted insights.\n\nWhether you need batch pipelines, streaming analytics, or ML model training at scale, we architect solutions that grow with your data volumes and keep costs predictable.",
      includes: [
        "Lakehouse architecture design (Bronze / Silver / Gold)",
        "Delta Lake implementation",
        "Spark job development and optimization",
        "Unity Catalog governance and access control",
        "ML workflow setup with MLflow",
        "Cost management and cluster optimization"
      ],
      forWhom: "Data engineering teams, analytics organizations, companies with large data volumes",
      timeline: "6–20 weeks"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Scalable cloud data warehousing with near-zero maintenance and instant elasticity.",
      fullDesc: "Get a modern data warehouse that scales compute and storage independently, shares data securely across teams or partners, and requires almost no tuning. We design Snowflake environments with proper data modeling, automated ingestion via Snowpipe, and cost controls that prevent bill surprises.\n\nIdeal for organizations that want enterprise-grade analytics without the complexity of traditional database administration, or need to share governed datasets across business units and external partners.",
      includes: [
        "Snowflake architecture and environment setup",
        "Dimensional data modeling",
        "Snowpipe automated ingestion",
        "Data sharing and marketplace integration",
        "Role-based access and governance",
        "Cost optimization and resource monitoring"
      ],
      forWhom: "Analytics teams, multi-cloud organizations, companies needing scalable warehousing",
      timeline: "4–16 weeks"
    },
    ingestion: {
      name: "Data Ingestion & Integration",
      shortDesc: "Connect every data source into one governed platform with reliable ETL/ELT pipelines.",
      fullDesc: "Your data lives in dozens of places — SaaS applications, databases, APIs, flat files, and spreadsheets. We build automated ingestion pipelines that pull data from every source, apply quality checks, transform it into analysis-ready formats, and land it in your warehouse or lakehouse on schedule.\n\nEvery pipeline includes error handling, retry logic, data lineage tracking, and alerting so you know immediately when something needs attention — before downstream reports break.",
      includes: [
        "Source connectivity assessment and mapping",
        "ETL / ELT pipeline development",
        "Data quality checks and validation rules",
        "Orchestration and scheduling",
        "Error handling and alerting",
        "Data lineage and documentation"
      ],
      forWhom: "Data teams connecting SaaS, databases, APIs, files, and legacy sources",
      timeline: "4–12 weeks"
    },
    copilot: {
      name: "Copilot & AI Readiness",
      shortDesc: "Prepare your organization for Microsoft 365 Copilot with data hygiene and adoption.",
      fullDesc: "Before deploying Microsoft Copilot or AI Builder, we assess your security posture, data residency requirements, and organizational readiness — then design a safe pilot roadmap so AI delivers value without risk.\n\nWe help you navigate sensitivity labels, data residency for UAE/Saudi/EU regulations, and identify the pilot use-cases where Copilot will deliver the fastest, safest ROI.",
      includes: [
        "Security and data residency checklist",
        "Sensitivity label review",
        "Pilot use-case identification",
        "Copilot / AI Builder roadmap",
        "Implementation recommendations"
      ],
      forWhom: "Innovation teams, digital transformation leads, UAE/Saudi/EU-regulated firms",
      timeline: "2–8 weeks"
    },
    "power-apps": {
      name: "Custom Power Apps",
      shortDesc: "Bespoke canvas and model-driven apps tailored to your unique business processes.",
      fullDesc: "Replace spreadsheet-driven operations with purpose-built business applications. We design and develop Canvas or Model-driven apps with proper data architecture, role-based access, and mobile support.\n\nFrom intake forms to full-featured line-of-business apps, we build solutions that your team actually wants to use — with Dataverse under the hood for enterprise-grade reliability.",
      includes: [
        "App design and prototyping",
        "Canvas or Model-driven development",
        "Dataverse integration",
        "Role-based security",
        "Mobile optimization",
        "Admin documentation"
      ],
      forWhom: "Line-of-business managers, operations teams",
      timeline: "4–12 weeks"
    },
    training: {
      name: "Corporate Training",
      shortDesc: "Hands-on workshops for Power BI, Power Apps, and Power Automate for your team.",
      fullDesc: "Ensure your investment in Microsoft tools actually sticks. We deliver hands-on workshops for analysts, citizen developers, and executives — customized to your data and real business scenarios.\n\nNo generic slide decks. Every lab uses your actual data and business context so participants leave ready to apply what they learned on Monday morning.",
      includes: [
        "Customized curriculum",
        "Hands-on labs with your data",
        "Instructor-led sessions (virtual or on-site)",
        "Post-training reference materials"
      ],
      forWhom: "HR L&D, IT enablement teams",
      timeline: "1–5 days per cohort"
    },
    retainer: {
      name: "Managed Support Retainer",
      shortDesc: "Ongoing expert support with guaranteed response times and proactive monitoring.",
      fullDesc: "After go-live, keep your solutions healthy with ongoing monthly support. We handle enhancements, bug fixes, performance monitoring, and backlog grooming so your team can focus on the business.\n\nThink of it as having a senior Microsoft consultant on speed dial — without the overhead of a full-time hire. We proactively monitor, suggest improvements, and keep everything running smoothly.",
      includes: [
        "Monthly support hours",
        "Report enhancements",
        "Bug fixes",
        "Refresh monitoring",
        "Monthly health check",
        "Backlog grooming"
      ],
      forWhom: "Post-project clients",
      timeline: "Ongoing monthly"
    },
    ml: {
      name: "Machine Learning & Predictive Analytics",
      shortDesc: "Models that learn from your history to forecast demand, flag risk, and catch what people miss.",
      fullDesc: "Your data already holds the patterns that show what is likely to happen next. We turn those patterns into working prediction models — forecasting sales or enrollment, scoring churn and credit risk, detecting unusual transactions or operational issues — and surface the results where decisions are made, inside Power BI and your everyday apps.\n\nEvery model comes with plain-language explanations of what drives each prediction, accuracy tracking against real outcomes, and a retraining schedule, so the results stay trustworthy as your business changes.",
      includes: [
        "Use-case and data feasibility check",
        "Model training on Azure Machine Learning or Microsoft Fabric",
        "Forecasting, classification, and anomaly detection",
        "Explainable results in Power BI or your apps",
        "Accuracy monitoring and retraining schedule",
        "Model documentation and handover"
      ],
      forWhom: "Finance, operations, sales, and risk teams with at least a year of historical data",
      timeline: "6–14 weeks"
    },
    "applied-ai": {
      name: "Applied AI & Intelligent Automation",
      shortDesc: "Generative AI, document intelligence, and AI agents built into the way your teams already work.",
      fullDesc: "We put practical AI to work on the tasks that consume your team's day: reading invoices, contracts, and forms; answering questions from your own policies and documents; sorting incoming requests; and drafting replies for a person to approve. Solutions are built with Azure OpenAI, Azure AI services, AI Builder, and Copilot Studio inside your own Microsoft tenant, so your data stays yours.\n\nEvery solution keeps a human in the loop and launches with clear usage rules, cost controls, and ongoing quality checks — because an AI tool only creates value when people can trust what it produces.",
      includes: [
        "Document extraction for invoices, forms, and contracts",
        "Knowledge assistants grounded in your own content",
        "Custom AI agents with Copilot Studio",
        "Human review steps and approval rules",
        "AI usage policy, cost, and quality monitoring",
        "Integration with Power Automate, Teams, and SharePoint"
      ],
      forWhom: "Operations, finance, HR, legal, and customer-service teams handling high volumes of documents or requests",
      timeline: "4–12 weeks"
    },
    legacy: {
      name: "Legacy System Modernization",
      shortDesc: "Move aging databases, spreadsheets, and on-premise tools onto a secure, modern Microsoft platform.",
      fullDesc: "Old Access databases, macro-heavy spreadsheets, on-premise SharePoint, and in-house systems nobody dares to touch still run critical parts of many organizations. We map what those systems really do, keep the logic that works, and rebuild them on Power Platform, Azure, Dataverse, or Microsoft Fabric — with clean data, proper security, and current vendor support.\n\nThe move happens in planned stages with data checks and a parallel run, so daily operations never stop. Old tools are switched off only once the new system has proven itself, and your team is trained before the change.",
      includes: [
        "Inventory and assessment of current systems",
        "Target architecture and phased migration plan",
        "Data cleanup, migration, and reconciliation",
        "Rebuild on Power Platform, Azure, or Fabric",
        "Parallel run and go-live support",
        "Retirement plan for old systems and user training"
      ],
      forWhom: "Organizations relying on Access, legacy Excel/VBA, on-premise servers, or end-of-life applications",
      timeline: "8–24 weeks depending on scope"
    },
    website: {
      name: "Website & Web Application Development",
      shortDesc: "Modern, conversion-focused websites and web apps — designed, built, and launched end to end.",
      fullDesc: "We design and develop professional websites and web applications that look premium, load fast, and convert visitors into customers. From marketing sites to enrollment platforms, dashboards, and customer portals — we ship production-ready digital products.\n\nOur builds include responsive design, secure backends, payment integrations where needed, and documentation so your team can operate confidently after launch.",
      includes: [
        "UX / UI design and brand-aligned layouts",
        "Responsive website or web application development",
        "Secure backend, forms, and integrations",
        "CMS or admin workflows where required",
        "Performance, SEO foundations, and launch support",
        "Handover documentation and training"
      ],
      forWhom: "Businesses, academies, and organizations that need a polished digital presence or custom web product",
      timeline: "4–16 weeks depending on scope"
    },
    mobile: {
      name: "iOS & Android Mobile App Development",
      shortDesc: "iPhone, iPad, and Android apps — App Store live today; Android / Google Play available on request.",
      fullDesc: "We build mobile applications for iOS and Android that families and customers actually use — enrollment apps, training apps, client portals, and operational tools. Our shipped client work includes live iOS App Store products; Android and Google Play delivery is available as part of the same engagement when you need both platforms.\n\nApps can connect to your website, Firebase or secure backends, Stripe billing, messaging workflows, and analytics — so mobile becomes part of your business system, not a disconnected brochure.",
      includes: [
        "iOS (iPhone / iPad) development with App Store submission",
        "Android development & Google Play available on request",
        "Backend connectivity, auth, and secure data flows",
        "Payments, enrollment, or training features as needed",
        "Push notifications, App Clips, and platform features where relevant",
        "QA, launch support, and post-release maintenance options"
      ],
      forWhom: "Education providers, service businesses, and organizations needing mobile products alongside web",
      timeline: "6–20 weeks depending on platforms and features"
    }
  }
};

const az: HomeDict = {
  common: {
    motto: "Öz şimalınızı tapın.",
    learnMore: "Ətraflı →",
    built: "Qurulub",
    liveProduct: "Canlı məhsul",
    confidential: "Konfidensial",
    ongoingSupport: "Davamlı Microsoft dəstəyi",
    seeDetails: "Ətraflı bax",
    partnerPortal: "Tərəfdaş portalı"
  },
  about: {
    eyebrow: "Üstünlüyümüz",
    title: "Niyə Nurnex",
    stats: [
      {
        value: "5",
        label: "Regional hub"
      },
      {
        value: "15",
        label: "Xidmət xətti"
      },
      {
        value: "5",
        label: "Xidmət göstərilən sənaye"
      },
      {
        value: "1",
        label: "ABŞ baş qərargahı"
      }
    ],
    values: [
      {
        title: "Korporativ arxitektura",
        desc: "ABŞ korporativ səviyyəli çatdırılma keyfiyyəti — idarə olunan data modelləri, düzgün təhlükəsizlik və miqyaslana bilən əsaslar — Big-4 overhead-i olmadan."
      },
      {
        title: "Microsoft, AI + rəqəmsal məhsullar",
        desc: "Power BI, Power Platform, Azure, AI və maşın öyrənməsi, köhnə sistem modernizasiyası — tam stek lazım olanda vebsayt və iOS & Android tətbiqləri də."
      },
      {
        title: "Sərhəd-dən-kənar çatdırılma",
        desc: "ABŞ-da baş qərargah, Avropa, Yaxın Şərq və Qərbi Asiyada hub-lar — biznesinizin fəaliyyət göstərdiyi yerdə çatdırırıq."
      },
      {
        title: "Sabit qiymət aydınlığı",
        desc: "Hər əməkdaşlıq Kəşf Sprinti ilə başlayır. Əsas quruluşdan əvvəl aydın həcm, sabit qiymət və sürpriz yoxdur."
      },
      {
        title: "Nəzarətli keyfiyyət",
        desc: "Hər mərhələdə baxış qapıları ilə senior rəhbərli arxitektura. Həlləriniz müvəqqəti yamalar deyil, uzunömürlü qurulur."
      },
      {
        title: "Qabiliyyətartırma fokusu",
        desc: "Yalnız qurmuruq — komandanızı təlim edirik ki, getdikdən sonra da həllər qalsın. Bilik ötürülməsi hər əməkdaşlığın hissəsidir."
      }
    ]
  },
  work: {
    eyebrow: "Seçilmiş işlər",
    title: "Seçilmiş rəqəmsal məhsullar və Microsoft çatdırılması",
    intro: "Buraxdığımız canlı məhsul vebsaytları və iOS tətbiqləri, həmçinin anonim Microsoft analitika və avtomatlaşdırma çatdırılması. Android / Google Play quruluşları iOS ilə yanaşı sorğu ilə mövcuddur.",
    liveProduct: "Canlı məhsul",
    built: "Qurulub",
    ongoingSupport: "Davamlı Microsoft dəstəyi",
    confidential: "Konfidensial",
    referenceNda: "NDA əsasında sorğu ilə referans mövcuddur.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Təhsil · STEM",
        title: "Vebsayt + iOS tətbiqi + Microsoft dəstəyi",
        description: "Robotika və kodlaşdırma akademiyası üçün end-to-end rəqəmsal məhsul: proqramlar və qeydiyyat üçün istehsal vebsaytı, App Store-da müraciətlər, ödənişlər və ailə iş axınları üçün mobil tətbiq.",
        stack: [
          "Vebsayt",
          "iOS tətbiqi",
          "Qeydiyyat",
          "Stripe ödənişi",
          "Firebase"
        ],
        support: [
          "İş axını və təsdiq avtomatlaşdırması",
          "Power BI icra dashboard-ları"
        ],
        links: [
          {
            label: "Canlı vebsayt"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Təhsil · Şahmat",
        title: "iOS təlim tətbiqi + davamlı analitika dəstəyi",
        description: "Gənc oyunçular üçün ailə üçün təhlükəsiz şahmat təlim tətbiqi — tapmacalar, yaddaş məşqləri, sessiya izləmə və akademiya qeydiyyat axınları — App Store-da və Microsoft analitika dəstəyi ilə.",
        stack: [
          "iOS tətbiqi",
          "Təlim modulları",
          "Yerli tərəqqi",
          "Qeydiyyat"
        ],
        support: [
          "İş axını və təsdiq avtomatlaşdırması",
          "Power BI icra dashboard-ları"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "AI · OCR",
        title: "Məhsul vebsaytı",
        description: "Voiceido üçün canlı məhsul vebsaytı — ətrafdakı məlumatı tutmağa, oxumağa və başa düşməyə kömək edən OCR AI. Tutmadan intellektual analizə, Chrome genişlənməsi və Mac yükləməsi üçün aydın yollar və cihazda qalan məlumat üçün məxfilik əsaslı mövqe.",
        stack: [
          "Vebsayt",
          "Məhsul mövqeləndirməsi",
          "Chrome CTA",
          "Mac yükləməsi"
        ],
        support: [],
        links: [
          {
            label: "Canlı vebsayt"
          }
        ]
      },
      {
        client: "Regional Operations Client",
        category: "Microsoft · Analitika",
        title: "Power BI icra paketi + təsdiq avtomatlaşdırması",
        description: "Çoxsubyektli əməliyyat komandası üçün anonim əməkdaşlıq: idarə olunan Power BI icra dashboard-ları cədvəl hesabatını əvəz etdi, Power Automate təsdiq iş axınları və rəhbərliyin tək etibarlı mənbəyə inandığı sənədləşdirilmiş ötürmə.",
        stack: [
          "Power BI",
          "Data modelinqi",
          "Sətir səviyyəsində təhlükəsizlik",
          "Power Automate"
        ],
        support: [
          "İdarə olunan dəstək retaineri",
          "Həftədə iki sağlamlıq icmalı"
        ],
        links: [],
        note: "Müştəri adı NDA üzrə açıqlanmır. Nəticələr: etibarlı aylıq KPI-lar və auditə hazır təsdiq izləri."
      }
    ]
  },
  process: {
    eyebrow: "Metodologiyamız",
    title: "Necə işləyirik",
    intro: "Hər əməkdaşlıq sübut olunmuş altımərhələli metodologiyanı izləyir — ilk tanışlıqdan uzunmüddətli dəstəyə. Regional Ambassadör vasitəsilə və ya birbaşa e-poçtla başlaya bilərsiniz; hər iki yol eyni prosesə daxil olur. Ətraflı üçün fazaya klikləyin.",
    seeDetails: "Ətraflı bax",
    collapse: "Bağla",
    governanceTitle: "İdarəetmə və şəffaflıq steki",
    governance: [
      {
        name: "Sənədləşdirmə",
        desc: "Qurarkən yazılır, sizin qalır"
      },
      {
        name: "Layihə lövhəsi",
        desc: "Hər tapşırıq və dəyişiklik izlənir"
      },
      {
        name: "Həftədə iki icmal",
        desc: "Müştəri ilə uyğunlaşma görüşləri"
      },
      {
        name: "Baxış qapıları",
        desc: "QA nəzarətli yerləşdirmələr"
      }
    ],
    ctaBody: "Hər təhvil, hər qərar, hər sənəd sətri — əməkdaşlığın müddətindən asılı olmayaraq sizin qalır.",
    cta: "Kəşf zəngi ilə başlayın",
    phases: [
      {
        num: "01",
        tag: "BAŞLANĞIC",
        title: "Ambassadör və ya birbaşa qəbul",
        summary: "Regionunuzda Nurnex Ambassadörü ilə başlayın — və ya birbaşa bizə yazın. Hər iki yol eyni kəşf prosesinə aparır.",
        details: [
          "Yerli tərəfdaş üstünlük verirsiniz? Ambassadörünüz imkanlarımız haqqında konfidensial brifinq verir və ilk texniki zəng artıq fokuslanmış olsun deyə kontekst toplayır.",
          "Birbaşa getmək istəyirsiniz? consulting@nurnex.com ünvanına yazın (və ya bu saytda Görüş təyin edin) — eyni Kəşf Sprinti yolunu vasitəçisiz açırıq.",
          "Hər halda, komandanızla aramızda ünsiyyət aydın qalsın deyə əməkdaşlıq boyu xüsusi əlaqədar şəxs alırsınız."
        ]
      },
      {
        num: "02",
        tag: "DİAQNOSTİKA",
        title: "Kəşf və dərin analiz",
        summary: "Çətinliklərinizi xəritələndirmək üçün strukturlaşdırılmış ilk zəng — mühitinizə müvəqqəti girişlə iki həftəlik ilkin kəşf.",
        details: [
          "İlk zəng diaqnostikdir: problemlər, ağrı nöqtələri və cari vəziyyət ilə istədiyiniz nəticə arasındakı boşluğu müəyyən edirik.",
          "Nurnex müvafiq sistemlərə müvəqqəti, məhdud giriş istəyir. Komandamız metodik qiymətləndirmə aparır — təxmin yox.",
          "İki həftə ərzində texniki borc, tez qələbələr və strateji imkanları əhatə edən ilkin tapıntılar hesabatı təqdim edirik."
        ]
      },
      {
        num: "03",
        tag: "TƏKLİF",
        title: "Tam təklif və arxitektura",
        summary: "Sabit həcmli təklif: tam şəkil, layihə cədvəli, komanda tərkibi, alətlər və çatdırılma metodologiyası.",
        details: [
          "Rəsmi təklif görüşü tam həll arxitekturasını, mərhələləri, təhvilatları və layihənizi dəstəkləyəcək komanda üzvlərini əhatə edir.",
          "Tam şəkli görürsünüz: layihə cədvəli, həftədə iki müştəri yoxlaması, eskalasiya yolları və hər mərhələdə uğurun ölçüsü.",
          "Keyfiyyətin necə idarə olunduğunu göstəririk: hər tapşırıq, şərh və dəyişiklik sorğusu üçün tək layihə lövhəsi və hər tapıntı üçün sənədləşdirmə — tam şəffaf."
        ]
      },
      {
        num: "04",
        tag: "İCRA",
        title: "Qur, yoxla, təhvil ver",
        summary: "Xüsusi Layihə Meneceri, QA Analitiki və həftədə iki müştəri görüşü ilə nəzarətli çatdırılma dövrü — baxış qapıları olmadan heç nə buraxılmır.",
        details: [
          "Hər layihəyə cədvəli idarə edən Layihə Meneceri və mühitinizə çatmamış hər dəyişikliyi nəzarət edən QA Analitiki rəhbərlik edir.",
          "Komandanızla həftədə iki görüş uyğunluğu təmin edir. Ambassadörünüz birbaşa körpü qalır — e-poçt təqibi və ya yeniləmə gözləmə yox.",
          "İş qurarkən sənədləşdirilir. Hər tapşırıq, şərh və qərar layihə lövhəsində — tam audit izi sizin olur."
        ]
      },
      {
        num: "05",
        tag: "ÖTÜRMƏ",
        title: "Tam mülkiyyət ötürülməsi",
        summary: "Qurduğumuz, sənədləşdirdiyimiz və izlədiyimiz hər şey sizin olur — tam layihə lövhəsi və sənədləşdirmə, qurarkən yazılıb sizə təhvil verilir.",
        details: [
          "Tamamlandıqda tam sənədləşmə alırsınız: arxitektura qərarları, runbook-lar, konfiqurasiya bələdçiləri və dərs learned.",
          "Hər tapşırıq, status dəyişikliyi, şərh və həll ilə layihə lövhəniz ötürülür — audit və ya gələcək istinad üçün tam tarix.",
          "Daxili komandanızın hər şeyi müstəqil idarə etməsi, dəyişdirməsi və genişləndirməsi üçün bilik ötürülmə sessiyaları."
        ]
      },
      {
        num: "06",
        tag: "DAVAMLILIQ",
        title: "Retainer və uzunmüddətli dəstək",
        summary: "Davamlı idarə olunan dəstək və ya çağrı ilə texniki xidmət — sistemlər sağlam, sənədləşmə aktual, komanda hazır qalır.",
        details: [
          "Aylıq retainer seçimləri təkmilləşdirmələr, monitorinq və proaktiv sağlamlıq yoxlamaları üçün xüsusi dəstək saatları verir.",
          "Çağrı ilə texniki xhadəmət hadisə başına ödəniş üstünlüklü təşkilatlar üçün — prioritet SLA cavab vaxtları ilə.",
          "Qısa və ya uzun müddətli — hər müştəri bütün sənədləşmə, konfiqurasiya və layihə artefaktlarına tam girişi həmişə saxlayır."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Bizimlə tərəfdaş olun",
    title: "Nurnex Ambassadörü olun",
    body: "Ölkənizdə yaxşı əlaqələriniz var? Nurnex-i yerli təmsil edin, xidmətlərimizə ehtiyacı olan təşkilatlar üçün qapılar açın və onlarla komandamız arasında körpü olun.",
    roles: [
      {
        title: "Nurnex-i təmsil edin",
        desc: "Ölkənizdə bizneslər, məktəblər və dövlət təşkilatları ilə etibarlı yerli üzümüz olun."
      },
      {
        title: "Düzgün qapıları açın",
        desc: "Dashboard, avtomatlaşdırma, vebsayt və ya tətbiq lazım olan təşkilatları tanıdın və ilk görüşü təşkil edin."
      },
      {
        title: "Körpü olun",
        desc: "Vacib görüşlərdə iştirak edin, lazım olanda tərcümə edin, müştəri ilə komandamız arasında ünsiyyəti saxlayın."
      },
      {
        title: "Müştəri istəklərini bizə çatdırın",
        desc: "Sualları, narahatlıqları və yeni sorğuları ötürün ki, hər müştəri münasibəti irəliləsin."
      }
    ],
    perks: [
      "Müştəri işiniz üçün ödəniş, gətirdiyiniz yeni müştərilər üçün bonuslar",
      "Ödəniş yox, günlük saat norması yox, satış hədəfi yox",
      "Texniki iş, təkliflər və qiymətləndirməni komandamız edir",
      "Onboarding, kataloq və mesaj şablonları verilir"
    ],
    regionsLabel: "Hazırda qəbul edirik",
    regions: [
      "BƏƏ və Körfəz",
      "Azərbaycan",
      "Türkiyə",
      "Polşa və Aİ",
      "Mərkəzi Asiya"
    ],
    form: {
      applyTitle: "Qoşulmaq üçün müraciət",
      applyIntro: "Özünüz haqqında yazın. Tam proqram detalları ilə geri dönəcəyik.",
      fullName: "Tam ad",
      email: "E-poçt",
      phone: "Telefon / WhatsApp",
      country: "Ölkə",
      city: "Şəhər",
      languages: "Dillər",
      languagesPlaceholder: "məs. İngiliscə, Ərəbcə",
      linkedin: "LinkedIn profili",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Təcrübəniz və tanıdığınız təşkilatlar",
      backgroundPlaceholder: "Təcrübəniz, sənayelər və şəbəkənizdəki şirkət və ya qurum növləri.",
      source: "Bizim haqqımızda haradan eşitdiniz?",
      consentBefore: "Ambassadör Proqramı haqqında Nurnex-in mənimlə əlaqə saxlamasına razıyam, təsvir olunduğu kimi",
      consentLink: "Məxfilik Siyasəti",
      consentAfter: ".",
      submit: "Müraciət göndər",
      sending: "Göndərilir…"
    },
    successTitle: "Müraciət qəbul edildi",
    successBody: "Təşəkkür edirik. Hər müraciəti şəxsən nəzərdən keçiririk və bir neçə iş günü ərzində e-poçtla cavab verəcəyik.",
    errorBefore: "Xəta baş verdi. Yenidən cəhd edin və ya bizə yazın:",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Sektor ekspertizası",
    title: "Xidmət göstərdiyimiz sənayelər",
    items: [
      "Maliyyə xidmətləri",
      "Səhiyyə",
      "Təhsil",
      "Logistika",
      "Dövlət sektoru"
    ]
  },
  map: {
    eyebrow: "Qlobal mövcudluq",
    title: "Harada fəaliyyət göstəririk",
    cities: [
      {
        name: "Boston",
        region: "ABŞ baş qərargahı",
        coverage: "Amerika və qlobal əməliyyatlar"
      },
      {
        name: "Warsaw",
        region: "Avropa hub-u",
        coverage: "Aİ və Şimali Avropa"
      },
      {
        name: "Istanbul",
        region: "Türkiyə hub-u",
        coverage: "Türkiyə, Balkanlar və Şərqi Aralıq dənizi"
      },
      {
        name: "Baku",
        region: "Qərbi Asiya hub-u",
        coverage: "Qafqaz və Mərkəzi Asiya"
      },
      {
        name: "Dubai",
        region: "Yaxın Şərq hub-u",
        coverage: "Körfəz və MENA regionu"
      }
    ]
  },
  servicesUi: {
    learnMore: "Ətraflı →",
    includesLabel: "Daxil olanlar",
    forWhomLabel: "Kim üçün",
    timelineLabel: "Tipik müddət",
    closeLabel: "Bağla",
  },
  serviceCards: {
    discovery: {
      name: "Kəşf və Yol Xəritəsi Sprinti",
      shortDesc: "Data mühitinizin sürətli qiymətləndirilməsi və prioritetləşdirilmiş transformasiya yol xəritəsi.",
      fullDesc: "Cari Microsoft mühitinizi qiymətləndirdiyimiz, əsas maraqlı tərəflərlə müsahibələr apardığımız və həyata keçirmə üçün arxitektura tövsiyələri və sabit qiymətli təkliflə prioritetləşdirilmiş yol xəritəsi təqdim etdiyimiz 1 həftəlik fokuslanmış əməkdaşlıq.\n\nMövcud M365 tenantınızı, data mənbələrinizi və tətbiq mühitinizi araşdıraraq ən yüksək ROI imkanlarını müəyyən edirik. Toz toplayan 100 səhifəlik hesabat deyil — aydın, tətbiq oluna bilən planla yanıldan ayrılırsınız.",
      includes: [
        "Maraqlı tərəflərlə müsahibələr",
        "M365 / data / tətbiqlər qiymətləndirməsi",
        "ROI-yə görə sıralanmış prioritetləşdirilmiş use-case arxası",
        "Arxitektura və lisenziyalaşma eskizi",
        "90 günlük həyata keçirmə yol xəritəsi"
      ],
      forWhom: "CTO-lar, İT direktorları, rəqəmsal transformasiya rəhbərləri",
      timeline: "1–2 həftə"
    },
    "powerbi-exec": {
      name: "Power BI İcra Dashboard-ları",
      shortDesc: "İcra qərarlarını dəstəkləyən real vaxt analitika və KPI dashboard-ları.",
      fullDesc: "Səpələnmiş Excel hesabatlarını tək etibarlı mənbə ilə əvəz edin. Düzgün data modeli, təhlükəsizlik və avtomatik yeniləmə ilə rəhbərlikdə etibar olunan idarə olunan Power BI dashboard-ları dizayn edib qururuq.\n\nKPI kəşfindən istehsalata qədər real biznes suallarına cavab verən və avtomatik yenilənən dashboard-lar qururuq — rəqəmlərin arxasınca qaçmaq lazım qalmasın.",
      includes: [
        "KPI kəşf workshop-u",
        "Semantik data modeli",
        "3–8+ dashboard səhifəsi",
        "Sətir səviyyəsində təhlükəsizlik",
        "Avtomatik yeniləmə",
        "Sənədləşdirmə və ötürmə təlimi"
      ],
      forWhom: "Maliyyə direktorları, əməliyyat rəhbərləri, şöbə rəisləri, BI menecerləri",
      timeline: "Həcmdən asılı 3–12 həftə"
    },
    workflow: {
      name: "İş axını və təsdiq avtomatlaşdırması",
      shortDesc: "Manual prosesləri aradan qaldıran və təsdiqləri sürətləndirən Power Automate axınları.",
      fullDesc: "E-poçt zənciri təsdiqlərini və manual izləməni aradan qaldırın. Proseslərinizi xəritələndiririk və Power Automate və Dataverse ilə tam audit izi, bildirişlər və SLA izləməsi olan avtomatlaşdırılmış iş axınları qururuq.\n\nXərc təsdiqləri, onboarding və ya satınalma zəncirləri olsun — uyğunluq komandanızın sevəcəyi etibarlı, yoxlanıla bilən avtomatlaşdırma ilə əvəz edirik.",
      includes: [
        "Proses xəritələndirməsi",
        "Avtomatlaşdırılmış təsdiq axınları",
        "SharePoint / Dataverse inteqrasiyası",
        "Bildirişlər və SLA izləməsi",
        "Admin sənədləşməsi"
      ],
      forWhom: "Əməliyyat, HR, maliyyə, İT şöbələri",
      timeline: "Mürəkkəblikdən asılı 2–12 həftə"
    },
    "powerbi-rescue": {
      name: "Power BI / Excel xilasetmə",
      shortDesc: "Sınıq hesabatları düzəltmək, yavaş modelləri optimallaşdırmaq və köhnə Excel iş axınlarını köçürmək.",
      fullDesc: "Hesabatlarınız yavaşdır, sınıqdır və ya heç kim rəqəmlərə etibar etmir. Kök səbəbi diaqnostika edirik, data modelini refaktor edirik, DAX optimallaşdırırıq, yeniləmə problemlərini həll edirik və performant, sənədləşdirilmiş həll təhvil veririk.\n\n45 dəqiqədə yenilənən dashboard-ları saniyələrə endirmişik. Komandanız dataya inamını itiribsə — bərpa edirik.",
      includes: [
        "Performans diaqnostikası",
        "Model və DAX refaktoru",
        "Yeniləmə optimallaşdırması",
        "İstifadə sənədləşməsi"
      ],
      forWhom: "Sınıq və ya yavaş Power BI / böyük Excel istifadə edən komandalar",
      timeline: "1–5 həftə"
    },
    coe: {
      name: "Power Platform CoE və idarəetmə",
      shortDesc: "DLP siyasətləri, mühit strategiyası və monitorinqlə Mükəmməllik Mərkəzi qurulması.",
      fullDesc: "Kölgə İT kaosunun qarşısını alın. Power Platform istifadəsini təhlükəsiz miqyaslandırmaq üçün CoE çərçivəsi dizayn edib tətbiq edirik — düzgün mühitlər, təhlükəsizlik siyasətləri və vətəndaş developer qoruyucuları ilə.\n\nDLP siyasətlərindən ALM pipeline-larına qədər innovasiyanın risk olmadan baş verməsi üçün lazım olan infrastrukturu qururuq.",
      includes: [
        "Mühit strategiyası",
        "DLP siyasətləri",
        "ALM / pipeline qurulumu",
        "Monitorinq dashboard-ları",
        "Vətəndaş developer siyasəti",
        "Admin təlimi"
      ],
      forWhom: "CIO-lar, İT idarəetmə, tənzimlənən sənayelər",
      timeline: "4–14 həftə"
    },
    "azure-pipelines": {
      name: "Azure data pipeline-ları",
      shortDesc: "Azure-da end-to-end data mühəndisliyi: qəbul, transformasiya və anbarlaşdırma.",
      fullDesc: "Silo data mənbələrini etibarlı, idarə olunan data platformasına birləşdiririk. Azure Data Factory, Synapse və ya Fabric ilə monitorinq, CI/CD və sənədləşməli istehsal səviyyəli pipeline-lar qururuq.\n\nLakehouse, ulduz sxemli anbar və ya hibrid yanaşma — xidmətlə işləyən və problemlər outage olmamış xəbərdar edən pipeline-lar təqdim edirik.",
      includes: [
        "Pipeline arxitektura dizaynı",
        "ADF / Synapse / Fabric həyata keçirməsi",
        "Lakehouse / anbar nümunəsi",
        "Monitorinq və xəbərdarlıq",
        "Əsas CI/CD"
      ],
      forWhom: "Data mühəndisliyi komandaları, İT şöbələri",
      timeline: "6 həftə – 6 ay"
    },
    databricks: {
      name: "Databricks Lakehouse analitikası",
      shortDesc: "Delta Lake ilə Azure Databricks-də vahid data mühəndisliyi, analitika və ML.",
      fullDesc: "Data mühəndisliyi, data elmi və biznes analitikasını tək açıq platformada birləşdiririk. Medallion arxitektura, Unity Catalog idarəetməsi və xam datanı etibarlı insight-lara çevirən optimallaşdırılmış Spark işləri ilə Azure-da Databricks lakehouse-lar qururuq.\n\nBatch pipeline, streaming analitika və ya böyük miqyasda ML təlimi — data həcminizlə böyüyən və xərcləri proqnozlaşdırılan həllər.",
      includes: [
        "Lakehouse arxitektura dizaynı (Bronze / Silver / Gold)",
        "Delta Lake həyata keçirməsi",
        "Spark işlərinin inkişafı və optimallaşdırması",
        "Unity Catalog idarəetməsi və giriş nəzarəti",
        "MLflow ilə ML iş axını qurulumu",
        "Xərc idarəetməsi və klaster optimallaşdırması"
      ],
      forWhom: "Data mühəndisliyi komandaları, analitika təşkilatları, böyük data həcmi olan şirkətlər",
      timeline: "6–20 həftə"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Demək olar ki sıfır saxlama ilə miqyaslana bilən bulud data anbarı və ani elastiklik.",
      fullDesc: "Hesablama və saxlamanı müstəqil miqyaslandıran, komandalar və ya tərəfdaşlar arasında datanı təhlükəsiz paylaşan və az tənzimləmə tələb edən müasir data anbarı. Snowpipe ilə avtomatik qəbul, düzgün model və hesab sürprizlərinin qarşısını alan xərc nəzarəti ilə Snowflake mühitləri dizayn edirik.\n\nƏnənəvi DBA mürəkkəbliyi olmadan korporativ analitika və ya biznes vahidləri və xarici tərəfdaşlar arasında idarə olunan data paylaşımı istəyən təşkilatlar üçün idealdır.",
      includes: [
        "Snowflake arxitekturası və mühit qurulumu",
        "Ölçülü data modelinqi",
        "Snowpipe avtomatik qəbulu",
        "Data paylaşımı və marketplace inteqrasiyası",
        "Rol əsaslı giriş və idarəetmə",
        "Xərc optimallaşdırması və resurs monitorinqi"
      ],
      forWhom: "Analitika komandaları, multi-bulud təşkilatları, miqyaslana bilən anbar ehtiyacı olan şirkətlər",
      timeline: "4–16 həftə"
    },
    ingestion: {
      name: "Data qəbulu və inteqrasiya",
      shortDesc: "Hər data mənbəsini etibarlı ETL/ELT pipeline-ları ilə tək idarə olunan platformaya bağlamaq.",
      fullDesc: "Datanız SaaS tətbiqlərində, verilənlər bazalarında, API-lərdə, fayllarda və cədvəllərdədir. Hər mənbədən avtomatik qəbul pipeline-ları qururuq, keyfiyyət yoxlamaları tətbiq edirik, analizə hazır formatlara çeviririk və anbar və ya lakehouse-a cədvəl üzrə ötürürük.\n\nHər pipeline xəta idarəetməsi, retry məntiqi, data lineage və xəbərdarlıq ilə gəlir — aşağı axın hesabatları sınmadan əvvəl bilirsiniz.",
      includes: [
        "Mənbə bağlantısı qiymətləndirməsi və xəritələndirmə",
        "ETL / ELT pipeline inkişafı",
        "Data keyfiyyəti yoxlamaları və validasiya qaydaları",
        "Orkestrasiya və planlaşdırma",
        "Xəta idarəetməsi və xəbərdarlıq",
        "Data lineage və sənədləşmə"
      ],
      forWhom: "SaaS, DB, API, fayl və köhnə mənbələri birləşdirən data komandaları",
      timeline: "4–12 həftə"
    },
    copilot: {
      name: "Copilot və AI hazırlığı",
      shortDesc: "Microsoft 365 Copilot üçün data gigiyenası və qəbulu ilə təşkilatınızı hazırlayın.",
      fullDesc: "Microsoft Copilot və ya AI Builder yerləşdirməzdən əvvəl təhlükəsizlik vəziyyətini, data rezidentliyini və təşkilati hazırlığı qiymətləndiririk — sonra AI risk olmadan dəyər versin deyə təhlükəsiz pilot yol xəritəsi dizayn edirik.\n\nHəssaslıq etiketləri, BƏƏ/Səudiyyə/Aİ rezidentliyi və Copilot-un ən təhlükəsiz və sürətli ROI verəcəyi pilot use-case-ləri müəyyən etməyə kömək edirik.",
      includes: [
        "Təhlükəsizlik və data rezidentliyi çeklisti",
        "Həssaslıq etiketi nəzərdən keçirilməsi",
        "Pilot use-case müəyyənləşdirməsi",
        "Copilot / AI Builder yol xəritəsi",
        "Həyata keçirmə tövsiyələri"
      ],
      forWhom: "İnnovasiya komandaları, rəqəmsal transformasiya rəhbərləri, BƏƏ/Səudiyyə/Aİ tənzimlənən şirkətlər",
      timeline: "2–8 həftə"
    },
    "power-apps": {
      name: "Xüsusi Power Apps",
      shortDesc: "Unikal biznes proseslərinizə uyğun canvas və model-driven tətbiqlər.",
      fullDesc: "Cədvəl əsaslı əməliyyatları məqsədyönlü biznes tətbiqləri ilə əvəz edin. Düzgün data arxitekturası, rol əsaslı giriş və mobil dəstəklə Canvas və ya Model-driven tətbiqlər dizayn edib inkişaf etdiririk.\n\nQəbul formalarından tam funksional line-of-business tətbiqlərinə — komandanızın istifadə etmək istədiyi həllər, arxada Dataverse ilə korporativ etibarlılıq.",
      includes: [
        "Tətbiq dizaynı və prototipləşdirmə",
        "Canvas və ya Model-driven inkişaf",
        "Dataverse inteqrasiyası",
        "Rol əsaslı təhlükəsizlik",
        "Mobil optimallaşdırma",
        "Admin sənədləşməsi"
      ],
      forWhom: "Biznes xətti menecerləri, əməliyyat komandaları",
      timeline: "4–12 həftə"
    },
    training: {
      name: "Korporativ təlim",
      shortDesc: "Komandanız üçün Power BI, Power Apps və Power Automate üzrə praktik workshop-lar.",
      fullDesc: "Microsoft alətlərinə investisiyanızın qalıcı olmasını təmin edin. Analitiklər, vətəndaş developerlər və rəhbərlər üçün datalarınıza və real biznes ssenarilərinizə uyğunlaşdırılmış əl işi workshop-lar keçiririk.\n\nÜmumi slayd yığını yox — hər laboratoriya real datanız və biznes kontekstinizlə iştirakçılar bazar ertəsi tətbiq etməyə hazır çıxsın.",
      includes: [
        "Fərdi kurikulum",
        "Datalarınızla praktik laboratoriyalar",
        "Təlimçi ilə sessiyalar (virtual və ya yerində)",
        "Təlim sonrası istinad materialları"
      ],
      forWhom: "HR L&D, İT enablement komandaları",
      timeline: "Qrup başına 1–5 gün"
    },
    retainer: {
      name: "İdarə olunan dəstək retaineri",
      shortDesc: "Zəmanətli cavab vaxtları və proaktiv monitorinqlə davamlı ekspert dəstəyi.",
      fullDesc: "Canlıya çıxdıqdan sonra aylıq dəstəklə həllərinizi sağlam saxlayın. Təkmilləşdirmələr, bug düzəlişləri, performans monitorinqi və backlog təmizliyi — komandanız biznesə fokuslansın.\n\nTam ştatlı işə götürmə overhead-i olmadan senior Microsoft konsultantı əlinizin altında. Proaktiv monitorinq, təkliflər və hər şeyin problemsiz işləməsi.",
      includes: [
        "Aylıq dəstək saatları",
        "Hesabat təkmilləşdirmələri",
        "Bug düzəlişləri",
        "Yeniləmə monitorinqi",
        "Aylıq sağlamlıq yoxlaması",
        "Backlog təmizliyi"
      ],
      forWhom: "Layihə sonrası müştərilər",
      timeline: "Davamlı aylıq"
    },
    ml: {
      name: "Maşın öyrənməsi və proqnoz analitikası",
      shortDesc: "Tarixinizdən öyrənən modellər — tələbi proqnozlaşdırır, riski işarələyir, insanın qaçırdığını tutur.",
      fullDesc: "Datanız növbəti addımın nə ola biləcəyini artıq göstərən nümunələri saxlayır. Satış və ya qeydiyyat proqnozu, churn və kredit riski skoru, anormal əməliyyatların aşkarlanması — nəticələri Power BI və gündəlik tətbiqlərinizdə qərar verilən yerdə göstəririk.\n\nHər model hər proqnozu nə ilə idarə olunduğunun sadə izahı, real nəticələrə qarşı dəqiqlik izləməsi və biznes dəyişdikcə etibarlı qalan yenidən təlim cədvəli ilə gəlir.",
      includes: [
        "Use-case və data uyğunluq yoxlaması",
        "Azure Machine Learning və ya Microsoft Fabric-də model təlimi",
        "Proqnozlaşdırma, təsnifat və anomaliya aşkarlanması",
        "Power BI və ya tətbiqlərinizdə izah olunan nəticələr",
        "Dəqiqlik monitorinqi və yenidən təlim cədvəli",
        "Model sənədləşməsi və ötürmə"
      ],
      forWhom: "Ən azı bir il tarixi data olan maliyyə, əməliyyat, satış və risk komandaları",
      timeline: "6–14 həftə"
    },
    "applied-ai": {
      name: "Tətbiqi AI və intellektual avtomatlaşdırma",
      shortDesc: "Generativ AI, sənəd intellekti və AI agentləri komandanızın artıq işlədiyi tərzdə.",
      fullDesc: "Praktik AI-nı gününüzü alan tapşırıqlara tətbiq edirik: fakturalar, müqavilələr, formalar; öz siyasət və sənədlərinizdən suallara cavab; gələn sorğuların sıralanması; təsdiq üçün insanın qarşısına çıxarılan qaralamalar. Həllər öz Microsoft tenantınızda Azure OpenAI, Azure AI xidmətləri, AI Builder və Copilot Studio ilə qurulur — data sizin qalır.\n\nHər həlldə insan döngədə qalır; aydın istifadə qaydaları, xərc nəzarəti və davamlı keyfiyyət yoxlamaları ilə — AI yalnız insan etibar etdikdə dəyər yaradır.",
      includes: [
        "Faktura, forma və müqavilələr üçün sənəd çıxarılması",
        "Öz məzmununuzda əsaslanan bilik assistentləri",
        "Copilot Studio ilə xüsusi AI agentləri",
        "İnsan nəzərdən keçirmə addımları və təsdiq qaydaları",
        "AI istifadə siyasəti, xərc və keyfiyyət monitorinqi",
        "Power Automate, Teams və SharePoint inteqrasiyası"
      ],
      forWhom: "Yüksək həcmli sənəd və ya sorğu ilə işləyən əməliyyat, maliyyə, HR, hüquq və müştəri xidməti komandaları",
      timeline: "4–12 həftə"
    },
    legacy: {
      name: "Köhnə sistem modernizasiyası",
      shortDesc: "Köhnə verilənlər bazalarını, cədvəlləri və on-premise alətləri təhlükəsiz müasir Microsoft platformasına köçürmək.",
      fullDesc: "Köhnə Access bazaları, makro ilə dolu Excel, on-premise SharePoint və toxunmağa qorxulan daxili sistemlər hələ də kritik işləri idarə edir. Bu sistemlərin nə etdiyini xəritələndiririk, işləyən məntiqi saxlayırıq və Power Platform, Azure, Dataverse və ya Microsoft Fabric üzərində təmiz data, düzgün təhlükəsizlik və cari vendor dəstəyi ilə yenidən qururuq.\n\nKeçid mərhələli plan, data yoxlamaları və paralel işləmə ilə gündəlik əməliyyatlar dayanmır. Köhnə alətlər yalnız yeni sistem sübut olduqdan və komandanız təlim aldıqdan sonra söndürülür.",
      includes: [
        "Cari sistemlərin inventarı və qiymətləndirməsi",
        "Hədəf arxitektura və mərhələli miqrasiya planı",
        "Data təmizliyi, miqrasiya və uzlaşdırma",
        "Power Platform, Azure və ya Fabric üzərində yenidənqurma",
        "Paralel işləmə və canlıya çıxma dəstəyi",
        "Köhnə sistemlərin bağlanması planı və istifadəçi təlimi"
      ],
      forWhom: "Access, köhnə Excel/VBA, on-premise serverlər və ya dəstəyi bitmiş tətbiqlərə bağlı təşkilatlar",
      timeline: "Həcmdən asılı 8–24 həftə"
    },
    website: {
      name: "Vebsayt və veb tətbiq inkişafı",
      shortDesc: "Müasir, konversiyaya yönəlmiş vebsaytlar və veb tətbiqlər — dizayn, quruluş və buraxılış.",
      fullDesc: "Premium görünən, sürətli yüklənən və ziyarətçiləri müştəriyə çevirən peşəkar vebsaytlar və veb tətbiqlər hazırlayırıq. Marketinq saytlarından qeydiyyat platformalarına, dashboard-lara və müştəri portallarına — istehsal üçün hazır rəqəmsal məhsullar.\n\nResponsive dizayn, təhlükəsiz backend, lazım olduqda ödəniş inteqrasiyaları və buraxılışdan sonra inamla idarə etmək üçün sənədləşdirmə daxildir.",
      includes: [
        "UX / UI dizayn və brendə uyğun layout-lar",
        "Responsive vebsayt və ya veb tətbiq inkişafı",
        "Təhlükəsiz backend, formalar və inteqrasiyalar",
        "Lazım olduqda CMS və ya admin iş axınları",
        "Performans, SEO əsasları və buraxılış dəstəyi",
        "Ötürmə sənədləşməsi və təlim"
      ],
      forWhom: "Premium rəqəmsal görünüş və ya xüsusi veb məhsul ehtiyacı olan bizneslər, akademiyalar və təşkilatlar",
      timeline: "Həcmdən asılı 4–16 həftə"
    },
    mobile: {
      name: "iOS və Android mobil tətbiq inkişafı",
      shortDesc: "iPhone, iPad və Android tətbiqləri — bu gün App Store-da canlı; Android / Google Play sorğu ilə.",
      fullDesc: "Ailələr və müştərilər tərəfindən həqiqətən istifadə olunan iOS və Android tətbiqləri qururuq — qeydiyyat, təlim, müştəri portalları və əməliyyat alətləri. Müştəri işimizdə canlı iOS App Store məhsulları var; hər iki platforma lazımdırsa eyni əməkdaşlıqda Android və Google Play də mümkündür.\n\nTətbiqlər vebsaytınıza, Firebase və ya təhlükəsiz backend-lərə, Stripe ödənişinə, mesajlaşma iş axınlarına və analitikaya qoşula bilər — mobil biznes sisteminizin ayrı broşür deyil, hissəsi olsun.",
      includes: [
        "App Store təqdimatı ilə iOS (iPhone / iPad) inkişafı",
        "Android inkişafı və Google Play sorğu ilə mövcuddur",
        "Backend bağlantısı, autentifikasiya və təhlükəsiz data axınları",
        "Lazım olduqda ödəniş, qeydiyyat və ya təlim funksiyaları",
        "Push bildirişlər, App Clips və platforma xüsusiyyətləri",
        "QA, buraxılış dəstəyi və buraxılış sonrası saxlama seçimləri"
      ],
      forWhom: "Veb ilə yanaşı mobil məhsula ehtiyacı olan təhsil provayderləri, xidmət biznesləri və təşkilatlar",
      timeline: "Platforma və funksiyalardan asılı 6–20 həftə"
    }
  }
};

const ru: HomeDict = {
  common: {
    motto: "Найдите свой истинный север.",
    learnMore: "Подробнее →",
    built: "Создано",
    liveProduct: "Живой продукт",
    confidential: "Конфиденциально",
    ongoingSupport: "Постоянная поддержка Microsoft",
    seeDetails: "Подробнее",
    partnerPortal: "Партнёрский портал"
  },
  about: {
    eyebrow: "Наше преимущество",
    title: "Почему Nurnex",
    stats: [
      {
        value: "5",
        label: "Региональных хабов"
      },
      {
        value: "15",
        label: "Линий услуг"
      },
      {
        value: "5",
        label: "Отраслей"
      },
      {
        value: "1",
        label: "Штаб-квартира в США"
      }
    ],
    values: [
      {
        title: "Корпоративная архитектура",
        desc: "Качество поставки корпоративного уровня США — управляемые модели данных, надёжная безопасность и масштабируемый фундамент — без накладных расходов Big-4."
      },
      {
        title: "Microsoft, ИИ и цифровые продукты",
        desc: "Power BI, Power Platform, Azure, ИИ и машинное обучение, модернизация legacy — плюс сайты и приложения iOS и Android, когда нужен полный стек."
      },
      {
        title: "Трансграничная поставка",
        desc: "Штаб-квартира в США и хабы в Европе, на Ближнем Востоке и в Западной Азии — мы работаем там, где работает ваш бизнес."
      },
      {
        title: "Фиксированная цена и ясность",
        desc: "Каждый проект начинается с Discovery Sprint. До крупной разработки вы получаете чёткий объём, фиксированную цену и без сюрпризов."
      },
      {
        title: "Контролируемое качество",
        desc: "Архитектура под руководством senior-специалистов и review gates на каждом этапе. Решения строятся надолго, а не латаются джуниорами."
      },
      {
        title: "Фокус на enablement",
        desc: "Мы не только строим — обучаем вашу команду, чтобы решения остались после нашего ухода. Передача знаний — часть каждого проекта."
      }
    ]
  },
  work: {
    eyebrow: "Избранные проекты",
    title: "Цифровые продукты и поставка Microsoft",
    intro: "Живые сайты и iOS-приложения, которые мы выпустили, плюс анонимизированная аналитика и автоматизация Microsoft. Сборки Android / Google Play доступны по запросу вместе с iOS.",
    liveProduct: "Живой продукт",
    built: "Создано",
    ongoingSupport: "Постоянная поддержка Microsoft",
    confidential: "Конфиденциально",
    referenceNda: "Референс доступен по NDA по запросу.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Образование · STEM",
        title: "Сайт + iOS-приложение + поддержка Microsoft",
        description: "Сквозная поставка цифрового продукта для академии робототехники и программирования: боевой сайт для программ и записи и мобильное приложение в App Store для заявок, оплаты и семейных процессов.",
        stack: [
          "Сайт",
          "iOS-приложение",
          "Запись",
          "Оплата Stripe",
          "Firebase"
        ],
        support: [
          "Автоматизация workflow и согласований",
          "Исполнительские дашборды Power BI"
        ],
        links: [
          {
            label: "Живой сайт"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Образование · Шахматы",
        title: "iOS-приложение для обучения + аналитика",
        description: "Семейное приложение для обучения шахматам — задачи, упражнения на память, учёт сессий и потоки записи в академию — в App Store с поддержкой аналитики и автоматизации Microsoft.",
        stack: [
          "iOS-приложение",
          "Модули обучения",
          "Локальный прогресс",
          "Запись"
        ],
        support: [
          "Автоматизация workflow и согласований",
          "Исполнительские дашборды Power BI"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "ИИ · OCR",
        title: "Сайт продукта",
        description: "Живой сайт Voiceido — OCR ИИ, помогающий захватывать, читать и понимать информацию вокруг. От захвата к анализу, с путями к расширению Chrome и загрузке для Mac и приоритетом приватности для данных на устройстве.",
        stack: [
          "Сайт",
          "Позиционирование",
          "Chrome CTA",
          "Загрузка Mac"
        ],
        support: [],
        links: [
          {
            label: "Живой сайт"
          }
        ]
      },
      {
        client: "Regional Operations Client",
        category: "Microsoft · Аналитика",
        title: "Исполнительский Power BI + согласования",
        description: "Анонимизированный проект для многосущностной операционной команды: управляемые исполнительские дашборды Power BI заменили отчёты в Excel, с workflow Power Automate и документированной передачей, чтобы руководство доверяло единому источнику правды.",
        stack: [
          "Power BI",
          "Моделирование данных",
          "RLS",
          "Power Automate"
        ],
        support: [
          "Ретейнер поддержки",
          "Обзоры здоровья раз в две недели"
        ],
        links: [],
        note: "Имя клиента не раскрывается по NDA. Результаты: доверенные ежемесячные KPI и audit-ready трассы согласований."
      }
    ]
  },
  process: {
    eyebrow: "Наша методология",
    title: "Как мы работаем",
    intro: "Каждый проект следует проверенной методологии из шести фаз — от первого знакомства до долгосрочной поддержки. Можно начать через регионального амбассадора или написать нам напрямую; оба пути ведут в один процесс. Нажмите фазу для деталей.",
    seeDetails: "Подробнее",
    collapse: "Свернуть",
    governanceTitle: "Стек управления и прозрачности",
    governance: [
      {
        name: "Документация",
        desc: "Пишем по ходу работы, остаётся у вас"
      },
      {
        name: "Доска проекта",
        desc: "Каждая задача и изменение учтены"
      },
      {
        name: "Обзоры раз в 2 недели",
        desc: "Встречи согласования с клиентом"
      },
      {
        name: "Review gates",
        desc: "Развёртывания под контролем QA"
      }
    ],
    ctaBody: "Каждая поставка, каждое решение, каждая строка документации — ваши, независимо от длительности проекта.",
    cta: "Начните с discovery-звонка",
    phases: [
      {
        num: "01",
        tag: "СТАРТ",
        title: "Амбассадор или прямой intake",
        summary: "Начните с амбассадора Nurnex в вашем регионе — или напишите нам напрямую. Оба пути ведут к одному discovery-процессу.",
        details: [
          "Нужен локальный партнёр? Амбассадор проводит конфиденциальный брифинг и собирает контекст, чтобы первый техзвонок был уже сфокусирован.",
          "Хотите напрямую? Пишите на consulting@nurnex.com (или «Напишите нам» на сайте) — открываем тот же Discovery Sprint без посредника.",
          "В любом случае у вас есть выделенный контакт на всё время проекта."
        ]
      },
      {
        num: "02",
        tag: "ДИАГНОСТИКА",
        title: "Discovery и deep dive",
        summary: "Структурированный первый звонок для карты задач — затем двухнедельный предварительный discovery с временным доступом к среде.",
        details: [
          "Первый звонок — диагностика: проблемы, боли и разрыв между текущим и желаемым состоянием.",
          "Nurnex запрашивает временный ограниченный доступ к системам. Оценка методичная — без догадок.",
          "В течение двух недель — отчёт с техническим долгом, quick wins и стратегическими возможностями."
        ]
      },
      {
        num: "03",
        tag: "ПРЕДЛОЖЕНИЕ",
        title: "Полное предложение и архитектура",
        summary: "Фиксированное предложение: полная картина, сроки, состав команды, инструменты и методология поставки.",
        details: [
          "Формальная встреча покрывает архитектуру, вехи, deliverables и точный состав команды.",
          "Вы видите сроки, bi-weekly check-in, эскалацию и метрики успеха на каждом этапе.",
          "Как управляется качество: одна доска на задачи и изменения, документация по каждому finding — полная прозрачность."
        ]
      },
      {
        num: "04",
        tag: "ИСПОЛНЕНИЕ",
        title: "Сборка, review, поставка",
        summary: "Контролируемый цикл с PM, QA и bi-weekly встречами — ничего не выходит без review gates.",
        details: [
          "PM владеет графиком, QA контролирует каждое изменение до вашей среды.",
          "Bi-weekly встречи с вашей командой. Амбассадор остаётся мостом — без погони за письмами.",
          "Всё документируется по ходу. Полный audit trail на доске проекта — он ваш."
        ]
      },
      {
        num: "05",
        tag: "ПЕРЕДАЧА",
        title: "Полная передача владения",
        summary: "Всё, что мы построили и отследили, становится вашим — доска и документация, написанные по ходу и переданные вам.",
        details: [
          "Полная документация: архитектурные решения, runbook, гайды, lessons learned.",
          "Доска с задачами, статусами, комментариями и решениями — полная история проекта.",
          "Сессии передачи знаний, чтобы ваша команда могла всё поддерживать и развивать самостоятельно."
        ]
      },
      {
        num: "06",
        tag: "НЕПРЕРЫВНОСТЬ",
        title: "Ретейнер и долгосрочная поддержка",
        summary: "Управляемая поддержка или on-call — системы здоровы, документация актуальна, команда enabled.",
        details: [
          "Ежемесячный ретейнер — часы на улучшения, мониторинг и проактивные проверки.",
          "On-call для гибкости оплаты за инцидент — с приоритетным SLA.",
          "Кратко или долго — полный доступ к документации и артефактам навсегда."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Партнёрство с нами",
    title: "Станьте амбассадором Nurnex",
    body: "Хорошие связи в стране? Представляйте Nurnex локально, открывайте двери организациям, которым нужны наши услуги, и будьте мостом между ними и нашей командой.",
    roles: [
      {
        title: "Представляйте Nurnex",
        desc: "Наше доверенное локальное лицо — с бизнесом, школами и госсектором."
      },
      {
        title: "Открывайте нужные двери",
        desc: "Знакомьте организации, которым нужны дашборды, автоматизация, сайты или приложения, и назначайте первую встречу."
      },
      {
        title: "Будьте мостом",
        desc: "Участвуйте в ключевых встречах, переводите при необходимости, держите связь между клиентом и командой."
      },
      {
        title: "Передавайте пожелания клиентов",
        desc: "Передавайте вопросы, concerns и новые запросы, чтобы отношения двигались вперёд."
      }
    ],
    perks: [
      "Оплата за работу с клиентами и бонусы за новых клиентов",
      "Без взносов, без ежедневных часов и планов продаж",
      "Техника, предложения и цены — наша команда",
      "Онбординг, каталог и шаблоны сообщений"
    ],
    regionsLabel: "Сейчас принимаем",
    regions: [
      "ОАЭ и GCC",
      "Азербайджан",
      "Турция",
      "Польша и ЕС",
      "Центральная Азия"
    ],
    form: {
      applyTitle: "Подать заявку",
      applyIntro: "Расскажите о себе. Мы пришлём детали программы.",
      fullName: "Полное имя",
      email: "Email",
      phone: "Телефон / WhatsApp",
      country: "Страна",
      city: "Город",
      languages: "Языки",
      languagesPlaceholder: "напр. English, Arabic",
      linkedin: "Профиль LinkedIn",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Ваш опыт и организации, которые вы знаете",
      backgroundPlaceholder: "Опыт, отрасли и типы компаний или учреждений в вашей сети.",
      source: "Откуда узнали о нас?",
      consentBefore: "Я согласен, что Nurnex может связаться со мной по программе амбассадоров, как описано в",
      consentLink: "Политике конфиденциальности",
      consentAfter: ".",
      submit: "Отправить заявку",
      sending: "Отправка…"
    },
    successTitle: "Заявка получена",
    successBody: "Спасибо. Мы лично рассматриваем каждую заявку и ответим по email в течение нескольких рабочих дней.",
    errorBefore: "Что-то пошло не так. Попробуйте снова или напишите нам на",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Отраслевая экспертиза",
    title: "Отрасли, которые мы обслуживаем",
    items: [
      "Финансовые услуги",
      "Здравоохранение",
      "Образование",
      "Логистика",
      "Госсектор"
    ]
  },
  map: {
    eyebrow: "Глобальное присутствие",
    title: "Где мы работаем",
    cities: [
      {
        name: "Boston",
        region: "Штаб-квартира США",
        coverage: "Америка и глобальные операции"
      },
      {
        name: "Warsaw",
        region: "Хаб Европы",
        coverage: "ЕС и Северная Европа"
      },
      {
        name: "Istanbul",
        region: "Хаб Турции",
        coverage: "Турция, Балканы и Восточное Средиземноморье"
      },
      {
        name: "Baku",
        region: "Хаб Западной Азии",
        coverage: "Кавказ и Центральная Азия"
      },
      {
        name: "Dubai",
        region: "Хаб Ближнего Востока",
        coverage: "GCC и регион MENA"
      }
    ]
  },
  servicesUi: {
    learnMore: "Подробнее →",
    includesLabel: "Что входит",
    forWhomLabel: "Для кого",
    timelineLabel: "Сроки",
    closeLabel: "Закрыть",
  },
  serviceCards: {
    discovery: {
      name: "Discovery и дорожная карта (Sprint)",
      shortDesc: "Быстрая оценка ландшафта данных с приоритизированной дорожной картой трансформации.",
      fullDesc: "Фокусированный проект на 1 неделю: оцениваем вашу среду Microsoft, интервьюируем ключевых stakeholders и даём приоритизированную дорожную карту с архитектурными рекомендациями и фиксированной ценой на внедрение.\n\nИзучаем M365 tenant, источники данных и приложения, чтобы найти возможности с максимальным ROI. Вы уходите с ясным планом действий — не со 100-страничным отчётом в пыли.",
      includes: [
        "Интервью со stakeholders",
        "Оценка M365 / данных / приложений",
        "Приоритизированный backlog use-case по ROI",
        "Эскиз архитектуры и лицензирования",
        "90-дневная дорожная карта внедрения"
      ],
      forWhom: "CTO, IT-директора, лидеры цифровой трансформации",
      timeline: "1–2 недели"
    },
    "powerbi-exec": {
      name: "Исполнительские дашборды Power BI",
      shortDesc: "Аналитика и KPI в реальном времени для решений руководства.",
      fullDesc: "Замените разрозненные Excel-отчёты единым источником правды. Проектируем и строим управляемые дашборды Power BI, которым доверяет руководство — с правильным моделированием, безопасностью и автообновлением.\n\nОт discovery KPI до production — дашборды отвечают на реальные бизнес-вопросы и обновляются автоматически.",
      includes: [
        "Workshop по KPI",
        "Семантическая модель данных",
        "3–8+ страниц дашборда",
        "Безопасность на уровне строк",
        "Автообновление",
        "Документация и обучение передаче"
      ],
      forWhom: "CFO, COO, руководители подразделений, BI-менеджеры",
      timeline: "3–12 недель в зависимости от объёма"
    },
    workflow: {
      name: "Автоматизация workflow и согласований",
      shortDesc: "Потоки Power Automate без ручных процессов и с быстрыми согласованиями.",
      fullDesc: "Убираем согласования по email и ручной учёт. Картируем процессы и строим автоматизацию с audit trail, уведомлениями и SLA в Power Automate и Dataverse.\n\nРасходы, onboarding, закупки — надёжная автоматизация, которую оценит compliance.",
      includes: [
        "Картирование процессов",
        "Автоматические потоки согласования",
        "Интеграция SharePoint / Dataverse",
        "Уведомления и SLA",
        "Админ-документация"
      ],
      forWhom: "Операции, HR, финансы, IT",
      timeline: "2–12 недель в зависимости от сложности"
    },
    "powerbi-rescue": {
      name: "Спасение Power BI / Excel",
      shortDesc: "Починка отчётов, ускорение моделей, миграция legacy Excel.",
      fullDesc: "Отчёты медленные, сломаны или им не доверяют. Диагностируем причину, рефакторим модель, оптимизируем DAX, чиним refresh и возвращаем быстрое документированное решение.\n\n45 минут refresh → меньше минуты. Восстанавливаем доверие к данным.",
      includes: [
        "Диагностика производительности",
        "Рефакторинг модели и DAX",
        "Оптимизация refresh",
        "Документация использования"
      ],
      forWhom: "Команды со сломанным/медленным Power BI или огромным Excel",
      timeline: "1–5 недель"
    },
    coe: {
      name: "CoE и governance Power Platform",
      shortDesc: "Центр excellence, DLP, стратегия сред и мониторинг.",
      fullDesc: "Предотвращаем хаос shadow IT. CoE-фреймворк для безопасного масштабирования Power Platform — среды, политики безопасности, guardrails для citizen developers.\n\nОт DLP до ALM pipelines — инновации без лишнего риска.",
      includes: [
        "Стратегия сред",
        "Политики DLP",
        "Настройка ALM / pipelines",
        "Мониторинговые дашборды",
        "Политика citizen developer",
        "Обучение админов"
      ],
      forWhom: "CIO, IT governance, регулируемые отрасли",
      timeline: "4–14 недель"
    },
    "azure-pipelines": {
      name: "Пайплайны данных Azure",
      shortDesc: "Инженерия данных на Azure: приём, трансформация, хранилище.",
      fullDesc: "Объединяем разрозненные источники в надёжную платформу. Продакшен-пайплайны на ADF, Synapse или Fabric — мониторинг, CI/CD, документация.\n\nLakehouse, звезда или гибрид — пайплайны работают без присмотра и предупреждают до сбоев.",
      includes: [
        "Дизайн архитектуры пайплайнов",
        "Внедрение ADF / Synapse / Fabric",
        "Паттерн lakehouse / warehouse",
        "Мониторинг и алерты",
        "Базовый CI/CD"
      ],
      forWhom: "Data engineering, IT",
      timeline: "6 недель – 6 месяцев"
    },
    databricks: {
      name: "Аналитика Databricks Lakehouse",
      shortDesc: "Инженерия данных, аналитика и ML на Azure Databricks и Delta Lake.",
      fullDesc: "Инженерия, data science и бизнес-аналитика на одной открытой платформе. Lakehouse на Azure с medallion, Unity Catalog и оптимизированным Spark.\n\nBatch, streaming или ML в масштабе — предсказуемые затраты.",
      includes: [
        "Архитектура lakehouse (Bronze / Silver / Gold)",
        "Внедрение Delta Lake",
        "Разработка и оптимизация Spark",
        "Unity Catalog и доступ",
        "MLflow и ML workflow",
        "Управление стоимостью кластеров"
      ],
      forWhom: "Data engineering, аналитика, большие объёмы данных",
      timeline: "6–20 недель"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Масштабируемое облачное хранилище с минимальным обслуживанием.",
      fullDesc: "Современный DWH с независимым масштабированием compute и storage, безопасным sharing и минимальной настройкой. Snowpipe, моделирование и контроль затрат.\n\nДля тех, кто хочет enterprise-аналитику без классического DBA или sharing между подразделениями и партнёрами.",
      includes: [
        "Архитектура и настройка Snowflake",
        "Моделирование данных",
        "Автоingest Snowpipe",
        "Data sharing и marketplace",
        "RBAC и governance",
        "Оптимизация затрат"
      ],
      forWhom: "Аналитика, multi-cloud, масштабируемый DWH",
      timeline: "4–16 недель"
    },
    ingestion: {
      name: "Приём и интеграция данных",
      shortDesc: "Все источники в одной управляемой платформе через ETL/ELT.",
      fullDesc: "Данные в SaaS, БД, API, файлах и таблицах. Автоматические пайплайны с проверками качества, трансформацией и загрузкой по расписанию.\n\nОбработка ошибок, retry, lineage и алерты до поломки отчётов.",
      includes: [
        "Оценка и карта источников",
        "Разработка ETL / ELT",
        "Проверки качества данных",
        "Оркестрация и расписание",
        "Ошибки и алерты",
        "Lineage и документация"
      ],
      forWhom: "Data-команды, SaaS, БД, API, legacy",
      timeline: "4–12 недель"
    },
    copilot: {
      name: "Готовность к Copilot и ИИ",
      shortDesc: "Подготовка к Microsoft 365 Copilot: гигиена данных и adoption.",
      fullDesc: "Перед Copilot или AI Builder оцениваем безопасность, резидентность данных и готовность организации — безопасный pilot roadmap.\n\nЧувствительность, резидентность ОАЭ/Саудия/ЕС и pilot use-case с быстрым ROI.",
      includes: [
        "Чеклист безопасности и резидентности",
        "Обзор sensitivity labels",
        "Выбор pilot use-case",
        "Дорожная карта Copilot / AI Builder",
        "Рекомендации внедрения"
      ],
      forWhom: "Инновации, трансформация, регулируемые ОАЭ/Саудия/ЕС",
      timeline: "2–8 недель"
    },
    "power-apps": {
      name: "Кастомные Power Apps",
      shortDesc: "Canvas и model-driven приложения под ваши процессы.",
      fullDesc: "Заменяем операции на таблицах целевыми бизнес-приложениями. Canvas или model-driven с архитектурой данных, RBAC и мобильной поддержкой.\n\nОт форм до полноценных LOB apps с Dataverse.",
      includes: [
        "Дизайн и прототип",
        "Разработка Canvas / Model-driven",
        "Интеграция Dataverse",
        "Безопасность по ролям",
        "Мобильная оптимизация",
        "Админ-документация"
      ],
      forWhom: "LOB-менеджеры, операции",
      timeline: "4–12 недель"
    },
    training: {
      name: "Корпоративное обучение",
      shortDesc: "Практические workshop по Power BI, Power Apps и Power Automate.",
      fullDesc: "Чтобы инвестиции в Microsoft закрепились. Hands-on для аналитиков, citizen developers и executives на ваших данных.\n\nБез generic слайдов — лаборатории на вашем контексте, готовность с понедельника.",
      includes: [
        "Адаптированная программа",
        "Лаборатории на ваших данных",
        "Сессии с инструктором (online/onsite)",
        "Материалы после обучения"
      ],
      forWhom: "HR L&D, IT enablement",
      timeline: "1–5 дней на поток"
    },
    retainer: {
      name: "Ретейнер управляемой поддержки",
      shortDesc: "Экспертная поддержка с SLA и проактивным мониторингом.",
      fullDesc: "После go-live — ежемесячная поддержка: улучшения, баги, мониторинг, backlog grooming.\n\nSenior Microsoft-консультант на связи без штата в payroll.",
      includes: [
        "Ежемесячные часы поддержки",
        "Улучшения отчётов",
        "Исправление багов",
        "Мониторинг refresh",
        "Ежемесячный health check",
        "Backlog grooming"
      ],
      forWhom: "Клиенты после проекта",
      timeline: "Ежемесячно"
    },
    ml: {
      name: "ML и прогнозная аналитика",
      shortDesc: "Модели прогноза спроса, риска и аномалий из вашей истории.",
      fullDesc: "Паттерны в данных показывают, что будет дальше. Прогнозы, скоринг churn и риска, аномалии — результаты в Power BI и приложениях.\n\nОбъяснения, мониторинг точности и график переобучения.",
      includes: [
        "Проверка use-case и данных",
        "Обучение на Azure ML или Fabric",
        "Прогноз, классификация, аномалии",
        "Explainable результаты в BI/apps",
        "Мониторинг и retrain",
        "Документация модели"
      ],
      forWhom: "Финансы, операции, продажи, риск (≥1 год истории)",
      timeline: "6–14 недель"
    },
    "applied-ai": {
      name: "Прикладной ИИ и интеллектуальная автоматизация",
      shortDesc: "GenAI, document intelligence и агенты в ваших процессах.",
      fullDesc: "Практический ИИ для счетов, договоров, форм, Q&A по вашим документам, маршрутизации запросов и черновиков ответов. Azure OpenAI, AI Builder, Copilot Studio в вашем tenant.\n\nHuman-in-the-loop, политики, контроль затрат и качества.",
      includes: [
        "Извлечение из счетов, форм, договоров",
        "Ассистенты на вашем контенте",
        "Агенты Copilot Studio",
        "Human review и правила",
        "Политика, cost и quality",
        "Интеграция Automate, Teams, SharePoint"
      ],
      forWhom: "Операции, финансы, HR, legal, support с большим объёмом документов",
      timeline: "4–12 недель"
    },
    legacy: {
      name: "Модернизация legacy-систем",
      shortDesc: "Миграция старых БД, Excel и on-prem на современный Microsoft.",
      fullDesc: "Access, Excel/VBA, on-prem SharePoint и страшные in-house системы. Сохраняем рабочую логику, перестраиваем на Power Platform, Azure, Dataverse или Fabric поэтапно с parallel run.\n\nОтключение legacy только после доказанной замены и обучения.",
      includes: [
        "Инвентаризация систем",
        "Целевая архитектура и план миграции",
        "Очистка и миграция данных",
        "Rebuild на Power Platform / Azure / Fabric",
        "Parallel run и go-live",
        "План вывода legacy и обучение"
      ],
      forWhom: "Access, Excel/VBA, on-prem, end-of-life приложения",
      timeline: "8–24 недели"
    },
    website: {
      name: "Разработка сайтов и веб-приложений",
      shortDesc: "Современные сайты и веб-приложения под конверсию — end to end.",
      fullDesc: "Профессиональные сайты и веб-приложения: быстрые, премиальный вид, конверсия. Маркетинг, enrollment, порталы — продакшен-готовые продукты.\n\nResponsive, безопасный backend, платежи при необходимости, документация.",
      includes: [
        "UX/UI и бренд",
        "Responsive сайт или веб-приложение",
        "Backend, формы, интеграции",
        "CMS / admin при необходимости",
        "Performance, SEO, запуск",
        "Документация и обучение"
      ],
      forWhom: "Бизнес, академии, организации с digital presence",
      timeline: "4–16 недель"
    },
    mobile: {
      name: "Мобильные приложения iOS и Android",
      shortDesc: "iPhone, iPad, Android — в App Store сегодня; Google Play по запросу.",
      fullDesc: "Мобильные приложения, которыми пользуются семьи и клиенты — enrollment, обучение, порталы. Живые iOS в App Store; Android в том же проекте по запросу.\n\nСвязь с сайтом, Firebase, Stripe, аналитикой — мобильность часть системы.",
      includes: [
        "iOS с подачей в App Store",
        "Android и Google Play по запросу",
        "Backend, auth, безопасные потоки",
        "Платежи, enrollment, обучение",
        "Push, App Clips и платформенные фичи",
        "QA, запуск, post-release"
      ],
      forWhom: "Образование, сервисный бизнес, мобильность + web",
      timeline: "6–20 недель"
    }
  }
};

const tr: HomeDict = {
  common: {
    motto: "Gerçek kuzeyinizi bulun.",
    learnMore: "Daha fazla →",
    built: "Kurulan",
    liveProduct: "Canlı ürün",
    confidential: "Gizli",
    ongoingSupport: "Sürekli Microsoft desteği",
    seeDetails: "Ayrıntılar",
    partnerPortal: "Ortak portalı"
  },
  about: {
    eyebrow: "Avantajımız",
    title: "Neden Nurnex",
    stats: [
      {
        value: "5",
        label: "Bölgesel hub"
      },
      {
        value: "15",
        label: "Hizmet hattı"
      },
      {
        value: "5",
        label: "Hizmet verilen sektör"
      },
      {
        value: "1",
        label: "ABD genel merkezi"
      }
    ],
    values: [
      {
        title: "Kurumsal mimari",
        desc: "ABD kurumsal düzeyinde teslimat kalitesi — yönetilen veri modelleri, doğru güvenlik ve ölçeklenebilir temeller — Big-4 yükü olmadan."
      },
      {
        title: "Microsoft, YZ + dijital ürünler",
        desc: "Power BI, Power Platform, Azure, YZ ve makine öğrenmesi, legacy modernizasyonu — tam yığın gerektiğinde web ve iOS & Android uygulamaları."
      },
      {
        title: "Sınır ötesi teslimat",
        desc: "ABD merkezli; Avrupa, Orta Doğu ve Batı Asya'da hub'lar — işinizin olduğu yerde teslim ediyoruz."
      },
      {
        title: "Sabit fiyat netliği",
        desc: "Her proje Keşif Sprinti ile başlar. Büyük inşaat öncesi net kapsam, sabit fiyat, sürpriz yok."
      },
      {
        title: "Denetimli kalite",
        desc: "Her aşamada inceleme kapılarıyla kıdemli liderli mimari. Çözümler kalıcı inşa edilir."
      },
      {
        title: "Yetkinleştirme odağı",
        desc: "Sadece kurmuyoruz — ekibinizi eğitiyoruz ki çözümler kalsın. Bilgi transferi her projede."
      }
    ]
  },
  work: {
    eyebrow: "Seçilmiş işler",
    title: "Seçilmiş dijital ürünler ve Microsoft teslimi",
    intro: "Yayınladığımız canlı ürün siteleri ve iOS uygulamaları ile anonim Microsoft analitik ve otomasyon teslimi. Android / Google Play yapıları iOS ile taleple mevcut.",
    liveProduct: "Canlı ürün",
    built: "Kurulan",
    ongoingSupport: "Sürekli Microsoft desteği",
    confidential: "Gizli",
    referenceNda: "NDA kapsamında taleple referans mevcut.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Eğitim · STEM",
        title: "Web sitesi + iOS uygulaması + Microsoft desteği",
        description: "Robotik ve kodlama akademisi için uçtan uca dijital ürün: programlar ve kayıt için üretim web sitesi ve App Store'da başvuru, faturalama ve aile iş akışları için mobil uygulama.",
        stack: [
          "Web sitesi",
          "iOS uygulaması",
          "Kayıt",
          "Stripe faturalama",
          "Firebase"
        ],
        support: [
          "İş akışı ve onay otomasyonu",
          "Power BI yönetici panoları"
        ],
        links: [
          {
            label: "Canlı web sitesi"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Eğitim · Satranç",
        title: "iOS eğitim uygulaması + sürekli analitik desteği",
        description: "Genç oyuncular için aile dostu satranç eğitim uygulaması — bulmacalar, hafıza, oturum takibi ve kayıt akışları — App Store'da ve Microsoft analitik desteğiyle.",
        stack: [
          "iOS uygulaması",
          "Eğitim modülleri",
          "Yerel ilerleme",
          "Kayıt"
        ],
        support: [
          "İş akışı ve onay otomasyonu",
          "Power BI yönetici panoları"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "YZ · OCR",
        title: "Ürün web sitesi",
        description: "Voiceido için canlı ürün sitesi — çevredeki bilgiyi yakalayıp okumaya ve anlamaya yardımcı OCR YZ. Chrome eklentisi ve Mac indirme yolları ve cihazda kalan veri için gizlilik önceliği.",
        stack: [
          "Web sitesi",
          "Ürün konumlandırma",
          "Chrome CTA",
          "Mac indirme"
        ],
        support: [],
        links: [
          {
            label: "Canlı web sitesi"
          }
        ]
      },
      {
        client: "Regional Operations Client",
        category: "Microsoft · Analitik",
        title: "Power BI yönetici paketi + onay otomasyonu",
        description: "Çok varlıklı operasyon ekibi için anonim proje: yönetilen Power BI panoları Excel raporlarının yerini aldı, Power Automate onay akışları ve belgelenmiş devir ile tek güvenilir kaynak.",
        stack: [
          "Power BI",
          "Veri modelleme",
          "Satır düzeyinde güvenlik",
          "Power Automate"
        ],
        support: [
          "Yönetilen destek retainer'ı",
          "İki haftada bir sağlık incelemeleri"
        ],
        links: [],
        note: "Müşteri adı NDA kapsamında gizli. Sonuçlar: güvenilir aylık KPI'lar ve denetime hazır onay izleri."
      }
    ]
  },
  process: {
    eyebrow: "Yöntemimiz",
    title: "Nasıl çalışıyoruz",
    intro: "Her proje altı aşamalı kanıtlanmış metodolojiyi izler — tanışmadan uzun vadeli desteğe. Bölgesel Elçi veya doğrudan e-posta; her iki yol aynı sürece girer. Ayrıntı için fazaya tıklayın.",
    seeDetails: "Ayrıntılar",
    collapse: "Daralt",
    governanceTitle: "Yönetişim ve şeffaflık yığını",
    governance: [
      {
        name: "Dokümantasyon",
        desc: "Kurarken yazılır, sizde kalır"
      },
      {
        name: "Proje panosu",
        desc: "Her görev ve değişiklik izlenir"
      },
      {
        name: "İki haftada bir inceleme",
        desc: "Müşteri uyum toplantıları"
      },
      {
        name: "İnceleme kapıları",
        desc: "QA kontrollü dağıtımlar"
      }
    ],
    ctaBody: "Her teslim, her karar, her dokümantasyon satırı — proje süresinden bağımsız sizindir.",
    cta: "Keşif görüşmesiyle başlayın",
    phases: [
      {
        num: "01",
        tag: "BAŞLANGIÇ",
        title: "Elçi veya doğrudan intake",
        summary: "Bölgenizdeki Nurnex Elçisiyle veya doğrudan bize yazın. Her iki yol aynı keşif sürecine çıkar.",
        details: [
          "Yerel ortak mı? Elçiniz gizli brifing ve ilk teknik görüşme için bağlam toplar.",
          "Doğrudan mı? consulting@nurnex.com — aynı Keşif Sprinti yolu.",
          "Her durumda proje boyunca özel irtibat kişiniz olur."
        ]
      },
      {
        num: "02",
        tag: "TEŞHİS",
        title: "Keşif ve derinlemesine inceleme",
        summary: "Zorlukları haritalamak için yapılandırılmış ilk görüşme — ardından iki haftalık ön keşif.",
        details: [
          "İlk görüşme teşhis: sorunlar, acı noktaları ve hedef boşluğu.",
          "Geçici, kapsamlı sistem erişimi ve metodik değerlendirme.",
          "İki hafta içinde teknik borç, quick win ve fırsatlar raporu."
        ]
      },
      {
        num: "03",
        tag: "TEKLİF",
        title: "Tam teklif ve mimari",
        summary: "Sabit kapsamlı teklif: tam resim, zaman çizelgesi, ekip ve metodoloji.",
        details: [
          "Resmi toplantı: mimari, kilometre taşları ve ekip üyeleri.",
          "Zaman çizelgesi, iki haftalık check-in, eskalasyon ve başarı ölçüleri.",
          "Kalite yönetimi: tek proje panosu ve her bulgu için dokümantasyon."
        ]
      },
      {
        num: "04",
        tag: "UYGULAMA",
        title: "Kur, incele, teslim et",
        summary: "PM, QA ve iki haftalık görüşmelerle denetimli döngü — inceleme kapısı olmadan çıkmaz.",
        details: [
          "PM takvimi, QA her değişikliği kontrol eder.",
          "İki haftalık uyum görüşmeleri; elçi köprü olarak kalır.",
          "Her görev ve karar panoda — tam denetim izi sizin."
        ]
      },
      {
        num: "05",
        tag: "DEVİR",
        title: "Tam mülkiyet devri",
        summary: "Kurduğumuz ve izlediğimiz her şey sizin — pano ve dokümantasyon birlikte devredilir.",
        details: [
          "Tam dokümantasyon: mimari kararlar, runbook, konfigürasyon.",
          "Görev, durum, yorum ve çözüm geçmişi olan pano.",
          "İç ekibinizin bağımsız işletmesi için bilgi transferi."
        ]
      },
      {
        num: "06",
        tag: "SÜREKLİLİK",
        title: "Retainer ve uzun vadeli destek",
        summary: "Yönetilen destek veya on-call — sistemler sağlıklı, dokümantasyon güncel.",
        details: [
          "Aylık retainer: geliştirme, izleme, proaktif kontroller.",
          "Olay başına esnek on-call ve öncelikli SLA.",
          "Kısa veya uzun — tüm dokümantasyon ve artefaktlara kalıcı erişim."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Bizimle ortak olun",
    title: "Nurnex Elçisi olun",
    body: "Ülkenizde güçlü bağlantılarınız var mı? Nurnex'i yerelde temsil edin, hizmetlerimize ihtiyaç duyan kuruluşlara kapı açın ve köprü olun.",
    roles: [
      {
        title: "Nurnex'i temsil edin",
        desc: "Ülkenizde işletmeler, okullar ve kamu ile güvenilir yerel yüzümüz olun."
      },
      {
        title: "Doğru kapıları açın",
        desc: "Pano, otomasyon, site veya uygulama ihtiyacı olanları tanıtın, ilk görüşmeyi ayarlayın."
      },
      {
        title: "Köprü olun",
        desc: "Önemli toplantılara katılın, çevirin, iletişimi sürdürün."
      },
      {
        title: "İstekleri bize iletin",
        desc: "Sorular ve yeni taleplerle ilişkiler ilerlesin."
      }
    ],
    perks: [
      "Müşteri çalışması için ücret ve yeni müşteri bonusları",
      "Ücret yok, günlük saat yok, satış hedefi yok",
      "Teknik iş, teklif ve fiyatlandırma bizde",
      "Onboarding, katalog ve mesaj şablonları"
    ],
    regionsLabel: "Şu anda kabul ediyoruz",
    regions: [
      "BAE ve KİK",
      "Azerbaycan",
      "Türkiye",
      "Polonya ve AB",
      "Orta Asya"
    ],
    form: {
      applyTitle: "Katılmak için başvurun",
      applyIntro: "Kendinizden bahsedin. Program detaylarını göndeririz.",
      fullName: "Ad soyad",
      email: "E-posta",
      phone: "Telefon / WhatsApp",
      country: "Ülke",
      city: "Şehir",
      languages: "Diller",
      languagesPlaceholder: "ör. Türkçe, İngilizce",
      linkedin: "LinkedIn profili",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Geçmişiniz ve tanıdığınız kuruluşlar",
      backgroundPlaceholder: "Deneyim, sektörler ve ağınızdaki kurum türleri.",
      source: "Bizi nereden duydunuz?",
      consentBefore: "Elçi Programı hakkında Nurnex'in benimle iletişime geçmesine,",
      consentLink: "Gizlilik Politikası",
      consentAfter: "nda açıklandığı gibi, onay veriyorum.",
      submit: "Başvuruyu gönder",
      sending: "Gönderiliyor…"
    },
    successTitle: "Başvuru alındı",
    successBody: "Teşekkürler. Her başvuruyu kişisel inceler ve birkaç iş günü içinde e-posta ile yanıtlarız.",
    errorBefore: "Bir hata oluştu. Tekrar deneyin veya bize yazın:",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Sektör uzmanlığı",
    title: "Hizmet verdiğimiz sektörler",
    items: [
      "Finansal hizmetler",
      "Sağlık",
      "Eğitim",
      "Lojistik",
      "Kamu"
    ]
  },
  map: {
    eyebrow: "Küresel varlık",
    title: "Nerede faaliyet gösteriyoruz",
    cities: [
      {
        name: "Boston",
        region: "ABD genel merkezi",
        coverage: "Amerika ve küresel operasyonlar"
      },
      {
        name: "Warsaw",
        region: "Avrupa hub'ı",
        coverage: "AB ve Kuzey Avrupa"
      },
      {
        name: "Istanbul",
        region: "Türkiye hub'ı",
        coverage: "Türkiye, Balkanlar ve Doğu Akdeniz"
      },
      {
        name: "Baku",
        region: "Batı Asya hub'ı",
        coverage: "Kafkasya ve Orta Asya"
      },
      {
        name: "Dubai",
        region: "Orta Doğu hub'ı",
        coverage: "KİK ve MENA"
      }
    ]
  },
  servicesUi: {
    learnMore: "Daha fazla →",
    includesLabel: "Dahil olanlar",
    forWhomLabel: "Kimler için",
    timelineLabel: "Tipik süre",
    closeLabel: "Kapat",
  },
  serviceCards: {
    discovery: {
      name: "Keşif ve Yol Haritası Sprinti",
      shortDesc: "Veri ortamınızın hızlı değerlendirmesi ve öncelikli dönüşüm yol haritası.",
      fullDesc: "Mevcut Microsoft ortamınızı değerlendirdiğimiz, kilit paydaşlarla görüştüğümüz ve uygulama için mimari öneriler ve sabit fiyat teklifi içeren öncelikli bir yol haritası sunduğumuz odaklı 1 haftalık çalışma.\n\nM365 kiracınızı, veri kaynaklarınızı ve uygulama manzarasını inceleyerek en yüksek ROI fırsatlarını buluruz. Tozlanan 100 sayfalık rapor değil — net, uygulanabilir bir planla ayrılırsınız.",
      includes: [
        "Paydaş görüşmeleri",
        "M365 / veri / uygulama değerlendirmesi",
        "ROI'ye göre sıralanmış use-case backlog",
        "Mimari ve lisanslama taslağı",
        "90 günlük uygulama yol haritası"
      ],
      forWhom: "CTO'lar, BT direktörleri, dijital dönüşüm liderleri",
      timeline: "1–2 hafta"
    },
    "powerbi-exec": {
      name: "Power BI Yönetici Panoları",
      shortDesc: "Yönetici kararlarını destekleyen gerçek zamanlı analitik ve KPI panoları.",
      fullDesc: "Dağınık Excel raporlarını tek güvenilir kaynakla değiştirin. Doğru veri modeli, güvenlik ve otomatik yenileme ile yönetimin gerçekten güvendiği yönetilen Power BI panoları tasarlayıp kuruyoruz.\n\nKPI keşfinden üretime — gerçek iş sorularını yanıtlayan ve otomatik güncellenen panolar.",
      includes: [
        "KPI keşif atölyesi",
        "Semantik veri modeli",
        "3–8+ panel sayfası",
        "Satır düzeyinde güvenlik",
        "Otomatik yenileme",
        "Dokümantasyon ve devir eğitimi"
      ],
      forWhom: "CFO, COO, departman başkanları, BI yöneticileri",
      timeline: "Kapsama göre 3–12 hafta"
    },
    workflow: {
      name: "İş Akışı ve Onay Otomasyonu",
      shortDesc: "Manuel süreçleri ortadan kaldıran Power Automate akışları.",
      fullDesc: "E-posta zinciri onaylarını ve manuel takibi kaldırıyoruz. Süreçlerinizi haritalayıp Power Automate ve Dataverse ile tam denetim izi, bildirim ve SLA içeren otomasyon kuruyoruz.\n\nMasraf onayları, işe alım veya tedarik zincirleri — uyum ekibinizin seveceği güvenilir otomasyon.",
      includes: [
        "Süreç haritalama",
        "Otomatik onay akışları",
        "SharePoint / Dataverse entegrasyonu",
        "Bildirimler ve SLA takibi",
        "Yönetici dokümantasyonu"
      ],
      forWhom: "Operasyon, İK, finans, BT",
      timeline: "Karmaşıklığa göre 2–12 hafta"
    },
    "powerbi-rescue": {
      name: "Power BI / Excel kurtarma",
      shortDesc: "Bozuk raporları düzeltme, yavaş modelleri hızlandırma, legacy Excel geçişi.",
      fullDesc: "Raporlar yavaş, bozuk veya güvenilmiyor. Kök nedeni teşhis eder, modeli yeniden yapılandırır, DAX optimizasyonu yapar, yenileme sorunlarını çözer ve performanslı dokümante çözüm teslim ederiz.\n\n45 dakikalık yenilemeleri dakikaların altına indirdik. Ekibin veriye güvenini geri kazandırırız.",
      includes: [
        "Performans teşhisi",
        "Model ve DAX refaktörü",
        "Yenileme optimizasyonu",
        "Kullanım dokümantasyonu"
      ],
      forWhom: "Bozuk/yavaş Power BI veya dev Excel kullanan ekipler",
      timeline: "1–5 hafta"
    },
    coe: {
      name: "Power Platform CoE ve yönetişim",
      shortDesc: "DLP, ortam stratejisi ve izleme ile mükemmellik merkezi.",
      fullDesc: "Gölge BT kaosunu önleyin. Power Platform'u güvenle ölçeklemek için CoE çerçevesi — ortamlar, güvenlik politikaları ve citizen developer sınırları.\n\nDLP'den ALM pipeline'lara — risk olmadan inovasyon.",
      includes: [
        "Ortam stratejisi",
        "DLP politikaları",
        "ALM / pipeline kurulumu",
        "İzleme panoları",
        "Citizen developer politikası",
        "Yönetici eğitimi"
      ],
      forWhom: "CIO'lar, BT yönetişimi, düzenlenmiş sektörler",
      timeline: "4–14 hafta"
    },
    "azure-pipelines": {
      name: "Azure veri pipeline'ları",
      shortDesc: "Azure'da uçtan uca veri mühendisliği: alım, dönüşüm, ambarlama.",
      fullDesc: "Silo kaynakları güvenilir, yönetilen bir platforma bağlarız. ADF, Synapse veya Fabric ile üretim pipeline'ları — izleme, CI/CD, dokümantasyon.\n\nLakehouse, yıldız şema veya hibrit — sorun kesintiye dönmeden uyarı veren pipeline'lar.",
      includes: [
        "Pipeline mimari tasarımı",
        "ADF / Synapse / Fabric uygulaması",
        "Lakehouse / warehouse deseni",
        "İzleme ve uyarı",
        "Temel CI/CD"
      ],
      forWhom: "Veri mühendisliği ekipleri, BT",
      timeline: "6 hafta – 6 ay"
    },
    databricks: {
      name: "Databricks Lakehouse analitiği",
      shortDesc: "Delta Lake ile Azure Databricks'te birleşik mühendislik, analitik ve ML.",
      fullDesc: "Veri mühendisliği, bilim ve iş analitiğini tek açık platformda birleştiririz. Medallion, Unity Catalog ve optimize Spark ile Azure'da lakehouse.\n\nBatch, streaming veya ölçekli ML — öngörülebilir maliyet.",
      includes: [
        "Lakehouse mimarisi (Bronze / Silver / Gold)",
        "Delta Lake uygulaması",
        "Spark geliştirme ve optimizasyon",
        "Unity Catalog ve erişim",
        "MLflow ile ML iş akışı",
        "Maliyet ve küme optimizasyonu"
      ],
      forWhom: "Veri mühendisliği, analitik, büyük veri hacimleri",
      timeline: "6–20 hafta"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Bakımı minimal, anında elastik bulut veri ambarı.",
      fullDesc: "Compute ve depolamayı bağımsız ölçekleyen, güvenli paylaşımlı modern ambar. Snowpipe, modelleme ve fatura sürprizlerini önleyen maliyet kontrolleri.\n\nKlasik DBA karmaşıklığı olmadan kurumsal analitik veya birimler arası paylaşım.",
      includes: [
        "Snowflake mimari ve kurulum",
        "Boyutsal veri modelleme",
        "Snowpipe otomatik alım",
        "Veri paylaşımı ve marketplace",
        "Rol tabanlı erişim",
        "Maliyet optimizasyonu"
      ],
      forWhom: "Analitik ekipleri, çoklu bulut, ölçeklenebilir ambar",
      timeline: "4–16 hafta"
    },
    ingestion: {
      name: "Veri alımı ve entegrasyon",
      shortDesc: "Her kaynağı güvenilir ETL/ELT ile tek yönetilen platforma bağlama.",
      fullDesc: "Veriler SaaS, veritabanları, API'ler, dosyalar ve tablolarda. Otomatik alım, kalite kontrolleri, dönüşüm ve zamanlanmış yükleme.\n\nHata yönetimi, retry, lineage ve uyarılar — aşağı akış raporları kırılmadan önce haberdar olursunuz.",
      includes: [
        "Kaynak bağlantı değerlendirmesi",
        "ETL / ELT geliştirme",
        "Veri kalitesi kuralları",
        "Orkestrasyon ve zamanlama",
        "Hata işleme ve uyarı",
        "Lineage ve dokümantasyon"
      ],
      forWhom: "SaaS, DB, API, dosya ve legacy bağlayan veri ekipleri",
      timeline: "4–12 hafta"
    },
    copilot: {
      name: "Copilot ve YZ hazırlığı",
      shortDesc: "Microsoft 365 Copilot için veri hijyeni ve benimseme hazırlığı.",
      fullDesc: "Copilot veya AI Builder öncesi güvenlik, veri yerleşimi ve kurumsal hazırlığı değerlendiririz — güvenli pilot yol haritası.\n\nHassasiyet etiketleri, BAE/Suudi/AB yerleşimi ve en hızlı ROI pilot use-case'leri.",
      includes: [
        "Güvenlik ve yerleşim kontrol listesi",
        "Hassasiyet etiketi incelemesi",
        "Pilot use-case belirleme",
        "Copilot / AI Builder yol haritası",
        "Uygulama önerileri"
      ],
      forWhom: "İnovasyon, dönüşüm, BAE/Suudi/AB düzenlemeli firmalar",
      timeline: "2–8 hafta"
    },
    "power-apps": {
      name: "Özel Power Apps",
      shortDesc: "Süreçlerinize özel canvas ve model-driven uygulamalar.",
      fullDesc: "Tablo odaklı operasyonları amaçlı iş uygulamalarıyla değiştiririz. Canvas veya model-driven, veri mimarisi, RBAC ve mobil destek.\n\nFormlardan tam LOB uygulamalara — Dataverse ile kurumsal güvenilirlik.",
      includes: [
        "Uygulama tasarımı ve prototip",
        "Canvas veya model-driven geliştirme",
        "Dataverse entegrasyonu",
        "Rol tabanlı güvenlik",
        "Mobil optimizasyon",
        "Yönetici dokümantasyonu"
      ],
      forWhom: "İş hattı yöneticileri, operasyon ekipleri",
      timeline: "4–12 hafta"
    },
    training: {
      name: "Kurumsal eğitim",
      shortDesc: "Power BI, Power Apps ve Power Automate için uygulamalı atölyeler.",
      fullDesc: "Microsoft yatırımınızın kalıcı olmasını sağlayın. Analistler, citizen developer'lar ve yöneticiler için verilerinize uygun hands-on atölyeler.\n\nJenerik slayt yok — Pazartesi uygulamaya hazır çıkış.",
      includes: [
        "Özelleştirilmiş müfredat",
        "Verilerinizle laboratuvarlar",
        "Eğitmenli oturumlar (sanal/yerinde)",
        "Eğitim sonrası referanslar"
      ],
      forWhom: "İK L&D, BT etkinleştirme",
      timeline: "Kohort başına 1–5 gün"
    },
    retainer: {
      name: "Yönetilen destek retainer'ı",
      shortDesc: "Garantili yanıt süreleri ve proaktif izleme ile sürekli uzman destek.",
      fullDesc: "Canlıya geçişten sonra aylık destek: iyileştirmeler, hata düzeltmeleri, performans izleme, backlog grooming.\n\nTam zamanlı işe alım yükü olmadan kıdemli Microsoft danışmanı.",
      includes: [
        "Aylık destek saatleri",
        "Rapor iyileştirmeleri",
        "Hata düzeltmeleri",
        "Yenileme izleme",
        "Aylık sağlık kontrolü",
        "Backlog grooming"
      ],
      forWhom: "Proje sonrası müşteriler",
      timeline: "Devam eden aylık"
    },
    ml: {
      name: "Makine öğrenmesi ve tahminsel analitik",
      shortDesc: "Geçmişinizden talep tahmini, risk ve kaçan anomaliler için modeller.",
      fullDesc: "Verinizdeki kalıplar sırada ne olacağını gösterir. Tahmin, churn/risk skoru, anomali — sonuçlar Power BI ve uygulamalarda.\n\nAçıklanabilir sonuçlar, doğruluk izleme ve yeniden eğitim takvimi.",
      includes: [
        "Use-case ve veri fizibilitesi",
        "Azure ML veya Fabric'te eğitim",
        "Tahmin, sınıflandırma, anomali",
        "BI/uygulamalarda açıklanabilir sonuçlar",
        "Doğruluk izleme ve retrain",
        "Model dokümantasyonu"
      ],
      forWhom: "Finans, operasyon, satış, risk (≥1 yıl veri)",
      timeline: "6–14 hafta"
    },
    "applied-ai": {
      name: "Uygulamalı YZ ve akıllı otomasyon",
      shortDesc: "GenAI, belge zekâsı ve ajanlar mevcut çalışma şeklinize entegre.",
      fullDesc: "Faturalar, sözleşmeler, formlar; kendi içerikten Q&A; talep sıralama; onay için taslak yanıtlar. Azure OpenAI, AI Builder, Copilot Studio kendi tenant'ınızda.\n\nİnsan döngüde, kullanım kuralları, maliyet ve kalite kontrolleri.",
      includes: [
        "Fatura, form, sözleşme çıkarımı",
        "İçeriğinize dayalı bilgi asistanları",
        "Copilot Studio özel ajanlar",
        "İnsan inceleme adımları",
        "YZ kullanım politikası ve izleme",
        "Automate, Teams, SharePoint entegrasyonu"
      ],
      forWhom: "Yüksek hacimli belge/talep ile operasyon, finans, İK, hukuk, destek",
      timeline: "4–12 hafta"
    },
    legacy: {
      name: "Eski sistem modernizasyonu",
      shortDesc: "Eski veritabanları ve on-prem araçları modern Microsoft platformuna taşıma.",
      fullDesc: "Access, Excel/VBA, on-prem SharePoint ve dokunulması zor sistemler. Çalışan mantığı koruyup Power Platform, Azure, Dataverse veya Fabric'e aşamalı geçiş.\n\nParalel çalışma ile operasyon durmaz; kanıtlanınca eski araçlar kapatılır.",
      includes: [
        "Sistem envanteri",
        "Hedef mimari ve aşamalı plan",
        "Veri temizliği ve migrasyon",
        "Power Platform / Azure / Fabric yeniden yapı",
        "Paralel çalışma ve canlıya geçiş",
        "Eski sistem kapatma ve eğitim"
      ],
      forWhom: "Access, legacy Excel/VBA, on-prem, EOL uygulamalar",
      timeline: "Kapsama göre 8–24 hafta"
    },
    website: {
      name: "Web sitesi ve web uygulama geliştirme",
      shortDesc: "Dönüşüm odaklı modern siteler ve uçtan uca web uygulamaları.",
      fullDesc: "Premium görünüm, hızlı yükleme, ziyaretçiyi müşteriye çeviren siteler ve uygulamalar. Pazarlama, kayıt, portallar — üretime hazır ürünler.\n\nResponsive, güvenli backend, ödeme entegrasyonları, dokümantasyon.",
      includes: [
        "UX/UI ve marka uyumu",
        "Responsive site veya web uygulaması",
        "Güvenli backend ve entegrasyonlar",
        "CMS / admin iş akışları",
        "Performans, SEO, lansman",
        "Devir dokümantasyonu ve eğitim"
      ],
      forWhom: "Dijital vitrin veya özel web ürünü ihtiyacı olan kuruluşlar",
      timeline: "Kapsama göre 4–16 hafta"
    },
    mobile: {
      name: "iOS ve Android mobil uygulama geliştirme",
      shortDesc: "iPhone, iPad, Android — bugün App Store; Google Play taleple.",
      fullDesc: "Ailelerin ve müşterilerin kullandığı mobil uygulamalar — kayıt, eğitim, portallar. Canlı iOS App Store ürünleri; Android aynı projede taleple.\n\nWeb, Firebase, Stripe, analitik bağlantısı — mobil iş sisteminin parçası.",
      includes: [
        "App Store gönderimi ile iOS",
        "Android ve Google Play taleple",
        "Backend, auth, güvenli akışlar",
        "Ödeme, kayıt, eğitim özellikleri",
        "Push, App Clips ve platform özellikleri",
        "QA, lansman, bakım seçenekleri"
      ],
      forWhom: "Eğitim, hizmet işletmeleri, web yanında mobil",
      timeline: "Platforma göre 6–20 hafta"
    }
  }
};

const ar: HomeDict = {
  common: {
    motto: "اعثر على وجهتك الحقيقية.",
    learnMore: "اعرف المزيد →",
    built: "ما بُني",
    liveProduct: "منتج حي",
    confidential: "سري",
    ongoingSupport: "دعم Microsoft المستمر",
    seeDetails: "التفاصيل",
    partnerPortal: "بوابة الشركاء"
  },
  about: {
    eyebrow: "ميزتنا",
    title: "لماذا Nurnex",
    stats: [
      {
        value: "5",
        label: "مراكز إقليمية"
      },
      {
        value: "15",
        label: "خطوط خدمة"
      },
      {
        value: "5",
        label: "قطاعات نخدمها"
      },
      {
        value: "1",
        label: "المقر في الولايات المتحدة"
      }
    ],
    values: [
      {
        title: "هندسة مؤسسية",
        desc: "جودة تسليم بمستوى المؤسسات الأمريكية — نماذج بيانات محكومة وأمان سليم وأسس قابلة للتوسع — دون أعباء Big-4."
      },
      {
        title: "Microsoft والذكاء الاصطناعي والمنتجات الرقمية",
        desc: "Power BI وPower Platform وAzure والذكاء الاصطناعي والتعلم الآلي وتحديث الأنظمة القديمة — بالإضافة إلى المواقع وتطبيقات iOS وAndroid عند الحاجة للمكدس الكامل."
      },
      {
        title: "تسليم عبر الحدود",
        desc: "مقرنا في الولايات المتحدة ومراكز في أوروبا والشرق الأوسط وغرب آسيا — نُسلّم حيث يعمل عملك."
      },
      {
        title: "وضوح السعر الثابت",
        desc: "كل مشروع يبدأ بسبرنت اكتشاف. نطاق واضح وسعر ثابت بلا مفاجآت قبل أي بناء كبير."
      },
      {
        title: "جودة خاضعة للإشراف",
        desc: "هندسة بقيادة كبار وبوابات مراجعة في كل مرحلة. حلول تُبنى لتدوم."
      },
      {
        title: "التركيز على التمكين",
        desc: "لا نبني فقط — نُدرّب فريقك ليبقى الحل بعد مغادرتنا. نقل المعرفة جزء من كل مشروع."
      }
    ]
  },
  work: {
    eyebrow: "أعمال مختارة",
    title: "منتجات رقمية مختارة وتسليم Microsoft",
    intro: "مواقع منتجات حية وتطبيقات iOS أطلقناها، مع تسليم تحليلات وأتمتة Microsoft مجهول الهوية. إصدارات Android / Google Play متاحة عند الطلب مع iOS.",
    liveProduct: "منتج حي",
    built: "ما بُني",
    ongoingSupport: "دعم Microsoft المستمر",
    confidential: "سري",
    referenceNda: "مرجع متاح بموجب NDA عند الطلب.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "تعليم · STEM",
        title: "موقع + تطبيق iOS + دعم Microsoft",
        description: "تسليم منتج رقمي شامل لأكاديمية روبوتات وبرمجة: موقع إنتاج للبرامج والتسجيل وتطبيق على App Store للطلبات والفوترة وسير عمل العائلة.",
        stack: [
          "موقع",
          "تطبيق iOS",
          "تسجيل",
          "فوترة Stripe",
          "Firebase"
        ],
        support: [
          "أتمتة سير العمل والموافقات",
          "لوحات Power BI التنفيذية"
        ],
        links: [
          {
            label: "موقع حي"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "تعليم · شطرنج",
        title: "تطبيق تدريب iOS + دعم تحليلات مستمر",
        description: "تطبيق تدريب شطرنج آمن للعائلة للاعبين الصغار — ألغاز وتمارين ذاكرة وتتبع جلسات وتسجيل في الأكاديمية — على App Store مع دعم تحليلات Microsoft.",
        stack: [
          "تطبيق iOS",
          "وحدات تدريب",
          "تقدم محلي",
          "تسجيل"
        ],
        support: [
          "أتمتة سير العمل والموافقات",
          "لوحات Power BI التنفيذية"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "ذكاء اصطناعي · OCR",
        title: "موقع المنتج",
        description: "موقع حي لـ Voiceido — OCR بالذكاء الاصطناعي لالتقاط المعلومات وقراءتها وفهمها. من الالتقاط إلى التحليل، مع مسارات لامتداد Chrome وتنزيل Mac وخصوصية ما يبقى على الجهاز.",
        stack: [
          "موقع",
          "تموضع المنتج",
          "Chrome CTA",
          "تنزيل Mac"
        ],
        support: [],
        links: [
          {
            label: "موقع حي"
          }
        ]
      },
      {
        client: "Regional Operations Client",
        category: "Microsoft · تحليلات",
        title: "حزمة Power BI التنفيذية + أتمتة الموافقات",
        description: "مشروع مجهول لفريق عمليات متعدد الكيانات: لوحات Power BI محكومة حلت محل تقارير Excel، مع Power Automate وتسليم موثق لمصدر حقيقة واحد.",
        stack: [
          "Power BI",
          "نمذجة البيانات",
          "أمان الصف",
          "Power Automate"
        ],
        support: [
          "عقد دعم مُدار",
          "مراجعات صحة كل أسبوعين"
        ],
        links: [],
        note: "اسم العميل محجوب بموجب NDA. النتائج: KPI شهرية موثوقة ومسارات موافقة جاهزة للتدقيق."
      }
    ]
  },
  process: {
    eyebrow: "منهجيتنا",
    title: "كيف نعمل",
    intro: "كل مشروع يتبع منهجية من ست مراحل — من التعارف إلى الدعم طويل الأمد. عبر سفير إقليمي أو بريد مباشر؛ كلا المسارين لنفس العملية. انقر أي مرحلة للتفاصيل.",
    seeDetails: "التفاصيل",
    collapse: "طي",
    governanceTitle: "حزمة الحوكمة والشفافية",
    governance: [
      {
        name: "التوثيق",
        desc: "يُكتب أثناء البناء ويبقى لكم"
      },
      {
        name: "لوحة المشروع",
        desc: "كل مهمة وتغيير مُتتبّع"
      },
      {
        name: "مراجعات كل أسبوعين",
        desc: "اجتماعات مواءمة مع العميل"
      },
      {
        name: "بوابات المراجعة",
        desc: "نشر خاضع لـ QA"
      }
    ],
    ctaBody: "كل مُسلّم وكل قرار وكل سطر توثيق — لكم بغض النظر عن مدة المشروع.",
    cta: "ابدأ بمكالمة اكتشاف",
    phases: [
      {
        num: "01",
        tag: "البدء",
        title: "سفير أو استقبال مباشر",
        summary: "ابدأ بسفير Nurnex في منطقتك — أو راسلنا مباشرة. كلا المسارين لنفس الاكتشاف.",
        details: [
          "تفضل شريكاً محلياً؟ السفير يقدم إحاطة سرية ويجمع السياق للمكالمة التقنية الأولى.",
          "مباشرة؟ consulting@nurnex.com — نفس مسار سبرنت الاكتشاف.",
          "في كل الحالات مُنسّق مخصص طوال المشروع."
        ]
      },
      {
        num: "02",
        tag: "التشخيص",
        title: "الاكتشاف والغوص العميق",
        summary: "مكالمة أولى منظمة ثم اكتشاف أولي لأسبوعين مع وصول مؤقت لبيئتكم.",
        details: [
          "المكالمة الأولى تشخيصية: المشاكل ونقاط الألم والفجوة نحو الهدف.",
          "وصول مؤقت ومحدود للأنظمة وتقييم منهجي.",
          "خلال أسبوعين تقرير أولي للديون التقنية والمكاسب السريعة والفرص."
        ]
      },
      {
        num: "03",
        tag: "العرض",
        title: "عرض كامل ومعمارية",
        summary: "عرض بنطاق ثابت: الصورة الكاملة والجدول والفريق والمنهجية.",
        details: [
          "اجتماع رسمي للمعمارية والمعالم والفريق الداعم.",
          "الجدول ومراجعات كل أسبوعين والتصعيد ومقاييس النجاح.",
          "جودة محكومة: لوحة واحدة وتوثيق لكل finding — شفافية كاملة."
        ]
      },
      {
        num: "04",
        tag: "التنفيذ",
        title: "بناء ومراجعة وتسليم",
        summary: "دورة بإشراف مع PM وQA واجتماعات كل أسبوعين — لا شيء يخرج دون بوابات.",
        details: [
          "PM يملك الجدول وQA يتحكم بكل تغيير قبل بيئتكم.",
          "اجتماعات كل أسبوعين؛ السفير جسر مباشر.",
          "كل عمل موثق على اللوحة — مسار تدقيق كامل لكم."
        ]
      },
      {
        num: "05",
        tag: "التسليم",
        title: "نقل ملكية كامل",
        summary: "كل ما بنيناه ووثقناه وتابعناه يصبح لكم — اللوحة والتوثيق مع التسليم.",
        details: [
          "توثيق كامل: قرارات معمارية وأدلة تشغيل ودروس مستفادة.",
          "لوحة المشروع بكل مهمة وتعليق وحل — تاريخ كامل.",
          "جلسات نقل معرفة لتشغيل وتوسيع كل شيء باستقلالية."
        ]
      },
      {
        num: "06",
        tag: "الاستمرارية",
        title: "عقد دعم ودعم طويل الأمد",
        summary: "دعم مُدار أو صيانة عند الطلب — الأنظمة سليمة والتوثيق حديث.",
        details: [
          "عقد شهري لساعات دعم وتحسينات ومراقبة استباقية.",
          "صيانة عند الطلب بمرونة الدفع لكل حادث وSLA أولوية.",
          "قصير أو طويل — وصول كامل للتوثيق والمُخرجات إلى الأبد."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "شاركنا",
    title: "كن سفير Nurnex",
    body: "لديك شبكة قوية في بلدك؟ مثّل Nurnex محلياً، افتح الأبواب للمؤسسات التي تحتاج خدماتنا، وكن الجسر بينهم وفريقنا.",
    roles: [
      {
        title: "مثّل Nurnex",
        desc: "وجهنا المحلي الموثوق مع الشركات والمدارس والقطاع العام."
      },
      {
        title: "افتح الأبواب المناسبة",
        desc: "عرّف مؤسسات تحتاج لوحات أو أتمتة أو مواقع أو تطبيقات وحدد أول اجتماع."
      },
      {
        title: "كن الجسر",
        desc: "انضم للاجتماعات المهمة وترجم عند الحاجة وحافظ على التواصل."
      },
      {
        title: "انقل رغبات العملاء",
        desc: "مرر الأسئلة والمخاوف والطلبات الجديدة لاستمرار العلاقة."
      }
    ],
    perks: [
      "أجر لعملك مع العملاء ومكافآت لعملاء جدد",
      "بدون رسوم أو ساعات يومية أو أهداف مبيعات",
      "فريقنا يتولى العمل التقني والعروض والتسعير",
      "إعداد وكتالوج وقوالب رسائل"
    ],
    regionsLabel: "نرحب حالياً ب",
    regions: [
      "الإمارات والخليج",
      "أذربيجان",
      "تركيا",
      "بولندا والاتحاد الأوروبي",
      "آسيا الوسطى"
    ],
    form: {
      applyTitle: "تقدم للانضمام",
      applyIntro: "أخبرنا عن نفسك. سنرسل تفاصيل البرنامج الكاملة.",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "الهاتف / واتساب",
      country: "البلد",
      city: "المدينة",
      languages: "اللغات",
      languagesPlaceholder: "مثال: العربية، الإنجليزية",
      linkedin: "ملف LinkedIn",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "خلفيتك والمؤسسات التي تعرفها",
      backgroundPlaceholder: "خبرتك والقطاعات وأنواع الشركات أو المؤسسات في شبكتك.",
      source: "كيف سمعت عنا؟",
      consentBefore: "أوافق على أن تتواصل Nurnex معي بشأن برنامج السفراء، كما هو موضح في",
      consentLink: "سياسة الخصوصية",
      consentAfter: ".",
      submit: "إرسال الطلب",
      sending: "جارٍ الإرسال…"
    },
    successTitle: "تم استلام الطلب",
    successBody: "شكراً لك. نراجع كل طلب شخصياً ونرد بالبريد خلال أيام عمل قليلة.",
    errorBefore: "حدث خطأ. حاول مرة أخرى أو راسلنا على",
    errorAfter: "."
  },
  industries: {
    eyebrow: "خبرة قطاعية",
    title: "القطاعات التي نخدمها",
    items: [
      "الخدمات المالية",
      "الرعاية الصحية",
      "التعليم",
      "اللوجستيات",
      "الحكومة"
    ]
  },
  map: {
    eyebrow: "الحضور العالمي",
    title: "أين نعمل",
    cities: [
      {
        name: "Boston",
        region: "المقر الأمريكي",
        coverage: "الأمريكتان والعمليات العالمية"
      },
      {
        name: "Warsaw",
        region: "مركز أوروبا",
        coverage: "الاتحاد الأوروبي وشمال أوروبا"
      },
      {
        name: "Istanbul",
        region: "مركز تركيا",
        coverage: "تركيا والبلقان وشرق المتوسط"
      },
      {
        name: "Baku",
        region: "مركز غرب آسيا",
        coverage: "القوقاز وآسيا الوسطى"
      },
      {
        name: "Dubai",
        region: "مركز الشرق الأوسط",
        coverage: "الخليج ومنطقة MENA"
      }
    ]
  },
  servicesUi: {
    learnMore: "اعرف المزيد →",
    includesLabel: "ما يشمله العرض",
    forWhomLabel: "لمن هو مناسب",
    timelineLabel: "المدة المعتادة",
    closeLabel: "إغلاق",
  },
  serviceCards: {
    discovery: {
      name: "سبرنت الاكتشاف وخارطة الطريق",
      shortDesc: "تقييم سريع لبيئة البيانات مع خارطة طريق تحول ذات أولويات.",
      fullDesc: "مشروع مركّز لمدة أسبوع نُقيّم فيه بيئة Microsoft الحالية، ونُجري مقابلات مع أصحاب المصلحة، ونُسلّم خارطة طريق بأولويات وتوصيات معمارية وعرض سعر ثابت للتنفيذ.\n\nنغوص في مستأجر M365 ومصادر البيانات ومشهد التطبيقات لتحديد أعلى فرص العائد. تغادر بخطة واضحة قابلة للتنفيذ — لا تقريراً من 100 صفحة يتراكم عليه الغبار.",
      includes: [
        "مقابلات مع أصحاب المصلحة",
        "تقييم M365 / البيانات / التطبيقات",
        "قائمة use-case مرتبة حسب ROI",
        "مخطط معماري وترخيص",
        "خارطة تنفيذ لـ 90 يوماً"
      ],
      forWhom: "المدراء التقنيون ومديرو IT وقادة التحول الرقمي",
      timeline: "1–2 أسبوع"
    },
    "powerbi-exec": {
      name: "لوحات Power BI التنفيذية",
      shortDesc: "تحليلات فورية ولوحات KPI لدعم قرارات الإدارة.",
      fullDesc: "استبدل تقارير Excel المتفرقة بمصدر واحد للحقيقة. نصمم ونبني لوحات Power BI محكومة يثق بها القادة — مع نمذجة بيانات وأمان وتحديث آلي.\n\nمن اكتشاف KPI حتى الإنتاج — لوحات تجيب على أسئلة العمل الحقيقية وتتحدث تلقائياً.",
      includes: [
        "ورشة اكتشاف KPI",
        "نموذج بيانات دلالي",
        "3–8+ صفحات لوحة",
        "أمان على مستوى الصف",
        "تحديث آلي",
        "توثيق وتدريب تسليم"
      ],
      forWhom: "المديرون الماليون ومديرو العمليات ورؤساء الأقسام ومديرو BI",
      timeline: "3–12 أسبوعاً حسب النطاق"
    },
    workflow: {
      name: "أتمتة سير العمل والموافقات",
      shortDesc: "تدفقات Power Automate تُزيل الإجراءات اليدوية وتُسرّع الموافقات.",
      fullDesc: "نُزيل موافقات سلسلة البريد والتتبع اليدوي. نرسم عملياتك ونبني أتمتة مع مسار تدقيق كامل وإشعارات وSLA عبر Power Automate وDataverse.\n\nموافقات المصروفات أو التوظيف أو المشتريات — أتمتة موثوقة يحبها فريق الامتثال.",
      includes: [
        "رسم العمليات",
        "تدفقات موافقة آلية",
        "تكامل SharePoint / Dataverse",
        "إشعارات وتتبع SLA",
        "توثيق إداري"
      ],
      forWhom: "العمليات والموارد البشرية والمالية وIT",
      timeline: "2–12 أسبوعاً حسب التعقيد"
    },
    "powerbi-rescue": {
      name: "إنقاذ Power BI / Excel",
      shortDesc: "إصلاح التقارير المعطلة وتسريع النماذج وترحيل Excel القديم.",
      fullDesc: "تقاريرك بطيئة أو مكسورة أو لا يثق بها أحد. نُشخّص السبب، نُعيد هيكلة النموذج، نُحسّن DAX، نُصلح التحديث، ونُسلّم حلاً سريعاً موثقاً.\n\nحوّلنا لوحات كانت تستغرق 45 دقيقة للتحديث إلى تجربة أقل من دقيقة. نستعيد الثقة في البيانات.",
      includes: [
        "تشخيص الأداء",
        "إعادة هيكلة النموذج وDAX",
        "تحسين التحديث",
        "توثيق الاستخدام"
      ],
      forWhom: "فرق Power BI المعطلة/البطيئة أو Excel الضخم",
      timeline: "1–5 أسابيع"
    },
    coe: {
      name: "مركز التميز وحوكمة Power Platform",
      shortDesc: "إعداد CoE مع سياسات DLP واستراتيجية البيئات والمراقبة.",
      fullDesc: "نمنع فوضى IT الظلية. إطار CoE لتوسيع Power Platform بأمان — بيئات وسياسات أمان وضوابط للمطورين المواطنين.\n\nمن DLP إلى خطوط ALM — ابتكار دون تعريض المؤسسة للمخاطر.",
      includes: [
        "استراتيجية البيئات",
        "سياسات DLP",
        "إعداد ALM / pipelines",
        "لوحات مراقبة",
        "سياسة المطور المواطن",
        "تدريب المسؤولين"
      ],
      forWhom: "CIO وحوكمة IT والقطاعات المنظمة",
      timeline: "4–14 أسبوعاً"
    },
    "azure-pipelines": {
      name: "خطوط بيانات Azure",
      shortDesc: "هندسة بيانات شاملة على Azure: استيعاب وتحويل وتخزين.",
      fullDesc: "نربط المصادر المعزولة بمنصة موثوقة محكومة. خطوط إنتاج عبر ADF أو Synapse أو Fabric — مع مراقبة وCI/CD وتوثيق.\n\nLakehouse أو مستودع نجمي أو هجين — خطوط تعمل دون إشراف وتنبهك قبل الأعطال.",
      includes: [
        "تصميم معمارية الخطوط",
        "تنفيذ ADF / Synapse / Fabric",
        "نمط lakehouse / warehouse",
        "مراقبة وتنبيه",
        "CI/CD أساسي"
      ],
      forWhom: "فرق هندسة البيانات وIT",
      timeline: "6 أسابيع – 6 أشهر"
    },
    databricks: {
      name: "تحليلات Databricks Lakehouse",
      shortDesc: "هندسة وتحليلات وML موحدة على Azure Databricks وDelta Lake.",
      fullDesc: "نجمع الهندسة والعلوم والتحليلات التجارية على منصة مفتوحة واحدة. Lakehouse على Azure مع medallion وUnity Catalog وSpark محسّن.\n\nدفعات أو بث أو تدريب ML على نطاق واسع — تكاليف متوقعة.",
      includes: [
        "تصميم معمارية lakehouse (Bronze / Silver / Gold)",
        "تنفيذ Delta Lake",
        "تطوير وتحسين Spark",
        "Unity Catalog والتحكم بالوصول",
        "إعداد MLflow وسير ML",
        "إدارة التكلفة والعناقيد"
      ],
      forWhom: "هندسة البيانات والتحليلات وأحجام بيانات كبيرة",
      timeline: "6–20 أسبوعاً"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "مستودع سحابي قابل للتوسع بصيانة شبه معدومة.",
      fullDesc: "مستودع حديث يوسّع الحوسبة والتخزين بشكل مستقل ويشارك البيانات بأمان. Snowpipe ونمذجة وضوابط تكلفة تمنع مفاجآت الفواتير.\n\nلمن يريد تحليلات مؤسسية دون تعقيد DBA التقليدي أو مشاركة محكومة بين الوحدات والشركاء.",
      includes: [
        "معمارية وإعداد Snowflake",
        "نمذجة بيانات أبعادية",
        "استيعاب Snowpipe آلي",
        "مشاركة البيانات والسوق",
        "وصول قائم على الأدوار",
        "تحسين التكلفة والمراقبة"
      ],
      forWhom: "فرق التحليلات ومتعدد السحابة والمستودعات القابلة للتوسع",
      timeline: "4–16 أسبوعاً"
    },
    ingestion: {
      name: "استيعاب وتكامل البيانات",
      shortDesc: "ربط كل مصدر بمنصة محكومة عبر ETL/ELT موثوق.",
      fullDesc: "بياناتك في SaaS وقواعد البيانات وAPIs والملفات والجداول. خطوط استيعاب آلية مع فحوص جودة وتحويل وجدولة للمستودع أو lakehouse.\n\nمعالجة أخطاء وإعادة محاولة ونسب سلسلة وتنبيهات قبل كسر التقارير.",
      includes: [
        "تقييم وربط المصادر",
        "تطوير ETL / ELT",
        "قواعد جودة البيانات",
        "تنسيق وجدولة",
        "معالجة الأخطاء والتنبيه",
        "النسب والتوثيق"
      ],
      forWhom: "فرق البيانات التي تربط SaaS وDB وAPI وملفات وlegacy",
      timeline: "4–12 أسبوعاً"
    },
    copilot: {
      name: "جاهزية Copilot والذكاء الاصطناعي",
      shortDesc: "تهيئة المؤسسة لـ Microsoft 365 Copilot بنظافة البيانات والاعتماد.",
      fullDesc: "قبل Copilot أو AI Builder نُقيّم الأمن وإقامة البيانات والجاهزية التنظيمية — ثم خارطة pilot آمنة لقيمة دون مخاطر.\n\nتسميات الحساسية وإقامة الإمارات/السعودية/أوروبا وحالات pilot ذات أسرع عائد.",
      includes: [
        "قائمة أمن وإقامة البيانات",
        "مراجعة تسميات الحساسية",
        "تحديد حالات pilot",
        "خارطة Copilot / AI Builder",
        "توصيات التنفيذ"
      ],
      forWhom: "الابتكار والتحول والشركات المنظمة في الإمارات/السعودية/أوروبا",
      timeline: "2–8 أسابيع"
    },
    "power-apps": {
      name: "Power Apps مخصصة",
      shortDesc: "تطبيقات canvas وmodel-driven مخصصة لعملياتك.",
      fullDesc: "نستبدل العمليات القائمة على الجداول بتطبيقات أعمال مبنية للغرض. Canvas أو model-driven مع معمارية بيانات وRBAC ودعم جوال.\n\nمن النماذج إلى تطبيقات خط الأعمال كاملة — مع Dataverse لموثوقية مؤسسية.",
      includes: [
        "تصميم ونموذج أولي",
        "تطوير Canvas / model-driven",
        "تكامل Dataverse",
        "أمان قائم على الأدوار",
        "تحسين للجوال",
        "توثيق إداري"
      ],
      forWhom: "مديرو خط الأعمال وفرق العمليات",
      timeline: "4–12 أسبوعاً"
    },
    training: {
      name: "التدريب المؤسسي",
      shortDesc: "ورش عملية لـ Power BI وPower Apps وPower Automate لفريقك.",
      fullDesc: "لضمان بقاء استثمارك في أدوات Microsoft. ورش hands-on للمحللين والمطورين المواطنين والتنفيذيين على بياناتك وسيناريوهاتك.\n\nلا عروض عامة — مختبرات على سياقك الحقيقي، جاهزون من يوم الاثنين.",
      includes: [
        "منهج مخصص",
        "مختبرات ببياناتك",
        "جلسات بمدرب (افتراضي/حضوري)",
        "مواد مرجعية بعد التدريب"
      ],
      forWhom: "التعلم والتطوير وتمكين IT",
      timeline: "1–5 أيام لكل دفعة"
    },
    retainer: {
      name: "عقد دعم مُدار",
      shortDesc: "دعم خبراء مستمر مع أوقات استجابة مضمونة ومراقبة استباقية.",
      fullDesc: "بعد الإطلاق — دعم شهري: تحسينات وإصلاحات ومراقبة أداء وترتيب backlog.\n\nمستشار Microsoft كبير عند الطلب دون عبء توظيف بدوام كامل.",
      includes: [
        "ساعات دعم شهرية",
        "تحسينات التقارير",
        "إصلاح الأخطاء",
        "مراقبة التحديث",
        "فحص صحة شهري",
        "ترتيب backlog"
      ],
      forWhom: "عملاء ما بعد المشروع",
      timeline: "شهري مستمر"
    },
    ml: {
      name: "التعلم الآلي والتحليلات التنبؤية",
      shortDesc: "نماذج تتعلم من تاريخك لتوقع الطلب والمخاطر واكتشاف الشذوذ.",
      fullDesc: "بياناتك تحمل أنماط ما سيحدث لاحقاً. تنبؤ بالمبيعات أو التسجيل، تسجيل مخاطر وتسرب، كشف شذوذ — النتائج في Power BI وتطبيقاتك.\n\nشروح بلغة بسيطة ومراقبة دقة وجدول إعادة تدريب.",
      includes: [
        "فحص الجدوى والبيانات",
        "تدريب على Azure ML أو Fabric",
        "تنبؤ وتصنيف وكشف شذوذ",
        "نتائج قابلة للتفسير في BI/التطبيقات",
        "مراقبة الدقة وإعادة التدريب",
        "توثيق النموذج والتسليم"
      ],
      forWhom: "المالية والعمليات والمبيعات والمخاطر (سنة بيانات على الأقل)",
      timeline: "6–14 أسبوعاً"
    },
    "applied-ai": {
      name: "الذكاء الاصطناعي التطبيقي والأتمتة الذكية",
      shortDesc: "GenAI وذكاء المستندات ووكلاء AI ضمن طريقة عمل فرقك.",
      fullDesc: "نُطبّق AI عملياً على الفواتير والعقود والنماذج؛ أسئلة من سياساتكم؛ فرز الطلبات؛ مسودات للموافقة. Azure OpenAI وAI Builder وCopilot Studio داخل tenant الخاص بكم.\n\nإنسان في الحلقة وسياسات استخدام وضوابط تكلفة وجودة.",
      includes: [
        "استخراج من فواتير ونماذج وعقود",
        "مساعدو معرفة من محتواكم",
        "وكلاء Copilot Studio",
        "خطوات مراجعة بشرية",
        "سياسة AI ومراقبة التكلفة والجودة",
        "تكامل Automate وTeams وSharePoint"
      ],
      forWhom: "عمليات ومالية وHR وقانون وخدمة عملاء بحجم مستندات/طلبات كبير",
      timeline: "4–12 أسبوعاً"
    },
    legacy: {
      name: "تحديث الأنظمة القديمة",
      shortDesc: "نقل قواعد البيانات والجداول وon-prem إلى منصة Microsoft حديثة آمنة.",
      fullDesc: "Access وExcel/VBA وSharePoint محلي وأنظمة داخلية لا يجرؤ أحد على لمسها. نحفظ المنطق السليم ونعيد البناء على Power Platform أو Azure أو Dataverse أو Fabric بمراحل وتشغيل متوازٍ.\n\nإيقاف القديم فقط بعد إثبات الجديد وتدريب فريقكم.",
      includes: [
        "جرد وتقييم الأنظمة",
        "معمارية مستهدفة وخطة مرحلية",
        "تنظيف وترحيل ومطابقة البيانات",
        "إعادة بناء على Power Platform / Azure / Fabric",
        "تشغيل متوازٍ ودعم الإطلاق",
        "خطة إيقاف القديم وتدريب المستخدمين"
      ],
      forWhom: "مؤسسات تعتمد Access أو Excel/VBA قديم أو خوادم محلية أو تطبيقات منتهية",
      timeline: "8–24 أسبوعاً حسب النطاق"
    },
    website: {
      name: "تطوير المواقع وتطبيقات الويب",
      shortDesc: "مواقع وتطبيقات ويب حديثة تركّز على التحويل — من التصميم إلى الإطلاق.",
      fullDesc: "نصمم ونطور مواقع وتطبيقات ويب احترافية سريعة ومميزة وتحوّل الزوار إلى عملاء. تسويق وتسجيل ولوحات وبوابات — منتجات جاهزة للإنتاج.\n\nتصميم متجاوب وخلفية آمنة ومدفوعات عند الحاجة وتوثيق للتشغيل بعد الإطلاق.",
      includes: [
        "تصميم UX/UI متوافق مع العلامة",
        "موقع أو تطبيق ويب متجاوب",
        "خلفية آمنة ونماذج وتكاملات",
        "CMS / مسارات إدارة عند الحاجة",
        "أداء وأساسيات SEO ودعم الإطلاق",
        "توثيق تسليم وتدريب"
      ],
      forWhom: "شركات وأكاديميات تحتاج حضوراً رقمياً أو منتج ويب مخصصاً",
      timeline: "4–16 أسبوعاً حسب النطاق"
    },
    mobile: {
      name: "تطوير تطبيقات iOS وAndroid",
      shortDesc: "iPhone وiPad وAndroid — على App Store اليوم؛ Google Play عند الطلب.",
      fullDesc: "تطبيقات يستخدمها العملاء والعائلات — تسجيل وتدريب وبوابات. منتجات iOS حية على App Store؛ Android ضمن نفس المشروع عند الطلب.\n\nربط بالموقع وFirebase وStripe والتحليلات — الجوال جزء من نظام العمل.",
      includes: [
        "تطوير iOS مع تقديم App Store",
        "Android وGoogle Play عند الطلب",
        "اتصال خلفية ومصادقة وتدفقات آمنة",
        "مدفوعات وتسجيل وتدريب حسب الحاجة",
        "إشعارات وApp Clips وميزات المنصة",
        "QA ودعم الإطلاق وخيارات الصيانة"
      ],
      forWhom: "مقدمو تعليم وخدمات ومنظمات تحتاج جوالاً مع الويب",
      timeline: "6–20 أسبوعاً حسب المنصات والميزات"
    }
  }
};

const de: HomeDict = {
  common: {
    motto: "Finden Sie Ihren wahren Norden.",
    learnMore: "Mehr erfahren →",
    built: "Umgesetzt",
    liveProduct: "Live-Produkt",
    confidential: "Vertraulich",
    ongoingSupport: "Laufender Microsoft-Support",
    seeDetails: "Details anzeigen",
    partnerPortal: "Partnerportal"
  },
  about: {
    eyebrow: "Unser Vorsprung",
    title: "Warum Nurnex",
    stats: [
      {
        value: "5",
        label: "Regionale Hubs"
      },
      {
        value: "15",
        label: "Service-Linien"
      },
      {
        value: "5",
        label: "Branchen"
      },
      {
        value: "1",
        label: "US-Hauptsitz"
      }
    ],
    values: [
      {
        title: "US-Enterprise-Qualität — governierte Datenmodelle, saubere Security und skalierbare Grundlagen — ohne Big-4-Overhead.",
        desc: "US-Enterprise-Qualität — governierte Datenmodelle, saubere Security und skalierbare Grundlagen — ohne Big-4-Overhead."
      },
      {
        title: "Power BI, Power Platform, Azure, KI und Machine Learning sowie Legacy-Modernisierung — plus Websites und iOS- & Android-Apps, wenn Sie den vollen Stack brauchen.",
        desc: "Power BI, Power Platform, Azure, AI and machine learning, and legacy modernization — plus websites and iOS & Android apps when you need the full stack."
      },
      {
        title: "Hauptsitz in den USA mit Hubs in Europa, Nahost und Westasien — wir liefern dort, wo Ihr Geschäft läuft.",
        desc: "Hauptsitz in den USA mit Hubs in Europa, Nahost und Westasien — wir liefern dort, wo Ihr Geschäft läuft."
      },
      {
        title: "Jedes Projekt startet mit einem Discovery Sprint. Klarer Scope, Festpreis, keine Überraschungen — bevor der große Build beginnt.",
        desc: "Jedes Engagement startet mit einem Discovery Sprint. Klarer Scope, Festpreis, keine Überraschungen — bevor der große Build beginnt."
      },
      {
        title: "Senior-geführte Architektur mit Review-Gates in jeder Phase. Lösungen, die halten — nicht zusammengeflickt von Juniors.",
        desc: "Senior-geführte Architektur mit Review-Gates in jeder Phase. Lösungen, die halten — nicht zusammengeflickt von Juniors."
      },
      {
        title: "Wir bauen nicht nur — wir schulen Ihr Team, damit Lösungen bleiben. Wissensübergabe ist Teil jedes Engagements.",
        desc: "Wir bauen nicht nur — wir schulen Ihr Team, damit Lösungen bleiben. Wissensübergabe ist Teil jedes Engagements."
      }
    ]
  },
  work: {
    eyebrow: "Ausgewählte Arbeiten",
    title: "Ausgewählte digitale Produkte und Microsoft-Delivery",
    intro: "Live-Produktwebsites und iOS-Apps, die wir ausgeliefert haben, plus anonymisierte Microsoft-Analytik und Automatisierung. Android-/Google-Play-Builds auf Anfrage zusätzlich zu iOS.",
    liveProduct: "Live-Produkt",
    built: "Umgesetzt",
    ongoingSupport: "Laufender Microsoft-Support",
    confidential: "Vertraulich",
    referenceNda: "Referenz auf Anfrage unter NDA verfügbar.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Bildung · STEM",
        title: "Website + iOS-App + Microsoft-Support",
        description: "End-to-End-Digitalprodukt für eine Robotik- und Coding-Akademie: Produktionswebsite für Programme und Anmeldung plus App-Store-App für Bewerbungen, Abrechnung und Familien-Workflows.",
        stack: [
          "Website",
          "iOS-App",
          "Anmeldung",
          "Stripe-Abrechnung",
          "Firebase"
        ],
        support: [
          "Workflow- & Freigabe-Automatisierung",
          "Power BI Executive Dashboards"
        ],
        links: [
          {
            label: "Live-Website"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Bildung · Schach",
        title: "iOS-Trainings-App + laufender Analytik-Support",
        description: "Familienfreundliche Schachtrainings-App für junge Spieler — Puzzles, Gedächtnisübungen, Session-Tracking und Akademie-Anmeldung — im App Store mit Microsoft-Analytik und Automatisierung im Hintergrund.",
        stack: [
          "iOS-App",
          "Trainingsmodule",
          "Lokaler Fortschritt",
          "Anmeldung"
        ],
        support: [
          "Workflow- & Freigabe-Automatisierung",
          "Power BI Executive Dashboards"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "KI · OCR",
        title: "Produktwebsite",
        description: "Live-Produktwebsite für Voiceido — OCR-KI zum Erfassen, Lesen und Verstehen von Informationen. Von der Aufnahme bis zur Analyse, mit klaren Wegen zur Chrome-Erweiterung und Mac-Download und Privacy-first für Daten auf dem Gerät.",
        stack: [
          "Website",
          "Produktpositionierung",
          "Chrome-CTA",
          "Mac-Download"
        ],
        support: [],
        links: [
          {
            label: "Live-Website"
          }
        ]
      },
      {
        client: "Regionaler Operations-Kunde",
        category: "Microsoft · Analytik",
        title: "Power BI Executive Suite + Freigabe-Automatisierung",
        description: "Anonymisiertes Projekt für ein Multi-Entity-Operations-Team: governierte Power BI Executive Dashboards ersetzten Excel-Reporting, mit Power Automate-Freigaben und dokumentierter Übergabe für eine vertrauenswürdige Single Source of Truth.",
        stack: [
          "Power BI",
          "Datenmodellierung",
          "Zeilenebenensicherheit",
          "Power Automate"
        ],
        support: [
          "Managed-Support-Retainer",
          "Zweiwöchentliche Health Reviews"
        ],
        links: [],
        note: "Kundenname unter NDA nicht genannt. Ergebnisse: vertrauenswürdige monatliche KPIs und audit-fähige Freigabe-Trails."
      }
    ]
  },
  process: {
    eyebrow: "Unsere Methodik",
    title: "So arbeiten wir",
    intro: "Jedes Engagement folgt einer bewährten Sechs-Phasen-Methodik — von der ersten Kontaktaufnahme bis zum Langzeit-Support. Start über einen regionalen Botschafter oder direkt per E-Mail; beide Wege führen in denselben Prozess. Klicken Sie eine Phase für Details.",
    seeDetails: "Details anzeigen",
    collapse: "Einklappen",
    governanceTitle: "Governance- & Transparenz-Stack",
    governance: [
      {
        name: "Dokumentation",
        desc: "Während des Builds geschrieben — bleibt bei Ihnen"
      },
      {
        name: "Projektboard",
        desc: "Jede Aufgabe und Änderung nachverfolgt"
      },
      {
        name: "Zweiwöchentliche Reviews",
        desc: "Abstimmungsmeetings mit dem Kunden"
      },
      {
        name: "Review-Gates",
        desc: "QA-gesteuerte Deployments"
      }
    ],
    ctaBody: "Jedes Deliverable, jede Entscheidung, jede Dokumentationszeile — gehört Ihnen, unabhängig von der Projektdauer.",
    cta: "Mit einem Discovery-Call starten",
    phases: [
      {
        num: "01",
        tag: "START",
        title: "Botschafter oder direkter Erstkontakt",
        summary: "Starten Sie mit einem Nurnex-Botschafter in Ihrer Region — oder schreiben Sie uns direkt. Beide Wege führen zum gleichen Discovery-Prozess.",
        details: [
          "Lieber ein lokaler Partner? Ihr Botschafter gibt ein vertrauliches Briefing zu unseren Leistungen und sammelt Kontext für einen fokussierten ersten Technik-Call.",
          "Lieber direkt? E-Mail an consulting@nurnex.com (oder „E-Mail schreiben“ auf dieser Site) — derselbe Discovery-Sprint-Pfad ohne Vermittler.",
          "So oder so haben Sie einen festen Ansprechpartner während des Engagements — klare Kommunikation zwischen Ihrem Team und unserem."
        ]
      },
      {
        num: "02",
        tag: "DIAGNOSE",
        title: "Discovery & Deep Dive",
        summary: "Strukturierter Erstcall zur Kartierung Ihrer Herausforderungen — gefolgt von einer zweiwöchigen Vor-Discovery mit temporärem Zugriff auf Ihre Umgebung.",
        details: [
          "Der Erstcall ist diagnostisch: Probleme, Pain Points und die Lücke zwischen Ist und Ziel.",
          "Nurnex erhält temporären, begrenzten Zugriff auf relevante Systeme. Methodische Bewertung — ohne Rätselraten.",
          "Innerhalb von zwei Wochen liefern wir einen Vorläufig-Bericht zu Technical Debt, Quick Wins und strategischen Chancen."
        ]
      },
      {
        num: "03",
        tag: "ANGEBOT",
        title: "Vollständiges Angebot & Architektur",
        summary: "Fest umrissenes Angebot: Gesamtbild, Zeitplan, Teamzuschnitt, Tooling und Delivery-Methodik.",
        details: [
          "Formelles Angebotsmeeting: Lösungsarchitektur, Meilensteine, Deliverables und konkrete Teammitglieder.",
          "Sie sehen das Gesamtbild: Zeitplan, zweiwöchentliche Check-ins, Eskalation und Erfolgsmessung je Phase.",
          "So wird Qualität gesteuert: ein Projektboard für jede Aufgabe, jeden Kommentar und Change Request sowie Dokumentation zu jedem Finding — voll transparent."
        ]
      },
      {
        num: "04",
        tag: "UMSETZUNG",
        title: "Bauen, Prüfen, Liefern",
        summary: "Betreuter Delivery-Zyklus mit Project Manager, QA Analyst und zweiwöchentlichen Kundenterminen — nichts geht ohne Review-Gates live.",
        details: [
          "Jedes Projekt wird von einem PM mit Zeitplanverantwortung und einem QA Analyst geleitet, der jede Änderung vor Ihrer Umgebung freigibt.",
          "Zweiwöchentliche Meetings sichern Alignment. Ihr Botschafter bleibt direkte Brücke — kein E-Mail-Hinterherlaufen.",
          "Alles wird beim Bauen dokumentiert. Jede Aufgabe, jeder Kommentar und jede Entscheidung liegt im Board — ein vollständiger Audit-Trail für Sie."
        ]
      },
      {
        num: "05",
        tag: "ÜBERGABE",
        title: "Vollständige Eigentumsübertragung",
        summary: "Alles, was wir gebaut, dokumentiert und getrackt haben, wird Ihr — vollständiges Board und Dokumentation mit Übergabe.",
        details: [
          "Bei Abschluss erhalten Sie die vollständige Dokumentation: Architekturentscheidungen, Runbooks, Konfigurationsguides und Lessons Learned.",
          "Ihr Projektboard mit jeder Aufgabe, Statusänderung, jedem Kommentar und jeder Lösung wird übergeben — vollständige Projekthistorie.",
          "Wissensübergabe-Sessions, damit Ihr Team alles eigenständig betreiben, ändern und erweitern kann."
        ]
      },
      {
        num: "06",
        tag: "KONTINUITÄT",
        title: "Retainer & Langzeit-Support",
        summary: "Managed Support oder On-Call-Wartung — Systeme bleiben gesund, Dokumentation aktuell, Ihr Team befähigt.",
        details: [
          "Monatliche Retainer-Optionen mit Support-Stunden für Erweiterungen, Monitoring und proaktive Health Checks.",
          "On-Call-Wartung für Pay-per-Incident-Flexibilität — mit priorisierten SLA-Reaktionszeiten.",
          "Kurz oder lang — voller Zugriff auf Dokumentation, Konfigurationen und Projektartefakte — für immer."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Partner werden",
    title: "Nurnex-Botschafter werden",
    body: "Gut vernetzt in Ihrem Land? Vertreten Sie Nurnex lokal, öffnen Sie Türen für Organisationen, die unsere Leistungen brauchen, und seien Sie die Brücke zu unserem Team.",
    roles: [
      {
        title: "Nurnex vertreten",
        desc: "Unser vertrauenswürdiges lokales Gesicht — bei Unternehmen, Schulen und im öffentlichen Sektor."
      },
      {
        title: "Die richtigen Türen öffnen",
        desc: "Organisationen vorstellen, die Dashboards, Automatisierung, Websites oder Apps brauchen, und das erste Meeting organisieren."
      },
      {
        title: "Die Brücke sein",
        desc: "An wichtigen Meetings teilnehmen, bei Bedarf übersetzen und die Kommunikation zwischen Kunden und Team am Laufen halten."
      },
      {
        title: "Kundenwünsche an uns bringen",
        desc: "Fragen, Bedenken und neue Anfragen weitergeben, damit jede Kundenbeziehung vorankommt."
      }
    ],
    perks: [
      "Bezahlung für Kundenarbeit plus Boni für neue Kunden",
      "Keine Gebühren, keine Tagesstunden, keine Verkaufsziele",
      "Unser Team übernimmt Technik, Angebote und Preise",
      "Onboarding, Katalog und Nachrichtenvorlagen inklusive"
    ],
    regionsLabel: "Aktuell willkommen",
    regions: [
      "VAE & GCC",
      "Aserbaidschan",
      "Türkei",
      "Polen & EU",
      "Zentralasien"
    ],
    form: {
      applyTitle: "Mitmachen bewerben",
      applyIntro: "Erzählen Sie von sich. Wir melden uns mit den vollständigen Programmdetails.",
      fullName: "Vollständiger Name",
      email: "E-Mail",
      phone: "Telefon / WhatsApp",
      country: "Land",
      city: "Stadt",
      languages: "Sprachen",
      languagesPlaceholder: "z. B. Deutsch, Englisch",
      linkedin: "LinkedIn-Profil",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Ihr Hintergrund und die Organisationen, die Sie kennen",
      backgroundPlaceholder: "Ihre Erfahrung, Branchen und Arten von Unternehmen oder Institutionen in Ihrem Netzwerk.",
      source: "Wie haben Sie von uns erfahren?",
      consentBefore: "Ich stimme zu, dass Nurnex mich zum Botschafterprogramm kontaktieren darf, wie in der",
      consentLink: "Datenschutzerklärung",
      consentAfter: ".",
      submit: "Bewerbung senden",
      sending: "Wird gesendet…"
    },
    successTitle: "Bewerbung eingegangen",
    successBody: "Danke. Wir prüfen jede Bewerbung persönlich und antworten per E-Mail innerhalb weniger Werktage.",
    errorBefore: "Etwas ist schiefgelaufen. Bitte erneut versuchen oder schreiben Sie an",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Branchenexpertise",
    title: "Branchen, die wir bedienen",
    items: [
      "Finanzdienstleistungen",
      "Gesundheitswesen",
      "Bildung",
      "Logistik",
      "Öffentlicher Sektor"
    ]
  },
  map: {
    eyebrow: "Globale Präsenz",
    title: "Wo wir tätig sind",
    cities: [
      {
        name: "Boston",
        region: "US-Hauptsitz",
        coverage: "Amerika & globale Operations"
      },
      {
        name: "Warsaw",
        region: "Europa-Hub",
        coverage: "EU & Nordeuropa"
      },
      {
        name: "Istanbul",
        region: "Türkei-Hub",
        coverage: "Türkei, Balkan & östliches Mittelmeer"
      },
      {
        name: "Baku",
        region: "Westasien-Hub",
        coverage: "Kaukasus & Zentralasien"
      },
      {
        name: "Dubai",
        region: "Nahost-Hub",
        coverage: "GCC & MENA-Region"
      }
    ]
  },
  servicesUi: {
    learnMore: "Mehr erfahren →",
    includesLabel: "Was enthalten ist",
    forWhomLabel: "Für wen",
    timelineLabel: "Typischer Zeitrahmen",
    closeLabel: "Schließen",
  },
  serviceCards: {
    discovery: {
      name: "Discovery- & Roadmap-Sprint",
      shortDesc: "Schnelle Bewertung Ihrer Datenlandschaft mit priorisierter Transformations-Roadmap.",
      fullDesc: "Fokussiertes 1-Wochen-Engagement: Bewertung Ihrer Microsoft-Umgebung, Stakeholder-Interviews und priorisierte Roadmap mit Architektur-Empfehlungen und Festpreisangebot für die Umsetzung.\n\nWir analysieren M365-Tenant, Datenquellen und App-Landschaft für die höchsten ROI-Chancen. Sie erhalten einen klaren, umsetzbaren Plan — keinen 100-seitigen Bericht.",
      includes: [
        "Stakeholder-Interviews",
        "M365-/Daten-/Apps-Bewertung",
        "Priorisierter Use-Case-Backlog nach ROI",
        "Architektur- und Lizenz-Skizze",
        "90-Tage-Umsetzungs-Roadmap"
      ],
      forWhom: "CTOs, IT-Direktoren, Leads Digitale Transformation",
      timeline: "1–2 Wochen"
    },
    "powerbi-exec": {
      name: "Power BI Executive Dashboards",
      shortDesc: "Echtzeit-Analytik und KPI-Dashboards für Management-Entscheidungen.",
      fullDesc: "Ersetzen Sie verstreute Excel-Berichte durch eine Single Source of Truth. Governierte Power BI-Dashboards, denen die Führung vertraut — mit Datenmodell, Security und automatischer Aktualisierung.\n\nVon der KPI-Discovery bis Production: Dashboards, die echte Fragen beantworten und sich automatisch aktualisieren.",
      includes: [
        "KPI-Discovery-Workshop",
        "Semantisches Datenmodell",
        "3–8+ Dashboard-Seiten",
        "Zeilenebenensicherheit",
        "Automatische Aktualisierung",
        "Dokumentation und Übergabe-Schulung"
      ],
      forWhom: "CFOs, COOs, Abteilungsleiter, BI-Manager",
      timeline: "3–12 Wochen je nach Umfang"
    },
    workflow: {
      name: "Workflow- & Freigabe-Automatisierung",
      shortDesc: "Power Automate-Flows, die manuelle Prozesse eliminieren und Freigaben beschleunigen.",
      fullDesc: "Keine E-Mail-Freigabeketten mehr. Wir modellieren Prozesse und bauen automatisierte Workflows mit Audit-Trail, Benachrichtigungen und SLA-Tracking mit Power Automate und Dataverse.\n\nSpesen, Onboarding oder Beschaffung — zuverlässige, audit-fähige Automatisierung.",
      includes: [
        "Prozessmapping",
        "Automatisierte Freigabe-Flows",
        "SharePoint-/Dataverse-Integration",
        "Benachrichtigungen und SLA-Tracking",
        "Admin-Dokumentation"
      ],
      forWhom: "Operations, HR, Finanzen, IT",
      timeline: "2–12 Wochen je nach Komplexität"
    },
    "powerbi-rescue": {
      name: "Power BI / Excel Rescue",
      shortDesc: "Defekte Berichte reparieren, langsame Modelle optimieren, Legacy-Excel migrieren.",
      fullDesc: "Berichte sind langsam, defekt oder nicht vertrauenswürdig. Wir diagnostizieren, refaktorieren das Modell, optimieren DAX, beheben Refresh-Probleme und liefern eine performante, dokumentierte Lösung.\n\nWir haben Dashboards von 45 Minuten Refresh auf unter eine Minute gebracht.",
      includes: [
        "Performance-Diagnose",
        "Modell- und DAX-Refactoring",
        "Refresh-Optimierung",
        "Nutzungsdokumentation"
      ],
      forWhom: "Teams mit defektem/langsamem Power BI oder massivem Excel",
      timeline: "1–5 Wochen"
    },
    coe: {
      name: "Power Platform CoE & Governance",
      shortDesc: "Center-of-Excellence mit DLP, Umgebungsstrategie und Monitoring.",
      fullDesc: "Shadow-IT-Chaos vermeiden. CoE-Framework für sicheres Skalieren von Power Platform — Umgebungen, Security-Policies und Citizen-Developer-Leitplanken.\n\nVon DLP bis ALM-Pipelines: Innovation ohne unkalkulierbares Risiko.",
      includes: [
        "Umgebungsstrategie",
        "DLP-Richtlinien",
        "ALM-/Pipeline-Setup",
        "Monitoring-Dashboards",
        "Citizen-Developer-Policy",
        "Admin-Schulung"
      ],
      forWhom: "CIOs, IT-Governance, regulierte Branchen",
      timeline: "4–14 Wochen"
    },
    "azure-pipelines": {
      name: "Azure Data Pipelines",
      shortDesc: "End-to-End-Data Engineering auf Azure: Ingestion, Transformation, Warehousing.",
      fullDesc: "Datensilos in eine zuverlässige, governierte Plattform. Production-Pipelines mit ADF, Synapse oder Fabric — Monitoring, CI/CD, Dokumentation.\n\nLakehouse, Star Schema oder Hybrid — Pipelines, die unbeaufsichtigt laufen und früh warnen.",
      includes: [
        "Pipeline-Architektur-Design",
        "ADF-/Synapse-/Fabric-Implementierung",
        "Lakehouse-/Warehouse-Muster",
        "Monitoring und Alerting",
        "Basis-CI/CD"
      ],
      forWhom: "Data-Engineering-Teams, IT",
      timeline: "6 Wochen – 6 Monate"
    },
    databricks: {
      name: "Databricks Lakehouse Analytics",
      shortDesc: "Vereintes Data Engineering, Analytik und ML auf Azure Databricks mit Delta Lake.",
      fullDesc: "Data Engineering, Data Science und Business Analytics auf einer Plattform. Databricks Lakehouses auf Azure mit Medallion-Architektur, Unity Catalog und optimierten Spark-Jobs.\n\nBatch, Streaming oder ML im großen Maßstab — vorhersagbare Kosten.",
      includes: [
        "Lakehouse-Architektur (Bronze / Silver / Gold)",
        "Delta-Lake-Implementierung",
        "Spark-Job-Entwicklung und -Optimierung",
        "Unity Catalog Governance und Zugriffskontrolle",
        "ML-Workflow mit MLflow",
        "Kostenmanagement und Cluster-Optimierung"
      ],
      forWhom: "Data Engineering, Analytics-Organisationen, große Datenmengen",
      timeline: "6–20 Wochen"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Skalierbares Cloud-Warehouse mit minimaler Wartung und sofortiger Elastizität.",
      fullDesc: "Modernes Warehouse mit unabhängig skalierbarem Compute und Storage, sicherem Datenaustausch und wenig Tuning. Snowflake mit Modellierung, Snowpipe und Kostenkontrollen.\n\nFür Enterprise-Analytik ohne klassische DBA-Komplexität oder governierten Datenaustausch.",
      includes: [
        "Snowflake-Architektur und Umgebungs-Setup",
        "Dimensionale Datenmodellierung",
        "Automatisierte Snowpipe-Ingestion",
        "Datenfreigabe und Marketplace-Integration",
        "Rollenbasierter Zugriff und Governance",
        "Kostenoptimierung und Ressourcen-Monitoring"
      ],
      forWhom: "Analytics-Teams, Multi-Cloud, skalierbares Warehousing",
      timeline: "4–16 Wochen"
    },
    ingestion: {
      name: "Datenerfassung & Integration",
      shortDesc: "Jede Datenquelle in eine governierte Plattform mit zuverlässigen ETL/ELT-Pipelines.",
      fullDesc: "Daten in SaaS, Datenbanken, APIs, Dateien und Tabellen. Automatisierte Ingestion mit Qualitätschecks, Transformation und planmäßiger Ablage im Warehouse oder Lakehouse.\n\nFehlerbehandlung, Retry, Lineage und Alerting — bevor Berichte brechen.",
      includes: [
        "Quellen-Assessment und Mapping",
        "ETL-/ELT-Pipeline-Entwicklung",
        "Datenqualitätsprüfungen und Validierungsregeln",
        "Orchestrierung und Scheduling",
        "Fehlerbehandlung und Alerting",
        "Data Lineage und Dokumentation"
      ],
      forWhom: "Data Teams mit SaaS, DBs, APIs, Dateien und Legacy",
      timeline: "4–12 Wochen"
    },
    copilot: {
      name: "Copilot- & KI-Readiness",
      shortDesc: "Ihre Organisation auf Microsoft 365 Copilot vorbereiten — Datenhygiene und Adoption.",
      fullDesc: "Vor Copilot oder AI Builder: Security, Data Residency und organisatorische Readiness — dann eine sichere Pilot-Roadmap.\n\nSensitivity Labels, Residency für VAE/Saudi/EU und Pilot-Use-Cases mit schnellem, sicherem ROI.",
      includes: [
        "Security- und Data-Residency-Checkliste",
        "Review von Sensitivity Labels",
        "Identifikation von Pilot-Use-Cases",
        "Copilot-/AI-Builder-Roadmap",
        "Umsetzungsempfehlungen"
      ],
      forWhom: "Innovation, Transformation, regulierte Firmen in VAE/Saudi/EU",
      timeline: "2–8 Wochen"
    },
    "power-apps": {
      name: "Individuelle Power Apps",
      shortDesc: "Maßgeschneiderte Canvas- und model-driven Apps für Ihre Prozesse.",
      fullDesc: "Tabellengetriebene Abläufe durch passgenaue Apps ersetzen — Canvas oder model-driven mit Datenarchitektur, RBAC und Mobile.\n\nVon Formularen bis LOB-Apps — mit Dataverse für Enterprise-Zuverlässigkeit.",
      includes: [
        "App-Design und Prototyping",
        "Canvas- oder model-driven-Entwicklung",
        "Dataverse-Integration",
        "Rollenbasierte Security",
        "Mobile-Optimierung",
        "Admin-Dokumentation"
      ],
      forWhom: "LOB-Manager, Operations-Teams",
      timeline: "4–12 Wochen"
    },
    training: {
      name: "Unternehmensschulung",
      shortDesc: "Praxis-Workshops für Power BI, Power Apps und Power Automate.",
      fullDesc: "Damit Ihre Microsoft-Investition wirkt: Hands-on-Workshops für Analysten, Citizen Developer und Führung — mit Ihren Daten und Szenarien.\n\nKeine generischen Folien — Labs mit Ihrem Kontext, montags einsatzbereit.",
      includes: [
        "Individueller Lehrplan",
        "Labs mit Ihren Daten",
        "Trainergeführte Sessions (virtuell oder vor Ort)",
        "Referenzmaterial nach der Schulung"
      ],
      forWhom: "HR L&D, IT-Enablement",
      timeline: "1–5 Tage pro Kohorte"
    },
    retainer: {
      name: "Managed-Support-Retainer",
      shortDesc: "Laufender Experten-Support mit garantierten Reaktionszeiten und proaktivem Monitoring.",
      fullDesc: "Nach Go-live: monatlicher Support für Erweiterungen, Fixes, Performance und Backlog-Grooming.\n\nSenior-Microsoft-Berater auf Abruf — ohne Vollzeit-Overhead.",
      includes: [
        "Monatliche Support-Stunden",
        "Berichts-Erweiterungen",
        "Fehlerbehebungen",
        "Refresh-Monitoring",
        "Monatlicher Health Check",
        "Backlog-Grooming"
      ],
      forWhom: "Kunden nach Projektabschluss",
      timeline: "Laufend monatlich"
    },
    ml: {
      name: "Machine Learning & Predictive Analytics",
      shortDesc: "Modelle aus Ihrer Historie für Nachfrage, Risiko und Anomalien, die Menschen übersehen.",
      fullDesc: "Ihre Daten enthalten Muster für das Nächste. Wir bauen Prognosemodelle — Umsatz, Anmeldung, Churn, Kreditrisiko, Anomalien — und zeigen Ergebnisse in Power BI und Apps.\n\nVerständliche Erklärungen, Accuracy-Tracking und Retraining-Plan.",
      includes: [
        "Use-Case- und Daten-Feasibility-Check",
        "Modelltraining auf Azure ML oder Microsoft Fabric",
        "Forecasting, Klassifikation, Anomalieerkennung",
        "Erklärbare Ergebnisse in Power BI oder Apps",
        "Accuracy-Monitoring und Retraining-Plan",
        "Modelldokumentation und Übergabe"
      ],
      forWhom: "Finanzen, Operations, Vertrieb, Risk — mind. ein Jahr Historie",
      timeline: "6–14 Wochen"
    },
    "applied-ai": {
      name: "Angewandte KI & intelligente Automatisierung",
      shortDesc: "Generative KI, Document Intelligence und KI-Agenten in bestehenden Arbeitsabläufen.",
      fullDesc: "Praktische KI für Rechnungen, Verträge, Formulare; Q&A aus Ihren Richtlinien; Sortierung von Anfragen; Entwürfe zur Freigabe. Azure OpenAI, Azure AI, AI Builder, Copilot Studio in Ihrem Tenant.\n\nHuman-in-the-loop, Nutzungsregeln, Kosten- und Qualitätskontrollen.",
      includes: [
        "Dokumentenextraktion für Rechnungen, Formulare, Verträge",
        "Wissensassistenten auf Ihrem Content",
        "KI-Agenten mit Copilot Studio",
        "Menschliche Review-Schritte und Freigaberegeln",
        "KI-Nutzungsrichtlinie, Kosten- und Qualitäts-Monitoring",
        "Integration mit Power Automate, Teams und SharePoint"
      ],
      forWhom: "Operations, Finanzen, HR, Legal, Service — hohe Dokument-/Anfragevolumina",
      timeline: "4–12 Wochen"
    },
    legacy: {
      name: "Legacy-Systemmodernisierung",
      shortDesc: "Veraltete Datenbanken, Tabellen und On-Prem-Tools auf eine sichere Microsoft-Plattform.",
      fullDesc: "Access, Excel/VBA, On-Prem-SharePoint und fragile Eigenentwicklungen. Wir kartieren, behalten funktionierende Logik und rebuilden auf Power Platform, Azure, Dataverse oder Fabric — mit sauberen Daten und Security.\n\nPhasenweise mit Parallelbetrieb; Abschaltung erst nach Bewährung; Training vor dem Wechsel.",
      includes: [
        "Inventar und Bewertung bestehender Systeme",
        "Zielarchitektur und phasenweiser Migrationsplan",
        "Datenbereinigung, Migration und Abgleich",
        "Rebuild auf Power Platform, Azure oder Fabric",
        "Parallelbetrieb und Go-live-Support",
        "Abschaltplan für Altsysteme und User-Training"
      ],
      forWhom: "Organisationen mit Access, Legacy-Excel/VBA, On-Prem oder EOL-Apps",
      timeline: "8–24 Wochen je nach Umfang"
    },
    website: {
      name: "Website- & Webanwendungsentwicklung",
      shortDesc: "Moderne, conversion-starke Websites und Web-Apps — Design bis Launch.",
      fullDesc: "Professionelle Websites und Web-Apps — premium, schnell, conversion-stark. Marketing, Anmeldung, Dashboards, Portale — production-ready.\n\nResponsive Design, sichere Backends, Zahlungen bei Bedarf, Dokumentation für den Betrieb nach Launch.",
      includes: [
        "UX-/UI-Design und markenkonforme Layouts",
        "Responsive Website- oder Web-App-Entwicklung",
        "Sicheres Backend, Formulare und Integrationen",
        "CMS oder Admin-Workflows bei Bedarf",
        "Performance, SEO-Grundlagen und Launch-Support",
        "Übergabe-Dokumentation und Schulung"
      ],
      forWhom: "Unternehmen, Akademien und Organisationen mit digitalem Auftritt oder Webprodukt",
      timeline: "4–16 Wochen je nach Umfang"
    },
    mobile: {
      name: "iOS- & Android-App-Entwicklung",
      shortDesc: "iPhone-, iPad- und Android-Apps — heute im App Store; Android/Google Play auf Anfrage.",
      fullDesc: "Mobile Apps, die Kunden nutzen — Anmeldung, Training, Portale, Operations. Live-iOS-Produkte; Android im gleichen Engagement möglich.\n\nAnbindung an Website, Firebase, Stripe, Messaging, Analytics — Mobile als Teil Ihres Systems.",
      includes: [
        "iOS-Entwicklung (iPhone/iPad) inkl. App-Store-Einreichung",
        "Android-Entwicklung & Google Play auf Anfrage",
        "Backend-Anbindung, Auth und sichere Datenflüsse",
        "Zahlungen, Anmeldung oder Training nach Bedarf",
        "Push, App Clips und Plattformfeatures wo sinnvoll",
        "QA, Launch-Support und Wartungsoptionen"
      ],
      forWhom: "Bildungsanbieter, Dienstleister und Organisationen mit Mobile neben Web",
      timeline: "6–20 Wochen je nach Plattformen und Features"
    }
  }
};

const es: HomeDict = {
  common: {
    motto: "Encuentre su verdadero norte.",
    learnMore: "Más información →",
    built: "Construido",
    liveProduct: "Producto en vivo",
    confidential: "Confidencial",
    ongoingSupport: "Soporte Microsoft continuo",
    seeDetails: "Ver detalles",
    partnerPortal: "Portal de socios"
  },
  about: {
    eyebrow: "Nuestra ventaja",
    title: "Por qué Nurnex",
    stats: [
      {
        value: "5",
        label: "Centros regionales"
      },
      {
        value: "15",
        label: "Líneas de servicio"
      },
      {
        value: "5",
        label: "Industrias atendidas"
      },
      {
        value: "1",
        label: "Sede en EE. UU."
      }
    ],
    values: [
      {
        title: "Calidad de entrega de nivel enterprise en EE. UU.: modelos de datos gobernados, seguridad adecuada y bases escalables, sin el sobrecosto de las Big Four.",
        desc: "Calidad de entrega de nivel enterprise en EE. UU.: modelos de datos gobernados, seguridad adecuada y bases escalables, sin el sobrecosto de las Big Four."
      },
      {
        title: "Power BI, Power Platform, Azure, IA y aprendizaje automático, y modernización de legado — más sitios web y apps para iOS y Android cuando necesita el stack completo.",
        desc: "Power BI, Power Platform, Azure, AI and machine learning, and legacy modernization — plus websites and iOS & Android apps when you need the full stack."
      },
      {
        title: "Con sede en EE. UU. y centros en Europa, Oriente Medio y Asia occidental — entregamos donde opera su negocio.",
        desc: "Con sede en EE. UU. y centros en Europa, Oriente Medio y Asia occidental — entregamos donde opera su negocio."
      },
      {
        title: "Cada compromiso comienza con un Discovery Sprint. Alcance claro, precio fijo y sin sorpresas — antes de cualquier construcción mayor.",
        desc: "Cada compromiso comienza con un Discovery Sprint. Alcance claro, precio fijo y sin sorpresas — antes de cualquier construcción mayor."
      },
      {
        title: "Arquitectura liderada por seniors con puertas de revisión en cada etapa. Soluciones hechas para durar.",
        desc: "Arquitectura liderada por seniors con puertas de revisión en cada etapa. Soluciones hechas para durar."
      },
      {
        title: "No solo construimos — formamos a su equipo para que las soluciones perduren. La transferencia de conocimiento es parte de cada proyecto.",
        desc: "No solo construimos — formamos a su equipo para que las soluciones perduren. La transferencia de conocimiento es parte de cada proyecto."
      }
    ]
  },
  work: {
    eyebrow: "Trabajo seleccionado",
    title: "Productos digitales seleccionados y entrega Microsoft",
    intro: "Sitios de productos en vivo y apps iOS que lanzamos, más entrega anonimizada de analítica y automatización Microsoft. Builds para Android y Google Play disponibles bajo solicitud junto con iOS.",
    liveProduct: "Producto en vivo",
    built: "Construido",
    ongoingSupport: "Soporte Microsoft continuo",
    confidential: "Confidencial",
    referenceNda: "Referencia disponible bajo NDA a solicitud.",
    projects: [
      {
        client: "DOM Tech Academy",
        category: "Educación · STEM",
        title: "Sitio web + app iOS + soporte Microsoft",
        description: "Producto digital integral para una academia de robótica y programación: sitio en producción para programas e inscripción y app en App Store para solicitudes, facturación y flujos familiares.",
        stack: [
          "Sitio web",
          "App iOS",
          "Inscripción",
          "Facturación Stripe",
          "Firebase"
        ],
        support: [
          "Automatización de flujos y aprobaciones",
          "Paneles ejecutivos Power BI"
        ],
        links: [
          {
            label: "Sitio en vivo"
          },
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "DOM Chess Academy",
        category: "Educación · Ajedrez",
        title: "App iOS de entrenamiento + soporte analítico continuo",
        description: "App de ajedrez segura para familias y jugadores jóvenes — puzzles, memoria, seguimiento de sesiones e inscripción en la academia — en App Store con analítica y automatización Microsoft.",
        stack: [
          "App iOS",
          "Módulos de entrenamiento",
          "Progreso local",
          "Inscripción"
        ],
        support: [
          "Automatización de flujos y aprobaciones",
          "Paneles ejecutivos Power BI"
        ],
        links: [
          {
            label: "App Store"
          }
        ]
      },
      {
        client: "Voiceido",
        category: "IA · OCR",
        title: "Sitio del producto",
        description: "Sitio en vivo de Voiceido — OCR con IA para capturar, leer y entender información del entorno. De la captura al análisis, con rutas claras a la extensión Chrome y descarga para Mac y privacidad primero para lo que queda en el dispositivo.",
        stack: [
          "Sitio web",
          "Posicionamiento del producto",
          "CTA Chrome",
          "Descarga Mac"
        ],
        support: [],
        links: [
          {
            label: "Sitio en vivo"
          }
        ]
      },
      {
        client: "Cliente regional de operaciones",
        category: "Microsoft · Analítica",
        title: "Suite ejecutiva Power BI + automatización de aprobaciones",
        description: "Proyecto anonimizado para operaciones multi-entidad: paneles Power BI gobernados sustituyeron hojas de cálculo, con flujos Power Automate y entrega documentada para una única fuente de verdad.",
        stack: [
          "Power BI",
          "Modelado de datos",
          "Seguridad a nivel de fila",
          "Power Automate"
        ],
        support: [
          "Retainer de soporte gestionado",
          "Revisiones de salud quincenales"
        ],
        links: [],
        note: "Nombre del cliente bajo NDA. Resultados: KPI mensuales confiables y rastros de aprobación listos para auditoría."
      }
    ]
  },
  process: {
    eyebrow: "Nuestra metodología",
    title: "Cómo trabajamos",
    intro: "Cada compromiso sigue una metodología probada de seis fases — del primer contacto al soporte a largo plazo. Puede empezar con un embajador regional o por correo; ambas rutas entran en el mismo proceso. Haga clic en una fase para detalles.",
    seeDetails: "Ver detalles",
    collapse: "Contraer",
    governanceTitle: "Stack de gobernanza y transparencia",
    governance: [
      {
        name: "Documentación",
        desc: "Escrito mientras construimos, suyo para siempre"
      },
      {
        name: "Tablero de proyecto",
        desc: "Cada tarea y cambio registrado"
      },
      {
        name: "Revisiones quincenales",
        desc: "Reuniones de alineación con el cliente"
      },
      {
        name: "Puertas de revisión",
        desc: "Despliegues controlados por QA"
      }
    ],
    ctaBody: "Cada entregable, decisión y línea de documentación — suyo, sin importar la duración.",
    cta: "Empiece con una llamada de descubrimiento",
    phases: [
      {
        num: "01",
        tag: "INICIO",
        title: "Embajador o contacto directo",
        summary: "Empiece con un embajador de Nurnex en su región — o escríbanos directamente. Ambos caminos llevan al mismo descubrimiento.",
        details: [
          "¿Prefiere un socio local? Su embajador da un briefing confidencial y reúne contexto para una primera llamada técnica enfocada.",
          "¿Prefiere ir directo? Correo a consulting@nurnex.com (o use Envíenos un correo en este sitio) — el mismo camino de Discovery Sprint sin intermediario.",
          "En ambos casos tendrá un enlace dedicado durante el proyecto para una comunicación clara entre equipos."
        ]
      },
      {
        num: "02",
        tag: "DIAGNÓSTICO",
        title: "Descubrimiento y análisis profundo",
        summary: "Primera llamada estructurada para mapear retos — seguida de dos semanas de descubrimiento preliminar con acceso temporal a su entorno.",
        details: [
          "La primera llamada es diagnóstica: problemas, puntos de dolor y la brecha hacia el resultado deseado.",
          "Nurnex solicita acceso temporal y acotado a sistemas relevantes. Evaluación metódica — sin conjeturas.",
          "En dos semanas entregamos un informe preliminar sobre deuda técnica, victorias rápidas y oportunidades estratégicas."
        ]
      },
      {
        num: "03",
        tag: "PROPUESTA",
        title: "Oferta completa y arquitectura",
        summary: "Propuesta de alcance fijo: panorama completo, cronograma, equipo, herramientas y metodología de entrega.",
        details: [
          "Reunión formal: arquitectura de solución, hitos, entregables y miembros exactos del equipo.",
          "Verá el panorama completo: cronograma, check-ins quincenales, escalación y medición del éxito por etapa.",
          "Cómo se gobierna la calidad: un tablero para cada tarea, comentario y cambio, y documentación de cada hallazgo — total transparencia."
        ]
      },
      {
        num: "04",
        tag: "EJECUCIÓN",
        title: "Construir, revisar, entregar",
        summary: "Ciclo supervisado con PM, analista QA y reuniones quincenales — nada sale sin puertas de revisión.",
        details: [
          "Cada proyecto tiene un PM responsable del cronograma y un QA que controla cada cambio antes de su entorno.",
          "Reuniones quincenales aseguran alineación. Su embajador sigue siendo el puente directo.",
          "Todo se documenta al construir. Cada tarea, comentario y decisión en el tablero — un rastro de auditoría completo suyo."
        ]
      },
      {
        num: "05",
        tag: "ENTREGA",
        title: "Transferencia total de propiedad",
        summary: "Todo lo construido, documentado y rastreado es suyo — tablero y documentación entregados.",
        details: [
          "Al completar, documentación completa: decisiones de arquitectura, runbooks, guías de configuración y lecciones aprendidas.",
          "Su tablero con cada tarea, cambio de estado, comentario y resolución — historial completo del proyecto.",
          "Sesiones de transferencia de conocimiento para que su equipo opere, modifique y extienda todo de forma autónoma."
        ]
      },
      {
        num: "06",
        tag: "CONTINUIDAD",
        title: "Retainer y soporte a largo plazo",
        summary: "Soporte gestionado continuo o mantenimiento on-call — sistemas sanos, documentación actualizada, equipo capacitado.",
        details: [
          "Opciones de retainer mensual con horas dedicadas para mejoras, monitoreo y controles proactivos.",
          "Mantenimiento on-call con flexibilidad por incidente y tiempos de respuesta SLA prioritarios.",
          "Corto o largo plazo — acceso completo a documentación, configuraciones y artefactos — para siempre."
        ]
      }
    ]
  },
  ambassador: {
    eyebrow: "Asóciese con nosotros",
    title: "Conviértase en embajador de Nurnex",
    body: "¿Bien conectado en su país? Represente a Nurnex, abra puertas a organizaciones que necesitan nuestros servicios y sea el puente con nuestro equipo.",
    roles: [
      {
        title: "Representar a Nurnex",
        desc: "Nuestra cara local de confianza — con empresas, escuelas y el sector público."
      },
      {
        title: "Abrir las puertas correctas",
        desc: "Presente organizaciones que necesitan paneles, automatización, sitios o apps y organice la primera reunión."
      },
      {
        title: "Ser el puente",
        desc: "Participe en reuniones clave, traduzca si hace falta y mantenga la comunicación fluida."
      },
      {
        title: "Transmitir deseos del cliente",
        desc: "Transmita preguntas, inquietudes y nuevas solicitudes para que cada relación avance."
      }
    ],
    perks: [
      "Pago por su trabajo con clientes y bonos por nuevos clientes",
      "Sin cuotas, sin horas diarias, sin metas de ventas",
      "Nuestro equipo hace el trabajo técnico, propuestas y precios",
      "Onboarding, catálogo y plantillas de mensajes incluidos"
    ],
    regionsLabel: "Actualmente aceptamos",
    regions: [
      "EAU y CCG",
      "Azerbaiyán",
      "Turquía",
      "Polonia y UE",
      "Asia Central"
    ],
    form: {
      applyTitle: "Solicitar unirse",
      applyIntro: "Cuéntenos sobre usted. Seguiremos con los detalles del programa.",
      fullName: "Nombre completo",
      email: "Correo",
      phone: "Teléfono / WhatsApp",
      country: "País",
      city: "Ciudad",
      languages: "Idiomas",
      languagesPlaceholder: "p. ej. español, inglés",
      linkedin: "Perfil de LinkedIn",
      linkedinPlaceholder: "https://linkedin.com/in/…",
      background: "Su experiencia y las organizaciones que conoce",
      backgroundPlaceholder: "Su experiencia, industrias y tipos de empresas o instituciones en su red.",
      source: "¿Cómo nos conoció?",
      consentBefore: "Acepto que Nurnex me contacte sobre el programa de embajadores, según la",
      consentLink: "Política de privacidad",
      consentAfter: ".",
      submit: "Enviar solicitud",
      sending: "Enviando…"
    },
    successTitle: "Solicitud recibida",
    successBody: "Gracias. Revisamos cada solicitud personalmente y respondemos por correo en pocos días hábiles.",
    errorBefore: "Algo salió mal. Intente de nuevo o escríbanos a",
    errorAfter: "."
  },
  industries: {
    eyebrow: "Experiencia sectorial",
    title: "Industrias que servimos",
    items: [
      "Servicios financieros",
      "Salud",
      "Educación",
      "Logística",
      "Gobierno"
    ]
  },
  map: {
    eyebrow: "Presencia global",
    title: "Dónde operamos",
    cities: [
      {
        name: "Boston",
        region: "Sede en EE. UU.",
        coverage: "Américas y operaciones globales"
      },
      {
        name: "Warsaw",
        region: "Centro Europa",
        coverage: "UE y norte de Europa"
      },
      {
        name: "Istanbul",
        region: "Centro Turquía",
        coverage: "Turquía, Balcanes y Mediterráneo oriental"
      },
      {
        name: "Baku",
        region: "Centro Asia occidental",
        coverage: "Cáucaso y Asia Central"
      },
      {
        name: "Dubai",
        region: "Centro Oriente Medio",
        coverage: "CCG y región MENA"
      }
    ]
  },
  servicesUi: {
    learnMore: "Más información →",
    includesLabel: "Qué incluye",
    forWhomLabel: "Para quién es",
    timelineLabel: "Plazo típico",
    closeLabel: "Cerrar",
  },
  serviceCards: {
    discovery: {
      name: "Sprint de descubrimiento y hoja de ruta",
      shortDesc: "Evaluación rápida de su panorama de datos con hoja de ruta de transformación priorizada.",
      fullDesc: "Compromiso de 1 semana: evaluamos su entorno Microsoft, entrevistamos stakeholders y entregamos hoja de ruta priorizada, recomendaciones de arquitectura y precio fijo para implementación.\n\nAnalizamos el tenant M365, fuentes de datos y aplicaciones para el mayor ROI. Un plan claro y accionable — no un informe de 100 páginas.",
      includes: [
        "Entrevistas con stakeholders",
        "Evaluación M365 / datos / apps",
        "Backlog de casos de uso priorizado por ROI",
        "Boceto de arquitectura y licencias",
        "Hoja de ruta de implementación a 90 días"
      ],
      forWhom: "CTOs, directores de TI, líderes de transformación digital",
      timeline: "1–2 semanas"
    },
    "powerbi-exec": {
      name: "Paneles ejecutivos Power BI",
      shortDesc: "Analítica en tiempo real y paneles KPI para decisiones ejecutivas.",
      fullDesc: "Sustituya informes Excel dispersos por una única fuente de verdad. Paneles Power BI gobernados en los que confía la dirección — modelado, seguridad y actualización automática.\n\nDel descubrimiento de KPI a producción: paneles que responden preguntas reales y se actualizan solos.",
      includes: [
        "Taller de descubrimiento de KPI",
        "Modelo de datos semántico",
        "3–8+ páginas de panel",
        "Seguridad a nivel de fila",
        "Actualización automática",
        "Documentación y formación de entrega"
      ],
      forWhom: "CFO, COO, jefes de departamento, gerentes de BI",
      timeline: "3–12 semanas según alcance"
    },
    workflow: {
      name: "Automatización de flujos y aprobaciones",
      shortDesc: "Flujos Power Automate que eliminan procesos manuales y aceleran aprobaciones.",
      fullDesc: "Sin cadenas de correo ni seguimiento manual. Mapeamos procesos y automatizamos con auditoría, notificaciones y SLA con Power Automate y Dataverse.\n\nGastos, incorporación o compras — automatización fiable que compliance aprobará.",
      includes: [
        "Mapeo de procesos",
        "Flujos de aprobación automatizados",
        "Integración SharePoint / Dataverse",
        "Notificaciones y seguimiento SLA",
        "Documentación de administración"
      ],
      forWhom: "Operaciones, RR. HH., finanzas, TI",
      timeline: "2–12 semanas según complejidad"
    },
    "powerbi-rescue": {
      name: "Rescate Power BI / Excel",
      shortDesc: "Repare informes rotos, optimice modelos lentos y migre Excel heredado.",
      fullDesc: "Informes lentos, rotos o sin confianza. Diagnosticamos, refactorizamos el modelo, optimizamos DAX, corregimos actualización y entregamos solución rápida y documentada.\n\nDe 45 minutos de actualización a menos de un minuto.",
      includes: [
        "Diagnóstico de rendimiento",
        "Refactorización de modelo y DAX",
        "Optimización de actualización",
        "Documentación de uso"
      ],
      forWhom: "Equipos con Power BI roto/lento o Excel masivo",
      timeline: "1–5 semanas"
    },
    coe: {
      name: "CoE y gobernanza Power Platform",
      shortDesc: "Centro de excelencia con DLP, estrategia de entornos y monitoreo.",
      fullDesc: "Evite el caos del shadow IT. Marco CoE para escalar Power Platform con entornos, políticas de seguridad y límites para citizen developers.\n\nDe DLP a pipelines ALM — innovación sin riesgo innecesario.",
      includes: [
        "Estrategia de entornos",
        "Políticas DLP",
        "Configuración ALM / pipelines",
        "Paneles de monitoreo",
        "Política de citizen developer",
        "Formación de administradores"
      ],
      forWhom: "CIO, gobernanza de TI, industrias reguladas",
      timeline: "4–14 semanas"
    },
    "azure-pipelines": {
      name: "Pipelines de datos Azure",
      shortDesc: "Ingeniería de datos integral en Azure: ingesta, transformación y almacenamiento.",
      fullDesc: "Fuentes en silos a una plataforma gobernada. Pipelines de producción con ADF, Synapse o Fabric — monitoreo, CI/CD, documentación.\n\nLakehouse, estrella o híbrido — pipelines autónomos con alertas tempranas.",
      includes: [
        "Diseño de arquitectura de pipelines",
        "Implementación ADF / Synapse / Fabric",
        "Patrón lakehouse / warehouse",
        "Monitoreo y alertas",
        "CI/CD básico"
      ],
      forWhom: "Equipos de ingeniería de datos, TI",
      timeline: "6 semanas – 6 meses"
    },
    databricks: {
      name: "Analítica Databricks Lakehouse",
      shortDesc: "Ingeniería, analítica y ML unificados en Azure Databricks con Delta Lake.",
      fullDesc: "Ingeniería, ciencia de datos y analítica en una plataforma. Lakehouses en Azure con medallion, Unity Catalog y Spark optimizado.\n\nBatch, streaming o ML a escala — costos predecibles.",
      includes: [
        "Arquitectura lakehouse (Bronze / Silver / Gold)",
        "Implementación Delta Lake",
        "Desarrollo y optimización de trabajos Spark",
        "Gobernanza Unity Catalog y control de acceso",
        "Flujo ML con MLflow",
        "Gestión de costos y optimización de clústeres"
      ],
      forWhom: "Ingeniería de datos, analítica, grandes volúmenes",
      timeline: "6–20 semanas"
    },
    snowflake: {
      name: "Snowflake Data Cloud",
      shortDesc: "Almacén en la nube escalable con mínimo mantenimiento y elasticidad instantánea.",
      fullDesc: "Almacén moderno con compute y almacenamiento independientes, compartición segura y poco ajuste. Snowflake con modelado, Snowpipe y controles de costo.\n\nAnalítica enterprise sin complejidad DBA clásica o datos gobernados compartidos.",
      includes: [
        "Arquitectura y configuración Snowflake",
        "Modelado dimensional",
        "Ingesta automatizada Snowpipe",
        "Compartición de datos e integración marketplace",
        "Acceso por roles y gobernanza",
        "Optimización de costos y monitoreo de recursos"
      ],
      forWhom: "Equipos de analítica, multinube, almacenamiento escalable",
      timeline: "4–16 semanas"
    },
    ingestion: {
      name: "Ingesta e integración de datos",
      shortDesc: "Conecte cada fuente a una plataforma gobernada con pipelines ETL/ELT fiables.",
      fullDesc: "Datos en SaaS, bases, APIs, archivos y hojas. Ingesta automatizada con calidad, transformación y carga programada.\n\nErrores, reintentos, linaje y alertas antes de romper informes.",
      includes: [
        "Evaluación y mapeo de conectividad de fuentes",
        "Desarrollo de pipelines ETL / ELT",
        "Controles de calidad y reglas de validación",
        "Orquestación y programación",
        "Manejo de errores y alertas",
        "Linaje de datos y documentación"
      ],
      forWhom: "Equipos de datos que conectan SaaS, BD, APIs, archivos y legado",
      timeline: "4–12 semanas"
    },
    copilot: {
      name: "Preparación Copilot e IA",
      shortDesc: "Prepare su organización para Microsoft 365 Copilot con higiene de datos y adopción.",
      fullDesc: "Antes de Copilot o AI Builder: seguridad, residencia de datos y preparación — luego hoja de ruta piloto segura.\n\nEtiquetas de sensibilidad, residencia EAU/Saudi/UE y casos piloto con ROI rápido y seguro.",
      includes: [
        "Lista de seguridad y residencia de datos",
        "Revisión de etiquetas de sensibilidad",
        "Identificación de casos piloto",
        "Hoja de ruta Copilot / AI Builder",
        "Recomendaciones de implementación"
      ],
      forWhom: "Innovación, transformación, empresas reguladas EAU/Saudi/UE",
      timeline: "2–8 semanas"
    },
    "power-apps": {
      name: "Power Apps personalizadas",
      shortDesc: "Apps canvas y model-driven a medida de sus procesos.",
      fullDesc: "Operaciones en hojas por apps de negocio — canvas o model-driven con arquitectura de datos, RBAC y móvil.\n\nDe formularios a apps LOB completas — con Dataverse para confiabilidad enterprise.",
      includes: [
        "Diseño y prototipo de app",
        "Desarrollo canvas o model-driven",
        "Integración Dataverse",
        "Seguridad basada en roles",
        "Optimización móvil",
        "Documentación de administración"
      ],
      forWhom: "Gerentes de línea de negocio, operaciones",
      timeline: "4–12 semanas"
    },
    training: {
      name: "Formación corporativa",
      shortDesc: "Talleres prácticos de Power BI, Power Apps y Power Automate.",
      fullDesc: "Que su inversión Microsoft perdure: talleres hands-on para analistas, citizen developers y ejecutivos — con sus datos.\n\nSin diapositivas genéricas — listos el lunes.",
      includes: [
        "Plan de estudios personalizado",
        "Laboratorios con sus datos",
        "Sesiones con instructor (virtual o presencial)",
        "Materiales de referencia post formación"
      ],
      forWhom: "RR. HH. L&D, habilitación TI",
      timeline: "1–5 días por cohorte"
    },
    retainer: {
      name: "Retainer de soporte gestionado",
      shortDesc: "Soporte experto continuo con tiempos de respuesta garantizados y monitoreo proactivo.",
      fullDesc: "Tras el go-live: soporte mensual para mejoras, correcciones, rendimiento y backlog.\n\nConsultor Microsoft senior a demanda — sin contratar a tiempo completo.",
      includes: [
        "Horas de soporte mensuales",
        "Mejoras de informes",
        "Corrección de errores",
        "Monitoreo de actualización",
        "Revisión de salud mensual",
        "Refinamiento de backlog"
      ],
      forWhom: "Clientes post proyecto",
      timeline: "Mensual continuo"
    },
    ml: {
      name: "Aprendizaje automático y analítica predictiva",
      shortDesc: "Modelos que aprenden de su historial para demanda, riesgo y anomalías.",
      fullDesc: "Sus datos ya muestran qué puede pasar. Modelos de predicción — ventas, inscripción, churn, crédito, anomalías — en Power BI y apps.\n\nExplicaciones claras, seguimiento de precisión y plan de reentrenamiento.",
      includes: [
        "Comprobación de caso de uso y datos",
        "Entrenamiento en Azure ML o Microsoft Fabric",
        "Pronóstico, clasificación y detección de anomalías",
        "Resultados explicables en Power BI o apps",
        "Monitoreo de precisión y plan de reentrenamiento",
        "Documentación y entrega del modelo"
      ],
      forWhom: "Finanzas, operaciones, ventas y riesgo — al menos un año de datos",
      timeline: "6–14 semanas"
    },
    "applied-ai": {
      name: "IA aplicada y automatización inteligente",
      shortDesc: "IA generativa, inteligencia documental y agentes en el flujo de trabajo actual.",
      fullDesc: "IA práctica para facturas, contratos y formularios; Q&A de sus políticas; clasificación de solicitudes; borradores para aprobación. Azure OpenAI, Azure AI, AI Builder, Copilot Studio en su tenant.\n\nHumano en el circuito, reglas de uso, costos y calidad.",
      includes: [
        "Extracción de facturas, formularios y contratos",
        "Asistentes de conocimiento en su contenido",
        "Agentes IA con Copilot Studio",
        "Pasos de revisión humana y reglas de aprobación",
        "Política de uso de IA, costos y calidad",
        "Integración con Power Automate, Teams y SharePoint"
      ],
      forWhom: "Operaciones, finanzas, RR. HH., legal, servicio — alto volumen de documentos o solicitudes",
      timeline: "4–12 semanas"
    },
    legacy: {
      name: "Modernización de sistemas legados",
      shortDesc: "Migre bases antiguas, hojas y herramientas on-prem a una plataforma Microsoft moderna y segura.",
      fullDesc: "Access, Excel/VBA, SharePoint on-prem y sistemas frágiles. Mapeamos, conservamos la lógica útil y reconstruimos en Power Platform, Azure, Dataverse o Fabric.\n\nEtapas planificadas con ejecución en paralelo; apagado tras validación; formación previa.",
      includes: [
        "Inventario y evaluación de sistemas actuales",
        "Arquitectura objetivo y plan de migración por fases",
        "Limpieza, migración y conciliación de datos",
        "Reconstrucción en Power Platform, Azure o Fabric",
        "Ejecución en paralelo y soporte de go-live",
        "Plan de retiro de sistemas antiguos y formación"
      ],
      forWhom: "Organizaciones con Access, Excel/VBA legado, on-prem o apps fin de vida",
      timeline: "8–24 semanas según alcance"
    },
    website: {
      name: "Desarrollo de sitios web y aplicaciones web",
      shortDesc: "Sitios y apps web modernos orientados a conversión — de diseño a lanzamiento.",
      fullDesc: "Sitios y apps profesionales — premium, rápidos, que convierten. Marketing, inscripción, paneles, portales — listos para producción.\n\nDiseño responsive, backends seguros, pagos si hace falta, documentación post lanzamiento.",
      includes: [
        "Diseño UX/UI alineado a la marca",
        "Desarrollo responsive de sitio o aplicación web",
        "Backend seguro, formularios e integraciones",
        "CMS o flujos de admin cuando se requiera",
        "Rendimiento, bases SEO y soporte de lanzamiento",
        "Documentación de entrega y formación"
      ],
      forWhom: "Empresas, academias y organizaciones que necesitan presencia digital o producto web",
      timeline: "4–16 semanas según alcance"
    },
    mobile: {
      name: "Desarrollo de apps móviles iOS y Android",
      shortDesc: "Apps para iPhone, iPad y Android — en App Store hoy; Android / Google Play bajo solicitud.",
      fullDesc: "Apps que familias y clientes usan — inscripción, entrenamiento, portales. Productos iOS en vivo; Android en el mismo proyecto.\n\nConexión a sitio, Firebase, Stripe, mensajería y analítica — móvil parte del sistema.",
      includes: [
        "Desarrollo iOS (iPhone/iPad) con envío a App Store",
        "Desarrollo Android y Google Play bajo solicitud",
        "Conectividad backend, auth y flujos seguros",
        "Pagos, inscripción o entrenamiento según necesidad",
        "Push, App Clips y funciones de plataforma según aplique",
        "QA, soporte de lanzamiento y mantenimiento"
      ],
      forWhom: "Educación, servicios y organizaciones con móvil junto a web",
      timeline: "6–20 semanas según plataformas y funciones"
    }
  }
};

export const homepage: Record<HomeLocale, HomeDict> = { en, az, ru, tr, ar, de, es };
