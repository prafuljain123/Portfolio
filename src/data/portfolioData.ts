export interface SkillGroup {
  id: string;
  category: string;
  tagline: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  pillar: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  overview: string;
  businessProblem: string;
  analyticalApproach: string[];
  stack: string[];
  verifiedResult: string;
  visualType: 'aum-dashboard' | 'medallion-fabric' | 'mcp-agent' | 'reconciliation';
  sanitizedNote: string;
}

export interface Certification {
  code: string;
  title: string;
  issuer: string;
  category: 'Fabric' | 'BI' | 'Cloud' | 'Platform';
  description: string;
  verifyUrl: string;
  imageSrc: string;
  credentialId: string;
  certNumber: string;
  earnedDate: string;
  expirationDate: string;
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
  headline: 'Turning data into meaningful decisions.',
  title: 'Data Analyst | SQL | Power BI | Microsoft Fabric',
  subTitle: 'BI & Analytics Engineering · 5x Microsoft Certified',
  intro:
    'Data Analyst & Analytics Engineer with 2.5+ years of enterprise experience building governed semantic models, SQL transformations, and executive Power BI reporting for US financial services and wealth management.',
  location: 'Noida, India',
  email: 'prafuljain303@gmail.com',
  phone: '+91 6395455253',
  linkedin: 'https://www.linkedin.com/in/praful-j-4612b5202',
  github: '', // Add GitHub URL when provided
  resumePath: 'Resume/Praful%20Jain.pdf',
};

export const KEY_FACTS = [
  { value: '2.5+ Yrs', label: 'Enterprise Data & BI Experience' },
  { value: '100M+', label: 'Financial & Operational Records Modeled' },
  { value: '~30%', label: 'Faster Ingestion via Medallion Optimization' },
  { value: '5x', label: 'Microsoft Certified (Fabric, BI, Azure)' },
];

export const ABOUT_PHILOSOPHY = [
  {
    title: 'Ownership & Accountability',
    description:
      'Taking analytical deliverables from initial stakeholder discovery through data modeling, reconciliation, and final executive sign-off—without handoff gaps.',
  },
  {
    title: 'Data Accuracy First',
    description:
      'In financial services and wealth management, a single misaligned KPI erodes trust. Rigorous variance checks, reconciliation, and root-cause analysis precede every release.',
  },
  {
    title: 'Dependable Delivery',
    description:
      'Partnering seamlessly across Data Engineering, Architecture, and US business stakeholders to ship scalable, governed reporting on schedule.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-analysis',
    category: 'Data Analysis',
    tagline: 'High-volume querying, transformation & root-cause investigation',
    skills: [
      { name: 'SQL (T-SQL / BigQuery)', context: 'Complex joins, window functions, stored procedures, indexing & query tuning across 100M+ records' },
      { name: 'Python', context: 'Exploratory data analysis, automation scripts, and API data extraction' },
      { name: 'PySpark', context: 'Distributed data transformations in Microsoft Fabric Lakehouse notebooks' },
      { name: 'Variance & Root-Cause Analysis', context: 'Investigating financial discrepancies across source-to-report pipelines' },
    ],
  },
  {
    id: 'business-intelligence',
    category: 'Business Intelligence',
    tagline: 'Executive decision systems & governed KPI layers',
    skills: [
      { name: 'Power BI', context: 'End-to-end executive & operational reporting for US wealth management' },
      { name: 'DAX', context: 'Time intelligence, AUM/AUA calculations, dynamic measures & calculation groups' },
      { name: 'Power Query (M)', context: 'Structured ingestion, custom functions, and query folding optimization' },
      { name: 'KPI & Financial Reporting', context: 'Portfolio classifications, sales pipeline metrics, treasury cash flows & liquidity' },
    ],
  },
  {
    id: 'data-platforms',
    category: 'Data Platforms',
    tagline: 'Unified lakehouse architecture & modern cloud analytics',
    skills: [
      { name: 'Microsoft Fabric', context: 'End-to-end analytics engineering across OneLake, Lakehouse & Warehouse' },
      { name: 'DirectLake', context: 'High-speed semantic models directly over OneLake Delta tables without scheduled refresh bottlenecks' },
      { name: 'Data Factory & Dataflows Gen2', context: 'Orchestrated CRM/API ingestion and Medallion transformation workflows' },
      { name: 'Fabric Data Agents & MCP', context: 'AI-enabled natural-language querying over governed semantic models' },
      { name: 'SQL Server & Google BigQuery', context: 'Enterprise relational warehousing and analytical SQL workloads' },
    ],
  },
  {
    id: 'data-modeling',
    category: 'Data Modeling',
    tagline: 'Scalable schemas built for analytical clarity and speed',
    skills: [
      { name: 'Star Schema Modeling', context: 'Conformed dimensions and fact tables eliminating ambiguity in financial KPIs' },
      { name: 'Semantic Modeling', context: 'Single-source-of-truth enterprise models supporting self-service BI' },
      { name: 'Medallion Architecture', context: 'Bronze, Silver, and Gold layered pipelines for clean, auditable lineage' },
      { name: 'ETL / ELT & REST APIs', context: 'Automated CRM and third-party financial API integration' },
    ],
  },
  {
    id: 'data-quality',
    category: 'Data Quality & Governance',
    tagline: 'Trustworthy, secure, and audit-ready enterprise analytics',
    skills: [
      { name: 'Validation & Reconciliation', context: 'Pre-release automated checks comparing source ledgers to reporting layers' },
      { name: 'Dynamic Row-Level Security (RLS)', context: 'Role-driven data isolation across wealth advisors and regional teams' },
      { name: 'Item-Level Permissions', context: 'Granular workspace governance across Fabric & Power BI' },
      { name: 'Git & Version Control', context: 'Structured deployment and collaborative analytics engineering' },
    ],
  },
];

