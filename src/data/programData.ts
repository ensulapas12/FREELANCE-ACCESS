/**
 * FREELANCE ACCESS — Content Database & Next-Step Partnership Guides
 * ---------------------------------------------------------------------------
 * Update copy, service items, partner inquiry guides, sample testimonials,
 * FAQs, and image paths in this single file.
 */

export interface AcronymItem {
  letter: string;
  word: string;
  summary: string;
  accentColor: string;
}

export interface ProgramService {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
  iconName: 'Monitor' | 'GraduationCap' | 'Landmark' | 'PiggyBank' | 'Users' | 'Compass';
  accentColor: string;
  image: {
    url: string;
    alt: string;
    fallbackLabel: string;
  };
}

export interface PartnerAgency {
  id: string;
  name: string;
  shortName: string;
  category: 'civic' | 'social' | 'skills';
  role: string;
  supportScope: string;
  logoUrl: string;
  logoAlt: string;
  accentColor: string;
  nextSteps: {
    summary: string;
    steps: string[];
    requirements: string[];
    deskInfo: string;
    officialUrl: string;
    officialLabel: string;
  };
}

export interface ProgramStep {
  id: string;
  stepNumber: string;
  pillar: string;
  description: string;
  deliverable: string;
  accentColor: string;
  iconName: 'LifeBuoy' | 'Network' | 'Briefcase' | 'ShieldCheck' | 'UserCheck' | 'Layers';
}

export interface WorkforceStatCard {
  id: string;
  stickerTag: string;
  prefix?: string;
  targetNumber?: number;
  suffix?: string;
  headlineText?: string;
  fact: string;
  source: string;
  accentColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  brand: 'FREELANCE ACCESS',
  tagline:
    'Connecting Freelancers to Digital Opportunities, Government Support, and Financial Protection.',
  implementingPartner: 'Naga City Digital Innovation Hub',
  location: 'Naga City, Bicol',
  email: 'freelanceaccess@nagacity.gov.ph',
  phone: '(054) 472-0000',
  copyrightYear: 2026,
};

export const HERO_ROTATING_PHRASES = [
  'Freelancers',
  'Digital Careers',
  'Government Support',
  'Financial Protection',
];

/**
 * Hero polaroid photos featuring real Naga City landmark & Southeast Asian/Filipino remote workers
 * (excluding the Hub workspace photo provided by the user, which is featured in the Hub section).
 */
export const HERO_PHOTOS = {
  nagaLandmark: {
    url: '/assets/aistudio/image_72d859b3.png',
    alt: 'Current view of Naga City Bicol Plaza featuring the modern white plaza pavilion',
    fallbackLabel: 'Naga City Plaza, Bicol',
    caption: 'Naga City Plaza, Bicol',
  },
  coworking: {
    url: '/assets/naga/ph-workshop-1.jpg',
    alt: 'Young Filipinos collaborating around a laptop during a digital workshop in Naga City',
    fallbackLabel: 'Coworking Collaboration',
    caption: 'Team Coworking',
  },
  headsetAssistant: {
    url: '/assets/naga/ph-workshop-2.jpg',
    alt: 'Filipino digital professionals collaborating side by side on laptops in Naga City',
    fallbackLabel: 'Digital Collaboration',
    caption: 'Digital Work Session',
  },
};

export const ACRONYM_ITEMS: AcronymItem[] = [
  {
    letter: 'A',
    word: 'Assistance',
    summary: 'Access to government support, financial guidance, and essential resources.',
    accentColor: '#1F5FBF',
  },
  {
    letter: 'C',
    word: 'Career',
    summary: 'Training and learning opportunities to strengthen professional capabilities.',
    accentColor: '#1E9E4A',
  },
  {
    letter: 'C',
    word: 'Connectivity',
    summary: 'Bridging freelancers with clients, institutions, and peer networks.',
    accentColor: '#E0583A',
  },
  {
    letter: 'E',
    word: 'Empowerment',
    summary: 'Building financial preparedness, independence, and work confidence.',
    accentColor: '#FFC93C',
  },
  {
    letter: 'S',
    word: 'Self-employed',
    summary: 'Recognizing and supporting the realities of self-employed digital work.',
    accentColor: '#E8655A',
  },
  {
    letter: 'S',
    word: 'Services',
    summary: 'Delivering accessible digital, financial, educational, and civic services.',
    accentColor: '#8AD3F4',
  },
];

