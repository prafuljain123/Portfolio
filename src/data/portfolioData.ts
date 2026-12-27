export interface SkillCategory {
  id: string;
  category: string;
  tier: 'core' | 'supporting';
  summary: string;
  items: string[];
}

export interface CareerStage {
  id: string;
  stageLabel: string;
  title: string;
  period: string;
  teamContext?: string;
  highlights: string[];
  tags: string[];
  isCurrent?: boolean;
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  domain: string;
  role: string;
  businessProblem: string;
  technicalApproach: string[];
  myOwnership: string;
  businessImpact: string;
  techStack: string[];
  visualType:
    | 'enterprise-fabric'
    | 'translytical-udf'
    | 'sql-dax-reconciliation'
    | 'governance-automation'
    | 'pipeline-data-agent';
  featured?: boolean;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface Certification {
  code: string;
  title: string;
  issuer: string;
  category: 'BI' | 'Fabric' | 'Platform' | 'Cloud';
  description: string;
  verifyUrl: string;
  imageSrc: string;
  credentialId: string;
  certNumber: string;
  earnedDate: string;
  expirationDate: string;
}

export interface AwardItem {
  id: string;
  badge: string;
  title: string;
  period: string;
  description: string;
}

export interface PhotoSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subcaption: string;
  aspect: string;
  imgClass?: string;
}

export const PROFILE = {
  name: 'Praful Jain',
  initials: 'PJ',
  headline: 'BI & Data Analyst | Power BI, Microsoft Fabric & SQL',
  subHeadline:
    'Building enterprise reporting layers, DirectLake semantic models, and automated analytics workflows for US wealth management and financial services clients.',
  location: 'Noida, India',
  availability:
    'Open to Consulting, Wealth Management & BFSI Roles (Remote / Hybrid / Onsite across India)',
  email: 'prafuljain303@gmail.com',
  phone: '+91 6395455253',
  // Update to custom LinkedIn slug once updated
  linkedin: 'https://www.linkedin.com/in/praful-j-4612b5202',
  linkedinDisplay: 'linkedin.com/in/praful-j-4612b5202',
  github: '',
  resumePath: 'Resume/Praful_Jain_BI_Data_Analyst_Resume.pdf',
  resumeFileName: 'Praful_Jain_BI_Data_Analyst_Resume.pdf',
};

export const KEY_FACTS = [
  {
    value: '2.5 Years',
    label: 'US Wealth Management & Financial Services BI Experience',
  },
  {
    value: '~250 Daily Users',
    label: 'Active Business Consumers on Automated Fabric Dashboards',
  },
  {
    value: '1 Week to Daily',
    label: 'Reporting Turnaround Cut from Manual Excel to Automated BI',
  },
  {
    value: '5 Microsoft Certifications',
    label: 'Including PL-300, DP-600 & DP-700',
  },
];

export const ABOUT_BIO = [
  'I am a BI & Data Analyst with 2.5 years of hands-on experience at Hexaview Technologies, specializing in Power BI, Microsoft Fabric, SQL data reconciliation, and dimensional modeling for US wealth management clients.',
  'Over the past 2.5 years, I have progressed from building foundational SQL and Power BI skills as a fresher to taking end-to-end ownership of the BI module on a greenfield Microsoft Fabric engagement. My work sits at the intersection of business analysis and technical BI delivery: I lead client discovery calls, author BRDs and KPI business rules from scratch, design Gold-layer Star Schema tables with Data Engineers, build DirectLake semantic models, and solve reporting limitations through modern Fabric automation.',
  'I focus on accuracy, clean modeling, and real business adoption rather than just building visual dashboards. Whether it is tracing dropped adjustment transactions in multi-source holdings data, implementing Entra ID-based access governance, or automating quarter-end Excel invoicing through Fabric User Data Functions, I take ownership of turning complex financial data into reliable daily decisions.',
];

