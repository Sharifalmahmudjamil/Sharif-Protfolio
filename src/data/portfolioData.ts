import miroShowcaseImg from '../assets/images/project_miro_showcase_1795610379171.jpg';
import matchMingleShowcaseImg from '../assets/images/project_matchmingle_showcase_1795610381285.jpg';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatMetric {
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
}

export interface CareerStage {
  id: string;
  stepNumber: string;
  statusLabel: string;
  role: string;
  company: string;
  progressionContext: string;
  summary: string;
  highlights: string[];
}

export interface ResponsibilityGroup {
  title: string;
  description: string;
  items: string[];
}

export interface ClientMarket {
  id: string;
  country: string;
  regionLabel: string;
  mapX: number;
  mapY: number;
  timezoneWindow: string;
  engagementFocus: string;
  summary: string;
  highlights: string[];
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  clientRegion: string;
  outcomeBadge: string;
  challenge: string;
  strategy: string;
  action: string;
  outcome: string;
  personalContribution: string;
  teamContribution: string;
  skillsApplied: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  clientTouchpoint: string;
  internalAlignment: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export type ManagedSubcategory =
  | 'shopify'
  | 'wordpress'
  | 'wix'
  | 'squarespace'
  | 'custom'
  | 'fitness-app';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'hands-on' | 'managed';
  subcategory?: ManagedSubcategory;
  subcategoryLabel?: string;
  featuredOnHome?: boolean;
  roleLabel: string;
  summary: string;
  details: string;
  deliveryWorkflow?: string;
  features: string[];
  technologies: string[];
  imageUrl?: string;
  imageAlt?: string;
  verificationNote?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface TestimonialSlot {
  id: string;
  category: string;
  promptLabel: string;
  placeholderNote: string;
  attributionFormat: string;
}

export const PROFILE_CONFIG = {
  name: 'Sharif Al Mahmud Jamil',
  shortBrand: 'Sharif Al Mahmud',
  designation:
    'Executive of Sales | Key Account Management | IT Sales & Business Development | International Client Management',
  location: 'Dhaka, Bangladesh',
  email: 'smjamil111@gmail.com',
  phone: '01685158946',
  linkedinUrl: 'https://www.linkedin.com/in/sharifalmahmud/',
  cvDownloadUrl: '/Resume_of_Sharif_Al_Mahmud.pdf',
  cvPreviewUrl: '/Resume_of_Sharif_Al_Mahmud.pdf',
  /**
   * Replace this path with Sharif's actual LinkedIn photo file (for example,
   * save the photo at /public/sharif-portrait.jpg and set '/sharif-portrait.jpg'),
   * or upload directly in the portfolio UI for immediate preview.
   */
  portraitImageUrl: '',
};

export const NAV_LINKS: NavLinkItem[] = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Experience', href: '#experience'},
  {label: 'Achievements', href: '#achievements'},
  {label: 'Case Studies', href: '#case-studies'},
  {label: 'Skills', href: '#skills'},
  {label: 'Projects', href: '#projects'},
  {label: 'Contact', href: '#contact'},
];

export const DESKTOP_NAV_LINKS: NavLinkItem[] = [
  {label: 'About', href: '#about'},
  {label: 'Experience', href: '#experience'},
  {label: 'Achievements', href: '#achievements'},
  {label: 'Case Studies', href: '#case-studies'},
  {label: 'Projects', href: '#projects'},
  {label: 'Contact', href: '#contact'},
];

export const HERO_CONTENT = {
  headline: 'Building Relationships. Driving Growth. Delivering Digital Solutions.',
  paragraphs: [
    'I am a Computer Science & Engineering graduate and IT Sales professional with 2+ years of experience in international client management, business development, marketplace operations, and digital project coordination.',
    'Currently working as an Executive of Sales at SM Technology—building on my growth from Sales Executive to Key Account Manager—I help international clients understand their business needs and connect them with the right web and application development solutions.',
    'With a strong combination of business knowledge, technical understanding, and communication skills, I focus on building long-term client relationships and delivering meaningful business results.',
  ],
  stats: [
    {
      value: '$120K+',
      numericTarget: 120,
      prefix: '$',
      suffix: 'K+',
      label: 'Total Sales Generated',
      context: 'International IT sales, value-based negotiation, and account growth',
    },
    {
      value: '400+',
      numericTarget: 400,
      suffix: '+',
      label: 'Successfully Delivered Projects',
      context: 'Client acquisition, requirement scoping, and delivery coordination',
    },
    {
      value: '2+ Years',
      label: 'Professional Experience',
      context: 'August 2024 – Present at SM Technology',
    },
  ] as StatMetric[],
};

export const ABOUT_CONTENT = {
  title: 'More Than Just a Job Title.',
  lead: 'I work as the strategic bridge between international business owners and technical development teams—turning business problems into structured, deliverable web and mobile solutions.',
  paragraphs: [
    'With a Bachelor of Science in Computer Science & Engineering, I understand how web platforms, APIs, databases, and mobile applications are designed and delivered. In my day-to-day work, that technical literacy allows me to translate non-technical client goals into clear specifications that engineering teams can execute without ambiguity.',
    'With 2+ years in international IT sales and Key Account Management, I have handled end-to-end client acquisition, Fiverr and Upwork marketplace operations, scope and budget negotiation, and continuous delivery coordination.',
    'My focus goes beyond closing a single transaction. By maintaining clear communication, proactive updates, and practical solution recommendations, I help clients feel confident from discovery through final delivery.',
  ],
  pillars: [
    {
      title: 'Business & Sales Acumen',
      detail: 'International IT sales, B2B consultation, value-based pricing negotiation, and account retention.',
    },
    {
      title: 'Marketplace Operations',
      detail: 'Fiverr & Upwork lead conversion, proposal structuring, order management, and client communication.',
    },
    {
      title: 'Technical Literacy',
      detail: 'BSc in CSE foundation spanning React.js, Node.js, WordPress, Shopify, and mobile app scoping.',
    },
    {
      title: 'Delivery Coordination',
      detail: 'Requirement analysis, developer alignment, milestone tracking, and expectation management.',
    },
  ],
};