export const KEY_METRICS = [
  {
    value: 6,
    suffix: '',
    label: 'Core Pillars',
    detail: 'Structured around the A-C-C-E-S-S support framework',
    accentColor: '#1F5FBF',
  },
  {
    value: 7,
    suffix: '',
    label: 'Institutional Partners',
    detail: 'Local government and national agencies working together',
    accentColor: '#1E9E4A',
  },
  {
    value: 5,
    suffix: '',
    label: 'Program Activities',
    detail: 'Recurring workshops, clinics, mentoring, and referral desks',
    accentColor: '#E0583A',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Digital Workspace',
    detail: 'Designed to support flexible time-zone schedules',
    accentColor: '#FFC93C',
  },
];

export const ABOUT_CONTENT = {
  kicker: 'About the Program',
  heading: 'What is FREELANCE ACCESS?',
  lead: 'FREELANCE ACCESS is a proposed support program designed to empower online freelancers in Naga City by connecting them with essential digital resources, government services, financial education, and professional development opportunities.',
  body: 'The program aims to address common freelancing challenges, such as financial insecurity, limited access to work facilities, lack of social protection, and difficulties in maintaining a stable freelance career.',
  challengesAddressed: [
    {
      title: 'Financial Insecurity',
      detail: 'Budgeting, savings, insurance, and retirement planning guidance for variable income.',
      accentColor: '#E0583A',
    },
    {
      title: 'Limited Work Facilities',
      detail: 'Reliable workstations, computers, and high-speed connectivity built for odd-hour shifts.',
      accentColor: '#1F5FBF',
    },
    {
      title: 'Lack of Social Protection',
      detail: 'Clear enrollment pathways for SSS, PhilHealth, Pag-IBIG Fund, and DOLE guidance.',
      accentColor: '#1E9E4A',
    },
    {
      title: 'Career Stability',
      detail: 'Continuous digital training, peer mentoring, and stronger awareness of client agreements.',
      accentColor: '#FFC93C',
    },
  ],
  photo: {
    url: '/assets/naga/ph-workshop-6.jpg',
    alt: 'Filipino mentor and digital professional collaborating on a laptop at a Naga City conference',
    fallbackLabel: 'Online Freelancer Support',
  },
};

export const HUB_CONTENT = {
  kicker: 'Implementing Partner',
  heading: 'Naga City Digital Innovation Hub',
  description:
    'The Naga City Digital Innovation Hub will serve as the main implementing partner and coordinating center of FREELANCE ACCESS. Through its existing facilities and services, the Hub can provide access to working spaces, digital equipment, training opportunities, and networking activities while connecting freelancers with government agencies and private-sector partners.',
  capabilities: [
    'Dedicated coworking workstations and reliable connectivity',
    'Shared digital equipment and training rooms',
    'Direct coordination desk with government agencies',
    'Regular community networking and private-sector linkages',
  ],
  photo: {
    url: '/assets/aistudio/image_0ab5ddbf.png',
    alt: 'Naga City Digital Innovation Hub workspace at Mezzanine, Southwest Wing, JMR Coliseum featuring desktop workstations and coworking tables',
    fallbackLabel: 'Naga City Digital Innovation Hub',
  },
  secondaryPhoto: {
    url: '/assets/naga/naga-people-6.jpg',
    alt: 'Naga City participants engaging in a digital workshop inside a local computer lab',
    fallbackLabel: 'Training & Workshops',
  },
};