export const CORE_VALUE_PILLARS = [
  {
    title: 'End-to-End BI Ownership',
    description:
      'From requirement gathering and BRD authoring to Star Schema modeling, DAX development, UAT validation, and stakeholder demos.',
  },
  {
    title: 'Modern Microsoft Fabric Architecture',
    description:
      'Practical production experience across DirectLake semantic models, Fabric Data Warehouse, Data Factory refresh orchestration, and Translytical Task Flows (UDFs).',
  },
  {
    title: 'US Wealth Management Domain Depth',
    description:
      'Working knowledge of multi-custodian wealth data (Black Diamond Wealth & Trust, Charles Schwab, Tamarac, Salentica CRM) and financial KPIs (AUM/AUA, BMV/EMV, Flows, ADV Compliance, Custody Audit).',
  },
];

export const EXPERIENCE = {
  company: 'Hexaview Technologies',
  location: 'Noida, India',
  role: 'Data Analyst (BI & Microsoft Fabric)',
  period: 'Jun 2024 - Present',
  recognitionSummary:
    '3x Formal Client Appreciation Emails & 2x "Pat on the Back" Award Winner for greenfield BI ownership, DirectLake implementation, and delivery quality',
  stages: [
    {
      id: 'stage-3',
      stageLabel: 'Stage 3 · Current',
      title: 'Greenfield BI Module Owner',
      period: 'Jun 2025 - Present',
      isCurrent: true,
      teamContext:
        'Sole BI developer & owner alongside 1 Data Engineering Tech Lead, 1 Solution Architect, 3 Data Engineers, 1 QA, and 1 DevOps engineer',
      highlights: [
        'Selected as the sole BI developer and owner on a greenfield US wealth management modernization project.',
        'Led client calls, gathered reporting requirements, authored BRDs and per-dashboard KPI Business Rules documents, and ran iterative solution demos.',
        'Defined Gold-layer Star Schema architecture, table grain, primary/composite keys, and DirectLake semantic models unifying a 10-year historical dataset (2017-2026) from 5 wealth platforms for ~250 daily active users.',
        'Delivered Translytical invoice automation (Fabric UDFs + Graph API), Entra ID centralized RLS governance, reporting-layer refresh pipelines, and a UAT Fabric Data Agent POC.',
        'Earned 3 formal client appreciation emails for delivery ownership and solution quality.',
      ],
      tags: ['Sole BI Owner', 'Microsoft Fabric', 'DirectLake', 'Fabric UDFs', 'Entra ID RLS'],
    },
    {
      id: 'stage-2',
      stageLabel: 'Stage 2',
      title: 'US Wealth Management BI Developer',
      period: 'Dec 2024 - May 2025',
      teamContext:
        'Client-side delivery alongside a senior BI specialist (4-5 YOE) on US wealth reporting engagements',
      highlights: [
        'Worked client-side alongside a senior BI specialist (4-5 YOE) on US wealth reporting engagements.',
        'Co-developed production Power BI dashboards covering AUM Reporting, Flows, ADV Compliance, and Custody Audit.',
        'Built strong depth in Star and Snowflake schema modeling, financial data behavior, and direct US client communication; received client appreciation for delivery quality.',
      ],
      tags: ['AUM & Flows', 'ADV Compliance', 'Custody Audit', 'Star & Snowflake Schema'],
    },
    {
      id: 'stage-1',
      stageLabel: 'Stage 1',
      title: 'Onboarding & Analytics Foundation',
      period: 'Jun 2024 - Nov 2024',
      teamContext: 'Foundational training and live project shadowing',
      highlights: [
        'Joined as a fresher, strengthened core SQL and Power BI fundamentals, and shadowed a senior engineer on live project deliverables before transitioning to independent client-facing work.',
      ],
      tags: ['SQL Fundamentals', 'Power BI & DAX', 'Live Project Shadowing'],
    },
  ] as CareerStage[],
};

