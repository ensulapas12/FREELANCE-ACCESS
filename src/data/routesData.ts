export interface AppRouteMeta {
  path: string;
  navLabel: string;
  pageTitle: string;
  documentTitle: string;
  description: string;
  bgClass: string;
  nextPath: string;
  nextTitle: string;
}

export const HOME_ROUTE_META = {
  path: '/',
  navLabel: 'Home',
  documentTitle: 'FREELANCE ACCESS | Naga City',
  description:
    'Connecting freelancers in Naga City to digital opportunities, government support, and financial protection. A proposed program for Freelancers in Naga City.',
} as const;

export const INNER_ROUTES: AppRouteMeta[] = [
  {
    path: '/protection-support',
    navLabel: 'Protection & Support',
    pageTitle: 'Protection & Support',
    documentTitle: 'Protection & Support | FREELANCE ACCESS',
    description:
      'Practical guidance and resources built around the core challenges faced by online freelancers in Naga City.',
    bgClass: 'bg-gradient-to-br from-[#EAF4FC] via-[#E4F2FD] to-[#F4F9FE]',
    nextPath: '/services',
    nextTitle: 'What You Get',
  },
  {
    path: '/services',
    navLabel: 'Services',
    pageTitle: 'What You Get',
    documentTitle: 'What You Get | FREELANCE ACCESS',
    description:
      'Five program services designed to support flexible freelance work and career stability.',
    bgClass: 'bg-[#F6F5F1]',
    nextPath: '/partners',
    nextTitle: 'Partners',
  },
  {
    path: '/partners',
    navLabel: 'Partners',
    pageTitle: 'Partners',
    documentTitle: 'Partners | FREELANCE ACCESS',
    description:
      'Seven coordinating local and national agencies supporting Naga City freelancers.',
    bgClass: 'bg-[#FFF6DC]',
    nextPath: '/how-it-works',
    nextTitle: 'How the Program Works',
  },
  {
    path: '/how-it-works',
    navLabel: 'How It Works',
    pageTitle: 'How the Program Works',
    documentTitle: 'How the Program Works | FREELANCE ACCESS',
    description:
      'Accessing freelancers to opportunities and structured local support.',
    bgClass: 'bg-[#F6F5F1]',
    nextPath: '/join',
    nextTitle: 'Join the Community',
  },
  {
    path: '/join',
    navLabel: 'Join the Community',
    pageTitle: 'Join the Community',
    documentTitle: 'Join the Community | FREELANCE ACCESS',
    description:
      'An online community where freelancers can exchange knowledge, share experiences, build connections, and receive peer support.',
    bgClass: 'bg-[#EAF4FC]',
    nextPath: '/visit-the-hub',
    nextTitle: 'Visit the Hub',
  },
  {
    path: '/visit-the-hub',
    navLabel: 'Visit the Hub',
    pageTitle: 'Visit the Hub',
    documentTitle: 'Visit the Hub | FREELANCE ACCESS',
    description:
      'Mezzanine, Southwest Wing, JMR Coliseum, Naga City. Mondays to Fridays, 8:00 AM to 5:00 PM.',
    bgClass: 'bg-[#E9F7EF]',
    nextPath: '/',
    nextTitle: 'Home',
  },
];

export const EXPLORE_TILES = [
  {
    path: '/protection-support',
    title: 'Protection & Support',
    intro:
      'Practical guidance and resources built around the core challenges faced by online freelancers in Naga City.',
    accentColor: '#FFC93C',
    iconBgColor: '#1F5FBF',
    iconColor: '#FFFFFF',
    iconName: 'ShieldCheck' as const,
    featured: true,
  },
  {
    path: '/services',
    title: 'What You Get',
    intro:
      'Five program services designed to support flexible freelance work and career stability.',
    accentColor: '#1E9E4A',
    iconBgColor: '#1E9E4A',
    iconColor: '#FFFFFF',
    iconName: 'Laptop' as const,
    featured: false,
  },
  {
    path: '/partners',
    title: 'Partners',
    intro:
      'Seven coordinating local and national agencies supporting Naga City freelancers.',
    accentColor: '#E8655A',
    iconBgColor: '#E8655A',
    iconColor: '#FFFFFF',
    iconName: 'Handshake' as const,
    featured: false,
  },
  {
    path: '/how-it-works',
    title: 'How the Program Works',
    intro:
      'Accessing freelancers to opportunities and structured local support.',
    accentColor: '#8AD3F4',
    iconBgColor: '#8AD3F4',
    iconColor: '#2F2F2F',
    iconName: 'Compass' as const,
    featured: false,
  },
  {
    path: '/join',
    title: 'Join the Community',
    intro:
      'An online community where freelancers can exchange knowledge, share experiences, build connections, and receive peer support.',
    accentColor: '#1F5FBF',
    iconBgColor: '#1F5FBF',
    iconColor: '#FFFFFF',
    iconName: 'Users' as const,
    featured: false,
  },
  {
    path: '/visit-the-hub',
    title: 'Visit the Hub',
    intro:
      'Mezzanine, Southwest Wing, JMR Coliseum, Naga City. Mondays to Fridays, 8:00 AM to 5:00 PM.',
    accentColor: '#E0583A',
    iconBgColor: '#FFC93C',
    iconColor: '#2F2F2F',
    iconName: 'MapPin' as const,
    featured: false,
  },
];