export const PROGRAM_SERVICES: ProgramService[] = [
  {
    id: 'workspace',
    number: '01',
    title: '24/7 Digital Workspace',
    description:
      'Provide access to designated workstations, computers, and internet facilities to support flexible working schedules.',
    highlights: [
      'Round-the-clock workstations for international client time zones',
      'Shared computers and stable internet connectivity',
      'Quiet focus areas and collaborative tables at the Hub',
    ],
    iconName: 'Monitor',
    accentColor: '#1F5FBF',
    image: {
      url: '/assets/naga/ph-bpo-office.jpg',
      alt: 'Filipino digital office workers seated at modern computer workstations',
      fallbackLabel: '24/7 Digital Workspace',
    },
  },
  {
    id: 'learning-center',
    number: '02',
    title: 'Digital Learning Center',
    description:
      'Provide recorded training sessions, tutorials, and learning materials to improve freelancers’ digital and professional skills.',
    highlights: [
      'On-demand recorded workshops and skills tutorials',
      'Curated guides on client communication and workflow tools',
      'Structured upskilling aligned with TESDA and DICT tracks',
    ],
    iconName: 'GraduationCap',
    accentColor: '#1E9E4A',
    image: {
      url: '/assets/naga/ph-workshop-5.jpg',
      alt: 'Filipino participants learning together on laptops during a digital training session in Naga City',
      fallbackLabel: 'Digital Learning Center',
    },
  },
  {
    id: 'gov-portal',
    number: '03',
    title: 'Government Assistance Portal',
    description:
      'Provide information and application guidance for SSS, PhilHealth, Pag-IBIG, DOLE, and other government services.',
    highlights: [
      'Step-by-step self-employed membership registration checklists',
      'Quarterly on-site agency assistance schedules',
      'Guidance on work-related rights and official channels',
    ],
    iconName: 'Landmark',
    accentColor: '#E0583A',
    image: {
      url: '/assets/aistudio/image_cb7edb05.png',
      alt: 'Naga City Hall (Ciudad nin Naga) facade and historical marker',
      fallbackLabel: 'Naga City Hall & Gov Portal',
    },
  },
  {
    id: 'financial-resources',
    number: '04',
    title: 'Financial Learning Resources',
    description:
      'Offer accessible resources on budgeting, savings, insurance, and retirement planning to strengthen financial preparedness.',
    highlights: [
      'Practical cash-flow templates for irregular freelance earnings',
      'Emergency fund, health coverage, and retirement planning guides',
      'Awareness of payment arrangements and client agreements',
    ],
    iconName: 'PiggyBank',
    accentColor: '#FFC93C',
    image: {
      url: '/assets/naga/ph-workshop-3.jpg',
      alt: 'Filipino digital professional reviewing materials on a tablet with a stylus during a session',
      fallbackLabel: 'Financial Learning Resources',
    },
  },
  {
    id: 'community-platform',
    number: '05',
    title: 'Freelancer Community Platform',
    description:
      'Establish an online community where freelancers can exchange knowledge, share experiences, build connections, and receive peer support.',
    highlights: [
      'Local Naga City peer directory and skill-sharing threads',
      'Collaboration and project referral opportunities',
      'Safe space for sharing client experience and best practices',
    ],
    iconName: 'Users',
    accentColor: '#E8655A',
    image: {
      url: '/assets/naga/naga-people-1.jpg',
      alt: 'Naga City digital community members gathered at James J. O’Brien Library in Naga City',
      fallbackLabel: 'Freelancer Community Platform',
    },
  },
  {
    id: 'support-referral',
    number: '06',
    title: 'Mentoring & Referral Services',
    description:
      'Connect freelancers with regular mentoring sessions, networking events, and targeted support and referral services through the Hub.',
    highlights: [
      'Regular mentoring and local networking roundtables',
      'Targeted referrals to DICT, TESDA, DOLE, and private partners',
      'Guidance on client agreements and payment arrangements',
    ],
    iconName: 'Compass',
    accentColor: '#8AD3F4',
    image: {
      url: '/assets/naga/ph-workshop-7.jpg',
      alt: 'Young Filipino professionals discussing digital workflows during a mentoring session in Naga City',
      fallbackLabel: 'Mentoring & Referral Services',
    },
  },
];