export const CASE_STUDIES_NOTE =
  'Note: To respect client NDA and data privacy policies, client names are anonymized and proprietary financial figures are excluded.';

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'enterprise-wealth-modernization',
    code: 'CASE STUDY 01',
    title: 'Enterprise Wealth Reporting Modernization (5 Sources to Microsoft Fabric)',
    domain: 'US Wealth Management',
    role: 'Sole BI Owner',
    featured: true,
    businessProblem:
      'A US wealth management firm relied on fragmented manual Excel workflows across multiple custodial and CRM systems. Generating a single standardized number took up to 1 week of manual effort with no guarantee of cross-source accuracy.',
    technicalApproach: [
      'Consolidated a 10-year historical financial dataset (2017-2026) from 5 platforms: Black Diamond Wealth, Black Diamond Trust, Charles Schwab, Tamarac, and Salentica CRM.',
      'Designed centralized, reusable Gold-layer dimensions (dim_account, dim_security, dim_date, dim_opportunity) and purpose-built fact tables: monthly aggregated facts for AUM/AUA performance and daily snapshot facts for Asset Classification.',
      'Connected Gold Warehouse tables to DirectLake semantic models to achieve near-Import query responsiveness across 10 years of historical data without heavy scheduled refresh overhead.',
      'Delivered 4 core dashboards: AUM/AUA Performance, Asset Classification (Daily Snapshot), Sales Pipeline (Discovery, Proposal, Closing, Won), and Data Source Monitoring (tracking daily Fabric ingestion pipelines).',
    ],
    myOwnership:
      'Led client requirement calls, designed the reporting-layer data model and keys, guided Data Engineers on Gold table structure, built all semantic models/DAX/dashboards, and managed daily reporting refresh pipelines.',
    businessImpact:
      'Replaced ~1-week manual Excel compilation with automated daily dashboards serving ~250 daily active users; received 3 formal client appreciation emails.',
    techStack: [
      'Microsoft Fabric',
      'DirectLake',
      'Fabric Data Warehouse',
      'Power BI',
      'DAX',
      'Star Schema',
      'Fabric Data Factory Pipelines',
    ],
    visualType: 'enterprise-fabric',
  },
  {
    id: 'translytical-invoice-automation',
    code: 'CASE STUDY 02',
    title: 'Translytical Invoice Export Automation (Fabric UDFs & Microsoft Graph API)',
    domain: 'Enterprise BI Automation',
    role: 'End-to-End Owner',
    businessProblem:
      'Client users needed formatted, relationship-specific Excel invoices directly from Power BI. Native Power BI export only supports raw per-visual data and cannot produce formatted multi-section invoices or scheduled quarter-end distributions.',
    technicalApproach: [
      'Built a Microsoft Fabric Translytical Task Flow triggered via a custom button inside the Power BI report.',
      'Configured active report filters to pass dynamically as parameters into a Fabric User Data Function (UDF) referencing the Gold semantic model ID.',
      'Generated structured Excel invoices and automated email delivery to business users via Microsoft Graph API.',
      'Integrated the UDF into a Fabric Data Factory Pipeline to automate scheduled quarter-end batch invoicing alongside on-demand user triggers.',
    ],
    myOwnership:
      'Owned the complete workflow design, Power BI parameter-to-UDF integration, Graph API email setup, and quarter-end pipeline scheduling.',
    businessImpact:
      'Eliminated a major Power BI native limitation, giving users both one-click on-demand formatted exports and zero-touch quarter-end invoice distribution.',
    techStack: [
      'Microsoft Fabric Translytical Task Flows',
      'User Data Functions (UDFs)',
      'Semantic Model Integration',
      'Microsoft Graph API',
      'Fabric Pipelines',
      'Power BI',
    ],
    visualType: 'translytical-udf',
  },
  {
    id: 'financial-sql-reconciliation-dax',
    code: 'CASE STUDY 03',
    title: 'Financial SQL Reconciliation & Semi-Additive DAX Modeling',
    domain: 'Financial Data Quality & Analytics',
    role: 'SQL & DAX Developer',
    businessProblem:
      'Multi-source wealth holdings and transaction tables contained discrepancies where adjustment transactions were missing from the primary holdings base table, causing dropped records and inaccurate AUM/AUA rollups. Additionally, financial balances (BMV/EMV) cannot be summed across dates like standard transactions.',
    technicalApproach: [
      'Built AUM/AUA analytical SQL queries from scratch using CTEs and LAG() window functions to derive monthly Beginning Market Value (BMV) from prior-month Ending Market Value (EMV).',
      'Performed Root-Cause Analysis (RCA) on holdings vs. transactions mismatches and restructured the join logic using FULL OUTER JOIN so adjustment transactions were captured instead of dropped, followed by direct client data validation.',
      'Authored semi-additive DAX measures ensuring BMV evaluates at period start, EMV evaluates at period end (e.g., Jan for BMV and Jun for EMV on a Jan-Jun selection), while fees, contributions, and withdrawals sum cleanly across the selected period.',
      'Implemented Field Parameters for dynamic matrix column/hierarchy selection and dynamic AUM vs. AUA toggling.',
    ],
    myOwnership:
      'Authored the SQL reconciliation queries from scratch, executed RCA on dropped adjustment transactions with direct client validation, and built all semi-additive DAX measures and Field Parameters.',
    businessImpact:
      'Restored trust in portfolio performance numbers across historical periods and gave analysts flexible self-service slicing without multiplying report pages.',
    techStack: [
      'SQL / T-SQL (CTEs, Window Functions, Joins)',
      'Data Reconciliation',
      'RCA',
      'Power BI',
      'DAX',
      'Field Parameters',
    ],
    visualType: 'sql-dax-reconciliation',
  },
  {
    id: 'entra-rls-sharepoint-automation',
    code: 'CASE STUDY 04',
    title: 'Enterprise Access Governance (Entra ID RLS) & SharePoint Alert Automation',
    domain: 'BI Governance & Operational Efficiency',
    role: 'Sole Implementer',
    businessProblem:
      'Two operational bottlenecks slowed delivery: (1) managing traditional user-mapping RLS tables required manual updates every time an employee joined or changed regions, and (2) clients uploaded mapping files and requirements into nested SharePoint subfolders, forcing the team to check folders manually.',
    technicalApproach: [
      'Configured centralized role-based Static Row-Level Security (RLS) on semantic models mapped directly to Microsoft Entra ID Security Groups (by region), plus dedicated security groups for item-level / per-report workspace permissions.',
      'Self-initiated a Power Automate workflow monitoring client SharePoint directories that triggers instant Microsoft Teams notifications displaying the uploader’s name, filename, and exact full folder path.',
    ],
    myOwnership:
      'Designed and implemented the Entra ID security group governance architecture across RLS and workspace item-level permissions, and independently built the SharePoint-to-Teams Power Automate alert system.',
    businessImpact:
      'Simplified enterprise access governance for ~250 daily users through a single IAM control point and eliminated manual SharePoint tracking overhead across the delivery team.',
    techStack: [
      'Microsoft Entra ID Security Groups',
      'Power BI / Fabric RLS',
      'Item-Level Governance',
      'Power Automate',
      'SharePoint',
      'Microsoft Teams',
    ],
    visualType: 'governance-automation',
  },
  {
    id: 'pipeline-optimization-data-agent',
    code: 'CASE STUDY 05',
    title: 'Cross-Team Pipeline Optimization & Conversational Analytics POC (Fabric Data Agent)',
    domain: 'Performance Tuning & AI-Enabled BI',
    role: 'BI Lead & POC Builder',
    businessProblem:
      'Daily multi-source Fabric ingestion pipelines had long execution windows, and business stakeholders wanted to explore asking natural-language questions over governed financial metrics.',
    technicalApproach: [
      'Pipeline Optimization: Collaborated with the Data Engineering team to propose grouping dimensions and facts for parallel execution inside daily Fabric Data Factory pipelines. The team validated and rolled out the design, contributing to an ~30% reduction in daily pipeline runtime.',
      'Fabric Data Agent (UAT POC): Built a governed proof-of-concept Microsoft Fabric Data Agent in the UAT environment connected to the production-grade semantic model, configured with business prompts, synonyms, and sample query guidance, integrated with M365 via native MCP endpoint for natural-language Q&A.',
    ],
    myOwnership:
      'Proposed the parallel dimension/fact pipeline grouping optimization to Data Engineering and built/configured the UAT Fabric Data Agent POC with business prompts, synonyms, and M365 native MCP integration.',
    businessImpact:
      'Pipeline runtime improvement is live in production; the Fabric Data Agent POC has been demoed to client stakeholders in UAT with ongoing accuracy tuning before production sign-off.',
    techStack: [
      'Microsoft Fabric Data Factory',
      'Fabric Data Agents (UAT POC)',
      'Native MCP / M365 Integration',
      'Semantic Modeling',
    ],
    visualType: 'pipeline-data-agent',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'bi-modeling',
    category: 'BI & Semantic Modeling',
    tier: 'core',
    summary: 'Production semantic models, financial DAX & dimensional schemas',
    items: [
      'Power BI',
      'DAX (Semi-Additive Measures, Time Intelligence, Field Parameters)',
      'Power Query (M)',
      'Star & Snowflake Schema',
      'DirectLake Semantic Models',
    ],
  },
  {
    id: 'fabric-automation',
    category: 'Microsoft Fabric & Automation',
    tier: 'core',
    summary: 'Unified OneLake storage, refresh pipelines & Translytical UDFs',
    items: [
      'OneLake',
      'Fabric Data Warehouse & Lakehouse',
      'Fabric Data Factory Pipelines',
      'Translytical Task Flows',
      'User Data Functions (UDFs)',
      'Power Automate',
      'Microsoft Graph API',
    ],
  },
  {
    id: 'sql-analysis',
    category: 'SQL & Data Analysis',
    tier: 'core',
    summary: 'Multi-source reconciliation, window analytics & root-cause verification',
    items: [
      'SQL / T-SQL (CTEs, Window Functions, Multi-Table Joins, Aggregations)',
      'Data Reconciliation',
      'Root-Cause Analysis (RCA)',
      'Exploratory Data Analysis (EDA)',
    ],
  },
  {
    id: 'governance-ba',
    category: 'Governance & Business Analysis',
    tier: 'core',
    summary: 'Client discovery, documentation, security governance & UAT sign-off',
    items: [
      'Entra ID Security Groups (Role-Based RLS & Item-Level Access)',
      'BRD Authoring',
      'KPI Definition & Business Rules Documentation',
      'UAT Validation',
      'Stakeholder Demos',
    ],
  },
  {
    id: 'domain-platforms',
    category: 'Domain & Financial Platforms',
    tier: 'core',
    summary: 'Multi-custodian wealth data & financial reporting KPIs',
    items: [
      'US Wealth Management (AUM/AUA, Flows, ADV Compliance, Custody Audit)',
      'Black Diamond (Wealth & Trust)',
      'Charles Schwab',
      'Tamarac',
      'Salentica CRM',
    ],
  },
  {
    id: 'ai-collaborative',
    category: 'AI & Collaborative Exposure',
    tier: 'supporting',
    summary: 'UAT AI proof-of-concepts, cross-team Medallion collaboration & estimation',
    items: [
      'Fabric Data Agents (UAT POC / M365 Native MCP)',
      'AI-Assisted Development Workflows (Claude Code with strict client data privacy)',
      'Bronze-Silver-Gold Medallion Collaboration',
      'SOW/SOP & Project Estimation Inputs',
    ],
  },
];

