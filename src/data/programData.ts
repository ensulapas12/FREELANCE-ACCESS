/**
 * FREELANCE ACCESS — Official Program Content Data
 * Sources: FREELANCE ACCESS program brochure and Naga City Digital Innovation Hub poster.
 */

export const HUB_REGISTRATION_URL = 'https://bit.ly/DIHRegistration';

export const SITE_META = {
  brand: 'FREELANCE ACCESS',
  tagline:
    'Connecting Freelancers to Digital Opportunities, Government Support, and Financial Protection.',
  whatIsShort:
    "A proposed support program connecting Naga City's online freelancers to digital resources, government services, and financial education.",
  footerLabel: 'A proposed program for Freelancers in Naga City',
  sourcesLine:
    'Based on the FREELANCE ACCESS program brochure and Naga City Digital Innovation Hub information',
  disclaimer:
    "This website presents a proposed program for academic purposes and is not an official government website. Items marked 'Proposed' are ideas under consideration.",
};

export const CONTACT = {
  email: 'freelanceaccess@nagacity.gov.ph',
  phone: '(054) 472-0000',
  location: 'Naga City, Bicol',
} as const;

export const HERO_ROTATING_PHRASES = [
  'Freelancers',
  'Digital Careers',
  'Government Support',
  'Financial Protection',
];

export interface HeroPolaroidItem {
  id: string;
  badge?: string;
  caption: string;
  url: string;
  alt: string;
  fallbackLabel: string;
  width: number;
  height: number;
  imgClassName?: string;
}

export const HERO_POLAROIDS = {
  left: {
    id: 'home-base',
    badge: 'HOME BASE',
    caption: 'Naga City Plaza, Bicol',
    url: '/assets/naga-plaza.webp',
    alt: 'Naga City Plaza white pavilion structure with steps and surrounding buildings',
    fallbackLabel: 'Naga City Plaza, Bicol',
    width: 900,
    height: 600,
  } as HeroPolaroidItem,
  rightTop: {
    id: 'team-coworking',
    caption: 'Team Coworking',
    url: '/assets/naga/ph-workshop-1.webp',
    alt: 'Filipino digital freelancers collaborating around a laptop',
    fallbackLabel: 'Team Coworking',
    width: 900,
    height: 600,
    imgClassName: 'object-[50%_25%]',
  } as HeroPolaroidItem,
  rightBottom: {
    id: 'digital-work-session',
    caption: 'Digital Work Session',
    url: '/assets/naga/ph-workshop-2.webp',
    alt: 'Online freelancers focused on digital work sessions using laptops',
    fallbackLabel: 'Digital Work Session',
    width: 900,
    height: 600,
    imgClassName: 'object-[50%_30%]',
  } as HeroPolaroidItem,
};

export const CHALLENGES_ADDRESSED: string[] = [
  'Financial insecurity',
  'Limited access to work facilities',
  'Lack of social protection',
  'Unstable freelance career',
];

export interface ProtectionSupportCard {
  id: string;
  title: string;
  description: string;
  outcome: string;
  iconName: 'Landmark' | 'PiggyBank' | 'Scale' | 'Laptop';
  accentColor: string;
  iconBgColor?: string;
  iconTextColor?: string;
}

export const PROTECTION_SUPPORT_CARDS: ProtectionSupportCard[] = [
  {
    id: 'government-support',
    title: 'Government Support',
    description:
      'Information and application guidance for SSS, PhilHealth, Pag-IBIG, DOLE, and other government services.',
    outcome:
      'Better understanding of SSS, PhilHealth, and Pag-IBIG membership and benefits.',
    iconName: 'Landmark',
    accentColor: '#1F5FBF',
  },
  {
    id: 'financial-protection',
    title: 'Financial Protection',
    description:
      'Accessible resources on budgeting, savings, insurance, and retirement planning to strengthen financial preparedness.',
    outcome: 'Improved financial management, savings, and retirement preparation.',
    iconName: 'PiggyBank',
    accentColor: '#1E9E4A',
  },
  {
    id: 'work-rights',
    title: 'Work Rights & Client Concerns',
    description: 'Work-related rights and government assistance (DOLE).',
    outcome:
      'Greater awareness of client agreements, payment arrangements, and work-related concerns.',
    iconName: 'Scale',
    accentColor: '#E0583A',
  },
];