export const PARTNER_AGENCIES: PartnerAgency[] = [
  {
    id: 'naga-hub',
    name: 'Naga City Government / Digital Innovation Hub',
    shortName: 'Naga City Digital Innovation Hub',
    category: 'civic',
    role: 'Overall program coordination and workspace facilities',
    supportScope: 'Local coordination, 24/7 workstations, equipment, and community events.',
    logoUrl: '/assets/logos/naga-city.svg',
    logoAlt: 'Official Seal of Naga City',
    accentColor: '#1F5FBF',
    nextSteps: {
      summary:
        'Use the Hub as your primary entry point in Naga City to reserve workspace time, attend monthly trainings, and receive referrals to partner agencies.',
      steps: [
        'Register your freelancer profile at the Naga City Digital Innovation Hub (JMR Coliseum, Mezzanine, Southwest Wing) or through the Community form below.',
        'Book an orientation slot to access designated workstations, computers, and shared Hub connectivity.',
        'Sign up for the next monthly literacy seminar or quarterly multi-agency assistance clinic.',
      ],
      requirements: [
        '1 valid government-issued or Naga City resident ID',
        'Brief overview of your freelance service or digital skill track',
      ],
      deskInfo:
        'Mezzanine, Southwest Wing, JMR Coliseum, Naga City (Mon–Fri, 8:00 AM–5:00 PM) · City coordination at Naga City Hall Complex, J. Miranda Ave., Concepcion Pequeña, Naga City',
      officialUrl: 'https://www2.naga.gov.ph/',
      officialLabel: 'Visit Naga City Official Portal',
    },
  },
  {
    id: 'dict',
    name: 'Department of Information and Communications Technology',
    shortName: 'DICT',
    category: 'skills',
    role: 'Digital infrastructure, online safety, and digital skills training',
    supportScope: 'Connectivity initiatives, cyber-hygiene workshops, and digital literacy tracks.',
    logoUrl: '/assets/logos/dict.svg',
    logoAlt: 'Official logo of the Department of Information and Communications Technology (DICT)',
    accentColor: '#1F5FBF',
    nextSteps: {
      summary:
        'Enroll in DICT digitaljobsPH / ICT training tracks, cybersecurity briefings, and free digital upskilling cohorts coordinated through Naga City.',
      steps: [
        'Check upcoming DICT Region V / Camarines Sur training announcements and online safety webinars.',
        'Submit an application for the digital skills or online freelancing track matched to your experience level.',
        'Coordinate with the Hub referral desk for Tech4ED / Digital Transformation Center resource access.',
      ],
      requirements: [
        'Active email address and basic ICT readiness profile',
        'Valid ID for training certificate issuance',
      ],
      deskInfo:
        'DICT Camarines Sur Provincial Office, P. Bustamante Rd., Brgy. Sto. Domingo, Camaligan, Camarines Sur (Metro Naga) · Local coordination via Naga City ITO, Ground Floor, City Hall Complex',
      officialUrl: 'https://dict.gov.ph/',
      officialLabel: 'Visit DICT Official Website',
    },
  },
  {
    id: 'sss',
    name: 'Social Security System',
    shortName: 'SSS',
    category: 'social',
    role: 'Social security membership and benefits assistance',
    supportScope: 'Self-employed member registration, contribution guidance, and benefit claims.',
    logoUrl: '/assets/logos/sss.svg',
    logoAlt: 'Official logo of the Social Security System (SSS)',
    accentColor: '#1E9E4A',
    nextSteps: {
      summary:
        'Register as a Self-Employed SSS member or reactivate your existing SS number so your freelance income builds sickness, maternity, disability, and retirement protection.',
      steps: [
        'Obtain or verify your Social Security (SS) Number online via My.SSS or at the SSS Naga Branch.',
        'Declare your Self-Employed membership status (RS-1 / Member Data Change) and choose your monthly contribution bracket.',
        'Generate a Payment Reference Number (PRN) via My.SSS to pay contributions digitally or join our quarterly Hub SSS clinic for guided assistance.',
      ],
      requirements: [
        'Birth certificate or 1–2 valid primary government IDs',
        'Existing SS Number (if previously employed)',
      ],
      deskInfo:
        'SSS Naga Branch, SSS Building, Concepcion Pequeña, Naga City, 4400 Camarines Sur · Tel: (054) 472-9791 / (054) 472-9724',
      officialUrl: 'https://www.sss.gov.ph/',
      officialLabel: 'Go to SSS Online Portal',
    },
  },
  {
    id: 'philhealth',
    name: 'Philippine Health Insurance Corporation',
    shortName: 'PhilHealth',
    category: 'social',
    role: 'Health insurance information and membership guidance',
    supportScope: 'Informal economy enrollment, coverage updates, and health benefit orientation.',
    logoUrl: '/assets/logos/philhealth.svg',
    logoAlt: 'Official logo of PhilHealth',
    accentColor: '#1E9E4A',
    nextSteps: {
      summary:
        'Secure continuous medical and inpatient coverage by updating your PhilHealth membership under the Informal Economy / Self-Earning Individual category.',
      steps: [
        'Complete a PhilHealth Member Registration Form (PMRF) marking "Self-Earning Individual".',
        'Submit your PMRF and valid ID through the PhilHealth Member Portal or at the PhilHealth Naga Local Health Insurance Office.',
        'Update your declared dependents and maintain quarterly/monthly contributions for uninterrupted Konsulta and inpatient benefits.',
      ],
      requirements: [
        'Accomplished PMRF form',
        '1 valid government ID (plus marriage/birth certificates if adding dependents)',
      ],
      deskInfo:
        'PhilHealth LHIO Camarines Sur, Westpark Building, Magsaysay Ave., Brgy. Balatas, Naga City, 4400 Camarines Sur · Tel: (054) 473-5632 / 472-1483 · naga.pro5@philhealth.gov.ph',
      officialUrl: 'https://www.philhealth.gov.ph/',
      officialLabel: 'Visit PhilHealth Official Site',
    },
  },
  {
    id: 'pagibig',
    name: 'Home Development Mutual Fund',
    shortName: 'Pag-IBIG Fund',
    category: 'social',
    role: 'Membership, savings, and housing benefit information',
    supportScope: 'Regular savings, MP2 voluntary savings, and housing loan eligibility support.',
    logoUrl: '/assets/logos/pagibig.svg',
    logoAlt: 'Official logo of Pag-IBIG Fund',
    accentColor: '#FFC93C',
    nextSteps: {
      summary:
        'Activate your Pag-IBIG MID number as a self-employed freelancer to build regular savings, explore MP2 dividends, and unlock housing or calamity loans.',
      steps: [
        'Register online via Virtual Pag-IBIG (Membership Registration) to receive your Pag-IBIG MID Number.',
        'Set your membership category to Self-Employed / Individual Payor and make regular monthly P1 savings contributions.',
        'Once active, open an optional MP2 Savings account or consult the Hub financial learning desk for housing loan readiness.',
      ],
      requirements: [
        'Valid government ID and active mobile number/email',
        'Proof of income (when applying for housing or multi-purpose loans)',
      ],
      deskInfo:
        'Pag-IBIG Naga Branch: 3rd Level, Robinsons Place Naga, Roxas Ave. cor. Almeda Hwy., Brgy. Triangulo, Naga City · Business Center: 2nd Floor, Bldg. 1, ALDP Plaza Mall, Roxas Ave., Brgy. Triangulo, Naga City · naga@pagibigfund.gov.ph',
      officialUrl: 'https://www.pagibigfund.gov.ph/',
      officialLabel: 'Open Virtual Pag-IBIG',
    },
  },
  {
    id: 'tesda',
    name: 'Technical Education and Skills Development Authority',
    shortName: 'TESDA',
    category: 'skills',
    role: 'Technical and professional skills development',
    supportScope: 'Vocational certification, technical upskilling, and competency assessments.',
    logoUrl: '/assets/logos/tesda.svg',
    logoAlt: 'Official logo of TESDA',
    accentColor: '#1F5FBF',
    nextSteps: {
      summary:
        'Build verified credentials with free online TESDA courses (TOP) or Camarines Sur technical-vocational scholarship programs.',
      steps: [
        'Create an account on the TESDA Online Program (e-tesda.gov.ph) and browse digital, creative, or office productivity courses.',
        'To pursue a National Certificate (NC) or local scholarship, contact TESDA Camarines Sur / Naga accredited training centers.',
        'Use the Hub Learning Center computers if you need reliable internet to complete modules and assessments.',
      ],
      requirements: [
        'Valid ID and learner registration form',
        'Basic school/training credentials (for NC assessment scholarships)',
      ],
      deskInfo:
        'TESDA Camarines Sur Provincial Office, 2nd Floor, DOLE Building, Naga City Hall Complex, J. Miranda Ave., Concepcion Pequeña, Naga City, Camarines Sur',
      officialUrl: 'https://www.tesda.gov.ph/',
      officialLabel: 'Explore TESDA Programs',
    },
  },
  {
    id: 'dole',
    name: 'Department of Labor and Employment',
    shortName: 'DOLE',
    category: 'civic',
    role: 'Work-related rights and government assistance',
    supportScope: 'Guidance on fair client agreements, work-related concerns, and livelihood programs.',
    logoUrl: '/assets/logos/dole.svg',
    logoAlt: 'Official logo of the Department of Labor and Employment (DOLE)',
    accentColor: '#E0583A',
    nextSteps: {
      summary:
        'Understand your rights as an independent worker, learn how to structure clear service agreements, and explore DOLE livelihood or assistance programs.',
      steps: [
        'Review DOLE advisory materials and the Hub’s client-agreement checklists before signing long-term remote contracts.',
        'For work-related concerns, payment disputes, or livelihood inquiries, consult the DOLE Camarines Sur Field Office.',
        'Attend scheduled Hub sessions on contract literacy and fair work arrangements.',
      ],
      requirements: [
        'Copies of relevant service agreements or client correspondence (for consultations)',
        'Valid ID for formal DOLE desk assistance',
      ],
      deskInfo:
        'DOLE Camarines Sur Provincial Field Office, DOLE Building, Naga City Hall Compound, J. Miranda Ave., Concepcion Pequeña, Naga City · ro5_camarinessur@dole.gov.ph',
      officialUrl: 'https://www.dole.gov.ph/',
      officialLabel: 'Visit DOLE Official Website',
    },
  },
];

