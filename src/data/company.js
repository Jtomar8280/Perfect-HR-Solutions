export const COMPANY_INFO = {
  name: 'PERFECT HR SOLUTION',
  tagline: 'Training, Development and HR Recruiting Firm',
  shortTagline: 'Training | Development | HR Recruiting Firm',
  brandStatement: 'Building Better Workplaces. Creating Better Futures.',
  phone: '+91 9579427447',
  whatsappUrl: 'https://wa.me/919579427447',
  emailPlaceholder: 'Official email pending client confirmation',
  offices: [
    {
      city: 'Pune',
      label: 'Pune Office',
      address: 'Landge Landmark, Nashik Phata, PCMC, Pune, Maharashtra.',
    },
    {
      city: 'Satara',
      label: 'Satara Office',
      address: 'Near Reliance Digital Mall, Visawa Naka, Satara, Maharashtra.',
    },
  ],
};

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Corporate Solutions', to: '/corporate-solutions' },
  { label: 'Careers', to: '/careers' },
  { label: 'Success Stories', to: '/success-stories' },
  { label: 'Contact', to: '/contact' },
];

export const TRUST_HIGHLIGHTS = [
  {
    id: 'regional-presence',
    label: 'Regional Presence',
    value: 'Pune & Satara',
    detail: 'Dedicated offices serving talent and employers across Maharashtra.',
  },
  {
    id: 'recruitment-scope',
    label: 'Recruitment Focus',
    value: 'End-to-End Hiring',
    detail: 'Permanent, bulk, and specialized talent screening workflows.',
  },
  {
    id: 'training-focus',
    label: 'Workforce Readiness',
    value: 'Training & Upskilling',
    detail: 'Corporate, technical, soft skills, and employability workshops.',
  },
  {
    id: 'verified-metrics',
    label: 'Verified Outcomes',
    value: 'Pending Client Data',
    detail: 'Official placement figures will be published after client sign-off.',
    isPlaceholder: true,
  },
];

export const WHO_WE_SERVE = [
  {
    id: 'job-seekers',
    audience: 'Job Seekers',
    subtitle: 'Career Mobility & Readiness',
    description:
      'Explore open roles, receive practical resume and interview preparation, and build job-ready skills aligned with employer expectations.',
    points: [
      'Curated opportunities across domains',
      'Interview preparation & career guidance',
      'Employability & technical skill development',
    ],
    ctaLabel: 'Explore Careers',
    ctaTo: '/careers',
  },
  {
    id: 'employers',
    audience: 'Employers',
    subtitle: 'Targeted Talent & Upskilling',
    description:
      'Partner with a dedicated HR recruiting and training team for structured candidate screening, bulk hiring drives, and workforce training.',
    points: [
      'Permanent, executive & bulk recruitment',
      'Pre-screened candidate shortlisting',
      'Customized corporate training workshops',
    ],
    ctaLabel: 'Hire & Partner',
    ctaTo: '/corporate-solutions',
  },
  {
    id: 'institutions',
    audience: 'Educational Institutions',
    subtitle: 'Campus-to-Corporate Bridge',
    description:
      'Equip graduating batches with industry-relevant soft skills, mock interviews, and structured campus placement coordination.',
    points: [
      'Campus recruitment drive coordination',
      'Student employability & aptitude workshops',
      'Project-based learning & internship support',
    ],
    ctaLabel: 'Connect With Us',
    ctaTo: '/contact',
  },
];

export const CORPORATE_SOLUTIONS_PILLARS = [
  {
    title: 'Recruitment Partnerships',
    description:
      'Consistent hiring support for growing teams across technical, operational, commercial, and administrative functions.',
  },
  {
    title: 'Workforce Development',
    description:
      'Structured upskilling tracks designed to improve role readiness, productivity, and workplace communication.',
  },
  {
    title: 'Training Programs',
    description:
      'Tailored technical, non-technical, soft-skills, and leadership workshops delivered to match organizational goals.',
  },
  {
    title: 'Institutional Collaboration',
    description:
      'Long-term college partnerships bridging academic learning with practical industry hiring requirements.',
  },
];

export const SAMPLE_STORIES_PLACEHOLDERS = [
  {
    id: 'sample-placement',
    badge: 'Sample Placeholder — Pending Approval',
    category: 'Placement Story',
    title: 'Candidate Career Transition (Demo Entry)',
    summary:
      'Placeholder card reserved for a verified candidate placement story from Pune or Satara once written consent and details are provided by PERFECT HR SOLUTION.',
    meta: 'Verified outcome details pending client confirmation',
  },
  {
    id: 'sample-testimonial',
    badge: 'Sample Placeholder — Pending Approval',
    category: 'Employer / Candidate Feedback',
    title: 'Testimonial Showcase (Demo Entry)',
    summary:
      'Placeholder block reserved for an approved testimonial from a hiring manager or placed candidate. No real quotes or statistics are displayed until authorized.',
    meta: 'Written permission required prior to publication',
  },
  {
    id: 'sample-campus-activity',
    badge: 'Illustrative Preview — Pending Event Photos',
    category: 'Campus & Corporate Training',
    title: 'Campus Drive & Workshop Gallery (Demo Entry)',
    summary:
      'Reserved space for authentic campus recruitment drives, corporate training sessions, and student employability workshops across Pune and Satara.',
    meta: 'Client-approved event photographs to replace sample imagery',
    useWorkshopImage: true,
  },
];