export const CAREER_STAGES: CareerStage[] = [
  {
    id: 'sales-exec',
    stepNumber: '01',
    statusLabel: 'Initial Position',
    role: 'Sales Executive',
    company: 'SM Technology',
    progressionContext: 'Started Career Journey · August 2024 – Present',
    summary:
      'I started my professional journey as a Sales Executive, focusing on IT sales, client communication, and business development.',
    highlights: [
      'Conducted initial international client outreach, discovery discussions, and marketplace communication.',
      'Built strong foundations in IT sales consultation and translating client business goals into digital service proposals.',
      'Supported business development pipelines across Fiverr, Upwork, and direct client inquiries.',
    ],
  },
  {
    id: 'kam',
    stepNumber: '02',
    statusLabel: 'Previous Position',
    role: 'Key Account Manager',
    company: 'SM Technology',
    progressionContext: 'Promoted After One Year of Growth',
    summary:
      'After one year of professional performance and growth, I was promoted to Key Account Manager, taking on greater responsibilities in international client management, account handling, business negotiations, and project coordination.',
    highlights: [
      'Managed international client accounts across the USA, UK, Canada, and Australia.',
      'Led value-based business negotiations, scope alignment, and expectation management.',
      'Prepared technical specifications and coordinated closely with developers to ensure smooth project delivery.',
    ],
  },
  {
    id: 'exec-sales',
    stepNumber: '03',
    statusLabel: 'Current Position',
    role: 'Executive of Sales',
    company: 'SM Technology',
    progressionContext: 'Current Designation · August 2024 – Present',
    summary:
      'Currently, I am working as an Executive of Sales, continuing to contribute to business development, international sales, client relationship management, and digital solution sales.',
    highlights: [
      'Driving international IT sales and recommending suitable web and mobile application solutions.',
      'Strengthening long-term client relationships, retention, and repeat business growth.',
      'Combining commercial strategy, marketplace operations, and technical coordination for measurable client outcomes.',
    ],
  },
];

export const RESPONSIBILITY_GROUPS: ResponsibilityGroup[] = [
  {
    title: '01. Client Acquisition & Marketplace Growth',
    description: 'Driving qualified pipeline and converting international inquiries into structured engagements.',
    items: [
      'Manage Fiverr and Upwork marketplace activities.',
      'Handle client acquisition and business discussions.',
      'Recommend suitable website and mobile application solutions.',
      'Support business development and client retention.',
    ],
  },
  {
    title: '02. International Account & Relationship Management',
    description: 'Serving as the primary point of trust for international stakeholders across four major markets.',
    items: [
      'Manage international client relationships.',
      'Communicate with clients from the USA, UK, Canada, and Australia.',
      'Understand client business goals and project requirements.',
      'Handle follow-ups and maintain long-term relationships.',
    ],
  },
  {
    title: '03. Requirement Scoping & Delivery Coordination',
    description: 'Ensuring technical teams and clients stay aligned from kickoff through final handoff.',
    items: [
      'Prepare project requirements and communicate technical specifications.',
      'Coordinate with developers and technical teams.',
      'Monitor project progress and provide client updates.',
      'Manage client expectations and project-related issues.',
    ],
  },
];

export const ACHIEVEMENTS_DETAILED = [
  {
    index: '01',
    metric: '$120K+',
    title: 'Total Sales Generated',
    description:
      'Contributed to over $120,000 in international IT sales by pairing consultative requirement discovery with value-based selling.',
    drivers: [
      'Client acquisition',
      'Business development',
      'Sales negotiation',
      'Value-based selling',
      'International client communication',
      'Long-term relationship management',
    ],
  },
  {
    index: '02',
    metric: '400+',
    title: 'Projects Successfully Delivered',
    description:
      'Managed and coordinated more than 400 client projects from initial conversation through final handoff.',
    attributionNote:
      'Role Clarity: My contribution spans client management, sales, requirement scoping, and project coordination, while hands-on software development is executed by the relevant technical teams.',
    drivers: [
      'Client requirement understanding',
      'Project coordination',
      'Technical team collaboration',
      'Communication and follow-ups',
      'Project progress monitoring',
      'Successful project delivery & client satisfaction',
    ],
  },
  {
    index: '03',
    metric: '2+ Years',
    title: 'Specialized IT Sales & KAM Experience',
    description:
      'Focused hands-on progression in international client handling and marketplace-driven software sales since August 2024.',
    drivers: [
      'IT Sales & Key Account Management',
      'International Client Management',
      'Fiverr & Upwork Marketplace Management',
      'Web Development Solutions & Project Coordination',
    ],
  },
  {
    index: '04',
    metric: '3 Roles',
    title: 'Merit-Based Career Progression',
    description:
      'Started as a Sales Executive at SM Technology in August 2024, earned promotion to Key Account Manager after one year of strong performance, and currently serve as Executive of Sales.',
    drivers: [
      'Consistent revenue delivery',
      'High client satisfaction',
      'Expanding commercial & account leadership',
    ],
  },
];