export const PROGRAM_STEPS: ProgramStep[] = [
  {
    id: 'assistance',
    stepNumber: '01',
    pillar: 'Assistance',
    description:
      'Providing freelancers with access to government support, financial guidance, and essential resources.',
    deliverable: 'Guided enrollment for SSS, PhilHealth, Pag-IBIG, and Hub resource orientation.',
    accentColor: '#1F5FBF',
    iconName: 'LifeBuoy',
  },
  {
    id: 'connectivity',
    stepNumber: '02',
    pillar: 'Connectivity',
    description:
      'Connecting freelancers with clients, digital opportunities, institutions, and professional networks.',
    deliverable: 'High-speed coworking access plus networking events with local and global peers.',
    accentColor: '#1E9E4A',
    iconName: 'Network',
  },
  {
    id: 'career',
    stepNumber: '03',
    pillar: 'Career Development',
    description:
      'Enhancing freelancers’ skills, knowledge, and professional capabilities through training and learning opportunities.',
    deliverable: 'Monthly training workshops, recorded courses, and TESDA/DICT upskilling paths.',
    accentColor: '#E0583A',
    iconName: 'Briefcase',
  },
  {
    id: 'empowerment',
    stepNumber: '04',
    pillar: 'Empowerment',
    description:
      'Encouraging freelancers to become financially prepared, independent, and confident in managing their work and finances.',
    deliverable: 'Financial literacy toolkits covering savings, insurance, retirement, and contracts.',
    accentColor: '#FFC93C',
    iconName: 'ShieldCheck',
  },
  {
    id: 'self-employed',
    stepNumber: '05',
    pillar: 'Self-Employed',
    description:
      'Recognizing and supporting the needs, responsibilities, and working conditions of self-employed individuals.',
    deliverable: 'Flexible 24/7 workspace access and awareness of work-related rights via DOLE.',
    accentColor: '#E8655A',
    iconName: 'UserCheck',
  },
  {
    id: 'services',
    stepNumber: '06',
    pillar: 'Services',
    description:
      'Delivering accessible digital, financial, educational, and government-related services to freelancers.',
    deliverable: 'Integrated Digital Learning Center, Government Portal, and peer referral desk.',
    accentColor: '#8AD3F4',
    iconName: 'Layers',
  },
];