export const HOW_I_WORK: ApproachStep[] = [
  {
    step: '01',
    title: 'Discovery & Documentation',
    description:
      'Lead client calls to clarify business goals, then author structured Business Requirement Documents (BRDs) and per-dashboard KPI Definition / Business Rules sheets from scratch.',
    deliverables: ['Client Discovery Calls', 'BRD Authoring', 'KPI Business Rules'],
  },
  {
    step: '02',
    title: 'Data Modeling & Collaboration',
    description:
      'Define fact/dimension granularity and keys, align with Data Engineers on Gold-layer tables, and review architectural decisions with the Solution Architect and Tech Lead.',
    deliverables: ['Table Grain & Keys', 'Gold Star Schema', 'Architecture Reviews'],
  },
  {
    step: '03',
    title: 'Validation & Reconciliation',
    description:
      'Run SQL-level variance and outlier checks, resolve cross-source discrepancies (such as dropped adjustment transactions), and verify output directly with business users during UAT.',
    deliverables: ['SQL Reconciliation', 'Adjustment RCA', 'UAT Sign-Off'],
  },
  {
    step: '04',
    title: 'Delivery & Governance',
    description:
      'Ship performant DirectLake reports backed by Entra ID security groups, automated refresh dependencies, and clear walkthrough demos for smooth user adoption.',
    deliverables: ['DirectLake Models', 'Entra ID Governance', 'Stakeholder Demos'],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    code: 'PL-300',
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    category: 'BI',
    description:
      'Preparing, modeling, visualizing, and analyzing enterprise data with Power BI, semi-additive DAX, and Power Query.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/28efd991bc3a7f37',
    imageSrc: 'certifications/pl-300.png',
    credentialId: '28EFD991BC3A7F37',
    certNumber: '3FUE33-1B626C',
    earnedDate: 'Jun 14, 2025',
    expirationDate: 'Jun 14, 2028',
  },
  {
    code: 'DP-600',
    title: 'Microsoft Certified: Fabric Analytics Engineer Associate',
    issuer: 'Microsoft',
    category: 'Fabric',
    description:
      'Designing, building, and governing semantic models, DirectLake architectures, and enterprise analytics in Microsoft Fabric.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/c84ab5f85e80ee2c',
    imageSrc: 'certifications/dp-600.png',
    credentialId: 'C84AB5F85E80EE2C',
    certNumber: '0B2E5C-39WB06',
    earnedDate: 'Dec 18, 2025',
    expirationDate: 'Dec 18, 2027',
  },
  {
    code: 'DP-700',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    category: 'Fabric',
    description:
      'Implementing and managing enterprise-scale data ingestion, transformation, and Lakehouse/Warehouse solutions in Microsoft Fabric.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/16c89129e8c3e700',
    imageSrc: 'certifications/dp-700.png',
    credentialId: '16C89129E8C3E700',
    certNumber: '957D1H-A9E294',
    earnedDate: 'Nov 25, 2025',
    expirationDate: 'Nov 25, 2027',
  },
  {
    code: 'PL-900',
    title: 'Microsoft Certified: Power Platform Fundamentals',
    issuer: 'Microsoft',
    category: 'Platform',
    description:
      'Business value and core capabilities across Power BI, Power Automate, and the Microsoft Power Platform ecosystem.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/f17d8a65a71591e2',
    imageSrc: 'certifications/pl-900.png',
    credentialId: 'F17D8A65A71591E2',
    certNumber: '2527T4-47EDE4',
    earnedDate: 'May 6, 2023',
    expirationDate: 'Does not expire',
  },
  {
    code: 'AZ-900',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    category: 'Cloud',
    description:
      'Foundational cloud architecture, Entra ID governance, security, and Azure data services.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/531eb264b4a9d660',
    imageSrc: 'certifications/az-900.png',
    credentialId: '531EB264B4A9D660',
    certNumber: 'FI3509-279214',
    earnedDate: 'Apr 25, 2023',
    expirationDate: 'Does not expire',
  },
];