export const EXPERIENCE = {
  company: 'Hexaview Technologies',
  role: 'Data Analyst / Analytics Engineer',
  location: 'Noida, India',
  period: 'Jun 2024 – Present',
  recognition: '2x "Pat on the Back" Award Winner for BI ownership, DirectLake implementation & delivery excellence',
  pillars: [
    {
      id: 'requirements',
      pillar: '01 · Ownership',
      title: 'BI Requirement Gathering & Stakeholder Delivery',
      summary:
        'Independently owned requirement discovery, solution architecture, and recurring/ad-hoc dashboard delivery for US financial services and wealth management stakeholders.',
      tags: ['US Wealth Management', 'Solution Design', 'Executive BI'],
    },
    {
      id: 'modeling',
      pillar: '02 · Scale',
      title: 'Star Schema Modeling & SQL Optimization (100M+ Records)',
      summary:
        'Designed Star Schema models and analytical datasets using SQL, stored procedures, views, DAX, and Power Query (M) across 100M+ cumulative financial and operational records.',
      tags: ['Star Schema', 'SQL Optimization', 'DAX', 'Power Query (M)'],
    },
    {
      id: 'fabric',
      pillar: '03 · Architecture',
      title: 'Microsoft Fabric, DirectLake & Medallion Pipelines',
      summary:
        'Developed DirectLake semantic models over OneLake Delta tables and collaborated with Data Engineering on CRM/API ingestion and Bronze-Silver-Gold workflows—contributing to ~30% faster data ingestion.',
      tags: ['Microsoft Fabric', 'DirectLake', 'OneLake', 'Medallion'],
    },
    {
      id: 'quality',
      pillar: '04 · Trust',
      title: 'Financial Reconciliation & Dynamic Governance (250+ Users)',
      summary:
        'Executed data validation, variance checks, and root-cause analysis on AUM/AUA, treasury cash flows, and liquidity KPIs while enforcing Dynamic Row-Level Security (RLS) and item-level permissions for 250+ business users.',
      tags: ['Data Reconciliation', 'Dynamic RLS', '250+ Users'],
    },
    {
      id: 'ai',
      pillar: '05 · Innovation',
      title: 'AI-Enabled Analytics via Fabric Data Agents & MCP',
      summary:
        'Initiated a Microsoft Fabric Data Agents proof of concept and independently deployed an MCP-server-based production solution enabling natural-language querying over governed semantic models.',
      tags: ['Fabric Data Agents', 'MCP Server', 'Governed AI'],
    },
  ] as ExperienceItem[],
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'wealth-aum-suite',
    code: 'CASE STUDY 01',
    title: 'Wealth Management AUM/AUA & Treasury BI Suite',
    subtitle: 'Enterprise Power BI & Star Schema Reporting for US Financial Services',
    category: 'Business Intelligence & Financial Analytics',
    overview:
      'Designed and delivered a governed Power BI reporting suite tracking Assets Under Management (AUM), Assets Under Administration (AUA), portfolio classifications, sales pipeline velocity, treasury cash flows, and liquidity indicators.',
    businessProblem:
      'US wealth management stakeholders relied on fragmented extracts and inconsistent KPI definitions across advisory, sales, and treasury teams, slowing executive decision-making.',
    analyticalApproach: [
      'Conducted stakeholder discovery to standardize AUM/AUA, net new assets, and liquidity KPI definitions.',
      'Built conformed Star Schema semantic models in SQL and Power BI with optimized DAX calculation groups.',
      'Configured Dynamic Row-Level Security (RLS) so advisors and leadership view only authorized client portfolios.',
    ],
    stack: ['Power BI', 'DAX', 'SQL Server', 'Power Query (M)', 'Star Schema', 'Dynamic RLS'],
    verifiedResult:
      'Delivered unified executive reporting with consistent KPI definitions and governed role-based access across enterprise workspaces.',
    visualType: 'aum-dashboard',
    sanitizedNote: 'Sanitized synthetic figures shown for public demonstration.',
  },
  {
    id: 'fabric-directlake',
    code: 'CASE STUDY 02',
    title: 'Microsoft Fabric DirectLake & Medallion Lakehouse',
    subtitle: 'Zero-Import Semantic Layer over 100M+ Financial & Operational Records',
    category: 'Analytics Engineering & Microsoft Fabric',
    overview:
      'Architected DirectLake semantic models directly on OneLake Delta tables, integrated with Bronze-Silver-Gold Medallion pipelines in Fabric Data Factory and Lakehouse.',
    businessProblem:
      'Scheduled Power BI dataset imports over growing 100M+ record tables created refresh latency and operational bottlenecks during peak financial reporting windows.',
    analyticalApproach: [
      'Partnered with Data Engineering on CRM/API ingestion into Bronze, Silver, and Gold Delta layers.',
      'Replaced heavy import-mode schedules with DirectLake semantic models reading OneLake Delta tables directly.',
      'Tuned SQL transformations, stored procedures, and indexing for fast downstream query execution.',
    ],
    stack: ['Microsoft Fabric', 'OneLake', 'DirectLake', 'Data Factory', 'PySpark', 'SQL'],
    verifiedResult:
      'Reduced reliance on scheduled dataset refreshes; team-level Medallion & pipeline optimizations contributed to ~30% faster data ingestion.',
    visualType: 'medallion-fabric',
    sanitizedNote: 'Architecture & throughput metrics reflect verified production patterns.',
  },
  {
    id: 'fabric-data-agents-mcp',
    code: 'CASE STUDY 03',
    title: 'Governed Natural-Language Analytics via Fabric Data Agents',
    subtitle: 'MCP-Server Deployment Over Certified Semantic Models',
    category: 'AI-Enabled Analytics & Governance',
    overview:
      'Initiated a Microsoft Fabric Data Agents proof of concept and deployed a production solution using an MCP-server-based approach for natural-language querying.',
    businessProblem:
      'Business users needed fast answers to ad-hoc analytical questions without writing SQL or waiting on custom report cycles, while maintaining strict enterprise governance.',
    analyticalApproach: [
      'Anchored the AI agent strictly to governed Fabric semantic models rather than raw, unverified tables.',
      'Integrated an MCP-server-based bridge to expose curated measures, dimensions, and business definitions.',
      'Validated query accuracy against established DAX and SQL benchmarks before production rollout.',
    ],
    stack: ['Fabric Data Agents', 'MCP Server', 'Semantic Models', 'Microsoft Fabric', 'DAX'],
    verifiedResult:
      'Enabled governed, natural-language self-service analytics while preserving single-source-of-truth metric definitions.',
    visualType: 'mcp-agent',
    sanitizedNote: 'Sanitized query flow shown for architectural illustration.',
  },
  {
    id: 'financial-reconciliation',
    code: 'CASE STUDY 04',
    title: 'Financial Data Validation & Reconciliation Framework',
    subtitle: 'Automated Variance Detection & Root-Cause Diagnostics',
    category: 'Data Quality & Financial Controls',
    overview:
      'Built SQL-driven validation, reconciliation, and variance check workflows across large financial datasets to catch upstream discrepancies prior to executive release.',
    businessProblem:
      'Multi-source CRM and financial feeds occasionally introduced timing mismatches and schema drift that risked inaccurate downstream KPI reporting.',
    analyticalApproach: [
      'Authored automated SQL reconciliation checks comparing Bronze/Silver ingestion counts and ledger totals against Gold reporting tables.',
      'Implemented root-cause variance views to isolate missing records, duplicate keys, or FX/classification mismatches.',
      'Established pre-release validation sign-off gates for recurring reporting cycles.',
    ],
    stack: ['SQL', 'Stored Procedures', 'Power Query (M)', 'Data Validation', 'Root-Cause Analysis'],
    verifiedResult:
      'Caught discrepancies before report release, maintaining dependable, audit-ready financial KPIs.',
    visualType: 'reconciliation',
    sanitizedNote: 'Synthetic reconciliation matrix shown for demonstration.',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    code: 'DP-700',
    title: 'Microsoft Certified: Fabric Data Engineer Associate',
    issuer: 'Microsoft',
    category: 'Fabric',
    description: 'Implementing and managing enterprise-scale data ingestion, transformation, and Lakehouse/Warehouse solutions in Microsoft Fabric.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/16c89129e8c3e700',
    imageSrc: 'certifications/dp-700.png',
    credentialId: '16C89129E8C3E700',
    certNumber: '957D1H-A9E294',
    earnedDate: 'Nov 25, 2025',
    expirationDate: 'Nov 25, 2027',
  },
  {
    code: 'DP-600',
    title: 'Microsoft Certified: Fabric Analytics Engineer Associate',
    issuer: 'Microsoft',
    category: 'Fabric',
    description: 'Designing, building, and governing semantic models, DirectLake architectures, and enterprise analytics in Microsoft Fabric.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/c84ab5f85e80ee2c',
    imageSrc: 'certifications/dp-600.png',
    credentialId: 'C84AB5F85E80EE2C',
    certNumber: '0B2E5C-39WB06',
    earnedDate: 'Dec 18, 2025',
    expirationDate: 'Dec 18, 2027',
  },
  {
    code: 'PL-300',
    title: 'Microsoft Certified: Power BI Data Analyst Associate',
    issuer: 'Microsoft',
    category: 'BI',
    description: 'Preparing, modeling, visualizing, and analyzing enterprise data with Power BI, DAX, and Power Query.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/28efd991bc3a7f37',
    imageSrc: 'certifications/pl-300.png',
    credentialId: '28EFD991BC3A7F37',
    certNumber: '3FUE33-1B626C',
    earnedDate: 'Jun 14, 2025',
    expirationDate: 'Jun 14, 2028',
  },
  {
    code: 'PL-900',
    title: 'Microsoft Certified: Power Platform Fundamentals',
    issuer: 'Microsoft',
    category: 'Platform',
    description: 'Business value and core capabilities across Power BI, Power Automate, and the Microsoft Power Platform ecosystem.',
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
    description: 'Foundational cloud architecture, security, governance, and Azure data services.',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/prafuljain-9232/credentials/531eb264b4a9d660',
    imageSrc: 'certifications/az-900.png',
    credentialId: '531EB264B4A9D660',
    certNumber: 'FI3509-279214',
    earnedDate: 'Apr 25, 2023',
    expirationDate: 'Does not expire',
  },
];

export const EDUCATION = {
  institution: 'Dr. A. P. J. Abdul Kalam Technical University',
  degree: 'Bachelor of Technology (B.Tech) in Information Technology',
  period: '2020 – 2024',
  grade: 'CGPA: 8.95 / 10.0',
  honors: 'AKTU 5th Rank Holder',
};

export const HERO_PHOTO: PhotoSlot = {
  id: 'hero',
  src: 'photos/linkedin4.png',
  alt: 'Praful Jain — Data Analyst & Analytics Engineer',
  caption: 'Praful Jain',
  subcaption: 'Data Analyst · Noida, India',
  aspect: 'aspect-[4/5]',
};

export const ABOUT_PHOTO: PhotoSlot = {
  id: 'about',
  src: 'photos/img1.png',
  alt: 'Praful Jain — Editorial Portrait',
  caption: 'Precision in every model. Clarity in every decision.',
  subcaption: 'Hexaview Technologies · US Financial Services BI',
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
    alt: 'Global Fabric Days 2026 Volunteer Spotlight — Praful Jain',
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