export const PROGRAM_ACTIVITIES: { title: string; accent: string }[] = [
  { title: 'Monthly digital and financial literacy training', accent: '#1F5FBF' },
  { title: 'Quarterly government-service assistance', accent: '#1E9E4A' },
  { title: 'Regular mentoring and networking sessions', accent: '#E0583A' },
  { title: 'Online learning and resource access', accent: '#FFC93C' },
  { title: 'Freelancer support and referral services', accent: '#E8655A' },
];

export const PROGRAM_OUTCOMES: { title: string; detail: string; accentColor: string }[] = [
  {
    title: 'Improved Work Facilities',
    detail: 'Improved access to digital equipment and working facilities.',
    accentColor: '#1F5FBF',
  },
  {
    title: 'Social Protection Clarity',
    detail: 'Better understanding of SSS, PhilHealth, and Pag-IBIG membership and benefits.',
    accentColor: '#1E9E4A',
  },
  {
    title: 'Financial Preparedness',
    detail: 'Improved financial management, savings, and retirement preparation.',
    accentColor: '#FFC93C',
  },
  {
    title: 'Continuous Upskilling',
    detail: 'Enhanced digital skills and professional development.',
    accentColor: '#E0583A',
  },
  {
    title: 'Informed Work Agreements',
    detail: 'Greater awareness of client agreements, payment arrangements, and work-related concerns.',
    accentColor: '#E8655A',
  },
  {
    title: 'Stronger Institutional Networks',
    detail: 'Stronger connections with government agencies, institutions, and potential clients.',
    accentColor: '#8AD3F4',
  },
];