export const AWARDS_RECOGNITION: AwardItem[] = [
  {
    id: 'client-appreciation',
    badge: '3x Client Recognition',
    title: '3x Formal Client Appreciation Emails',
    period: '2025 - 2026',
    description:
      'Awarded by US wealth management client stakeholders for greenfield BI module ownership and delivery quality.',
  },
  {
    id: 'pat-on-the-back',
    badge: '2x Internal Award',
    title: '2x "Pat on the Back" Award',
    period: 'Hexaview Technologies',
    description:
      'Recognized twice at Hexaview Technologies for BI ownership, DirectLake implementation, and dependable delivery.',
  },
];

export const EDUCATION = {
  institution: 'Dr. A. P. J. Abdul Kalam Technical University (AKTU)',
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  period: '2020 - 2024',
  grade: 'CGPA: 8.95 / 10.0',
  honors: 'University Rank Holder (AKTU 5th Rank)',
};

export const HERO_PHOTO: PhotoSlot = {
  id: 'hero',
  src: 'photos/linkedin4.png',
  alt: 'Praful Jain | BI & Data Analyst',
  caption: 'Praful Jain',
  subcaption: 'BI & Data Analyst · Noida, India',
  aspect: 'aspect-square',
};

export const ABOUT_PHOTO: PhotoSlot = {
  id: 'about',
  src: 'photos/img1.png',
  alt: 'Praful Jain | Editorial Portrait',
  caption: 'Precision in every model. Clarity in every decision.',
  subcaption: 'Hexaview Technologies · US Wealth Management BI',
  aspect: 'aspect-[4/5]',
};