export const WORKSPACE_CARD: ProtectionSupportCard = {
  id: 'free-workspace',
  title: 'Free Workspace & Equipment',
  description:
    'Use designated workstations, computers, laptops, and internet facilities at the Naga City Digital Innovation Hub, planned for 24/7 access to support flexible working schedules.',
  outcome: 'Improved access to digital equipment and working facilities.',
  iconName: 'Laptop',
  accentColor: '#FFC93C',
  iconBgColor: '#8AD3F4',
  iconTextColor: '#2F2F2F',
};

export interface EnhancementItem {
  title: string;
  description: string;
  iconName:
    | 'ClipboardCheck'
    | 'ShieldPlus'
    | 'FileSpreadsheet'
    | 'Gavel'
    | 'HeartHandshake'
    | 'IdCard'
    | 'UserCheck'
    | 'Handshake'
    | 'Wifi'
    | 'Repeat'
    | 'Award';
}

export interface EnhancementColumn {
  id: string;
  heading: string;
  items: EnhancementItem[];
}

export const PROPOSED_ENHANCEMENTS = {
  heading: 'Freelancer Protection & Support Program',
  subtitle: 'Protection and support services for Naga City freelancers.',
  columns: [
    {
      id: 'protection-services',
      heading: 'Protection Services',
      items: [
        {
          title: 'Benefits Starter Kit',
          description:
            'Step-by-step checklist for registering as self-employed with SSS, PhilHealth, and Pag-IBIG, plus a contribution reminder calendar.',
          iconName: 'ClipboardCheck',
        },
        {
          title: 'Emergency Fund Challenge',
          description:
            'Short sessions on saving for slow months, with information on micro-insurance.',
          iconName: 'ShieldPlus',
        },
        {
          title: 'Tax & Registration Help Desk',
          description:
            'Guidance on business registration and taxes for freelancers, with partner offices to be confirmed.',
          iconName: 'FileSpreadsheet',
        },
        {
          title: 'Legal & Rights Referral Desk',
          description:
            'Monthly clinic or referral to legal aid and DOLE for unpaid-work and contract concerns.',
          iconName: 'Gavel',
        },
        {
          title: 'Wellbeing Support',
          description:
            "Talks on ergonomics, burnout, and mental health, with referral to the city's health office.",
          iconName: 'HeartHandshake',
        },
      ],
    },
    {
      id: 'support-services',
      heading: 'Support Services',
      items: [
        {
          title: 'Freelancer Member ID',
          description: 'Priority access to Hub workstations and events.',
          iconName: 'IdCard',
        },
        {
          title: 'Mentoring & Portfolio Clinics',
          description:
            'Pair newer freelancers with experienced ones, with portfolio and profile reviews.',
          iconName: 'UserCheck',
        },
        {
          title: 'Client-Matching Events',
          description: 'Meetups and job fairs with DICT and private-sector partners.',
          iconName: 'Handshake',
        },
        {
          title: 'Backup Workspace Plan',
          description: 'Reserved Hub slots when home internet or power fails.',
          iconName: 'Wifi',
        },
        {
          title: 'Skill-Swap & Peer Savings Circles',
          description: 'Peer-led exchange within the Freelancer Community Platform.',
          iconName: 'Repeat',
        },
        {
          title: 'TESDA Skills Pathway',
          description: 'A short roadmap from basic digital skills to certification.',
          iconName: 'Award',
        },
      ],
    },
  ] as EnhancementColumn[],
};

export interface ProgramServiceCard {
  id: string;
  number: string;
  title: string;
  description: string;
  accentColor: string;
  stickerTextColor: string;
  photoUrl: string;
  photoAlt: string;
  fallbackLabel: string;
  width: number;
  height: number;
  imgClassName?: string;
}