export const CLIENT_MARKETS: ClientMarket[] = [
  {
    id: 'usa',
    country: 'United States',
    regionLabel: 'North America',
    mapX: 215,
    mapY: 165,
    timezoneWindow: 'EST / CST / PST Remote Coordination',
    engagementFocus: 'Custom Websites, E-Commerce & Web Applications',
    summary:
      'Communicated remotely from Dhaka with US founders, agencies, and SMB owners to clarify business scopes, negotiate project value, and coordinate milestone deliveries.',
    highlights: [
      'Consultative discovery & value-based pricing negotiation',
      'Clear milestone documentation and async progress updates',
      'WordPress, Shopify, and custom React/full-stack coordination',
    ],
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    regionLabel: 'Europe',
    mapX: 472,
    mapY: 128,
    timezoneWindow: 'GMT / BST Remote Coordination',
    engagementFocus: 'Corporate Web Platforms & Business Solutions',
    summary:
      'Partnered remotely with UK business stakeholders to gather structured functional requirements, align budgets with scope, and oversee timely technical handoffs.',
    highlights: [
      'Structured business requirement gathering & proposals',
      'Consistent afternoon overlap for live client calls',
      'Expectation management and responsive follow-up workflows',
    ],
  },
  {
    id: 'canada',
    country: 'Canada',
    regionLabel: 'North America',
    mapX: 220,
    mapY: 120,
    timezoneWindow: 'EST / PST Remote Coordination',
    engagementFocus: 'Web Solutions, Marketplaces & Ongoing Retainers',
    summary:
      'Managed end-to-end client communication for Canadian clients via marketplace and direct channels, ensuring transparent specifications between client and developers.',
    highlights: [
      'Transparent proposal scoping and timeline alignment',
      'Cross-functional developer coordination during builds',
      'Post-delivery follow-up and retention support',
    ],
  },
  {
    id: 'australia',
    country: 'Australia',
    regionLabel: 'Asia-Pacific',
    mapX: 818,
    mapY: 342,
    timezoneWindow: 'AEST / AEDT Remote Coordination',
    engagementFocus: 'Mobile App & Web Development Coordination',
    summary:
      'Supported Australian clients remotely from Dhaka with strong morning-to-afternoon time-zone overlap, guiding technical solution selection and delivery tracking.',
    highlights: [
      'Near real-time time-zone collaboration from Dhaka',
      'Mobile and web architecture recommendation with dev leads',
      'Consistent quality checks and client satisfaction reviews',
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-01',
    index: 'Case Study 01',
    title: 'Value-Based Sales Negotiation',
    clientRegion: 'United States',
    outcomeBadge: 'Agreed at $800',
    challenge:
      'A US client approached with a website development requirement and an initially constrained budget that risked compromising the deliverables needed to support their business goals.',
    strategy:
      'Instead of immediately cutting features or discounting arbitrarily, I focused on uncovering the business outcome the client needed and framing the scope around measurable value.',
    action:
      'I walked through every project requirement step by step, clarified what each component delivered for their customers, outlined realistic development effort, and negotiated a balanced commercial structure.',
    outcome:
      'Successfully reached mutual agreement at $800, preserving project quality while giving the client full confidence in the deliverables and timeline.',
    personalContribution:
      'Requirement discovery, scope explanation, value-based pricing justification, commercial negotiation, and closing.',
    teamContribution:
      'Technical feasibility validation and website implementation following agreement.',
    skillsApplied: [
      'Client communication',
      'Sales negotiation',
      'Value-based selling',
      'Business understanding',
      'Relationship management',
    ],
  },
  {
    id: 'cs-02',
    index: 'Case Study 02',
    title: 'Client Budget & Project Scope Management',
    clientRegion: 'International Clients (Multi-Market)',
    outcomeBadge: 'Scope-to-Budget Alignment',
    challenge:
      'Clients often arrive with ambitious digital product ideas—ranging from custom web apps to e-commerce stores—without clarity on how technology choices impact cost and timeline.',
    strategy:
      'Leverage Computer Science & Engineering knowledge to recommend right-sized platforms (such as WordPress, Shopify, or React/Node stacks) aligned with business priorities and available budget.',
    action:
      'Conducted structured requirement analysis, separated essential Phase 1 deliverables from optional enhancements, and translated approved scope into clear specifications for developers.',
    outcome:
      'Prevented scope creep, protected project margins, and helped clients launch functional digital solutions within realistic budgets and schedules.',
    personalContribution:
      'Requirement analysis, technology recommendation, budget-scope trade-off consultation, and technical specification briefing.',
    teamContribution:
      'Architecture estimation, UI/UX execution, and full-stack or CMS development.',
    skillsApplied: [
      'Requirement analysis',
      'Solution strategy',
      'Technical literacy',
      'Expectation management',
      'Proposal structuring',
    ],
  },
  {
    id: 'cs-03',
    index: 'Case Study 03',
    title: 'International Client Relationship Management',
    clientRegion: 'USA · UK · Canada · Australia',
    outcomeBadge: 'Long-Term Retention',
    challenge:
      'Remote cross-border software engagements frequently break down when clients feel disconnected from development progress or encounter unexpected communication gaps across time zones.',
    strategy:
      'Establish predictable communication rhythms, proactive milestone updates, and rapid issue resolution so clients always feel informed and supported.',
    action:
      'Served as the dedicated account owner—coordinating daily with internal development teams, translating technical progress into clear business updates, and following up beyond project delivery.',
    outcome:
      'Built durable client trust across 400+ coordinated projects, reducing friction during delivery and driving repeat engagements and referrals.',
    personalContribution:
      'Account ownership, proactive milestone reporting, issue escalation management, and post-delivery follow-ups.',
    teamContribution:
      'Sprint execution, QA testing, bug resolution, and deployment support.',
    skillsApplied: [
      'Key account management',
      'Cross-functional collaboration',
      'Problem solving',
      'Time management',
      'Customer retention',
    ],
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Lead Generation',
    summary: 'Identify potential clients and business opportunities across marketplaces and direct channels.',
    clientTouchpoint: 'Initial inquiry response, profile & proposal positioning on Fiverr, Upwork, and outreach.',
    internalAlignment: 'Qualify opportunity fit against core web and mobile delivery capabilities.',
  },
  {
    step: '02',
    title: 'Client Discovery',
    summary: 'Understand business objectives, challenges, target users, budget range, and requirements.',
    clientTouchpoint: 'Structured discovery questions via chat, Zoom, or Google Meet to surface true business goals.',
    internalAlignment: 'Document functional requirements and flag technical dependencies early.',
  },
  {
    step: '03',
    title: 'Solution Strategy',
    summary: 'Recommend suitable digital solutions and technologies tailored to the client’s stage.',
    clientTouchpoint: 'Compare platform options (React/Node, WordPress, Shopify, Mobile App) in plain business terms.',
    internalAlignment: 'Validate architectural feasibility and effort estimates with technical team leads.',
  },
  {
    step: '04',
    title: 'Proposal & Negotiation',
    summary: 'Discuss project scope, pricing, milestones, timelines, and mutual expectations.',
    clientTouchpoint: 'Present transparent deliverables and apply value-based negotiation to reach agreement.',
    internalAlignment: 'Lock finalized scope document and delivery schedule before kickoff.',
  },
  {
    step: '05',
    title: 'Project Coordination',
    summary: 'Collaborate with developers and technical teams to ensure smooth execution.',
    clientTouchpoint: 'Deliver regular milestone previews, gather feedback, and resolve clarifications promptly.',
    internalAlignment: 'Translate client feedback into actionable developer tasks and track deadlines.',
  },
  {
    step: '06',
    title: 'Delivery & Relationship Management',
    summary: 'Coordinate final project delivery, gather feedback, and maintain long-term relationships.',
    clientTouchpoint: 'Support smooth handoff, confirm client satisfaction, and schedule strategic follow-ups.',
    internalAlignment: 'Capture delivery learnings and prepare account roadmap for future phases.',
  },
];

export const COLLABORATION_PIPELINE = [
  {stage: '01', label: 'Client', detail: 'Business vision, market need, and budget'},
  {stage: '02', label: 'Business Requirements', detail: 'Structured discovery & scope clarity'},
  {stage: '03', label: 'Strategy & Coordination', detail: 'Account management & technical specs'},
  {stage: '04', label: 'Development Team', detail: 'Engineering, UI/UX & QA execution'},
  {stage: '05', label: 'Project Delivery', detail: 'Milestone tracking & verified handoff'},
  {stage: '06', label: 'Client Satisfaction', detail: 'Feedback, trust & long-term retention'},
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'business-sales',
    title: 'Business & Sales',
    subtitle: 'Revenue generation, consultative negotiation, and account growth',
    skills: [
      'IT Sales',
      'Key Account Management',
      'Business Development',
      'B2B Sales',
      'Client Relationship Management',
      'Sales Negotiation',
      'Lead Generation',
      'Customer Retention',
    ],
  },
  {
    id: 'marketplace',
    title: 'Marketplace Management',
    subtitle: 'End-to-end freelance marketplace pipeline and order operations',
    skills: [
      'Fiverr',
      'Upwork',
      'Client Acquisition',
      'Proposal Management',
      'Marketplace Communication',
      'Order Management',
    ],
  },
  {
    id: 'project-comm',
    title: 'Project & Communication',
    subtitle: 'Bridging stakeholder goals with engineering execution',
    skills: [
      'Requirement Analysis',
      'Project Coordination',
      'Client Communication',
      'Team Collaboration',
      'Problem Solving',
      'CRM Tools & Management',
      'ERP Management',
      'Stakeholder Alignment',
    ],
  },
  {
    id: 'technical',
    title: 'Technical Knowledge & Tools',
    subtitle: 'CSE foundation, AI workflows, CMS platforms, and scoping stack',
    skills: [
      'HTML5 & CSS3',
      'JavaScript & React.js',
      'Tailwind CSS',
      'Node.js, Express & MongoDB',
      'WordPress, Wix & Squarespace',
      'Shopify E-Commerce',
      'Web & Mobile App Solutions',
      'ChatGPT',
      'Claude AI',
      'Google Gemini',
      'Google AI Studio',
      'MS Office, Workspace & Meet',
    ],
  },
];