export const GALLERY_PHOTOS: PhotoSlot[] = [
  {
    id: 'gallery-fabric-ms',
    src: 'photos/Volunteer MS fabric event at Microsoft Office gurugram2.jpg',
    alt: 'Praful Jain volunteering at Global Fabric Days at Microsoft Office Gurgaon',
    caption: '01 · Microsoft Office, Gurgaon',
    subcaption: 'Volunteering at Global Fabric Days · Microsoft Campus',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[50%_25%]',
  },
  {
    id: 'gallery-potb',
    src: 'photos/Pat on the back award.jpg',
    alt: 'Praful Jain receiving the Pat on the Back Award at Hexaview Technologies',
    caption: '02 · Pat on the Back Award',
    subcaption: '2x Recognition at Hexaview Technologies for BI & DirectLake',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[50%_58%]',
  },
  {
    id: 'gallery-rank',
    src: 'photos/University Rank holder.jpg',
    alt: 'Praful Jain honored as AKTU 5th Rank Holder at Convocation Ceremony',
    caption: '03 · AKTU 5th Rank Holder',
    subcaption: 'B.Tech IT Convocation · CGPA 8.95 / 10.0',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[42%_35%]',
  },
  {
    id: 'gallery-speaker',
    src: 'photos/HostSpeaker3.jpg',
    alt: 'Praful Jain speaking on Cloud with AWS and Azure at MIET',
    caption: '04 · Guest Speaker',
    subcaption: 'Technical Seminar on Cloud (AWS / Azure) · MIET',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[50%_30%]',
  },
  {
    id: 'gallery-american-center',
    src: 'photos/EVENT AT americal center new delhi.png',
    alt: 'Praful Jain at American Center New Delhi Microsoft Azure event',
    caption: '05 · American Center, New Delhi',
    subcaption: 'Building a Secure Data Future · Exploring Cloud with Azure',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-top',
  },
  {
    id: 'gallery-spotlight',
    src: 'photos/gallery-1.png',
    alt: 'Global Fabric Days 2026 Volunteer Spotlight | Praful Jain',
    caption: '06 · Volunteer Spotlight',
    subcaption: 'Global Fabric Days 2026 · Microsoft Campus, Gurgaon',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-center',
  },
  {
    id: 'gallery-fabric-group',
    src: 'photos/Volunteer MS fabric event at Microsoft Office gurugram.jpg',
    alt: 'Community group photo at Microsoft Office Gurgaon Fabric event',
    caption: '07 · Fabric Community, Gurgaon',
    subcaption: 'Hyderabad Data & AI & India Microsoft Fabric User Group',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-center',
  },
  {
    id: 'gallery-trophy',
    src: 'photos/HostSpeaker trophy.jpg',
    alt: 'Award of Appreciation presented to Speaker Praful Jain',
    caption: '08 · Speaker Appreciation',
    subcaption: 'Award of Appreciation · Department of IT, MIET',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-center',
  },
  {
    id: 'gallery-fabric-session',
    src: 'photos/Volunteer MS fabric event at Microsoft Office gurugram3.jpg',
    alt: 'Technical session at Microsoft Office Gurgaon',
    caption: '09 · Live Fabric Session',
    subcaption: 'Microsoft Office Campus · Data & AI Community',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-center',
  },
  {
    id: 'gallery-speaker-stage',
    src: 'photos/HostSpeaker4.jpg',
    alt: 'Praful Jain addressing students at MIET Cloud Seminar',
    caption: '10 · Knowledge Sharing',
    subcaption: 'Guiding IT students on real-world Cloud architectures',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[50%_30%]',
  },
  {
    id: 'gallery-speaker-hall',
    src: 'photos/HostSpeaker5.jpg',
    alt: 'Full seminar hall during Cloud talk at MIET',
    caption: '11 · Seminar Hall',
    subcaption: 'Packed auditorium session · Department of IT, MIET',
    aspect: 'aspect-[4/5]',
    imgClass: 'object-[55%_25%]',
  },
];