export const PROGRAM_SERVICES: ProgramServiceCard[] = [
  {
    id: 'workspace',
    number: '01',
    title: '24/7 Digital Workspace',
    description:
      'Provide access to designated workstations, computers, and internet facilities to support flexible working schedules.',
    accentColor: '#1F5FBF',
    stickerTextColor: '#FFFFFF',
    photoUrl: '/assets/naga/ph-bpo-office.webp',
    photoAlt: 'Open-office digital workstations with desktop computers and seating',
    fallbackLabel: '24/7 Digital Workspace',
    width: 960,
    height: 604,
  },
  {
    id: 'learning-center',
    number: '02',
    title: 'Digital Learning Center',
    description:
      'Provide recorded training sessions, tutorials, and learning materials to improve freelancers’ digital and professional skills.',
    accentColor: '#1E9E4A',
    stickerTextColor: '#FFFFFF',
    photoUrl: '/assets/naga/ph-workshop-6.webp',
    photoAlt: 'Digital skills training and laptop learning session in Naga City',
    fallbackLabel: 'Digital Learning Center',
    width: 960,
    height: 642,
  },
  {
    id: 'gov-portal',
    number: '03',
    title: 'Government Assistance Portal',
    description:
      'Provide information and application guidance for SSS, PhilHealth, Pag-IBIG, DOLE, and other government services.',
    accentColor: '#E8655A',
    stickerTextColor: '#FFFFFF',
    photoUrl: '/assets/city-hall.webp',
    photoAlt: 'Naga City Hall building with CITY HALL lettering and official historical plaque',
    fallbackLabel: 'Government Assistance Portal',
    width: 1200,
    height: 800,
    imgClassName: 'object-[50%_38%]',
  },
  {
    id: 'financial-resources',
    number: '04',
    title: 'Financial Learning Resources',
    description:
      'Offer accessible resources on budgeting, savings, insurance, and retirement planning to strengthen financial preparedness.',
    accentColor: '#FFC93C',
    stickerTextColor: '#2F2F2F',
    photoUrl: '/assets/naga/ph-workshop-3.webp',
    photoAlt: 'Freelancer reviewing digital financial learning resources on a tablet',
    fallbackLabel: 'Financial Learning Resources',
    width: 960,
    height: 642,
  },
  {
    id: 'community-platform',
    number: '05',
    title: 'Freelancer Community Platform',
    description:
      'Establish an online community where freelancers can exchange knowledge, share experiences, build connections, and receive peer support.',
    accentColor: '#1F5FBF',
    stickerTextColor: '#FFFFFF',
    photoUrl: '/assets/naga/naga-people-1.webp',
    photoAlt: 'Community group gathering on the steps of James J. O’Brien Library in Naga City',
    fallbackLabel: 'Freelancer Community Platform',
    width: 960,
    height: 636,
  },
];

export type PartnerCategory = 'City & Labor' | 'Digital & Skills' | 'Social Protection';

export interface PartnerItem {
  id: string;
  name: string;
  shortName: string;
  category: PartnerCategory;
  role: string;
  officialUrl: string;
  officialDomain: string;
  modalTitle: string;
  modalIntro: string;
  steps: [string, string, string];
  prepareTopic: string;
  isHub?: boolean;
  hasBenefitOutcome?: boolean;
  logoUrl: string;
  logoAlt: string;
  accentColor: string;
}