export const CTA_BANNER = {
  heading: 'Build a Stronger and More Secure Freelance Community',
  subheading:
    'Connect with fellow Naga City freelancers, explore digital training, and stay informed as FREELANCE ACCESS brings workspace, financial, and government support under one hub.',
  image: {
    url: '/assets/aistudio/image_72d859b3.png',
    alt: 'Current view of Naga City Bicol Plaza featuring the modern white plaza pavilion',
    fallbackLabel: 'Naga City Plaza, Bicol',
  },
};

export const DIGITAL_WORKFORCE_STATS: WorkforceStatCard[] = [
  {
    id: 'stat-online-workers',
    stickerTag: 'Workforce',
    prefix: '~',
    targetNumber: 700,
    suffix: '',
    fact: '~700 estimated online workers in Naga City',
    source: 'Naga City Ordinance No. 2020-016',
    accentColor: '#1F5FBF',
  },
  {
    id: 'stat-dict-jobfair',
    stickerTag: 'Demand',
    prefix: '',
    targetNumber: 1500,
    suffix: '+',
    fact: "1,500+ pre-registered job seekers, including freelancers, at DICT's Trabahong Digital Job Fair in Naga City",
    source: 'GMA News',
    accentColor: '#1E9E4A',
  },
  {
    id: 'stat-obw-2016',
    stickerTag: 'Community',
    prefix: '',
    targetNumber: 2016,
    suffix: '',
    fact: 'Online Bicolano Workers freelancer community, organized in 2016',
    source: 'Ordinance No. 2020-016',
    accentColor: '#E0583A',
  },
  {
    id: 'stat-dih-facilities',
    stickerTag: 'Infrastructure',
    headlineText: 'Digital Innovation Hub',
    fact: 'Digital Innovation Hub: facilities and services for startups and freelance online workers',
    source: 'Ordinance No. 2020-016',
    accentColor: '#FFC93C',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who is FREELANCE ACCESS designed for?',
    answer:
      'FREELANCE ACCESS is a proposed support program designed to empower online freelancers and self-employed digital workers in Naga City by connecting them with digital resources, government services, financial education, and professional development opportunities.',
  },
  {
    id: 'faq-2',
    question: 'Who implements and coordinates the program?',
    answer:
      'The Naga City Digital Innovation Hub serves as the main implementing partner and coordinating center, providing access to working spaces, digital equipment, training opportunities, and networking activities.',
  },
  {
    id: 'faq-3',
    question: 'Which government agencies are involved in the partnership?',
    answer:
      'The program brings together the Naga City Government / Digital Innovation Hub alongside DICT, SSS, PhilHealth, Pag-IBIG Fund, TESDA, and DOLE to deliver workspace access, digital training, social protection guidance, and work-related assistance.',
  },
  {
    id: 'faq-4',
    question: 'What kind of financial and social protection support is included?',
    answer:
      'Through the Government Assistance Portal and Financial Learning Resources, freelancers receive application guidance for SSS, PhilHealth, and Pag-IBIG Fund, as well as accessible materials on budgeting, savings, insurance, retirement planning, and client agreements.',
  },
  {
    id: 'faq-5',
    question: 'How often are workshops and agency assistance sessions planned?',
    answer:
      'Proposed program activities include monthly digital and financial literacy trainings, quarterly government-service assistance clinics, regular mentoring and networking sessions, continuous online learning access, and freelancer support and referral services.',
  },
];