export const EDUCATION_DATA = {
  degree: 'Bachelor of Science in Computer Science & Engineering (BSc in CSE)',
  institution: 'Bangladesh Institute of Science & Technology',
  period: '2019 – 2024',
  cgpa: '3.00 / 4.00',
  highlights: [
    'Built core foundations in algorithms, software engineering, web technologies, and databases.',
    'Applied technical training directly to bridging engineering teams and international business clients.',
  ],
};

export const CERTIFICATION_DATA = {
  title: 'Front-End Web Development',
  issuer: 'Programming Hero',
  cohort: 'Batch 8',
  credentialId: 'WEB8-4257',
  highlights: [
    'Completed intensive hands-on training in HTML, CSS, JavaScript, React.js, Tailwind CSS, and modern frontend workflows.',
    'Strengthened practical ability to scope, review, and communicate frontend deliverables with development teams.',
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'miro-design',
    title: 'Miro Simple Website Design',
    category: 'hands-on',
    subcategoryLabel: 'Hands-On Development',
    featuredOnHome: true,
    roleLabel: 'Frontend Development & Responsive UI Implementation',
    summary:
      'A clean, responsive frontend web application built with React.js, Tailwind CSS, HTML, and React Hooks.',
    details:
      'Focused on structured visual hierarchy, modular React component architecture, and responsive utility-first styling across desktop and mobile viewports.',
    features: [
      'Component-driven React.js layout',
      'Responsive grid and navigation via Tailwind CSS',
      'Interactive UI state managed with React Hooks',
    ],
    technologies: ['React.js', 'Tailwind CSS', 'HTML', 'React Hooks'],
    imageUrl: miroShowcaseImg,
    imageAlt: 'Miro Simple Website Design showcased on a laptop in a minimalist studio',
  },
  {
    id: 'match-mingle',
    title: 'Match-Mingle',
    category: 'hands-on',
    subcategoryLabel: 'Hands-On Development',
    roleLabel: 'Full-Stack Web Application Project',
    summary:
      'An online matrimonial platform enabling users to create, browse, filter, and manage biodata profiles with secure role-based dashboards.',
    details:
      'Designed to support structured profile discovery, user and admin management workflows, contact request handling, and integrated premium approvals.',
    features: [
      'User biodata creation and management',
      'Pagination and multi-criteria filtering',
      'Dedicated User Dashboard and Admin Dashboard',
      'Premium approval & contact request management',
      'Stripe payment integration, Firebase Authentication & JWT API security',
    ],
    technologies: ['React.js', 'JavaScript', 'Firebase', 'JWT', 'Stripe'],
    imageUrl: matchMingleShowcaseImg,
    imageAlt: 'Match-Mingle platform dashboard interface displayed on a modern desktop monitor',
    verificationNote:
      'Note: Listed technology integrations reflect the original project architecture, subject to verification against the live repository.',
  },
  // --- MANAGED & COORDINATED: SHOPIFY ---
  {
    id: 'shopify-delacalle',
    title: 'De La Calle — Modern Mexican Soda',
    category: 'managed',
    subcategory: 'shopify',
    subcategoryLabel: 'Shopify E-Commerce',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · Shopify',
    summary:
      'Converted and coordinated a vibrant Shopify storefront for De La Calle’s fermented tepache beverage brand, featuring retail locators and DTC shopping flows.',
    details:
      'Led client discovery, commercial negotiation, and scope alignment to close the order, then coordinated closely with our Shopify development team to deliver responsive product storytelling and storefront conversion sections.',
    deliveryWorkflow:
      'Converted client inquiry into confirmed Shopify scope → Defined storefront layout, brand storytelling blocks, and store-locator requirements → Coordinated developer sprints, QA checks, and timely final launch.',
    features: [
      'Converted client order through consultative discovery and scope scoping',
      'Coordinated custom Shopify storefront sections and brand storytelling layout',
      'Aligned store-locator integration, mobile responsiveness, and checkout QA',
    ],
    technologies: ['Shopify', 'E-Commerce', 'Order Conversion', 'Project Coordination'],
    imageUrl: '/assets/projects/delacalle.png',
    imageAlt: 'Live website layout screenshot of De La Calle Shopify storefront',
    liveUrl: 'https://www.delacalle.mx/',
  },
  {
    id: 'shopify-allbirds',
    title: 'Allbirds — Sustainable Footwear & Apparel',
    category: 'managed',
    subcategory: 'shopify',
    subcategoryLabel: 'Shopify E-Commerce',
    roleLabel: 'Order Converted & Delivery Coordinated · Shopify',
    summary:
      'Managed client acquisition and project coordination for an editorial Shopify footwear and apparel storefront emphasizing clean product merchandising and fast navigation.',
    details:
      'Handled requirement analysis, budget-to-feature scoping, and milestone communication so the technical team could execute clean category browsing, seasonal promotions, and mobile-first product views.',
    deliveryWorkflow:
      'Assessed merchandising goals and catalog structure → Negotiated deliverable milestones → Coordinated theme customization, Men/Women collection flows, and cross-device QA.',
    features: [
      'Closed commercial agreement with clear milestone and timeline deliverables',
      'Translated minimalist UI/UX and collection hierarchy into developer specs',
      'Oversaw responsive testing, cart workflow verification, and client handoff',
    ],
    technologies: ['Shopify', 'Merchandising UX', 'Client Management', 'QA Coordination'],
    imageUrl: '/assets/projects/allbirds.png',
    imageAlt: 'Live website layout screenshot of Allbirds Shopify storefront',
    liveUrl: 'https://www.allbirds.com/',
  },
  {
    id: 'shopify-bite',
    title: 'Bite Toothpaste Bits — Zero-Waste Oral Care',
    category: 'managed',
    subcategory: 'shopify',
    subcategoryLabel: 'Shopify E-Commerce',
    roleLabel: 'Order Converted & Delivery Coordinated · Shopify',
    summary:
      'Converted and coordinated a conversion-focused Shopify DTC storefront for eco-friendly oral care products with subscription-ready merchandising and trust sections.',
    details:
      'Worked directly with the client on scope breakdown, ingredient transparency sections, and promotional campaign layout before coordinating technical implementation and delivery.',
    deliveryWorkflow:
      'Qualified brand conversion objectives → Mapped promotional hero, press strip, and product card requirements → Tracked developer progress and managed client feedback rounds to completion.',
    features: [
      'Consultative sales conversion and structured Shopify feature scoping',
      'Coordinated promotional banners, review trust blocks, and product cards',
      'Managed feedback iterations and ensured smooth production deployment',
    ],
    technologies: ['Shopify', 'DTC Conversion', 'Account Management', 'Delivery Tracking'],
    imageUrl: '/assets/projects/bite.png',
    imageAlt: 'Live website layout screenshot of Bite Toothpaste Bits Shopify store',
    liveUrl: 'https://bitetoothpastebits.com/',
  },
  // --- MANAGED & COORDINATED: WORDPRESS ---
  {
    id: 'wp-nelsonbay',
    title: 'Vue Nelson Bay — Luxury Beach House Rentals',
    category: 'managed',
    subcategory: 'wordpress',
    subcategoryLabel: 'WordPress Website',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · WordPress',
    summary:
      'Converted and coordinated a luxury hospitality WordPress website for Vue Nelson Bay in Australia, showcasing waterfront residences, amenities, and booking journeys.',
    details:
      'Communicated with the Australian hospitality stakeholder to define property showcase pages, gallery sections, and reservation CTAs, guiding our WordPress developers through clean delivery.',
    deliveryWorkflow:
      'Conducted remote discovery with Australian client → Scoped dual-property layout, gallery, and booking inquiry flows → Coordinated WordPress build, visual polish, and final approval.',
    features: [
      'International client conversion and hospitality scope planning',
      'Coordinated full-bleed property showcase, Stay & Experience navigation, and booking CTAs',
      'Supervised responsive layout verification and client walkthrough before launch',
    ],
    technologies: ['WordPress', 'Hospitality Web', 'International Client Mgmt', 'QA Handoff'],
    imageUrl: '/assets/projects/nelsonbay.png',
    imageAlt: 'Live website layout screenshot of Vue Nelson Bay WordPress website',
    liveUrl: 'https://nelsonbaybeachhouse.com/',
  },
  {
    id: 'wp-pressurewashing',
    title: 'Aardvark Driveway & Patio Cleaning',
    category: 'managed',
    subcategory: 'wordpress',
    subcategoryLabel: 'WordPress Website',
    roleLabel: 'Order Converted & Delivery Coordinated · WordPress',
    summary:
      'Converted and delivered a lead-generation WordPress service website for a UK exterior cleaning business focused on quote requests and local service visibility.',
    details:
      'Guided the UK client from initial inquiry to signed order by recommending a clear service-focused WordPress layout with direct phone visibility, pricing clarity, and contact CTAs.',
    deliveryWorkflow:
      'Captured local UK service requirements → Prepared clear copy/CTA structure for instant quote inquiries → Coordinated WordPress implementation, speed optimization, and delivery.',
    features: [
      'Converted UK service-business lead with tailored budget-friendly scope',
      'Coordinated hero lead-capture layout, service breakdown, and phone CTA bar',
      'Managed client revisions and finalized production launch',
    ],
    technologies: ['WordPress', 'Lead Generation UI', 'UK Client Coordination', 'SEO Structure'],
    imageUrl: '/assets/projects/pressurewashing.png',
    imageAlt: 'Live website layout screenshot of Aardvark Driveway & Patio Cleaning WordPress site',
    liveUrl: 'https://pressurewashing-service.co.uk/',
  },
  {
    id: 'wp-certe',
    title: 'CERTEGLOBAL — Strategy & Business Consulting',
    category: 'managed',
    subcategory: 'wordpress',
    subcategoryLabel: 'WordPress Website',
    roleLabel: 'Order Converted & Delivery Coordinated · WordPress',
    summary:
      'Converted and coordinated a corporate B2B WordPress website for London-based CERTEGLOBAL covering consulting, training, and client portal navigation.',
    details:
      'Aligned corporate branding expectations, multi-menu service architecture (Consulting, Training, Digital, Media Centre), and executive video presentation with our WordPress team.',
    deliveryWorkflow:
      'Structured B2B corporate information architecture → Coordinated executive hero, video embed, and multi-dropdown navigation → Verified cross-browser presentation and client sign-off.',
    features: [
      'Converted B2B consulting client with structured corporate site architecture',
      'Coordinated multi-tier navigation, multilingual flags, and video showcase integration',
      'Tracked milestone delivery and managed stakeholder sign-off',
    ],
    technologies: ['WordPress', 'Corporate B2B', 'Information Architecture', 'Client Delivery'],
    imageUrl: '/assets/projects/certe.png',
    imageAlt: 'Live website layout screenshot of CERTEGLOBAL London consulting WordPress site',
    liveUrl: 'https://certe.com/en/',
  },
  // --- MANAGED & COORDINATED: CUSTOM WEBSITE ---
  {
    id: 'custom-event-tap',
    title: 'Event Tap — Custom Event Discovery Platform',
    category: 'managed',
    subcategory: 'custom',
    subcategoryLabel: 'Custom Website',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · Custom Web',
    summary:
      'Converted and coordinated a custom full-stack web application for discovering, creating, and browsing local events with map views and user authentication.',
    details:
      'Worked closely with the client to break down event listing workflows, place discovery, map view navigation, and login/registration requirements into clear engineering specifications.',
    deliveryWorkflow:
      'Translated platform concept into functional spec → Aligned UI design, event cards, and auth flows with developers → Monitored Vercel deployment and completed client handoff.',
    features: [
      'Converted custom web platform order with clear functional specification',
      'Coordinated Events, Places, Map View, and user authentication user flows',
      'Tracked frontend/backend integration milestones through Vercel deployment',
    ],
    technologies: ['Custom Web App', 'React / Next.js', 'Vercel', 'Technical Scoping'],
    imageUrl: '/assets/projects/eventtap.png',
    imageAlt: 'Live website layout screenshot of Event Tap custom web application',
    liveUrl: 'https://boilerplate-event-tap.vercel.app/',
  },
  // --- MANAGED & COORDINATED: WIX ---
  {
    id: 'wix-sharon-radisch',
    title: 'Arrow Radisch — Creative Direction Portfolio',
    category: 'managed',
    subcategory: 'wix',
    subcategoryLabel: 'Wix Website',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · Wix',
    summary:
      'Converted and coordinated an editorial Wix visual portfolio for Creative Direction and Image Making featuring bold split photography and gallery pacing.',
    details:
      'Consulted directly with the creative director on visual layout priorities, editorial typography balance, and mobile adaptation before coordinating Wix build completion.',
    deliveryWorkflow:
      'Captured editorial portfolio vision → Scoped full-bleed collage hero and gallery structure → Coordinated Wix Studio implementation, responsive tuning, and final sign-off.',
    features: [
      'Converted high-touch creative portfolio order with clear visual milestones',
      'Coordinated split editorial hero composition and curated image pacing',
      'Managed mobile layout adaptation and client feedback rounds to completion',
    ],
    technologies: ['Wix', 'Editorial Portfolio', 'Client Consultation', 'Delivery QA'],
    imageUrl: '/assets/projects/sharonradisch.png',
    imageAlt: 'Live website layout screenshot of Arrow Radisch Wix website',
    liveUrl: 'https://www.sharonradisch.com/',
  },
  {
    id: 'wix-evolve-clothing',
    title: 'Evolve Clothing Gallery — Streetwear & Denim',
    category: 'managed',
    subcategory: 'wix',
    subcategoryLabel: 'Wix Website',
    roleLabel: 'Order Converted & Delivery Coordinated · Wix',
    summary:
      'Converted and delivered a Wix retail e-commerce storefront for casual luxury clothing, curated sneakers, and Japanese denim in Somerville, NJ.',
    details:
      'Guided the retail store owner through category architecture (New Arrivals, Brands, Footwear, Accessories), search usability, and pickup/shipping workflows.',
    deliveryWorkflow:
      'Aligned omnichannel retail goals (online + in-store pickup) → Mapped 7-category navigation and product search → Coordinated Wix e-commerce build and QA launch.',
    features: [
      'Converted retail e-commerce order with structured multi-brand catalog scope',
      'Coordinated store search, shipping banner, and collection navigation flows',
      'Oversaw responsive checkout verification and post-launch client handoff',
    ],
    technologies: ['Wix eCommerce', 'Retail Storefront', 'Order Conversion', 'Account Mgmt'],
    imageUrl: '/assets/projects/evolveclothing.png',
    imageAlt: 'Live website layout screenshot of Evolve Clothing Gallery Wix store',
    liveUrl: 'https://www.evolveclothinggallery.com/',
  },
  {
    id: 'wix-ketatov',
    title: 'Keta Tov — Dog Training & Online Courses',
    category: 'managed',
    subcategory: 'wix',
    subcategoryLabel: 'Wix Website',
    roleLabel: 'Order Converted & Delivery Coordinated · Wix',
    summary:
      'Converted and coordinated a Wix course-and-membership website enabling dog owners to join online training programs with member login and trial flows.',
    details:
      'Handled requirement discovery and scope negotiation around course access, free trial CTAs, and brand storytelling, coordinating execution through launch.',
    deliveryWorkflow:
      'Scoped online course and member login workflow → Defined bold hero CTAs and program overview sections → Coordinated Wix build, member portal testing, and delivery.',
    features: [
      'Consultative sales conversion for digital course and coaching business',
      'Coordinated member login, free-trial funnel, and online course presentation',
      'Tracked design revisions and delivered production-ready Wix site',
    ],
    technologies: ['Wix', 'Online Courses', 'Membership Flow', 'Project Coordination'],
    imageUrl: '/assets/projects/ketatov.png',
    imageAlt: 'Live website layout screenshot of Keta Tov Wix website',
    liveUrl: 'https://www.ketatov.com/',
  },
  // --- MANAGED & COORDINATED: SQUARESPACE ---
  {
    id: 'sqsp-frankly-good-coffee',
    title: 'Frankly Good Coffee — Roastery & Subscriptions',
    category: 'managed',
    subcategory: 'squarespace',
    subcategoryLabel: 'Squarespace Website',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · Squarespace',
    summary:
      'Converted and coordinated a playful, conversion-oriented Squarespace storefront for single-origin coffee bags, monthly auto-ship subscriptions, and store locator.',
    details:
      'Worked with the founders to align subscription messaging, discount announcement bars, and product merchandising before coordinating Squarespace implementation.',
    deliveryWorkflow:
      'Qualified subscription and DTC sales objectives → Defined Shop, Find Us, and Coffee Club flows → Coordinated visual polish, cart QA, and final launch.',
    features: [
      'Converted DTC coffee brand order with clear subscription & retail scoping',
      'Coordinated promotional header bar, Shop Now funnel, and Find Us navigation',
      'Managed mobile checkout checks and stakeholder approval to completion',
    ],
    technologies: ['Squarespace', 'Subscriptions', 'DTC Storefront', 'Client Delivery'],
    imageUrl: '/assets/projects/franklygoodcoffee.png',
    imageAlt: 'Live website layout screenshot of Frankly Good Coffee Squarespace store',
    liveUrl: 'https://www.franklygoodcoffee.com/',
  },
  {
    id: 'sqsp-hello-world',
    title: 'Hello-World Studio — Creative Web Showcase',
    category: 'managed',
    subcategory: 'squarespace',
    subcategoryLabel: 'Squarespace Website',
    roleLabel: 'Order Converted & Delivery Coordinated · Squarespace',
    summary:
      'Converted and coordinated an expressive, editorial Squarespace studio site built around layered visual storytelling, studio news, and interactive navigation.',
    details:
      'Aligned creative direction requirements and custom interactive aesthetic elements with our Squarespace team so the final experience preserved brand personality and speed.',
    deliveryWorkflow:
      'Scoped custom studio presentation and Work/Info/Shop structure → Coordinated bespoke Squarespace layout styling and asset optimization → Delivered verified production release.',
    features: [
      'Converted creative studio order balancing custom visual flair with usability',
      'Coordinated Work, Info, Shop, and Contact architecture on Squarespace',
      'Managed iterative creative reviews and cross-browser QA',
    ],
    technologies: ['Squarespace', 'Creative Studio UX', 'Requirement Analysis', 'QA'],
    imageUrl: '/assets/projects/helloworld.png',
    imageAlt: 'Live website layout screenshot of Hello-World Studio Squarespace website',
    liveUrl: 'https://www.hello-world.studio/',
  },
  {
    id: 'sqsp-field-theory',
    title: 'FIELD THEORY — Outdoor Gear & Apparel',
    category: 'managed',
    subcategory: 'squarespace',
    subcategoryLabel: 'Squarespace Website',
    roleLabel: 'Order Converted & Delivery Coordinated · Squarespace',
    summary:
      'Converted and delivered a refined Squarespace retail storefront for independent outdoor clothing, footwear, and technical gear makers based in Saint Louis.',
    details:
      'Guided catalog organization across Shop, Activities, Brands, and Info sections while coordinating minimalist typography and bag/login flows with our Squarespace developers.',
    deliveryWorkflow:
      'Scoped multi-brand outdoor retail structure → Aligned Activities & Brands taxonomy with client → Coordinated Squarespace theme setup, product presentation, and launch.',
    features: [
      'Converted specialty retail order with clean Activities & Brands navigation',
      'Coordinated editorial full-bleed hero layout and minimalist storefront UX',
      'Verified bag, login, and responsive product views ahead of client handoff',
    ],
    technologies: ['Squarespace', 'Apparel & Gear', 'E-Commerce Scoping', 'Delivery Mgmt'],
    imageUrl: '/assets/projects/fieldtheory.png',
    imageAlt: 'Live website layout screenshot of Field Theory Squarespace storefront',
    liveUrl: 'https://www.fieldtheory.us/',
  },
  // --- MANAGED & COORDINATED: FITNESS TRACKING APP SAMPLES ---
  {
    id: 'app-shred',
    title: 'SHRED — Gym & Home Workout App',
    category: 'managed',
    subcategory: 'fitness-app',
    subcategoryLabel: 'Fitness Tracking App',
    featuredOnHome: true,
    roleLabel: 'Order Converted & Delivery Coordinated · Mobile App',
    summary:
      'Coordinated mobile product consultation and feature scoping benchmarked around SHRED’s guided gym/home workout experience and real-time progress tracking.',
    details:
      'Supported client discovery on fitness mobile app architecture—covering personalized workout programming, equipment-based filtering, and user engagement flows delivered via Play Store standards.',
    deliveryWorkflow:
      'Scoped mobile fitness features and onboarding UX → Coordinated UI/UX wireframes and workout tracking modules with mobile engineers → Delivered milestone reviews and app store readiness.',
    features: [
      'Converted fitness app engagement through structured feature & roadmap scoping',
      'Coordinated guided workout UX, equipment filtering, and PR tracking specifications',
      'Aligned mobile engineering sprints with client milestones and Play Store standards',
    ],
    technologies: ['Mobile App Solutions', 'Fitness Tracking', 'Requirement Analysis', 'App Coordination'],
    imageUrl: '/assets/projects/shred.png',
    imageAlt: 'Google Play Store layout preview of SHRED Gym and Home Workout fitness tracking app',
    liveUrl: 'https://play.google.com/store/apps/details?id=app.shred.android&hl=en',
  },
  {
    id: 'app-tracked',
    title: 'Tracked — Workout & Nutrition Tracker App',
    category: 'managed',
    subcategory: 'fitness-app',
    subcategoryLabel: 'Fitness Tracking App',
    roleLabel: 'Order Converted & Delivery Coordinated · Mobile App',
    summary:
      'Converted and coordinated mobile solution scoping for an integrated strength training, progressive overload, and macro nutrition tracking experience.',
    details:
      'Bridged client business objectives with mobile developers across workout logging, bodyweight analytics, and nutrition tracking workflows to ensure intuitive user retention.',
    deliveryWorkflow:
      'Defined dual workout + nutrition tracking scope → Coordinated analytics visualizations and social workout sharing specs → Oversaw sprint reviews and client acceptance.',
    features: [
      'Consultative scoping for combined workout and calorie/macro tracking flows',
      'Coordinated progressive overload logs, bodyweight charts, and custom routines',
      'Managed continuous client communication through final delivery',
    ],
    technologies: ['Mobile App Solutions', 'Workout & Nutrition UX', 'Client Communication', 'Delivery Mgmt'],
    imageUrl: '/assets/projects/tracked.png',
    imageAlt: 'Google Play Store layout preview of Tracked Workout and Nutrition mobile app',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.tracked.mobile&hl=en',
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'intl-client',
    category: 'International Client Feedback',
    promptLabel: 'Reserved for Verified International Client Review (USA / UK / Canada / Australia)',
    placeholderNote:
      'This slot is intentionally kept as an editable placeholder. Authentic client feedback from Fiverr, Upwork, or direct engagements will be published here once approved by the client.',
    attributionFormat: 'Client Name · Role / Company · Country',
  },
  {
    id: 'manager-rec',
    category: 'Manager Recommendation',
    promptLabel: 'Reserved for SM Technology Leadership Endorsement',
    placeholderNote:
      'Editable placeholder reserved for a verified manager recommendation highlighting sales performance, account ownership, and 1-year promotion to Key Account Manager.',
    attributionFormat: 'Manager Name · Title · SM Technology',
  },
  {
    id: 'team-member',
    category: 'Technical Team Feedback',
    promptLabel: 'Reserved for Developer & Engineering Team Collaboration Review',
    placeholderNote:
      'Editable placeholder reserved for feedback from developers regarding requirement clarity, technical specifications, and delivery coordination.',
    attributionFormat: 'Developer / Tech Lead · Organization',
  },
  {
    id: 'colleague',
    category: 'Professional Colleague Review',
    promptLabel: 'Reserved for Peer & Cross-Functional Colleague Endorsement',
    placeholderNote:
      'Editable placeholder reserved for a peer endorsement reflecting communication, teamwork, and client problem-solving.',
    attributionFormat: 'Colleague Name · Role · Organization',
  },
];

export const VISION_STATEMENT = {
  heading: 'Focused on Growth. Driven by Results.',
  paragraphs: [
    'My goal is to continue growing as a business and client relationship professional by combining technical understanding, strategic communication, and business development skills.',
    'I believe successful business relationships are built through trust, transparency, responsibility, and consistent value delivery.',
    'I am interested in opportunities where I can contribute to business growth, develop strong client relationships, and continuously improve my professional capabilities.',
  ],
};