export const PARTNER_AGENCIES: PartnerItem[] = [
  {
    id: 'naga-hub',
    name: 'Naga City Government / Digital Innovation Hub',
    shortName: 'Naga City Digital Innovation Hub',
    category: 'City & Labor',
    role: 'Overall program coordination and workspace facilities',
    officialUrl: 'https://www.naga.gov.ph',
    officialDomain: 'www.naga.gov.ph',
    modalTitle: 'How to Avail Naga City Digital Innovation Hub Support',
    modalIntro:
      'The Hub is the main implementing partner and coordinating center of FREELANCE ACCESS. Use it as your starting point.',
    steps: [
      'Register at the Hub through bit.ly/DIHRegistration.',
      'Visit the Hub at the Mezzanine, Southwest Wing, JMR Coliseum (Mondays to Fridays, 8:00 AM to 5:00 PM) to use working spaces, digital equipment and training opportunities.',
      'Ask about monthly digital and financial literacy training and regular mentoring and networking sessions.',
    ],
    prepareTopic: "the Hub's workspace and programs",
    isHub: true,
    logoUrl: '/assets/logos/naga-city.svg',
    logoAlt: 'Official Seal of Naga City',
    accentColor: '#1F5FBF',
  },
  {
    id: 'dict',
    name: 'Department of Information and Communications Technology',
    shortName: 'DICT',
    category: 'Digital & Skills',
    role: 'Digital infrastructure, online safety, and digital skills training',
    officialUrl: 'https://dict.gov.ph',
    officialDomain: 'dict.gov.ph',
    modalTitle: 'How to Avail DICT Support',
    modalIntro:
      'DICT supports the program with digital infrastructure, online safety, and digital skills training.',
    steps: [
      'Register at the Hub so you can be connected to program activities.',
      'Join the monthly digital and financial literacy training and ask about online safety and digital skills.',
      "Visit DICT's official website for its programs and updates.",
    ],
    prepareTopic: 'online safety and digital skills',
    logoUrl: '/assets/logos/dict.svg',
    logoAlt: 'Official logo of DICT',
    accentColor: '#1F5FBF',
  },
  {
    id: 'sss',
    name: 'Social Security System',
    shortName: 'SSS',
    category: 'Social Protection',
    role: 'Social security membership and benefits assistance',
    officialUrl: 'https://www.sss.gov.ph',
    officialDomain: 'www.sss.gov.ph',
    modalTitle: 'How to Avail SSS Support',
    modalIntro: 'SSS offers social security membership and benefits assistance.',
    steps: [
      'Register at the Hub and ask about the Government Assistance Portal.',
      'Join the quarterly government-service assistance to get guidance on SSS membership and benefits.',
      'Confirm requirements and application details on the SSS official website.',
    ],
    prepareTopic: 'SSS membership and benefits',
    hasBenefitOutcome: true,
    logoUrl: '/assets/logos/sss.svg',
    logoAlt: 'Official logo of SSS',
    accentColor: '#1E9E4A',
  },
  {
    id: 'philhealth',
    name: 'Philippine Health Insurance Corporation',
    shortName: 'PhilHealth',
    category: 'Social Protection',
    role: 'Health insurance information and membership guidance',
    officialUrl: 'https://www.philhealth.gov.ph',
    officialDomain: 'www.philhealth.gov.ph',
    modalTitle: 'How to Avail PhilHealth Support',
    modalIntro: 'PhilHealth provides health insurance information and membership guidance.',
    steps: [
      'Register at the Hub and ask about the Government Assistance Portal.',
      'Join the quarterly government-service assistance to get guidance on PhilHealth membership and benefits.',
      'Confirm requirements and application details on the PhilHealth official website.',
    ],
    prepareTopic: 'PhilHealth membership',
    hasBenefitOutcome: true,
    logoUrl: '/assets/logos/philhealth.svg',
    logoAlt: 'Official logo of PhilHealth',
    accentColor: '#1E9E4A',
  },
  {
    id: 'pagibig',
    name: 'Home Development Mutual Fund',
    shortName: 'Pag-IBIG Fund',
    category: 'Social Protection',
    role: 'Membership, savings, and housing benefit information',
    officialUrl: 'https://www.pagibigfund.gov.ph',
    officialDomain: 'www.pagibigfund.gov.ph',
    modalTitle: 'How to Avail Pag-IBIG Fund Support',
    modalIntro:
      'Pag-IBIG Fund provides membership, savings, and housing benefit information.',
    steps: [
      'Register at the Hub and ask about the Government Assistance Portal.',
      'Join the quarterly government-service assistance to get guidance on Pag-IBIG Fund membership and benefits.',
      'Confirm requirements and application details on the Pag-IBIG Fund official website.',
    ],
    prepareTopic: 'Pag-IBIG membership, savings and housing benefits',
    hasBenefitOutcome: true,
    logoUrl: '/assets/logos/pagibig.svg',
    logoAlt: 'Official logo of Pag-IBIG Fund',
    accentColor: '#FFC93C',
  },
  {
    id: 'tesda',
    name: 'Technical Education and Skills Development Authority',
    shortName: 'TESDA',
    category: 'Digital & Skills',
    role: 'Technical and professional skills development',
    officialUrl: 'https://www.tesda.gov.ph',
    officialDomain: 'www.tesda.gov.ph',
    modalTitle: 'How to Avail TESDA Support',
    modalIntro: 'TESDA supports technical and professional skills development.',
    steps: [
      'Register at the Hub to be connected to program activities.',
      'Ask about training and learning opportunities through the Digital Learning Center and the Hub.',
      "Visit TESDA's official website for its skills programs.",
    ],
    prepareTopic: 'technical and professional skills development',
    logoUrl: '/assets/logos/tesda.svg',
    logoAlt: 'Official logo of TESDA',
    accentColor: '#1F5FBF',
  },
  {
    id: 'dole',
    name: 'Department of Labor and Employment',
    shortName: 'DOLE',
    category: 'City & Labor',
    role: 'Work-related rights and government assistance',
    officialUrl: 'https://www.dole.gov.ph',
    officialDomain: 'www.dole.gov.ph',
    modalTitle: 'How to Avail DOLE Support',
    modalIntro: 'DOLE provides information on work-related rights and government assistance.',
    steps: [
      'Register at the Hub and ask about the Government Assistance Portal.',
      'Ask about work-related rights, client agreements, payment arrangements and other work concerns.',
      "Confirm services and requirements on DOLE's official website.",
    ],
    prepareTopic: 'work-related rights and government assistance',
    logoUrl: '/assets/logos/dole.svg',
    logoAlt: 'Official logo of DOLE',
    accentColor: '#E0583A',
  },
];

export interface AccessLetterItem {
  letter: string;
  word: string;
  description: string;
  accentColor: string;
  letterColor: string;
}

export const ACCESS_STEPS: AccessLetterItem[] = [
  {
    letter: 'A',
    word: 'Assistance',
    description:
      'Providing freelancers with access to government support, financial guidance, and essential resources.',
    accentColor: '#1F5FBF',
    letterColor: '#FFFFFF',
  },
  {
    letter: 'C',
    word: 'Career Development',
    description:
      'Enhancing freelancers’ skills, knowledge, and professional capabilities through training and learning opportunities.',
    accentColor: '#1E9E4A',
    letterColor: '#FFFFFF',
  },
  {
    letter: 'C',
    word: 'Connectivity',
    description:
      'Connecting freelancers with clients, digital opportunities, institutions, and professional networks.',
    accentColor: '#E0583A',
    letterColor: '#FFFFFF',
  },
  {
    letter: 'E',
    word: 'Empowerment',
    description:
      'Encouraging freelancers to become financially prepared, independent, and confident in managing their work and finances.',
    accentColor: '#FFC93C',
    letterColor: '#2F2F2F',
  },
  {
    letter: 'S',
    word: 'Self-Employed',
    description:
      'Recognizing and supporting the needs, responsibilities, and working conditions of self-employed individuals.',
    accentColor: '#E8655A',
    letterColor: '#FFFFFF',
  },
  {
    letter: 'S',
    word: 'Services',
    description:
      'Delivering accessible digital, financial, educational, and government-related services to freelancers.',
    accentColor: '#8AD3F4',
    letterColor: '#2F2F2F',
  },
];

export const PROGRAM_ACTIVITIES: string[] = [
  'Monthly digital and financial literacy training',
  'Quarterly government-service assistance',
  'Regular mentoring and networking sessions',
  'Online learning and resource access',
  'Freelancer support and referral services',
];

export const HUB_DETAILS = {
  kicker: 'Implementing Partner',
  name: 'Naga City Digital Innovation Hub',
  address: 'Mezzanine, Southwest Wing, JMR Coliseum, Naga City',
  hours: 'Mondays to Fridays, 8:00 AM to 5:00 PM',
  registerDisplayUrl: 'bit.ly/DIHRegistration',
  registerUrl: HUB_REGISTRATION_URL,
  description:
    'The Naga City Digital Innovation Hub will serve as the main implementing partner and coordinating center of FREELANCE ACCESS. Through its existing facilities and services, the Hub can provide access to working spaces, digital equipment, training opportunities, and networking activities while connecting freelancers with government agencies and private-sector partners.',
  photo: {
    url: '/assets/dih-hub.webp',
    alt: 'Naga City Digital Innovation Hub at Mezzanine, Southwest Wing, JMR Coliseum',
    fallbackLabel: 'Naga City Digital Innovation Hub',
    width: 1200,
    height: 810,
  },
  mapEmbedUrl: 'https://www.google.com/maps?q=JMR+Coliseum+Naga+City&output=embed',
  mapsExternalUrl: 'https://www.google.com/maps/search/?api=1&query=JMR+Coliseum+Naga+City',
};
